"""Play the saved Community releases and season routes in isolated Chrome.

Use python3 -B tests/season.py http://127.0.0.1:4196/ [--output /path/outside/sdk].
Staging reads receive a simulated outage. No wallet or live RPC is needed.
"""
import argparse
import json
from pathlib import Path
import re
import sys
from tempfile import TemporaryDirectory

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
from play_game import PUBLIC, _community_read, _launch, _scene


def check(ok, reason):
    if not ok:
        raise RuntimeError(reason)


def exercise(browser, base, output, touch):
    device = 'mobile' if touch else 'desktop'
    releases = {
        1584: ('Starweave', [1, 2, 1, 1, 1, 2], 13),
        1583: ('Duskseed', json.loads((ROOT / 'examples/duskseed/game.json').read_text())['solution'], 19),
        1636: ('Starweave Sprint', [2, 1, 1, 2], 13),
    }
    viewport = dict(width=390, height=844) if touch else dict(width=1366, height=850)
    context = browser.new_context(viewport=viewport, is_mobile=touch, has_touch=touch)
    errors, outages = [], set()

    def guard(route):
        request = route.request
        if request.method == 'GET' and request.url.startswith(base):
            return route.continue_()
        if _community_read(request, page):
            outages.add(request.url)
            return route.fulfill(status=503, headers={'Access-Control-Allow-Origin': '*'},
                                 content_type='application/json', body='{"success":false}')
        errors.append('Blocked ' + request.method + ' ' + request.url[:100])
        route.abort()

    def console(message):
        if message.type != 'error':
            return
        if message.location['url'] in outages and '503' in message.text:
            return
        errors.append(message.text[:180])

    def press(control):
        control.tap() if touch else control.click()

    def capture(name):
        check(page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'), 'Overflow on ' + name)
        if output:
            page.screenshot(path=output / (device + '-' + name + '.png'))

    def category(name):
        return get('#categories').get_by_role('button', name=name, exact=True)

    def card(cid):
        return get(f'#catalog [data-game="community-{cid}"]')

    def play(cid, actions, score, challenge=False):
        player = get('#creatorPlayer')
        expect(player).to_have_attribute('data-phase', 'intro')
        expect(player).to_have_attribute('data-cid', str(cid))
        expect(get('#creatorTitle')).to_have_text(releases[cid][0])
        _scene(page)
        press(get('#creatorStart'))
        for i, action in enumerate(actions, 1):
            press(get(f'#creatorControls [data-choice="{action}"]'))
            expect(get('#creatorTurn')).to_have_text(str(i))
        expect(player).to_have_attribute('data-phase', 'done')
        expect(get('#creatorResult')).to_have_attribute('data-points', str(score))
        if not challenge:
            expect(get('#creatorResult')).to_have_attribute('data-win', 'true')
        expect(get('#creatorBest')).to_have_text(str(releases[cid][2]))

    def finished():
        press(category('Finished'))
        expect(category('Finished')).to_have_attribute('aria-pressed', 'true')
        expect(get('#totalGames')).to_have_text('3 games')
        expect(get('#catalog [data-game]')).to_have_count(3)
        for cid, (title, _, score) in releases.items():
            expect(card(cid)).to_contain_text(title)
            expect(card(cid)).to_contain_text(f'Best {score}')

    def ladder():
        # The first two runs beat the rival without clearing Starweave's 13-point goal.
        press(get('#passportPanel').get_by_role('link', name='All games', exact=True))
        press(category('Community'))
        links = {}
        for rival in (8, 10, 11):
            tier = get(f'.featureLinks [data-tier="{rival}"]')
            expect(tier).to_have_attribute('href', re.compile(r'^#challenge/community-1584/'))
            links[rival] = tier.get_attribute('href')
        press(get('.featureLinks [data-tier="8"]'))
        for rival, actions, points in [(8, [1, 1, 2, 1, 1, 2], 10),
                                       (10, [2, 1, 1, 2, 1, 2], 11),
                                       (11, releases[1584][1], 13)]:
            expect(page).to_have_url(base + links[rival])
            expect(get('#rivalStatus')).to_contain_text(f'Beat {rival} points')
            play(1584, actions, points, challenge=True)
            expect(get('#rivalLabel')).to_have_text('Challenge won')
            expect(get('#rivalStatus')).to_have_text(f'You {points} · Rival {rival}')
            next_step = get('#creatorNext')
            expect(next_step).to_have_attribute('href', links.get(points, '#match'))
            if points == 13:
                expect(next_step).to_have_text('Best of three')
                capture('ladder')
            press(next_step)
        expect(page).to_have_url(base + '#match')

    def boards(rounds, reply=False):
        expect(get('#circuitPanel')).to_be_visible()
        cells = get('#circuitBoard button[data-cell]')
        for rnd in range(rounds):
            expect(cells).to_have_count(16)
            # From all four allowed starts, the first legal neighbor leads to
            # a complete five-step path. Only tap controls the player can use.
            for _ in range(5):
                press(get('#circuitBoard button[data-cell]:enabled').first)
            expect(get('#circuitResult')).to_be_visible()
            if rnd + 1 < rounds:
                press(get('#circuitNext'))
        expect(get('#circuitPanel')).to_have_attribute('data-phase', 'finished')
        if reply:
            expect(get('#circuitResult strong')).to_have_text('Challenge tied')
            expect(get('#scTie')).to_have_attribute('href', '#tiebreaker')
        expect(get('#circuitShare')).to_be_visible()
        press(get('#circuitShare'))
        expect(get('#scNote')).to_contain_text('Link copied')
        link = page.evaluate('window.copied')
        mode = 'match' if rounds == 3 else 'tiebreaker'
        check(isinstance(link, str) and link.startswith(base + '#' + mode + '/1.'),
              'Unexpected Star Circuit share link')
        expect(get('#scURL')).to_have_value(link)
        capture(mode + ('-reply' if reply else ''))
        return link

    try:
        context.route('**/*', guard)
        context.add_init_script("""if (self === top) {
          Object.defineProperty(window, 'psy', { get() { if (window.pendingFixture) return window.pendingFixture
            console.error('Unexpected wallet access') } })
          Object.defineProperty(navigator, 'clipboard', { value: { writeText: async s => window.copied = s } })
          Object.defineProperty(navigator, 'share', { value: undefined })
        }""")
        page = context.new_page()
        get = page.locator
        page.set_default_timeout(12000)
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('console', console)
        page.on('response', lambda r: errors.append(f'HTTP {r.status} on {r.url[:100]}')
                if r.status >= 400 and r.url not in outages else None)
        page.goto(base + '#community', wait_until='domcontentloaded', timeout=45000)
        expect(get('#catalog [data-game^="community-"]:visible')).to_have_count(3, timeout=4500)
        expect(category('Community')).to_have_attribute('aria-pressed', 'true')
        for cid, (title, _, _) in releases.items():
            expect(card(cid)).to_contain_text(title)
            expect(card(cid)).to_contain_text('Saved')
            expect(card(cid)).to_be_enabled()
        capture('saved')

        for i, (cid, (_, moves, score)) in enumerate(releases.items()):
            if i:
                press(category('Community'))
            press(card(cid))
            expect(page).to_have_url(base + '#community-' + str(cid))
            play(cid, moves, score)
            if cid == 1584:
                # Offline play must never look like a fresh on-chain verification.
                press(get('#creatorVerify'))
                expect(get('#creatorVerified')).to_contain_text('Unable to verify')
                expect(get('#creatorOrigin')).to_contain_text('Saved release')
            if cid == 1636:
                expect(get('#creatorSource')).to_have_attribute('href', '#community-1584')
            expect(get('#creatorBack')).to_have_text('All games')
            press(get('#creatorBack'))
            expect(page).to_have_url(base + '#games')
            expect(category('All')).to_have_attribute('aria-pressed', 'true')
            expect(get('#creatorPlayer, #creatorScene')).to_have_count(0)
            expect(card(cid)).to_contain_text(f'Best {score}')

        finished()
        expect(get('#shelfMint')).to_contain_text('Unlocked')
        press(get('.seasonRow a[href="#passport"]'))
        expect(get('#ppPaint')).to_contain_text('Mint paint unlocked')
        press(get('#ppPaint'))
        expect(page).to_have_url(base + '#hangar')
        mint = get('#paints button').filter(has_text='Mint')
        expect(mint).to_be_enabled()
        press(mint)
        expect(mint).to_have_attribute('aria-pressed', 'true')
        page.reload(wait_until='domcontentloaded', timeout=45000)
        expect(mint).to_have_attribute('aria-pressed', 'true')
        expect(mint).to_contain_text('Equipped')
        capture('mint')
        page.goto(base + '#games')
        page.reload(wait_until='domcontentloaded', timeout=45000)
        finished()
        capture('finished')

        press(get('.seasonRow a[href="#passport"]'))
        expect(page).to_have_url(base + '#passport')
        expect(get('#passportTitle')).to_have_text('Psy Passport')
        expect(get('#ppGames')).to_have_text('3')
        expect(get('#ppXP')).to_have_text('30 XP earned')
        expect(get('#ppBadges [data-badge="pilot"].earned')).to_be_visible()
        expect(get('#ppPaint')).to_contain_text('Mint paint unlocked')
        capture('passport')
        ladder()
        invitation = boards(3)
        page.goto(invitation)
        expect(get('#scTip')).to_contain_text('points')
        response = boards(3, reply=True)
        check(response != invitation, 'Match reply dropped the prior score')
        press(get('#scExtras a[href="#passport"]'))
        expect(page).to_have_url(base + '#passport')
        expect(get('#ppWins')).to_have_text('3')
        expect(get('#ppXP')).to_have_text('100 XP earned')
        expect(get('#ppBadges [data-badge="challenger"].earned')).to_be_visible()
        expect(get('#ppDay')).to_contain_text('+15 XP today')
        press(get('#ppDaily'))
        expect(page).to_have_url(base + '#daily')
        boards(1)
        page.goto(base + '#passport')
        page.reload(wait_until='domcontentloaded', timeout=45000)
        expect(get('#ppGames')).to_have_text('4')
        expect(get('#ppWins')).to_have_text('3')
        expect(get('#ppDay')).to_have_text('Completed today')
        expect(get('#ppStreak')).to_have_text('1')
        expect(get('#ppXP')).to_have_text('115 XP earned')
        expect(get('#ppLevel')).to_have_text('Level 2')
        capture('level')
        # A delayed load or a cross-tab score update used to discard a pending
        # wallet connection. The fixture declines locally without issuing an RPC.
        expect(get('#flightPanel')).to_contain_text('Discord linking is not live yet.')
        expect(get('#flClaim')).to_have_count(0)
        page.evaluate("""() => {
          window.pendingFixture = {
            request() { throw Error('Unexpected wallet method') },
            requestAccounts() { return new Promise(resolve => window.decline = () => resolve([])) }
          }
        }""")
        press(get('#flConnect'))
        expect(get('#flConnect')).to_be_disabled()
        page.evaluate("""() => {
          window.dispatchEvent(new PageTransitionEvent('pageshow', {persisted:false}))
          window.dispatchEvent(new StorageEvent('storage', {key:'psy-arcade:practice'}))
        }""")
        expect(get('#flConnect')).to_be_disabled()
        page.evaluate('decline()')
        expect(get('#flStatus')).to_have_text('Wallet connection declined.')
        expect(get('#flConnect')).to_be_enabled()
        check(not errors, str(errors))
        print(device, 'saved games, All games, Mint, Finished, ladder, match, daily 115 XP and wallet connect regression passed',
              flush=True)
    finally:
        context.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('url', help='Local Arcade base URL or the public Psy Arcade site')
    parser.add_argument('--output', type=Path, help='Save screenshots outside the SDK')
    args = parser.parse_args()
    base = args.url.rstrip('/') + '/'
    check(base == PUBLIC or re.fullmatch(r'http://(?:localhost|127\.0\.0\.1):\d{1,5}/(?:jam/)?', base),
          'Expected a local Arcade server or the Psy Arcade Pages URL')
    output = args.output.expanduser().resolve() if args.output else None
    if output:
        check(output != ROOT and ROOT not in output.parents, 'Choose an output directory outside the SDK')
        output.mkdir(mode=0o700, parents=True, exist_ok=True)
    expect.set_options(timeout=12000)
    with TemporaryDirectory() as home, sync_playwright() as pw:
        browser = _launch(pw, home)
        try:
            for touch in (False, True):
                exercise(browser, base, output, touch)
        finally:
            browser.close()
