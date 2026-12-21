"""Play through a challenge and remix with isolated, wallet-free Chrome profiles.

Run against an Arcade build that serves Tango Tow, e.g.
python3 -B tests/social.py http://127.0.0.1:4173/ --output /path/outside/sdk
"""
import argparse
import base64
from contextlib import contextmanager
import json
from pathlib import Path
import re
import sys
from tempfile import TemporaryDirectory
from urllib.parse import urljoin

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
from play_game import PUBLIC, _launch, _scene


def check(ok, reason):
    if not ok:
        raise RuntimeError(reason)


@contextmanager
def visit(browser, base, url, touch):
    """Treat every opened URL as a new visitor. Never follow a foreign link."""
    check(url.startswith(base), 'A generated link points outside this Arcade')
    size = (390, 844) if touch else (1366, 850)
    context = browser.new_context(viewport=dict(width=size[0], height=size[1]),
                                  is_mobile=touch, has_touch=touch)
    errors = []

    def guard(route):
        request = route.request
        if request.url.startswith(base) and request.method == 'GET':
            return route.continue_()
        errors.append('Blocked ' + request.method + ' ' + request.url.split('#')[0][:100])
        route.abort()

    try:
        context.route('**/*', guard)
        context.add_init_script("""if (self === top) {
          window.walletReads = 0
          Object.defineProperty(window, 'psy', { get() { window.walletReads++ } })
          Object.defineProperty(navigator, 'clipboard', { value: { writeText: async s => window.copied = s } })
          Object.defineProperty(navigator, 'share', { value: undefined })
        }""")
        page = context.new_page()
        page.set_default_timeout(18000)
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('console', lambda m: errors.append(m.text[:180]) if m.type == 'error' else None)
        page.on('response', lambda r: errors.append('HTTP ' + str(r.status)) if r.status >= 400 else None)
        page.goto(url, wait_until='load', timeout=45000)
        yield page
        check(page.evaluate('walletReads === 0'), 'Unexpected wallet access')
        check(not errors, str(errors))
    finally:
        context.close()


