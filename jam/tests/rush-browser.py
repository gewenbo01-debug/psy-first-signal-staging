"""Test Daily Rush, ghost sharing and Track Studio in a running build.

Run python3 -B tests/rush-browser.py [--mobile] [--url https://…/].
Requires Playwright for Python, Chromium or Chrome, and Node.js. The two
profiles have separate storage. No wallet, test clock or RPC fixture is used.
"""
import argparse
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]
LANES = ('Left', 'Center', 'Right')


def capture(page, output, name):
    expect(page.locator('vite-error-overlay, nextjs-portal, #webpack-dev-server-client-overlay')).to_have_count(0)
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), name + ' overflows'
    page.screenshot(path=output / f'{name}.png')


def shared(page, selector):
    field = page.locator(selector)
    expect(field).to_have_value(re.compile(r'^https?://[^#]+#rush=.+$'))
    link = field.input_value()
    parts = urlsplit(link)
    assert parts[:2] == urlsplit(page.url)[:2], 'Share link changed origin'
    # Recompute the published result from the link outside the browser.
    result = subprocess.run(
        ['node', '--input-type=module', '-e', """
          import {decode, score} from './src/rush.js'
          const {course, moves} = decode(process.argv[1])
          console.log(JSON.stringify({course, stats: moves && score(course, moves)}))
        """, '#' + parts.fragment], cwd=ROOT, text=True, capture_output=True, check=True)
    return link, json.loads(result.stdout)


def fly(page, mobile, output):
    get = page.locator
    get('#rushStart').click()
    expect(get('#hud')).to_be_visible()
    lane = 1
    targets = []
    for i in range(1, 17):
        ring = f'Ring {i:02}'
        expect(get('#nextRing')).to_have_text(ring)
        target = LANES.index(get('#direction').text_content().strip())
        targets.append(target)
        while lane != target:
            step = 1 if target > lane else -1
            if mobile:
                get('#right' if step > 0 else '#left').tap()
            else:
                page.keyboard.press('ArrowRight' if step > 0 else 'ArrowLeft')
            lane += step
        if i == 3:
            capture(page, output, 'flight')
        # Watch the actual HUD rather than sleeping for the expected beat.
        # If a busy renderer skips a window, never spend the next ring's boost.
        ready = page.wait_for_function("""ring => {
          if (document.getElementById('nextRing').textContent !== ring ||
              document.getElementById('hud').hidden) return 'passed'
          const boost = document.getElementById('boost')
          return boost.dataset.window === 'gold' && !boost.disabled && 'ready'
        }""", arg=ring).json_value()
        if ready == 'ready':
            if mobile:
                get('#boost').tap()
            else:
                page.keyboard.press('Space')
        print(ring, LANES[lane], ready, flush=True)
    expect(get('#rushResult')).to_be_visible()
    expect(get('#rushStats')).to_have_text(re.compile(r'\S'))
    points = int(get('#rushPoints').text_content().replace(',', '').strip())
    capture(page, output, 'result')
    get('#challenge').click()
    link, replay = shared(page, '#rushURL')
    stats = replay['stats']
    assert replay['course']['day'] and replay['course']['lanes'] == targets
    assert stats['points'] == points and stats['perfect'] >= 1 and stats['hits'] >= 14, stats
    print('Replay verified', stats, flush=True)
    return link, targets, points


def check_renderer(context, url):
    """Race navigation against the flight download in a separate tab."""
    page = context.new_page()
    downloads = []
    page.route('**/assets/flight.js*', lambda route: downloads.append(route))
    page.add_init_script("""{
        const raf = requestAnimationFrame, cancel = cancelAnimationFrame, pending = new Set()
        window.requestAnimationFrame = fn => {
            const id = raf(t => { pending.delete(id); fn(t) })
            pending.add(id)
            return id
        }
        window.cancelAnimationFrame = id => { pending.delete(id); cancel(id) }
        window.stats = () => [pending.size, window.worlds || 0]
        window.paint = () => new Promise(resolve => raf(() => raf(() => resolve(stats()))))
    }""")
    page.goto(url + '#games')
    assert page.evaluate('paint()') == [0, 0] and not downloads
    # A progress update from another tab must not rebuild unchanged cards or steal focus.
    assert page.evaluate("""() => {
        const pulse = document.querySelector('#catalog [data-game="pulse"]')
        pulse.focus()
        window.dispatchEvent(new StorageEvent('storage', {key:'psy-arcade:best:v1:pulse'}))
        return document.activeElement === pulse
    }""")
    with page.expect_request('**/assets/flight.js*'):
        assert page.evaluate("""() => {
            for (let i = 0; i < 10; i++) document.getElementById('hangar').click()
            return stats()
        }""") == [1, 0]
    page.locator('#games').click()
    assert len(downloads) == 1
    downloads[0].fulfill(content_type='application/javascript', body="""
        document.currentScript.createWorld = () => { window.worlds = (window.worlds || 0) + 1; return () => {} }
    """)
    assert page.evaluate('paint()') == [0, 0]
    page.locator('#hangar').click()
    assert page.evaluate('paint()') == [1, 1]
    for hidden in (True, False):
        assert page.evaluate("""value => {
            Object.defineProperty(document, 'hidden', {value, configurable: true})
            document.dispatchEvent(new Event('visibilitychange'))
            return stats()
        }""", hidden) == [int(not hidden), 1]
    page.locator('#sea').dispatch_event('webglcontextlost')
    assert page.evaluate('paint()') == [0, 1]
    page.close()


