"""Offline SD Key session checks. Run npm run build, then python3 tests/aster-browser.py.

A temporary browser uses the real UI and wallet adapter with fake provider
responses. Every HTTP request is answered locally. There are no real accounts.
"""
import json
from pathlib import Path
from subprocess import check_output
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
SITE = "http://127.0.0.1:41807/"
URL = SITE + "aster.html"
BUNDLE = r"""
import {build} from 'esbuild'
import {readFileSync} from 'node:fs'
import {assetToken,assetMetadata} from './src/game-assets.js'
import {hashOutToHex,twoToOneHex,calculateMerkleRoot} from './src/poseidon.js'
import {encodeCircuit} from './src/arcade-cbor.js'

const json=path=>JSON.parse(readFileSync('aster-sd/'+path))
const plan=json('plan.json')
const contract=json('build/compilation_artifact.json')
const code={state_tree_height:4,functions:contract.circuit_definitions.map(fn=>({
  method_id:fn.method_id,num_inputs:fn.circuit_inputs.length,num_outputs:0,vm_type:1,code:[...encodeCircuit(fn)]}))}
const hash=row=>hashOutToHex(row.map(BigInt)).slice(2)
const zero=hash([0,0,0,0])
const data={code,key:{},proof:{},realm:{},methodHash:plan.codeSha256.settle_moon_pass,
  rows:[hash([1,1048576,1370,1010]),hash([524288,1,1019,62]),hash([38245,38501,30,32]),
    hash(assetToken(321,524288)),hash(assetMetadata(plan.metadataSha256))]}
// The two accounts occupy registration paths 2 and 1, in different realms.
for(const [uid,index] of [[524288,2],[1048576,1]]){
  const key=data.key[uid]={fingerprint:hash([1111,uid,2222,3333]),public_key_param:hash([8181,uid,8833,841])}
  const value=twoToOneHex(key.fingerprint,key.public_key_param).slice(2)
  data.realm[uid]={user_id:uid,public_key:value}
  data.proof[index]={value,siblings:Array(32).fill(zero),index}
}
for(const [index,other] of [[1,2],[2,1]]){
  const proof=data.proof[index],sibling=data.proof[other]
  proof.siblings[1]=calculateMerkleRoot(other,sibling.value,[zero]).slice(2)
  proof.root=calculateMerkleRoot(index,proof.value,proof.siblings).slice(2)
}
if(data.proof[1].root!==data.proof[2].root)throw Error('Inconsistent test registration')
const bundle=await build({entryPoints:['src/aster-ui.js'],platform:'browser',target:'es2022',format:'iife',
  bundle:true,write:false,minify:true,loader:{'.html':'text'},plugins:[{name:'fixture',setup(api){
    api.onLoad({filter:/aster-sd\/deployment\.json$/},()=>({
      contents:JSON.stringify({cid:321,creator:524288,deployCp:1000}),loader:'json'
    }))
  }}]})
console.log(JSON.stringify({...data,script:bundle.outputFiles[0].text}))
"""

PROVIDER = """
if(top===self&&location.search){window.state='mint'}else if(top===self){
  window.state='none'
  window.psy={
    requestAccounts:async()=>['qa-addr'],accounts:async()=>['qa-addr'],
    request:async({method,params})=>{
      if(method==='psy_getNetworkConfig')return {coordinator_configs:[{rpc_url:['https://coordinator-stg.psy-protocol.xyz']}]}
      if(method==='psy_getWalletBuildInfo')return {mode:'staging',capabilities:window.mode==='old'?{}:{sessions:'sd-key/1'}}
      if(method==='psy_getUserId')return 524288
      if(method==='psy_requestSession'){
        window.grantArgs=params
        if(window.mode==='reject')throw Error('User rejected')
        window.state='grant'
        return {sessionId:'fixture-handle',delegate:1048576,expiresAt:Date.now()+900000,fingerprint:'FINGERPRINT'}
      }
      if(method==='psy_executeSession'){
        window.execArgs=params
        window.execCount=(window.execCount||0)+1
        if(window.mode==='timeout')throw Error('Response interrupted')
        window.state='mint'
        return {submitted:true}
      }
      throw Error('Unexpected method '+method)
    }
  }
}
"""


