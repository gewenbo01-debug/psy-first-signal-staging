"""Browser-only acceptance checks. Build with npm run build before running.

Serve a small public allowlist with an unsigned fake provider. No RPC,
extension, signer or outgoing request is needed for these rejection paths.
"""
import base64
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
from threading import Thread
from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
GAME = ROOT / 'examples/starweave'
SOURCE = {'game': json.loads((GAME/'game.json').read_bytes()), 'html': (GAME/'scene.html').read_text()}
DATA = json.dumps(SOURCE, ensure_ascii=False).encode()
FRAGMENT = '#game=' + base64.urlsafe_b64encode(DATA).decode().rstrip('=')


class Files(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

    def do_GET(self):
        if self.path.split('?')[0] in ('/launch.js', '/launch.css', '/launch.html', '/assets/archivo.woff2',
                         '/assets/space.woff2', '/assets/mono.woff2', '/assets/psy-wordmark.svg',
                         '/assets/psychonaut.png'):
            return super().do_GET()
        self.send_error(404)


PROVIDER = """
window.actions = []
window.psy = {
  requestAccounts: async () => { actions.push('connect'); return ['demo'] },
  accounts: async () => ['demo'],
  request: async ({method, params, onProgress}) => {
    if (method === 'psy_getUserId') return 42
    if (method === 'psy_getNetworkConfig') return {
      coordinator_configs:[{rpc_url:'https://coordinator-stg.psy-protocol.xyz'}]
    }
    if (method !== 'psy_deployContract') throw Error('Unexpected method')
    actions.push(params[1][0].name)
    onProgress('proving')
    return new Promise((_, reject) => window.decline = () => reject({code:4001}))
  }
}
"""


def exercise(browser, url, width):
    context = browser.new_context(viewport={'width': width, 'height': 850})
    try:
        errors = []
        def guard(route):
            if route.request.url.startswith(url) and route.request.method == 'GET':
                return route.continue_()
            errors.append('unexpected request')
            route.abort()
        context.route('**/*', guard)
        page = context.new_page()
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('console', lambda msg: errors.append(msg.text) if msg.type=='error' else None)
        page.goto(url+'launch.html')
        go = page.locator('#go')
        expect(go).to_be_disabled()
        dt = page.evaluate_handle('''s=>{
          const d=new DataTransfer()
          d.items.add(new File([s],"game.psy.json",{type:"application/json"}))
          return d
        }''', DATA.decode())
        page.locator('#package').dispatch_event('drop', {'dataTransfer': dt})
        expect(go).to_be_enabled()
        go.click()
        expect(page.locator('#status')).to_contain_text('Install Psy Wallet')
        page.locator('#file').set_input_files({'name':'invalid.json','mimeType':'application/json',
            'buffer':json.dumps({**SOURCE, 'contract_id':1}).encode()})
        expect(page.locator('#status')).to_contain_text('Select a game')
        expect(go).to_be_disabled()
        page.add_init_script(PROVIDER)
        page.goto(url+'launch.html?new=1'+FRAGMENT)
        expect(page).to_have_url(url+'launch.html')
        expect(page.locator('#title')).to_have_text('Starweave')
        page.reload()
        expect(go).to_be_enabled()
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth && !document.querySelector("iframe")')
        assert page.evaluate('actions') == []
        go.click()
        expect(go).to_have_text('Deploy in Psy Wallet')
        assert page.evaluate('actions') == ['connect']
        go.click()
        expect(page.locator('#status')).to_contain_text('Generating a proof')
        expect(go).to_be_disabled()
        expect(go).to_contain_text('Deployment · 0:')
        page.evaluate('decline()')
        expect(go).to_have_text('Deploy in Psy Wallet')
        expect(page.locator('#status')).to_contain_text('Cancelled')
        assert page.evaluate('actions') == ['connect', 'settle_game']
        assert not errors, errors
        print('Verified package import, reload and cancelled launch at', width)
    finally:
        context.close()


if __name__ == '__main__':
    files = partial(Files, directory=str(ROOT/'dist'))
    with ThreadingHTTPServer(('127.0.0.1',0), files) as server, sync_playwright() as pw:
        url = 'http://127.0.0.1:%d/' % server.server_port
        Thread(target=server.serve_forever, daemon=True).start()
        from sys import path
        path.insert(0, str(ROOT/'scripts'))
        from play_game import _launch
        from tempfile import TemporaryDirectory
        with TemporaryDirectory() as home:
            browser = _launch(pw, home)
            try:
                for width in (1366,390,320):
                    exercise(browser, url, width)
            finally:
                browser.close()
                server.shutdown()