def exercise(pilot, friend, args, output):
    pilot.goto(args.url)
    expect(pilot).to_have_title(re.compile('Sky Relay|Psy Arcade'))
    expect(pilot.locator('#rush')).to_be_visible()
    capture(pilot, output, 'home')
    pilot.locator('#rush').click()
    expect(pilot.locator('#rushLobby')).to_be_visible()
    capture(pilot, output, 'lobby')
    link, lanes, points = fly(pilot, args.mobile, output)

    viewer = friend.new_page()
    viewer.goto(link)
    expect(viewer.locator('#rushStart')).to_be_visible()
    expect(viewer.locator('#ghostInfo')).to_be_visible()
    assert str(points) in viewer.locator('#ghostInfo').inner_text().replace(',', '')
    capture(viewer, output, 'ghost')
    viewer.close()

    pilot.bring_to_front()
    get = pilot.locator
    get('#remixTrack').click()
    expect(get('#studioPanel')).to_be_visible()
    cells = get('#studioGrid button')
    expect(cells).to_have_count(16)
    cells.first.click()
    get('#saveTrack').click()
    # Deliberately change another ring. A restored draft must retain just the
    # first edit, and the shared layout below must match the restored draft.
    cells.nth(1).click()
    get('#loadTrack').click()
    get('#copyTrack').click()
    track, layout = shared(pilot, '#trackURL')
    assert layout['stats'] is None and layout['course']['day'] is None
    edited = layout['course']['lanes']
    assert edited[0] != lanes[0] and edited[1:] == lanes[1:]
    capture(pilot, output, 'studio')
    get('#testTrack').click()
    expect(get('#hud')).to_be_visible()
    expect(get('#direction')).to_have_text(LANES[edited[0]])
    get('#pauseBtn').click()
    get('#quit').click()
    expect(get('#hud')).to_be_hidden()

    # Open each fragment as a new navigation, just as a recipient would.
    visitor = friend.new_page()
    visitor.goto(track)
    expect(visitor.locator('#rushLobby')).to_be_visible()
    visitor.locator('#rushStart').click()
    expect(visitor.locator('#hud')).to_be_visible()
    expect(visitor.locator('#direction')).to_have_text(LANES[edited[0]])
    visitor.close()

    invalid = friend.new_page()
    invalid.goto(link[:-1] + ('0' if link[-1] != '0' else '1'))
    expect(invalid.locator('#badRush')).to_be_visible()
    expect(invalid.locator('#hud')).to_be_hidden()
    capture(invalid, output, 'invalid')
    invalid.locator('#badRush [data-rush]').click()
    expect(invalid.locator('#rushLobby')).to_be_visible()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://localhost:4173/')
    parser.add_argument('--mobile', action='store_true')
    args = parser.parse_args()
    url = urlsplit(args.url)
    if not url.hostname or url.fragment or not (url.scheme == 'https' or
            (url.scheme == 'http' and url.hostname in {'localhost', '127.0.0.1', '::1'})):
        parser.error('--url must be a local HTTP server or HTTPS deployment without a fragment')

    output = Path(tempfile.mkdtemp(prefix='sky-relay-rush-'))
    print('Evidence directory', output, flush=True)
    errors = []
    with sync_playwright() as pw:
        flags = ['--enable-unsafe-swiftshader', '--disable-background-networking', '--disable-extensions']
        if sys.platform == 'darwin':
            flags.extend(['--enable-gpu', '--use-angle=metal'])
        browser = pw.chromium.launch(
            channel=None if Path(pw.chromium.executable_path).is_file() else 'chrome',
            headless=True, args=flags)

        def profile():
            context = browser.new_context(
                viewport={'width': 390, 'height': 844} if args.mobile else {'width': 1280, 'height': 800},
                is_mobile=args.mobile, has_touch=args.mobile, service_workers='block')
            context.set_default_timeout(20000)
            context.on('weberror', lambda event: errors.append(str(event.error)))
            context.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
            return context

        pilot, friend = profile(), profile()
        try:
            check_renderer(pilot, args.url)
            exercise(pilot.new_page(), friend, args, output)
            assert not errors, errors
        except Exception:
            print('Browser errors', errors, flush=True)
            for i, page in enumerate(pilot.pages + friend.pages):
                page.screenshot(path=output / f'failure-{i}.png')
            raise
        finally:
            friend.close()
            pilot.close()
            browser.close()
    print('PASS · Rush flight, gold boosts, shared ghost, remix, custom flight and invalid link.')


if __name__ == '__main__':
    main()