def check(browser, data, width, height):
    touch = width < 600
    ctx = browser.new_context(viewport=dict(width=width, height=height), has_touch=touch,
                              is_mobile=touch)
    p = ctx.new_page()
    p.set_default_timeout(12000)
    errors = []
    p.on('pageerror', lambda error: errors.append(str(error)))
    p.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
    p.add_init_script(PROVIDER.replace('FINGERPRINT', data['key']['1048576']['fingerprint']))

    def handle(route):
        req = route.request
        if req.url.startswith(SITE):
            name = req.url.split('?')[0][len(SITE):]
            if name == 'aster.js':
                return route.fulfill(content_type='text/javascript', body=data['script'])
            if name in ('aster.html', 'aster.css'):
                return route.fulfill(path=ROOT/name)
            if name in ('assets/ghost.png', 'assets/psy-wordmark.svg', 'assets/space.woff2',
                        'assets/archivo.woff2', 'assets/mono.woff2'):
                return route.fulfill(path=ROOT/'dist'/name)
            raise AssertionError(name)
        body = req.post_data_json
        args, method = body['params'], body['method']
        if method == 'psy_get_latest_checkpoint_id':
            value = 1020
        elif method == 'psy_check_user_id_in_realm':
            value = req.url.startswith(f'https://realm{args[0] // 1048576}-')
        elif method == 'psy_get_user_contract_state_tree_leaf_hash':
            state, i = p.evaluate('window.state'), args[-1]
            assert args == [1020, 1048576 if i else 524288, 321, i]
            value = data['rows'][i] if state == 'mint' or (state == 'grant' and i == 0) else '0'*64
        elif method == 'psy_get_user_leaf_data':
            value = data['realm'][str(args[1])]
        elif method == 'psy_get_contract_code_definition':
            value = data['code']
        elif method == 'psy_get_public_key_for_user_id':
            value = data['key'][str(args[0])]
        elif method == 'psy_get_user_registration_tree_merkle_proof':
            value = data['proof'][str(args[-1])]
        elif method == 'psy_get_checkpoint_global_state_roots':
            value = {'user_registration_tree_root': data['proof']['1']['root']}
        else:
            raise AssertionError(method)
        route.fulfill(json={'jsonrpc': '2.0', 'id': 1, 'result': value}, headers={'access-control-allow-origin': '*'})

    p.route('**/*', handle)

    def click(name):
        (p.tap if touch else p.click)('#' + name)

    def play(moves):
        click('start')
        for move in moves:
            click('move' + move)

    p.goto(URL)
    expect(p.locator('#connect')).to_be_visible()
    play('11212112')
    assert p.inner_text('#score') == '32'
    assert p.frames[1].locator('#hint').inner_text() == 'Aster made it home!'
    assert not p.evaluate('!!window.execArgs')
    click('connect')
    expect(p.locator('#authorize')).to_be_visible()
    p.evaluate("window.mode='old'")
    click('authorize')
    expect(p.locator('#status')).to_contain_text('Update Psy Wallet')
    assert not p.evaluate('!!window.grantArgs')
    p.evaluate("window.mode='reject'")
    click('authorize')
    expect(p.locator('#status')).to_contain_text('Cancelled')
    p.evaluate("window.mode='approve'")
    click('authorize')
    expect(p.locator('#start')).to_contain_text('win 1')
    assert p.evaluate('window.grantArgs') == ['qa-addr', dict(contractId=321, expectedNonce=0,
        method='settle_moon_pass', methodId=3969826962, methodHash=data['methodHash'],
        inputMax=[65535, 65535], ttlSeconds=900)]
    play('11211112')
    expect(p.locator('#start')).to_contain_text('win 2')
    assert not p.evaluate('!!window.execArgs')
    play('11111111')
    expect(p.locator('#start')).to_contain_text('win 2')
    if width == 320:
        p.evaluate("window.mode='timeout'")
    play('11212112')
    if width == 320:
        expect(p.locator('#status')).to_contain_text('Do not submit')
        assert p.evaluate('window.execCount') == 1
        assert 'fixture-handle' not in p.evaluate('JSON.stringify(localStorage)')
        p.evaluate("window.state='mint'")
        click('check')
    expect(p.locator('#receipt')).to_be_visible()
    assert p.evaluate('window.execCount') == 1
    assert p.evaluate('window.execArgs') == ['fixture-handle', [38245, 38501]]
    assert p.input_value('#token') == '0x' + data['rows'][3]
    p.goto(URL + '?owner=524288')
    assert p.evaluate("typeof window.psy") == "undefined"
    expect(p.locator('#receipt')).to_be_visible()
    assert p.is_hidden('#connect') and p.is_hidden('#authorize')
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    p.goto(URL + '?owner=1&owner=2')
    assert p.is_hidden('#connect') and p.is_hidden('#authorize')
    assert not errors, errors
    print('Verified offline game, session, automatic settlement and receipt at', width)
    ctx.close()


if __name__ == '__main__':
    fixture = json.loads(check_output(['node', '--input-type=module', '-e', BUNDLE], cwd=ROOT))
    from sys import path
    from tempfile import TemporaryDirectory
    path.insert(0, str(ROOT/'scripts'))
    from play_game import _launch
    with TemporaryDirectory() as home, sync_playwright() as pw:
        browser = _launch(pw, home)
        for size in [(1280, 820), (390, 844), (320, 680)]:
            check(browser, fixture, *size)
        browser.close()
