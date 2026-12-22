"""Offline Chromium + compiled Moon Browser VM. No wallet, network or dist required.

With the same PILOT_COMPANION_VM as test_contract.py, installed JS dependencies
and Python Playwright, run python3 -B moon-browser/test_browser.py -v.
"""
import json
import os
from pathlib import Path
import re
import shutil
import struct
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright

import test_contract as contract

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
from play_game import _launch

ORIGIN = 'https://moon.invalid'
CID, OWNER = contract.CID, contract.OWNER
PLAYS = ('LRLLRLRRLLRR', 'LRLLLRRRLLRR')
WORDS = [10856025, 10856793]


def build(work):
    # Use the VM's local CID only in this private copy. Keep release code,
    # installed dependencies and any existing dist untouched.
    web = work / 'web'
    web.mkdir()
    shutil.copytree(ROOT/'src', work/'src')
    script = work/'src/moon-browser.js'
    body, count = re.subn(r'export const BROWSER_CID = \d+', f'export const BROWSER_CID = {CID}', script.read_text())
    assert count == 1
    script.write_text(body)
    shutil.copy(ROOT/'index.html', web)
    sheets = ('style', 'circuit', 'passport', 'flight', 'season', 'rank-rewards', 'weekly', 'share-card')
    (web/'style.css').write_bytes(b'\n'.join((ROOT/(name+'.css')).read_bytes() for name in sheets))
    (web/'assets').mkdir()
    for name in ('psy-wordmark.svg', '66.png', 'ghost.png', 'psychonaut.png', 'sky-flight.jpg', 'rush-flight.jpg'):
        shutil.copy(ROOT/'assets'/name, web/'assets')
    (work/'assets').mkdir()
    shutil.copy(ROOT/'assets/psy-wordmark.svg', work/'assets')
    for name, package, file in [
        ('archivo', '@fontsource-variable/archivo','archivo-latin-standard-italic'),
        ('space','@fontsource-variable/space-grotesk','space-grotesk-latin-wght-normal'),
        ('mono','@fontsource/ibm-plex-mono','ibm-plex-mono-latin-500-normal'),
    ]:
        shutil.copy(ROOT/'node_modules'/package/'files'/(file+'.woff2'), web/'assets'/(name+'.woff2'))
    subprocess.run([ROOT/'node_modules/.bin/esbuild', 'src/main.js', '--bundle', '--target=es2022',
                    '--format=iife','--minify','--loader:.svg=text','--outfile=web/sky-relay.js'],
                   cwd=work, check=True, env=dict(PATH=os.environ['PATH'], HOME=str(work), NODE_PATH=str(ROOT/'node_modules')))
    return web


def fixture():
    # A synthetic registration proof with one account and the actual compiled code.
    script = """
        import {calculateMerkleRoot,twoToOneHex} from './src/poseidon.js'
        const owner=Number(process.argv[1])
        const index=parseInt(owner.toString(2).padStart(21,'0').split('').reverse().join(''),2)
        const key={fingerprint:'1'.repeat(64),public_key_param:'2'.repeat(64)}
        const value=twoToOneHex(key.fingerprint,key.public_key_param).slice(2)
        const siblings=Array(32).fill('0'.repeat(64))
        const root=calculateMerkleRoot(index,value,siblings)
        console.log(JSON.stringify({key,proof:{value,index,siblings,root}}))
    """
    data = json.loads(subprocess.check_output(['node','--input-type=module','-e',script,str(OWNER)], cwd=ROOT))
    blob = (ROOT/'moon-browser/build/contract_code.bin').read_bytes()
    height, count = struct.unpack_from('<HQ', blob)
    methods, offset = [], 10
    for _ in range(count):
        method, inputs, outputs, vm, size = struct.unpack_from('<IIIIQ', blob, offset)
        offset += 24
        methods.append(dict(method_id=method, num_inputs=inputs, num_outputs=outputs,
                            vm_type=vm, code=list(blob[offset:offset+size])))
        offset += size
    data['code'] = dict(state_tree_height=height, functions=methods)
    return data


