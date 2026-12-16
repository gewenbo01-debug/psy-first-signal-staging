"""Play a generated Psy Arcade entry in isolated Chrome profiles, without a wallet.

Use play(base_url, game_dict, output_dir, listed=True) or run
python3 -B scripts/play_game.py http://localhost:4173/ path/to/game.json --output /tmp/play
"""
import argparse
import base64
import json
import os
from pathlib import Path
import re
import sys
import tempfile
import time

from playwright.sync_api import Error, TimeoutError, expect, sync_playwright


PUBLIC = 'https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/'


def _require(condition, reason):
    if not condition:
        raise RuntimeError(reason)


def _loss(rules):
    """Keep the cheapest prefix per state. Timeouts are not playable buttons."""
    paths = {rules['start']: (0, [])}
    for _ in range(rules['turns']):
        updated = {}
        for state, (points, path) in paths.items():
            for action in range(1, rules['actions'] + 1):
                dest, gain = rules['table'][state][action]
                candidate = (points + gain, path + [action])
                if dest not in updated or candidate < updated[dest]:
                    updated[dest] = candidate
        paths = updated
    points, choices = min(paths.values())
    _require(points < rules['target'], 'Every playable path wins. Include a losing path.')
    return choices


def _launch(pw, home):
    # Never inherit a CLI signer, cloud tokens, proxy credentials or a user profile.
    env = dict(HOME=home, PATH=os.defpath, LANG='en_US.UTF-8')
    args = ['--disable-extensions', '--disable-background-networking']
    if sys.platform == 'darwin':
        args.append('--use-angle=metal')
    options = dict(headless=True, env=env, args=args, chromium_sandbox=True)
    try:
        return pw.chromium.launch(channel='chrome', **options)
    except Error as exc:
        print(f'Chrome launch failed ({str(exc).splitlines()[0]}). Trying Chromium.',
              file=sys.stderr, flush=True)
        return pw.chromium.launch(**options)


def _scene(page):
    scene = page.locator('#creatorScene')
    expect(scene).to_be_visible()
    expect(scene).to_have_attribute('sandbox', 'allow-scripts')
    expect(scene).to_have_css('pointer-events', 'none')
    frame = scene.element_handle().content_frame()
    _require(frame, 'Missing scene frame')
    frame.wait_for_function("""() => location.href === 'about:srcdoc' &&
        origin === 'null' && document.readyState === 'complete' && !!document.body""")
    # Observe only the documented host messages, independent of scene markup.
    frame.evaluate("""() => addEventListener('message', e => {
        if (e.source === parent && e.data?.type === 'psy:state') window.__qaState = e.data
    })""")
    return frame


def _painted(page, path=None):
    # Check the actual captured pixels. A host border or gradient alone is
    # insufficient. No assumptions about Canvas, SVG or HTML inside the frame.
    scene = page.locator('#creatorScene')
    scene.scroll_into_view_if_needed()
    for delay in (450, 200, 350):
        # Let the move animate and the cross-origin compositor catch up.
        page.wait_for_timeout(delay)
        box = scene.bounding_box()
        png = page.screenshot(scale='css')
        painted = page.evaluate("""async ({encoded, x, y, width, height}) => {
            const bytes = Uint8Array.from(atob(encoded), c => c.charCodeAt(0))
            const img = await createImageBitmap(new Blob([bytes], {type:'image/png'}))
            const w = Math.floor(width)-32, h = Math.floor(height)-32
            if (w < 150 || h < 50) return false
            const ctx = new OffscreenCanvas(w, h).getContext('2d')
            ctx.drawImage(img, -Math.round(x)-16, -Math.round(y)-16)
            const p = ctx.getImageData(0, 0, w, h).data
            let edges = 0
            for (let i = 4; i < p.length; i += 4) {
                if (i % (w*4) === 0) continue
                const diff = Math.abs(p[i]-p[i-4])+Math.abs(p[i+1]-p[i-3])+Math.abs(p[i+2]-p[i-2])
                if (diff > 24 && ++edges >= 12) return true
            }
            return false
        }""", dict(encoded=base64.b64encode(png).decode('ascii'), **box))
        if painted:
            if path:
                path.write_bytes(png)
            return
    raise RuntimeError('Scene appears blank or too small')


