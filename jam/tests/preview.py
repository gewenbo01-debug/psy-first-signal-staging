"""Offline regression for the handoff between an agent, another browser and the Staging launcher.
Run after npm run build with python3 -B tests/preview.py. No extension or chain access.
"""
import base64
import gzip
import hashlib
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
import sys
from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT/'scripts'))
from play_game import _launch

EXAMPLE = ROOT/'examples/lantern-reef'
GAME = json.loads((EXAMPLE/'game.json').read_text(encoding='utf8'))
SOURCE = json.dumps(dict(game=GAME,html=(EXAMPLE/'scene.html').read_text(encoding='utf8'))).encode()
HASH = '#v1.' + base64.urlsafe_b64encode(gzip.compress(SOURCE, mtime=0)).decode().rstrip('=')
PUBLIC = 'https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/preview.html'

class Files(SimpleHTTPRequestHandler):
    def log_message(self,*_):
        pass

def exercise(browser, base, width):
    errors=[]
    def guard(route):
        r=route.request
        if r.method=='GET' and r.url.startswith(base):
            return route.continue_()
        errors.append('Unexpected network request '+r.method)
        route.abort()

    def profile():
        page=browser.new_page(viewport={'width':width,'height':860},has_touch=width<650,is_mobile=width<650)
        page.context.route('**/*',guard)
        page.context.add_init_script("""Object.defineProperty(window, 'psy', {configurable:true,get(){window.walletRead=true}})""")
        def monitor(p):
            p.on('pageerror',lambda e:errors.append(str(e)[:180]))
            p.on('console',lambda m:errors.append(m.text[:180]) if m.type=='error' else None)
        monitor(page)
        page.context.on('page',monitor)
        return page

    def healthy(page):
        assert not page.evaluate('window.walletRead || innerWidth<document.documentElement.scrollWidth')
        assert not page.locator('vite-error-overlay,nextjs-portal,#webpack-dev-server-client-overlay').count()
        assert not errors, errors

    def loaded(page):
        expect(page.locator('#creatorTitle')).to_have_text('Lantern Reef')
        expect(page.locator('#creatorScene')).to_have_attribute('sandbox','allow-scripts')
        expect(page.locator('.cpStaging')).to_be_hidden()
        expect(page.frame_locator('#creatorScene').locator('#hint')).to_contain_text('Dive')
        assert not page.evaluate('localStorage.length')
        healthy(page)

    a=profile()
    a.goto(base+'preview.html'+HASH)
    loaded(a)
    for choices,won in [([1]*GAME['rules']['turns'],'false'),(GAME['solution'],'true')]:
        a.locator('#creatorStart').click()
        for action in choices:
            a.locator('[data-choice="%d"]'%action).click()
        expect(a.locator('#creatorResult')).to_have_attribute('data-win',won)
    assert not a.evaluate('localStorage.length')
    a.evaluate('''Object.defineProperty(navigator,"clipboard",{value:{writeText:async value=>{window.shared=value}}})''')
    a.locator('#share').click()
    expect(a.locator('#shareStatus')).to_contain_text('copied')
    shared=a.evaluate('window.shared')
    assert shared==PUBLIC+HASH
    a.context.close()
    b=profile()
    # Exercise the same fragment with the local build, without public network access.
    b.goto(base+'preview.html'+shared[len(PUBLIC):])
    loaded(b)
    with b.expect_popup() as view:
        b.locator('#launch').click()
    launch=view.value
    expect(launch.locator('#title')).to_have_text(GAME['title'])
    expect(launch.locator('#callPlan')).to_have_text('settle_game(0, 152981)')
    expect(launch.locator('#go')).to_have_text('Connect Psy Wallet')
    assert launch.url==base+'launch.html'
    assert launch.evaluate('window.opener===null')
    # Even the old #game= handoff now offers a playable link before connecting.
    expect(launch.locator('#shareDraft')).to_be_enabled()
    launch.evaluate('''Object.defineProperty(navigator,"clipboard",{configurable:true,
        value:{writeText:async value=>{window.shared=value}}})''')
    launch.locator('#shareDraft').click()
    expect(launch.locator('#draftStatus')).to_contain_text('copied')
    draft=launch.evaluate('window.shared')
    assert draft.startswith(PUBLIC+'#v1.') and 'launch.html' not in draft
    assert launch.locator('#testLink').get_attribute('href')=='preview.html'+draft[len(PUBLIC):]
    with launch.expect_popup() as tab:
        launch.locator('#testLink').click()
    loaded(tab.value)
    assert tab.value.evaluate('window.opener===null')
    tab.value.close()
    launch.evaluate('''Object.defineProperty(navigator,"clipboard",{value:undefined})''')
    launch.locator('#shareDraft').click()
    expect(launch.locator('#draftUrl')).to_be_visible()
    assert launch.locator('#draftUrl').input_value()==draft
    launch.locator('#summary summary').click()
    with launch.expect_download() as saved:
        launch.locator('#artifact').click()
    assert saved.value.suggested_filename=='compilation_artifact.json'
    artifact=saved.value.path().read_bytes()
    assert hashlib.sha256(artifact).hexdigest()==launch.locator('#artifactHash').inner_text()
    assert json.loads(artifact)['abi']['contract']['methods'][0]['name']=='settle_game'
    launch.evaluate("location.hash='#game=bad'")
    expect(launch.locator('#draft')).to_be_hidden()
    assert not launch.locator('#draftUrl').input_value()
    assert not launch.locator('#testLink').get_attribute('href')
    expect(launch.locator('#shareDraft')).to_be_disabled()
    healthy(launch)
    launch.close()
    b.evaluate("location.hash='#v1.truncated'")
    expect(b.locator('#status')).to_contain_text('invalid preview')
    assert b.locator('#creatorScene').count()==0 and not b.locator('#launch').get_attribute('href')
    b.locator('#file').set_input_files([EXAMPLE/'scene.html',EXAMPLE/'game.json'])
    loaded(b)
    assert b.url==base+'preview.html'
    b.locator('#file').set_input_files(dict(name='game.psy.json',mimeType='application/json',
        buffer=SOURCE[:-1]+b',"proof":{"uid":77}}'))
    expect(b.locator('#status')).to_contain_text('Could not read')
    expect(b.locator('#launch')).to_be_hidden()
    b.locator('#file').set_input_files(dict(name='game.psy.json',mimeType='application/json',buffer=SOURCE))
    loaded(b)
    b.context.close()
    print(width,'passed link, loss, win, clean profile, contract review, invalid input and both file formats')

if __name__=='__main__':
    handler=partial(Files,directory=str(ROOT/'dist'))
    with ThreadingHTTPServer(('127.0.0.1',0),handler) as server,sync_playwright() as pw,TemporaryDirectory() as home:
        Thread(target=server.serve_forever,daemon=True).start()
        browser=_launch(pw,home)
        try:
            for width in (1366,390,320):
                exercise(browser,'http://127.0.0.1:%d/'%server.server_port,width)
        finally:
            browser.close()
            server.shutdown()
