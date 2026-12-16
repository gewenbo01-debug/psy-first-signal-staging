"""Run python3 tests/duo-browser.py [--mobile] [--url https://…/] against a running build.

Requires Playwright for Python, Chromium or Chrome, and Node.js. Two isolated
browser contexts exchange signed links without a wallet or shared storage.
"""
import argparse
import base64
import json
from pathlib import Path
import re
import subprocess
import tempfile
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]
AZURE_BAY = 18065


def fly(page, start, mobile):
    expect(page.locator('#hud')).to_be_visible(timeout=15000)
    lane = 1
    for i in range(start, start + 4):
        expect(page.locator('#nextRing')).to_have_text(f'Ring {i + 1:02}', timeout=35000)
        target = (AZURE_BAY >> (2 * i)) & 3
        direction = ['Left', 'Center', 'Right'][target]
        expect(page.locator('#direction')).to_have_text(direction)
        while lane != target:
            step = 1 if target > lane else -1
            if mobile:
                page.locator('#right' if step > 0 else '#left').tap()
            else:
                page.keyboard.press('ArrowRight' if step > 0 else 'ArrowLeft')
            lane += step
        print(f'Ring {i + 1} · {direction}', flush=True)


def packet(page, previous=None):
    field = page.locator('#packet')
    expect(field).to_be_visible()
    if previous:
        expect(field).not_to_have_value(previous)
    expect(field).to_have_value(re.compile(r'^https?://[^#]+#relay=[A-Za-z0-9_-]+$'))
    link = field.input_value()
    assert urlsplit(link)[:2] == urlsplit(page.url)[:2], 'Relay changed origin'
    return link


def decode(link):
    encoded = urlsplit(link).fragment.removeprefix('relay=')
    return json.loads(base64.urlsafe_b64decode(encoded + '=' * (-len(encoded) % 4)))


def tamper(link, field, gate_index):
    # Keep the envelope and lane legal so that a signature check must reject it.
    data = decode(link)
    shift = 2 * gate_index
    lane = (data[field] >> shift) & 3
    data[field] += ((lane + 1) % 3 - lane) << shift
    raw = json.dumps(data, separators=(',', ':')).encode()
    altered = base64.urlsafe_b64encode(raw).decode().rstrip('=')
    return urlsplit(link)._replace(fragment='relay=' + altered).geturl()


def expect_signed(page):
    expect(page.locator('#duoTitle')).to_have_text('Flight co-signed')
    expect(page.locator('#duoScore')).to_have_text('8 / 8')


def exercise(captain, wing_context, args, output):
    captain.goto(args.url)
    expect(captain.locator('#routeName')).to_contain_text('Azure Bay')
    captain.locator('#duo').click()
    captain.locator('#lead').click()
    fly(captain, 0, args.mobile)
    captain.locator('#pass').click(timeout=35000)
    handoff = packet(captain)
    captain.screenshot(path=output / 'handoff.png')

    # Use a new tab for each import. Changing just the fragment of an existing
    # URL would not exercise the page's initial load path.
    invalid = wing_context.new_page()
    invalid.goto(tamper(handoff, 'firstMoves', 0))
    expect(invalid.locator('#duoTitle')).to_have_text('Invalid relay')
    expect(invalid.locator('#join')).to_be_hidden()
    expect(invalid.locator('#hud')).to_be_hidden()
    invalid.close()

    wing = wing_context.new_page()
    wing.goto(handoff)
    wing.locator('#join').click()
    fly(wing, 4, args.mobile)
    wing.locator('#signWing').click(timeout=35000)
    response = packet(wing, handoff)
    code = wing.locator('#matchCode')
    expect(code).to_be_visible()
    expect(code).to_have_text(re.compile(r'\S'))
    short_code = code.inner_text().strip()
    assert 4 <= len(short_code) <= 32, 'Expected a short comparison code'
    wing.screenshot(path=output / 'wing.png')

    captain.bring_to_front()
    incoming = captain.locator('#incoming')
    notice = captain.locator('#duoNotice')
    before = notice.text_content()
    incoming.fill(tamper(response, 'moves', 4))
    captain.locator('#readPacket').click()
    expect(notice).to_be_visible()
    expect(notice).not_to_have_text(before)
    expect(notice).to_have_text(re.compile(r'\S'))
    expect(captain.locator('#signCaptain:visible:enabled')).to_have_count(0)

    incoming.fill(response)
    captain.locator('#readPacket').click()
    expect(captain.locator('#matchCode')).to_be_visible()
    expect(captain.locator('#matchCode')).to_have_text(short_code)
    captain.locator('#signCaptain').click()
    expect_signed(captain)
    signed = packet(captain, handoff)
    assert signed != response
    captain.screenshot(path=output / 'co-signed.png')

    with captain.expect_download() as download:
        captain.locator('#duoExport').click()
    file = output / 'duo.json'
    download.value.save_as(file)
    replay = json.loads(file.read_text())
    assert replay == decode(signed)
    assert replay['handoff'] == decode(handoff)
    assert replay['moves'] == AZURE_BAY
    assert replay['handoff']['context']['cid'] == replay['handoff']['context']['uid'] == 0
    assert replay['handoff']['captain']['key'] != replay['wing']['key']
    subprocess.run(['node', 'scripts/verify-duo.mjs', str(file)], cwd=ROOT, check=True)

    viewer = wing_context.new_page()
    viewer.goto(signed)
    expect_signed(viewer)
    viewer.screenshot(path=output / 'import.png')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://localhost:4173/')
    parser.add_argument('--mobile', action='store_true')
    args = parser.parse_args()
    url = urlsplit(args.url)
    if not url.hostname or not (url.scheme == 'https' or
            (url.scheme == 'http' and url.hostname in {'localhost', '127.0.0.1', '::1'})):
        parser.error('--url must be a local HTTP server or an HTTPS deployment')
    output = Path(tempfile.mkdtemp(prefix='sky-relay-duo-'))
    print('Evidence directory', output, flush=True)
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            channel=None if Path(pw.chromium.executable_path).is_file() else 'chrome',
            headless=True, args=['--enable-unsafe-swiftshader', '--disable-background-networking',
                                 '--disable-extensions'])
        def device():
            context = browser.new_context(
                viewport={'width': 390, 'height': 844} if args.mobile else {'width': 1280, 'height': 800},
                is_mobile=args.mobile, has_touch=args.mobile, service_workers='block')
            context.set_default_timeout(15000)
            context.on('weberror', lambda error: errors.append(str(error.error)))
            return context

        captain, wing = device(), device()
        try:
            exercise(captain.new_page(), wing, args, output)
            assert not errors, errors
        except Exception:
            print('Browser errors', errors, flush=True)
            for i, page in enumerate(captain.pages + wing.pages):
                page.screenshot(path=output / f'failure-{i}.png')
            raise
        finally:
            wing.close()
            captain.close()
    print('PASS · Two pilots, 8/8 rings, both tampering checks, signed export and import.')


if __name__ == '__main__':
    main()