def _exercise(page, url, game, output, listed, mobile, loss):
    get = page.locator

    def press(el):
        if mobile:
            el.tap()
        else:
            el.click()

    entry = url + '#' + game['id']
    shelf = url + '#games'
    card = get('[data-game="' + game['id'] + '"]')
    rules = game['rules']
    via_shelf = listed and mobile
    page.goto(shelf if via_shelf else entry, wait_until='load', timeout=45000)
    expect(page).to_have_title(re.compile('Psy Arcade|Sky Relay'))
    if via_shelf:
        card.wait_for(state='visible', timeout=17000)
        expect(card).to_contain_text(game['title'])
        press(card)
    player = get('#creatorPlayer')
    # A direct link can require two sequential reads (catalog and entry).
    player.wait_for(state='visible', timeout=33000 if url == PUBLIC else 10000)
    expect(page).to_have_url(entry)
    expect(player).to_have_attribute('data-phase', 'intro')
    expect(get('#miniGame')).not_to_contain_text('Loading ' + game['title'] + '…')
    expect(get('#creatorTitle')).to_have_text(game['title'])
    expect(get('#creatorGoal')).to_have_text(str(rules['target']))
    expect(get('#creatorStart')).to_have_text('Start')
    expect(get('#creatorSettle')).to_be_hidden()
    frame = _scene(page)
    page.evaluate('document.fonts.ready')

    def layout():
        expect(get('vite-error-overlay, nextjs-portal, #webpack-dev-server-client-overlay')).to_have_count(0)
        _require(player.evaluate("""p => document.documentElement.scrollWidth <= innerWidth + 1 &&
            p.scrollWidth <= p.clientWidth + 1 && p.getBoundingClientRect().left >= -1 &&
            p.getBoundingClientRect().right <= innerWidth + 1"""), 'Player overflows the viewport')

    def snapshot(turn, points, state, last):
        phase = 'done' if turn == rules['turns'] else 'playing'
        expect(player).to_have_attribute('data-phase', phase)
        expect(get('#creatorTurn')).to_have_text(str(turn))
        expect(get('#creatorScore')).to_have_text(str(points))
        frame.wait_for_function("""s => Object.entries(s).every(([k,v]) =>
            window.__qaState?.[k] === v)""", arg=dict(phase=phase, turn=turn,
            state=state, last=last, points=points, turns=rules['turns'],
            target=rules['target'], won=phase == 'done' and points >= rules['target']))

    def begin():
        press(get('#creatorStart'))
        snapshot(0, 0, rules['start'], None)
        expect(get('#creatorResult')).to_be_hidden()
        expect(get('#creatorSettle')).to_be_hidden()
        expect(get('#creatorControls [data-choice]')).to_have_count(rules['actions'])
        for i, label in enumerate(game['buttons'], 1):
            pad = get(f'#creatorControls [data-choice="{i}"]')
            expect(pad).to_be_visible()
            expect(pad).to_be_enabled()
            expect(pad).to_contain_text(label)
        layout()

    def run(choices, winning, best=0):
        begin()
        state = rules['start']
        points = packed = 0
        for i, action in enumerate(choices):
            press(get(f'#creatorControls [data-choice="{action}"]'))
            state, gain = rules['table'][state][action]
            points += gain
            packed |= action << (2 * i)
            snapshot(i + 1, points, state, action)
            if winning and i == 0:
                _painted(page, output / 'mobile.png' if mobile and output else None)
        _require((points >= rules['target']) == winning, 'Incorrect fixture outcome')
        result = get('#creatorResult')
        expect(result).to_be_visible()
        expected = dict(moves=packed, points=points, state=state, win=str(winning).lower())
        for key, value in expected.items():
            expect(result).to_have_attribute('data-' + key, str(value))
        expect(get('#creatorBest')).to_have_text(str(max(best, points)))
        expect(get('#creatorStart')).to_have_text('Play again')
        expect(get('#creatorStatus[data-error]')).to_have_count(0)
        if listed:
            expect(get('#creatorSettle')).to_be_visible()
            expect(get('#creatorSettle')).to_be_enabled()
            expect(get('#creatorProof')).to_be_visible()
        layout()
        if winning and not mobile:
            _painted(page, output / 'desktop.png' if output else None)
        # Return the real browser receipt, independently checked against the inputs.
        return int(result.get_attribute('data-moves')), points

    layout()
    moves, high = run(game['solution'], True)
    run(loss, False, high)
    # Exercise missing and declined wallets only on the local isolated copy.
    # A real wallet must never be present, including on the public smoke test.
    if listed and mobile and url != PUBLIC:
        _require(page.evaluate('window.__qaWalletReads === 0'), 'Unexpected wallet access')
        press(get('#creatorSettle'))
        expect(get('#creatorStatus')).to_contain_text('Install Psy Wallet')
        page.evaluate('''() => {
            window.__qaWalletReads = 0
            window.__qaDenied = 0
            window.__qaWallet = {
                request: () => { throw Error('Unexpected wallet method') },
                requestAccounts: async () => { window.__qaDenied++; return [] }
            }
        }''')
        press(get('#creatorSettle'))
        expect(get('#creatorStatus')).to_contain_text('Wallet connection declined')
        expect(get('#creatorSettle')).to_be_enabled()
        _require(page.evaluate('window.__qaDenied === 1 && window.__qaWalletReads === 1'),
                 'Duplicate wallet request')
        page.evaluate('window.__qaWalletReads = 0')
    begin()
    press(get('#creatorBack'))
    expect(page).to_have_url(shelf)
    expect(get('#creatorPlayer, #creatorScene')).to_have_count(0)
    expect(get('#gameShelf')).to_be_visible()
    if listed:
        press(get('#categories').get_by_role('button', name='Finished', exact=True))
        expect(card).to_contain_text(f'Best {high}')
    _require(page.evaluate('window.__qaWalletReads === 0'), 'Unexpected wallet access')
    return moves


