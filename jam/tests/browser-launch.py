"""Browser-only acceptance checks. Build with npm run build before running.

Serve a small public allowlist with an unsigned fake provider and local
Staging responses. No extension, signer or public network is needed.
"""
import base64
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
from subprocess import check_output
from threading import Thread
from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
GAME = ROOT / 'examples/starweave'
SOURCE = {'game': json.loads((GAME/'game.json').read_bytes()), 'html': (GAME/'scene.html').read_text()}
DATA = json.dumps(SOURCE, ensure_ascii=False).encode()
FRAGMENT = '#game=' + base64.urlsafe_b64encode(DATA).decode().rstrip('=')
NEXT = json.dumps({**SOURCE,'game':{**SOURCE['game'],'title':'Second Launch'}}).encode()
SECOND = '#game=' + base64.urlsafe_b64encode(NEXT).decode().rstrip('=')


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
    if (method === 'psy_getUserId') return window.userId || 42
    if (method === 'psy_getNetworkConfig') return {
      coordinator_configs:[{rpc_url:'https://coordinator-stg.psy-protocol.xyz'}]
    }
    if (method !== 'psy_deployContract') throw Error('Unexpected method')
    actions.push(params[1][0].name)
    onProgress('proving')
    return new Promise((_, reject) => {
      window.decline = () => reject({code:4001})
      window.interrupt = () => reject(new Error('Connection lost'))
    })
  }
}
"""


def simulate_staging(page):
    """Build the indexed package independently, then replay read-only RPC data locally."""
    fixture = check_output(['node', '--input-type=module', '-e', """
      import {readFileSync} from 'node:fs'
      import {prepareRelease} from './src/browser-release.js'
      import {encodeCircuit} from './src/arcade-cbor.js'
      const {entry,artifact}=await prepareRelease(JSON.parse(readFileSync(0, 'utf8')))
      const code=Array.from(encodeCircuit(artifact.circuit_definitions[0]))
      process.stdout.write(JSON.stringify({entry,code}))
    """], cwd=ROOT, input=NEXT)
    page.evaluate("""({entry,code})=>{
      const hash='ab'.repeat(32)
      const tx={content_hash:hash,tx_type:'DeployContract',owner_user_id:42,status:'included',
        included_checkpoint_id:10,result:{contract_id:81}}
      const row={contract_id:81,deployer:42,checkpoint_id:10,metadata:{psy_arcade_v2:entry}}
      let included=false
      window.psy.sendTransaction=async(address,tx)=>{
        actions.push([address,Number(tx.contract_id),tx.method_name,tx.inputs.map(Number)])
        included=true
        return {transaction_hash:'cd'.repeat(32)}
      }
      window.fetch=async(url,options)=>{
        if(url.endsWith('/transaction/hash/'+hash))return Response.json({success:true,data:tx})
        if(url.endsWith('/get/contract/info?contract_id=81'))return Response.json({success:true,data:row})
        const {method,params}=JSON.parse(options.body)
        let result
        if(method==='psy_get_latest_checkpoint_id')result=included?21:16
        else if(method==='psy_check_user_id_in_realm')result=params[0]===42
        else if(method==='psy_get_contract_code_definition')
          result={state_tree_height:3,functions:[{method_id:397247112,num_inputs:2,num_outputs:0,vm_type:1,code}]}
        else if(method==='psy_get_user_contract_state_tree_leaf_hash'){
          const [cp,uid,cid,i]=params
          if(uid!==42||cid!==81||![0,1].includes(i))throw Error('Unexpected user or slot')
          const slots=included&&cp>=20?[1,2393,2,13,13,1,17,1]:Array(8).fill(0)
          result=slots.slice(i*4,i*4+4).reverse().map(n=>n.toString(16).padStart(16,'0')).join('')
        }else throw Error('Unexpected method '+method)
        return Response.json({result})
      }
    }""", json.loads(fixture))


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
        expect(page.locator('#score')).to_contain_text('Example win')
        expect(page.locator('#moves')).to_be_visible()
        expect(page.locator('#moves')).to_contain_text('2393')
        # Same-tab links are same-document navigations. A failed import
        # must not silently leave the previous package ready to sign.
        def change(fragment):
            page.evaluate('hash=>{location.hash=hash}', fragment)
            expect(page).to_have_url(url+'launch.html')
        change(SECOND)
        expect(page.locator('#title')).to_have_text('Second Launch')
        expect(go).to_have_text('Connect Psy Wallet')
        change('#game=%%%')
        expect(page.locator('#status')).to_contain_text('Invalid launch link')
        expect(page.locator('#summary')).to_be_hidden()
        assert page.locator('#source').get_attribute('href') is None
        expect(go).to_be_disabled()
        page.reload()
        expect(go).to_be_disabled()
        change(FRAGMENT)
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
        change(SECOND)
        expect(page.locator('#title')).to_have_text('Starweave')
        expect(page.locator('#separate')).to_have_attribute('href','launch.html'+SECOND)
        expect(page.locator('#separate')).to_have_attribute('rel','noopener noreferrer')
        expect(go).to_be_disabled()
        change('#wrong')
        expect(page.locator('#switchMessage')).to_contain_text('Invalid new link')
        expect(page.locator('#title')).to_have_text('Starweave')
        page.evaluate('decline()')
        expect(go).to_have_text('Deploy in Psy Wallet')
        expect(page.locator('#status')).to_contain_text('Cancelled')
        assert page.evaluate('actions') == ['connect', 'settle_game']
        change(SECOND)
        expect(page.locator('#title')).to_have_text('Second Launch')
        expect(go).to_have_text('Connect Psy Wallet')
        go.click()
        expect(go).to_have_text('Deploy in Psy Wallet')
        go.click()
        expect(page.locator('#status')).to_contain_text('Generating a proof')
        page.evaluate('interrupt()')
        expect(go).to_have_text('Check Staging')
        change(FRAGMENT)
        expect(page.locator('#title')).to_have_text('Second Launch')
        page.reload()
        expect(page.locator('#account')).to_contain_text('Reconnect Staging user 42')
        assert page.evaluate('actions') == []
        change(FRAGMENT)
        expect(page.locator('#title')).to_have_text('Second Launch')
        page.evaluate('window.userId=55')
        go.click()
        expect(page.locator('#status')).to_contain_text('Select Staging user 42')
        page.evaluate('window.userId=42')
        go.click()
        expect(go).to_have_text('Check Staging')
        expect(page.locator('#hash')).to_be_visible()
        assert page.evaluate('actions') == ['connect','connect']
        simulate_staging(page)
        page.locator('#hash').fill('ab'*32)
        page.locator('#recover').click()
        expect(go).to_have_text('Settle in Psy Wallet')
        expect(page.locator('#status')).to_contain_text('example replay')
        badge = "JSON.parse(localStorage.getItem('psy-arcade:passport:v1:release:81'))"
        assert page.evaluate(badge) is None
        change(FRAGMENT)
        expect(page.locator('#title')).to_have_text('Second Launch')
        go.click()
        expect(page.locator('#finish')).to_be_visible()
        expect(page.locator('#draft')).to_be_hidden()
        expect(page.locator('#status')).to_contain_text('example win verified')
        assert page.evaluate('actions') == ['connect','connect',['demo',81,'settle_game',[0,2393]]]
        assert page.evaluate(badge) == {'uid':42,'title':'Second Launch'}
        expect(page.locator('#play')).to_have_attribute('href','./#community-81')
        expect(page.locator('#copyChallenge')).to_be_visible()
        change(FRAGMENT)
        expect(page.locator('#title')).to_have_text('Starweave')
        expect(page.locator('#finish')).to_be_hidden()
        assert page.locator('#download').get_attribute('href') is None
        assert not errors, errors
        print('Verified import, rejection, recovery, simulated settlement and creator progress at', width)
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