def exercise(browser, base, output, touch):
    device = 'mobile' if touch else 'desktop'
    original = json.loads((ROOT / 'examples/tango-tow/game.json').read_text(encoding='utf8'))
    winning = original['solution']
    one_crate = winning[:-1] + [1]

    def press(control):
        control.tap() if touch else control.click()

    def capture(page, name):
        page.evaluate('document.fonts.ready')
        check(page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), 'Horizontal overflow')
        if output:
            page.screenshot(path=output / (device + '-' + name + '.png'))

    def play(page, choices, points):
        get = page.locator
        expect(get('#creatorPlayer')).to_have_attribute('data-phase', 'intro')
        expect(get('#creatorChallenge')).to_be_hidden()
        _scene(page)
        press(get('#creatorStart'))
        for i, action in enumerate(choices, 1):
            press(get(f'#creatorControls [data-choice="{action}"]'))
            expect(get('#creatorTurn')).to_have_text(str(i))
        expect(get('#creatorPlayer')).to_have_attribute('data-phase', 'done')
        expect(get('#creatorResult')).to_have_attribute('data-points', str(points))
        expect(get('#creatorResult')).to_have_attribute('data-moves',
            str(sum(action * 4**i for i, action in enumerate(choices))))

    def share(page):
        press(page.locator('#creatorChallenge'))
        field = page.locator('#creatorChallengeLink')
        expect(field).to_be_visible()
        url = field.input_value()
        check(url.startswith(base + '#challenge/tango-tow/1.'), 'Incorrect challenge route')
        check(page.evaluate('window.copied') == url, 'Copied link differs from the displayed one')
        return url

    with visit(browser, base, base + '#tango-tow', touch) as page:
        play(page, one_crate, 100)
        expect(page.locator('#creatorRemix')).to_have_attribute('href', '#remix/tango-tow')
        invite = share(page)
        capture(page, 'invite')

    with visit(browser, base, invite, touch) as page:
        rival = page.locator('#rivalStatus')
        expect(rival).to_be_visible()
        expect(rival).to_contain_text('Beat 100')
        capture(page, 'challenge')
        play(page, winning, 200)
        expect(page.locator('#rivalLabel')).to_have_text('Challenge won')
        expect(rival).to_have_text('You 200 · Rival 100')
        expect(page.locator('#cpReplay li')).to_have_count(len(winning))
        expect(page.locator('#cpReplay [data-same="false"]')).to_have_count(1)
        reply = share(page)
        check(reply != invite, 'Reply discarded the latest round')
        capture(page, 'reply')

    with visit(browser, base, reply, touch) as page:
        rival = page.locator('#rivalStatus')
        expect(rival).to_be_visible()
        expect(rival).to_contain_text('Match 200')
        expect(page.locator('#rivalLabel')).to_contain_text('Prior score 100')
        play(page, winning, 200)
        expect(page.locator('#rivalLabel')).to_have_text('Challenge tied')
        expect(rival).to_have_text('Tied · You 200 · Rival 200')
        capture(page, 'tie')

    altered = invite[:-1] + ('0' if invite[-1] != '0' else '1')
    with visit(browser, base, altered, touch) as page:
        expect(page.locator('#miniGame h2')).to_have_text('Invalid challenge')
        back = page.locator('#miniGame').get_by_role('button', name='All games')
        expect(back).to_be_visible()
        expect(page.locator('#creatorPlayer, #creatorScene')).to_have_count(0)
        capture(page, 'invalid')
        press(back)
        expect(page.locator('#gameShelf')).to_be_visible()

    with visit(browser, base, base + '#remix/tango-tow', touch) as page:
        expect(page.locator('#remixForm')).to_be_visible()
        capture(page, 'editor')
        press(page.locator('#rxCustom summary'))
        page.locator('#rxTitle').fill('Moon Harbor')
        page.locator('#rxIdea').fill('Make it shorter.')
        idea = 'Make it shorter. Give the ship a silver sail.'
        page.locator('#rxIdea').fill(idea)
        page.reload()
        expect(page.locator('#rxTitle')).to_have_value('Moon Harbor')
        expect(page.locator('#rxIdea')).to_be_visible()
        expect(page.locator('#rxIdea')).to_have_value(idea)
        press(page.locator('#rxCustom summary'))
        press(page.locator('#remixPreview'))
        expect(page.locator('#creatorStart')).to_be_visible()
        link = page.locator('#remixPublish')
        launcher = urljoin(page.url, link.get_attribute('href') or '')
        head, separator, encoded = launcher.partition('#game=')
        check(separator and head == base + 'launch.html', 'Incorrect launch URL')
        source = json.loads(base64.urlsafe_b64decode(encoded + '=' * (-len(encoded) % 4)))
        check(source.keys() == {'game', 'html'}, 'Unexpected package fields')
        check(idea not in json.dumps(source), 'The private design brief leaked into the public file')
        game = source['game']
        check(game['id'] != original['id'] and game['rules'] != original['rules'], 'No new game rules')
        check('<!--psy-remix:v1:1582:994800:' in source['html'], 'Missing Tango Tow attribution')
        expect(page.locator('#creatorTitle')).to_have_text(game['title'])
        capture(page, 'draft')
        play(page, game['solution'], 200)
        expect(page.locator('#creatorSettle')).to_be_hidden()
        expect(page.locator('#creatorChallenge')).to_be_hidden()
        expect(link).to_be_visible()
        capture(page, 'remix')

        check(page.evaluate('walletReads === 0'), 'Draft tried to access the wallet')
        press(link)
        expect(page).to_have_url(base + 'launch.html')
        expect(page.locator('#summary')).to_be_visible()
        expect(page.locator('#title')).to_have_text(game['title'])
        expect(page.locator('#go')).to_be_enabled()
        expect(page.locator('#go')).to_have_text('Connect Psy Wallet')
        capture(page, 'launch')
    print(device, 'verified 100 → 200 → tie, altered link rejected, remix ready for review', flush=True)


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
    expect.set_options(timeout=18000)
    with TemporaryDirectory() as home, sync_playwright() as pw:
        browser = _launch(pw, home)
        try:
            for touch in (False, True):
                exercise(browser, base, output, touch)
        finally:
            browser.close()