def _profile(browser, url, game, output, listed, mobile, loss):
    for attempt in range(1, 4):
        errors, network = [], []
        # The opaque frame already forbids service workers. Playwright's worker
        # shim itself reads navigator.serviceWorker in that frame and throws.
        context = browser.new_context(is_mobile=mobile, has_touch=mobile,
            viewport=dict(width=390, height=844) if mobile else dict(width=1366, height=850))
        context.set_default_timeout(10000)

        def guard(route):
            req = route.request
            if req.method in ('GET', 'HEAD') and req.url.startswith(url):
                return route.continue_()
            errors.append('Unexpected request: ' + req.method + ' ' + req.url.split('?')[0])
            route.abort()

        try:
            context.route('**/*', guard)
            page = context.new_page()
            page.add_init_script("""if (window === top) {
                window.__qaWalletReads = 0
                Object.defineProperty(window, 'psy', {get() { window.__qaWalletReads++; return window.__qaWallet }})
            }""")
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
            page.on('response', lambda r: network.append(f'HTTP {r.status} {r.url}') if r.status >= 400 else None)
            page.on('requestfailed', lambda req: network.append(req.failure or 'Request failed'))
            moves = _exercise(page, url, game, output, listed, mobile, loss)
            _require(not errors and not network, 'Browser errors: ' + '; '.join(errors + network))
            return moves
        except Exception as exc:
            transient = network or isinstance(exc, TimeoutError) or 'net::ERR_' in str(exc)
            if url != PUBLIC or attempt == 3 or not transient:
                if errors or network:
                    print('Browser diagnostics:', errors, network, file=sys.stderr)
                raise
            print(f'Pages read attempt {attempt} failed: {network or exc}', file=sys.stderr, flush=True)
        finally:
            context.close()
        time.sleep(2 ** attempt)


def play(url, game, output=None, listed=False):
    """Verify independent desktop and touch rounds. Return the winning packed moves."""
    url = url.rstrip('/') + '/'
    _require(url == PUBLIC or re.fullmatch(r'http://(?:localhost|127\.0\.0\.1):\d{1,5}/(?:jam/)?', url),
             'Expected a local arcade or the Psy Arcade Pages URL')
    _require(re.fullmatch(r'[a-z][a-z0-9]*(?:-[a-z0-9]+)*', game['id']), 'Invalid game ID')
    rules = game['rules']
    _require(2 <= rules['turns'] <= 15 and 2 <= rules['actions'] <= 3 and
             len(game['solution']) == rules['turns'] and
             all(type(a) is int and 1 <= a <= rules['actions'] for a in game['solution']),
             'Invalid rules or solution')
    loss = _loss(rules)
    if output is not None:
        output = Path(output)
        output.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as home, sync_playwright() as pw:
        browser = _launch(pw, home)
        try:
            desktop = _profile(browser, url, game, output, listed, False, loss)
            mobile = _profile(browser, url, game, output, listed, True, loss)
            _require(desktop == mobile, 'Desktop and phone reported different winning moves')
            return desktop
        finally:
            browser.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('url')
    parser.add_argument('game', type=Path)
    parser.add_argument('--output', type=Path)
    parser.add_argument('--listed', action='store_true')
    args = parser.parse_args()
    print(play(args.url, json.loads(args.game.read_text(encoding='utf8')), args.output, args.listed))