class Simulation:
    def __init__(self, web):
        self.web = web.resolve()
        self.data = fixture()
        self.vm = contract.MoonBrowser()
        self.vm.setUp()
        self.cp = contract.CP
        self.calls = []
        self.errors = []
        self.accounts = 0

    def leaf(self, slot):
        return ''.join(f'{n:016x}' for n in reversed(self.vm.read(OWNER,4*slot)))

    def wallet(self, method, args):
        if method == 'connect':
            self.accounts += 1
            return ['offline-account']
        self.calls.append([method, *args])
        assert args[:2] == ['offline-account', CID]
        self.cp += 1
        if method == 'psy_authorizeMoon':
            assert args[2:] == [0]
            assert self.vm.grant(cp=self.cp) == [1,OWNER,OWNER,1,self.cp+360]
        else:
            assert method == 'psy_settleMoon' and args[2:] == [1,*WORDS]
            result = self.vm.settle(*args[3:], cp=self.cp)
            assert result[:4] == [3,OWNER,OWNER,1]
        return {'success': True}

    def rpc(self, method, params):
        proof = self.data['proof']
        if method == 'psy_get_latest_checkpoint_id':
            return self.cp
        if method == 'psy_check_user_id_in_realm':
            return True
        if method == 'psy_get_contract_code_definition' and params == [self.cp,CID]:
            return self.data['code']
        if method == 'psy_get_user_leaf_data' and params == [self.cp, OWNER]:
            return dict(user_id=OWNER, public_key=proof['value'])
        if method == 'psy_get_public_key_for_user_id' and params == [OWNER]:
            return self.data['key']
        if method == 'psy_get_checkpoint_global_state_roots' and params == [self.cp]:
            return dict(user_registration_tree_root=proof['root'])
        if method == 'psy_get_user_registration_tree_merkle_proof' and params == [self.cp,proof['index']]:
            return proof
        if method == 'psy_get_user_contract_state_tree_leaf_hash' and params[:3] == [self.cp,OWNER,CID]:
            return self.leaf(params[3])
        return None

    def route(self, route):
        # No request is ever forwarded, including read-only requests.
        req = route.request
        url = urlsplit(req.url)
        if req.method == 'GET' and req.url.startswith(ORIGIN+'/'):
            path = (self.web/(url.path.lstrip('/') or 'index.html')).resolve()
            if path.is_relative_to(self.web) and path.is_file():
                return route.fulfill(path=path)
            return route.fulfill(status=404)
        if req.method == 'POST' and url.hostname in {x+'-stg.psy-protocol.xyz' for x in ['coordinator','realm0','realm1']}:
            body = req.post_data_json
            value = self.rpc(body['method'],body['params'])
            if body['method'] == 'psy_check_user_id_in_realm':
                value = url.hostname.startswith('realm0-')
            return route.fulfill(json=dict(jsonrpc='2.0',id=body['id'],result=value),
                                 headers={'Access-Control-Allow-Origin': ORIGIN})
        return route.abort()

    def page(self, browser, *, delay=0):
        context = browser.new_context(viewport={'width':1360,'height':900}, service_workers='block', locale='en-US')
        context.route('**/*', self.route)
        page = context.new_page()
        page.set_default_timeout(8500)
        page.on('pageerror', lambda error:self.errors.append(str(error)))
        page.expose_function('simulateWallet', self.wallet)
        page.add_init_script("""
            Object.defineProperty(navigator,'clipboard',{value:{writeText:async s=>window.copied=s}})
            window.psy={
              requestAccounts:()=>simulateWallet('connect',[]),
              accounts:async()=>['offline-account'],
              request:async({method,params})=>{
                if(method==='psy_getWalletBuildInfo')return {mode:'staging',version:'0.4.50.1'}
                if(method==='psy_getNetworkConfig')return {coordinator_configs:[{rpc_url:['https://coordinator-stg.psy-protocol.xyz']}]}
                if(method==='psy_getUserId')return OWNER_ID
                if(!['psy_authorizeMoon','psy_settleMoon'].includes(method))throw Error('Unexpected wallet request')
                if(DELAY_MS)await new Promise(resolve=>setTimeout(resolve,DELAY_MS))
                return simulateWallet(method,params)
              }
            }
        """.replace('OWNER_ID',str(OWNER)).replace('DELAY_MS',str(delay)))
        page.goto(ORIGIN+'/#moon-mirror')
        expect(page.locator('#mpConnect')).to_be_visible()
        return page


def fast_play(page, choices):
    page.evaluate("""choices=>{
      const now=performance.now, start=now.call(performance)
      let elapsed=0
      performance.now=()=>start+elapsed
      try{
        document.querySelector('.mmStart').click()
        Array.from(choices).forEach((side,i)=>{
          elapsed=i<4?2500*i:i<8?10000+2000*(i-4):18000+1500*(i-8)
          document.querySelector('#mm'+side).click()
        })
        elapsed=24000
        document.querySelector('#mmL').click()
      }finally{performance.now=now}
    }""",choices)


class BrowserTest(unittest.TestCase):
    def test_single_approval_and_verified_automatic_settlement(self):
        with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw, patch.object(contract,'ROOT',Path(tmp)):
            browser = _launch(pw,tmp)
            try:
                sim = Simulation(build(Path(tmp)))
                page = sim.page(browser)
                self.assertEqual(sim.accounts,0)
                page.locator('#mpConnect').click()
                page.locator('#mpAuthorize').click()
                start = page.locator('.mmStart')
                expect(start).to_have_text('Play for win 1 of 2')
                fast_play(page, PLAYS[0])
                fast_play(page, 'LLLLLLLLLLLL')
                expect(start).to_have_text('Play for win 2 of 2')
                self.assertEqual(len(sim.calls),1)
                fast_play(page, PLAYS[1])
                expect(page.locator('#mpReceipt')).to_contain_text(f'Owner {OWNER} · 2680 points')
                token = page.locator('#mpToken').input_value()
                self.assertEqual(token.removeprefix('0x'),sim.leaf(3))
                self.assertEqual(sim.vm.read(OWNER,4,8),[OWNER,1,sim.cp,2680,*WORDS,1500,1180])
                sim.vm.settle(*WORDS,cp=sim.cp+1,reject='already minted')
                page.locator('#mpCopyLink').click()
                self.assertEqual(page.evaluate('window.copied'),ORIGIN+f'/#moon-mirror?browser={OWNER}')
                page.goto(page.evaluate('window.copied'))
                page.reload()
                expect(page.locator('#mpNft')).to_be_visible()
                expect(page.locator('#mpScores')).to_have_text(f'1500 + 1180 · Verified at checkpoint {sim.cp}')
                self.assertEqual(page.locator('#mpToken').input_value(),token)
                self.assertEqual(sim.accounts,1)
                self.assertEqual(sim.calls, [['psy_authorizeMoon','offline-account',CID,0],
                                             ['psy_settleMoon','offline-account',CID,1,*WORDS]])
                self.assertEqual(sim.errors,[])
            finally:
                browser.close()


if __name__=='__main__':
    unittest.main()
