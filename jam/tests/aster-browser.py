"""Offline SD Key session checks. Run npm run build, then python3 tests/aster-browser.py.

A temporary browser uses the real UI and wallet adapter with fake provider
responses. Every HTTP request is answered locally. There are no real accounts.
Set ASTER_QA_DIR to save offline screenshots of each background operation.
"""
import json
import os
from pathlib import Path
import re
from subprocess import check_output
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
# Intercept both origins locally. Only the official path may use the legacy handoff.
SITE = "https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/"
LOOPBACK = "http://127.0.0.1:41807/"
URL = SITE + "aster.html"
BUNDLE = r"""
import {build} from 'esbuild'
import {readFileSync} from 'node:fs'
import {assetToken,assetMetadata} from './src/game-assets.js'
import {hashOutToHex,twoToOneHex,calculateMerkleRoot} from './src/poseidon.js'
import {encodeCircuit} from './src/arcade-cbor.js'
import {compileDelegated} from './aster-sd/compiler.js'

const json=path=>JSON.parse(readFileSync('aster-sd/'+path))
const plan=json('plan.json')
const contract=json('build/compilation_artifact.json')
const code={state_tree_height:4,functions:contract.circuit_definitions.map(fn=>({
  method_id:fn.method_id,num_inputs:fn.circuit_inputs.length,num_outputs:0,vm_type:1,code:[...encodeCircuit(fn)]}))}
const hash=row=>hashOutToHex(row.map(BigInt)).slice(2)
const zero=hash([0,0,0,0])
const data={code,key:{},proof:{},realm:{},methodHash:plan.codeSha256.settle_moon_pass,
  rows:[hash([1,1048576,1370,1010]),hash([524288,1,1019,62]),hash([38245,38501,30,32]),
    hash(assetToken(1665,524288)),hash(assetMetadata(plan.metadataSha256))]}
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
      contents:JSON.stringify({cid:1665,creator:524288,deployCp:1000,fingerprint:data.key[1048576].fingerprint}),loader:'json'
    }))
    api.onLoad({filter:/src\/hosted-registry\.js$/},()=>({contents:
      `export const hostedReleaseIds=Object.freeze([1665]); export function reviewedHostedRelease(cid){return cid===1665?${JSON.stringify({deployCp:1000,fingerprint:data.key[1048576].fingerprint,methodHash:plan.codeSha256.settle_moon_pass,metadata:hashOutToHex(assetMetadata(plan.metadataSha256))})}:null;}`,
      loader:'js'}))
  }}]})
const game=JSON.parse(readFileSync('examples/moon-mirror/game.json')),html=readFileSync('examples/moon-mirror/scene.html','utf8')
const moon=await compileDelegated(game,html)
const arcade={
  release:{game,html,deployCp:1000,cid:9001,fingerprint:data.key[1048576].fingerprint},
  methodHash:moon.methods[2].hash,
  code:{state_tree_height:4,functions:moon.artifact.circuit_definitions.map(fn=>({
    method_id:fn.method_id,num_inputs:fn.circuit_inputs.length,num_outputs:0,vm_type:1,code:[...encodeCircuit(fn)]}))},
  rows:[data.rows[0],hash([524288,1,1019,21]),hash([10856025,10856038,12,9]),
    hash(assetToken(9001,524288)),hash(assetMetadata(moon.metadataHash))]
}
console.log(JSON.stringify({...data,arcade,script:bundle.outputFiles[0].text}))
"""

PROVIDER = """
if(top===self&&new URLSearchParams(location.search).has('owner')){window.state='mint'}else if(top===self){
  window.state='none'
  window.grantCount=window.execCount=0
  window.selected='qa-addr'
  const gate=name=>new Promise((resolve,reject)=>{
    window[name]={resolve,reject:(message='User rejected')=>reject(Error(message))}
    document.documentElement.dataset.qaPending=name
  }).finally(()=>{delete document.documentElement.dataset.qaPending})
  window.psy={
    requestAccounts:async()=>[window.selected],accounts:async()=>[window.selected],
    request:async({method,params})=>{
      if(method==='psy_getNetworkConfig')return {coordinator_configs:[{rpc_url:['https://coordinator-stg.psy-protocol.xyz']}]}
      if(method==='psy_getWalletBuildInfo')return {mode:'staging',capabilities:window.mode==='old'?{}:
        {sessions:'sd-key/1',backgroundSettlement:window.background,arcadeSettlement:window.arcade,arcadeRelay:window.relay,arcadeHosted:window.hosted}}
      if(method==='psy_getUserId')return 524288
      if(method==='psy_requestSession'){
        window.grantCount++
        window.grantArgs=params
        if(window.mode==='reject')throw Error('User rejected')
        if(window.mode==='delayed')await gate('grantReply')
        if(params[1].background)return {background:params[1].background,sessionId:'fixture-handle',expiresAt:Date.now()+900000,
          ...window.consentOverride}
        if(!window.staleRead)window.state='grant'
        return {sessionId:'fixture-handle',delegate:1048576,expiresAt:Date.now()+900000,fingerprint:'FINGERPRINT'}
      }
      if(method==='psy_executeSession'){
        window.execArgs=params
        window.execCount++
        if(window.mode==='timeout')throw Error('Response interrupted')
        if(window.mode==='delayed')await gate('settleReply')
        if(window.grantArgs[1].background)
          return {accepted:true,background:window.grantArgs[1].background,owner:524288,nonce:1,...window.ackOverride}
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
    errors = []
    release = None

    def handle(route):
        req = route.request
        if req.url.startswith((SITE, LOOPBACK)):
            base = SITE if req.url.startswith(SITE) else LOOPBACK
            name = req.url.split('?')[0][len(base):]
            if name == 'arcade-release.json':
                assert release
                return route.fulfill(json=release)
            if name == 'aster.js':
                return route.fulfill(content_type='text/javascript', body=data['script'])
            if name in ('aster.html', 'aster.css'):
                return route.fulfill(path=ROOT/name)
            if name in ('assets/ghost.png', 'assets/psy-wordmark.svg', 'assets/space.woff2',
                        'assets/archivo.woff2', 'assets/mono.woff2'):
                return route.fulfill(path=ROOT/'dist'/name)
            raise AssertionError(name)
        chain = data['arcade'] if release else data
        body = req.post_data_json
        args, method = body['params'], body['method']
        if method == 'psy_get_latest_checkpoint_id':
            value = 1020
        elif method == 'psy_check_user_id_in_realm':
            value = req.url.startswith(f'https://realm{args[0] // 1048576}-')
        elif method == 'psy_get_user_contract_state_tree_leaf_hash':
            state, i = p.evaluate('window.state'), args[-1]
            assert args == [1020, 1048576 if i else 524288, 9001 if release else 1665, i]
            value = chain['rows'][i] if state == 'mint' or (state == 'grant' and i == 0) else '0'*64
            if state == 'revoked' and i == 0:
                value = ''.join(f'{word:016x}' for word in [1010, 0, 1048576, 1])
        elif method == 'psy_get_user_leaf_data':
            value = data['realm'][str(args[1])]
        elif method == 'psy_get_contract_code_definition':
            value = chain['code']
        elif method == 'psy_get_public_key_for_user_id':
            value = data['key'][str(args[0])]
        elif method == 'psy_get_user_registration_tree_merkle_proof':
            value = data['proof'][str(args[-1])]
        elif method == 'psy_get_checkpoint_global_state_roots':
            value = {'user_registration_tree_root': data['proof']['1']['root']}
        else:
            raise AssertionError(method)
        route.fulfill(json={'jsonrpc': '2.0', 'id': 1, 'result': value}, headers={'access-control-allow-origin': '*'})

    def open_tab():
        page = ctx.new_page()
        page.set_default_timeout(12000)
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('console', lambda msg: errors.append(msg.text) if msg.type in ('error', 'warning') else None)
        page.add_init_script(PROVIDER.replace('FINGERPRINT', data['key']['1048576']['fingerprint']))
        return page

    ctx.route('**/*', handle)
    p = open_tab()

    def click(name):
        (p.tap if touch else p.click)('#' + name)

    def choose(moves):
        for move in moves:
            click('move' + move)

    def play(moves):
        click('start')
        choose(moves)

    def capture(stage):
        expect(p).to_have_url(URL)
        expect(p).to_have_title('Aster’s Return · Psy Arcade')
        expect(p.locator('.stage')).to_be_visible()
        expect(p.locator('vite-error-overlay, nextjs-portal')).to_have_count(0)
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'), (stage, width)
        assert not errors, errors
        if output := os.environ.get('ASTER_QA_DIR'):
            folder = Path(output)
            folder.mkdir(parents=True, exist_ok=True)
            p.screenshot(path=folder / f'{stage}-{width}.png', full_page=True)

    def start_delayed_session(background=False):
        p.goto(URL)
        click('connect')
        expect(p.locator('#authorize')).to_be_enabled()
        if background:
            p.evaluate("window.background='aster-v1'")
        p.evaluate("window.mode='delayed'")
        click('authorize')
        expect(p.locator('html')).to_have_attribute('data-qa-pending', 'grantReply')
        expect(p.locator('#start')).to_contain_text('win 1')
        expect(p.locator('#start')).to_be_enabled()
        assert p.evaluate('[window.state, window.grantCount, window.execCount]') == ['none', 1, 0]
        if background:
            assert p.evaluate("window.grantArgs[1].background") == 'aster-v1'
            assert not p.evaluate("localStorage.getItem('psy-aster:staging:1665:524288')")

    def two_wins():
        play('11211112')
        expect(p.locator('#start')).to_contain_text('win 2')
        play('11212112')
        scores()
        expect(p.locator('#receipt')).to_be_hidden()
        assert p.evaluate('[window.state, window.execCount]') == ['none', 0]

    def scores():
        expect(p.locator('#first strong')).to_have_text('30 pts')
        expect(p.locator('#second strong')).to_have_text('32 pts')

    def submitted_once():
        assert p.evaluate('[window.grantCount, window.execCount]') == [1, 1]
        assert p.evaluate('window.execArgs') == ['fixture-handle', [38245, 38501]]
        assert 'fixture-handle' not in p.evaluate('JSON.stringify([localStorage, sessionStorage])')

    if os.environ.get('ASTER_QA_HOSTED_GUARD_ONLY') == '1':
        key = 'psy-aster:staging:1665:524288:last-hosted-grant'
        def hosted_ui():
            p.goto(URL)
            p.evaluate("""window.hosted='arcade-hosted/1';window.arcade='arcade-v2';
                window.mode='approve';window.consentOverride={transport:'hosted',delegate:1048576,nonce:1}""")
            click('connect')
        hosted_ui()
        click('authorize')
        expect(p.locator('#reward')).to_have_text('Session ready')
        assert p.evaluate('[window.grantCount,window.execCount]') == [1,0]
        assert p.evaluate('key=>JSON.parse(localStorage.getItem(key))',key)=={'nonce':1,'delegate':1048576,'minCp':1020}
        hosted_ui()  # Now the mock coordinator returns the stale pre-grant nonce.
        expect(p.locator('#authorize')).to_be_hidden()
        expect(p.locator('#help')).to_contain_text('paid grant may still be active')
        p.evaluate("window.state='grant'")
        click('check')
        expect(p.locator('#authorize')).to_be_hidden()
        assert p.evaluate('[window.grantCount,window.execCount]') == [0,0]
        p.evaluate("window.state='revoked'")
        click('check')
        expect(p.locator('#authorize')).to_have_text('Check access & prepare renewal')
        assert p.evaluate('[window.grantCount,window.execCount]') == [0,0]
        if width == 1280:
            # Separate fake account history for the complete settle/ACK and
            # expired recovery case. No such manual reset exists in the app.
            p.evaluate('key=>localStorage.removeItem(key)',key)
            hosted_ui()
            p.evaluate("window.ackOverride={transport:'hosted',durable:true,jobId:'ab'.repeat(32)}")
            click('authorize')
            expect(p.locator('#reward')).to_have_text('Session ready')
            p.evaluate("window.state='grant'")
            click('check')
            play('11211112')
            play('11212112')
            expect(p.locator('#reward')).to_have_text('Safe to quit Chrome')
            submitted_once()
            hosted_ui()
            expect(p.locator('#authorize')).to_be_hidden()
            expect(p.locator('#reward')).to_have_text('Checking settlement')
            p.evaluate("window.state='grant'")
            click('check')
            expect(p.locator('#authorize')).to_be_hidden()
            assert p.evaluate('[window.grantCount,window.execCount]') == [0,0]
            p.evaluate("window.state='revoked'")
            click('check')
            expect(p.locator('#authorize')).to_have_text('Check access & prepare renewal')
            assert p.evaluate('[window.grantCount,window.execCount]') == [0,0]
            print('Verified hosted two-win ACK and read-only recovery of exact ended settlement at',width)
        assert not errors, errors
        print('Verified hosted grant reload, stale head, active grant and verified revocation at', width)
        ctx.close()
        return

    if width == 1280:
        # Keyboard control survives a round transition. The incremental HUD
        # must agree with the canonical final replay on every turn.
        p.goto(URL)
        p.locator('#start').press('Enter')
        expect(p.locator('#move1')).to_be_focused()
        for turn, (key, score) in enumerate(zip('11211112', [1, 2, 14, 15, 16, 17, 18, 30]), 1):
            p.keyboard.press(key)
            expect(p.locator('#score')).to_have_text(str(score))
            expect(p.locator('.ticks .filled')).to_have_count(turn)
        expect(p.locator('#start')).to_be_focused()
        p.keyboard.press('Enter')
        expect(p.locator('.ticks .filled')).to_have_count(0)
        expect(p.locator('#score')).to_have_text('0')

    # A slow capability check may overlap free practice. Starting a round
    # before approval must never book either a win or a wallet request.
    p.goto(URL)
    p.evaluate("""() => {
        const request = window.psy.request
        window.psy.request = async payload => {
            if (payload.method === 'psy_getWalletBuildInfo')
                await new Promise(done => {window.finishSetup = done})
            return request(payload)
        }
    }""")
    click('connect')
    expect(p.locator('#start')).to_be_enabled()
    play('11211112')
    expect(p.locator('#round')).to_contain_text('Practice win')
    expect(p.locator('#authorize')).to_be_hidden()
    p.evaluate('window.finishSetup()')
    expect(p.locator('#authorize')).to_be_visible()
    expect(p.locator('#first strong')).to_have_text('—')
    assert p.evaluate('[window.grantCount,window.execCount]') == [0, 0]

    if width == 1280:
        p.goto(LOOPBACK + 'aster.html')
        p.evaluate("window.background='aster-v1'")
        click('connect')
        click('authorize')
        expect(p.locator('#reward')).to_have_text('Session ready')
        assert 'background' not in p.evaluate('window.grantArgs[1]')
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
    assert p.evaluate('window.grantArgs') == ['qa-addr', dict(contractId=1665, expectedNonce=0,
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

    # Both flights can finish before the wallet replies. Practice must stay
    # playable while the grant resolves and while settlement is pending.
    start_delayed_session()
    two_wins()
    capture('queued')
    expect(p.locator('#start')).to_be_enabled()
    click('start')
    choose('112')
    p.evaluate('window.grantReply.resolve()')
    expect(p.locator('html')).to_have_attribute('data-qa-pending', 'settleReply')
    submitted_once()
    expect(p.locator('#turn')).to_have_text('3')
    choose('12112')
    expect(p.locator('#score')).to_have_text('32')
    scores()
    expect(p.locator('#start')).to_contain_text(re.compile('practice', re.I))
    expect(p.locator('#start')).to_be_enabled()
    expect(p.locator('#receipt')).to_be_hidden()
    capture('settling')
    click('start')
    choose('11')
    p.evaluate('window.settleReply.resolve()')
    expect(p.locator('#receipt')).to_be_visible()
    expect(p.locator('#turn')).to_have_text('2')
    choose('111111')
    scores()
    submitted_once()
    assert p.input_value('#token') == '0x' + data['rows'][3]
    capture('mint')

    # A denied request must not donate its flights to the next consent.
    start_delayed_session()
    two_wins()
    p.evaluate('window.grantReply.reject()')
    expect(p.locator('#status')).to_contain_text('Cancelled')
    expect(p.locator('#receipt')).to_be_hidden()
    assert p.evaluate('window.execCount') == 0
    expect(p.locator('#first strong')).to_have_text('—')
    expect(p.locator('#second strong')).to_have_text('—')
    p.evaluate('delete window.grantReply')
    click('authorize')
    expect(p.locator('html')).to_have_attribute('data-qa-pending', 'grantReply')
    expect(p.locator('#start')).to_contain_text('win 1')
    play('112')
    p.evaluate('window.grantReply.resolve()')
    expect(p.locator('#grant')).to_contain_text('1048576')
    expect(p.locator('#turn')).to_have_text('3')
    choose('11112')
    expect(p.locator('#first strong')).to_have_text('30 pts')
    expect(p.locator('#start')).to_contain_text('win 2')
    assert p.evaluate('window.execCount') == 0
    play('11212112')
    expect(p.locator('html')).to_have_attribute('data-qa-pending', 'settleReply')
    p.evaluate('window.settleReply.resolve()')
    expect(p.locator('#receipt')).to_be_visible()
    assert p.evaluate('[window.grantCount, window.execCount]') == [2, 1]
    assert p.evaluate('window.execArgs') == ['fixture-handle', [38245, 38501]]

    # The wallet may reply before our RPC sees the grant. Neither the wallet
    # reply nor the local scores can submit until a later read verifies it.
    if width == 1280:
        start_delayed_session()
        two_wins()
        p.evaluate('window.staleRead=true;window.grantReply.resolve()')
        expect(p.locator('#status')).to_contain_text('Do not submit')
        assert p.evaluate('window.execCount') == 0
        play('11')
        p.evaluate("window.state='grant'")
        expect(p.locator('html')).to_have_attribute('data-qa-pending', 'settleReply', timeout=10000)
        submitted_once()
        # An interrupted reply only triggers read-only receipt polling.
        p.evaluate("window.settleReply.reject('Response interrupted')")
        expect(p.locator('#status')).to_contain_text('Do not submit')
        p.evaluate("window.state='mint'")
        expect(p.locator('#receipt')).to_be_visible(timeout=10000)
        expect(p.locator('#turn')).to_have_text('2')
        submitted_once()

    # A late response for the previous account cannot authorize the new one.
    # Preserve the wins from the original consent; switch back and explicitly
    # check the same account. This must not request a new grant.
    start_delayed_session()
    two_wins()
    p.evaluate("window.selected='other-addr'; window.grantReply.resolve()")
    expect(p.locator('#status')).to_contain_text('Both wins are still in this tab')
    expect(p.locator('#check')).to_be_visible()
    expect(p.locator('#receipt')).to_be_hidden()
    scores()
    assert p.evaluate('[window.grantCount,window.execCount]') == [1,0]
    p.evaluate("window.selected='qa-addr'")
    click('check')
    expect(p.locator('html')).to_have_attribute('data-qa-pending', 'settleReply')
    submitted_once()
    p.evaluate('window.settleReply.resolve()')
    expect(p.locator('#receipt')).to_be_visible()
    submitted_once()

    # A background-capable wallet can accept both replays without a grant
    # on the network. A response to the consent prompt alone isn't acceptance.
    if width == 320:
        p.clock.install()
    start_delayed_session(background=True)
    if width == 1280:
        two_wins()
        expect(p.locator('#reward')).to_have_text('Two wins queued')
        p.evaluate('window.grantReply.resolve()')
    else:
        p.evaluate('window.grantReply.resolve()')
        expect(p.locator('#reward')).to_have_text('Session ready')
        expect(p.locator('#help')).to_contain_text('Win twice within 9 minutes.')
        click('check')
        expect(p.locator('#start')).to_contain_text('win 1')
        play('11211112')
        expect(p.locator('#start')).to_contain_text('win 2')
        play('11212112')
    expect(p.locator('html')).to_have_attribute('data-qa-pending', 'settleReply')
    expect(p.locator('#reward')).to_have_text('Sending both wins')
    submitted_once()
    p.evaluate('window.settleReply.resolve()')
    expect(p.locator('#reward')).to_have_text('Safe to close')
    expect(p.locator('#status')).to_contain_text('Keep Chrome open and Psy Wallet unlocked')
    assert p.evaluate("window.state") == 'none'
    expect(p.locator('#receipt')).to_be_hidden()
    scores()
    capture('handoff')
    p.evaluate("window.state='grant'")
    click('check')
    expect(p.locator('#check')).to_be_enabled()
    expect(p.locator('#reward')).to_have_text('Safe to close')
    submitted_once()
    key = 'psy-aster:staging:1665:524288'
    if width == 320:
        # The same tab eventually stops promising wallet progress. It never
        # unlocks a second attempt, even if another tab removes the intent.
        p.clock.fast_forward(20 * 60000 + 1000)
        expect(p.locator('#reward')).to_have_text('Check Psy Wallet')
        expect(p.locator('#status')).to_contain_text('Do not submit again')
        assert p.evaluate('key=>!!localStorage.getItem(key)', key)
        capture('delayed')
        p.evaluate('key=>localStorage.removeItem(key)', key)
        click('check')
        expect(p.locator('#check')).to_be_enabled()
        expect(p.locator('#reward')).to_have_text('Check Psy Wallet')
        expect(p.locator('#authorize')).to_be_hidden()
        submitted_once()
    if width != 320:
        # A reopened game can resume reads, never grant permission or sign.
        if touch:
            p.evaluate("""key=>{
              const m=JSON.parse(localStorage.getItem(key))
              m.startedAt-=20*60000
              localStorage.setItem(key,JSON.stringify(m))
            }""", key)
            p.reload()
        else:
            p.close()
            assert not ctx.pages
            p = open_tab()
            p.goto(URL)
        p.evaluate("window.state='grant';window.background='aster-v1'")
        click('connect')
        expect(p.locator('#reward')).to_have_text('Check Psy Wallet' if touch else 'Checking settlement')
        expect(p.locator('#authorize')).to_be_hidden()
        scores()
    p.evaluate("window.state='mint'")
    if touch:
        click('check')
    expect(p.locator('#receipt')).to_be_visible(timeout=10000)
    expect(p.locator('#reward')).to_have_text('NFT confirmed')
    assert p.input_value('#token') == '0x' + data['rows'][3]
    if width != 320:
        assert p.evaluate('[window.grantCount,window.execCount]') == [0, 0]
    else:
        submitted_once()
    assert not p.evaluate("localStorage.getItem('psy-aster:staging:1665:524288')")

    if width == 1280:
        start_delayed_session(background=True)
        two_wins()
        p.evaluate('window.grantReply.reject()')
        expect(p.locator('#status')).to_contain_text('Cancelled')
        assert not p.evaluate("localStorage.getItem('psy-aster:staging:1665:524288')")
        assert p.evaluate('window.execCount') == 0
        start_delayed_session(background=True)
        two_wins()
        p.evaluate("window.consentOverride={background:'unexpected'};window.grantReply.resolve()")
        expect(p.locator('#status')).to_contain_text('Unable to verify consent')
        assert p.evaluate('window.execCount') == 0
        for override in [{'accepted': False}, {'owner': 1}, {'nonce': 8}, {'background': 'unexpected'}, None]:
            start_delayed_session(background=True)
            two_wins()
            p.evaluate('window.grantReply.resolve()')
            expect(p.locator('html')).to_have_attribute('data-qa-pending', 'settleReply')
            if override:
                p.evaluate('obj=>{window.ackOverride=obj;window.settleReply.resolve()}', override)
            else:
                p.evaluate("window.settleReply.reject('Response interrupted')")
            expect(p.locator('#status')).to_contain_text('Do not submit again')
            expect(p.locator('#reward')).to_have_text('Checking settlement')
            expect(p.locator('#authorize')).to_be_hidden()
            submitted_once()
            p.evaluate("window.state='mint'")
            click('check')
            expect(p.locator('#receipt')).to_be_visible()
            submitted_once()
    # Aster also negotiates the generic SDK when the extension supports it.
    # Local wallet mode must not imply a relay accepted anything.
    p.goto(URL)
    p.evaluate("window.arcade='arcade-v2';window.background='aster-v1'")
    click('connect')
    click('authorize')
    expect(p.locator('#reward')).to_have_text('Session ready')
    expect(p.locator('#timeLeft')).to_contain_text('left to play')
    assert p.evaluate('window.grantArgs[1].background') == 'arcade-v2'
    assert p.evaluate('window.grantArgs[1].transport') == 'wallet'
    assert p.evaluate('window.grantArgs[1].methodHash') == data['methodHash']
    play('11211112')
    play('11212112')
    expect(p.locator('#reward')).to_have_text('Safe to close this tab')
    expect(p.locator('#status')).to_contain_text('Keep Chrome open and Psy Wallet unlocked')
    assert 'Safe to quit Chrome' not in p.inner_text('#status')
    submitted_once()
    p.evaluate("window.state='mint'")
    click('check')
    expect(p.locator('#receipt')).to_be_visible()

    # Hosted approval must precede both reward wins, including when the
    # wallet finishes setup partway through a winning practice round.
    key = 'psy-aster:staging:1665:524288'

    def hosted():
        p.goto(URL)
        p.evaluate("""
          window.hosted='arcade-hosted/1'
          window.arcade='arcade-v2'
          window.relay=true
          window.mode='delayed'
          window.consentOverride={transport:'hosted',delegate:1048576,nonce:1}
          window.ackOverride={transport:'hosted',durable:true,jobId:'ab'.repeat(32)}
        """)

    hosted()
    click('connect')
    expect(p.locator('#authorize')).to_have_text('Check access & prepare session')
    expect(p.locator('#help')).to_contain_text('even if you leave')
    expect(p.locator('#legacyChoice')).to_be_hidden()
    expect(p.locator('#privateTerms')).to_have_attribute('hidden', '')
    click('authorize')
    expect(p.locator('html')).to_have_attribute('data-qa-pending', 'grantReply')
    assert p.evaluate('window.grantArgs[1].transport') == 'hosted'
    assert p.evaluate('key=>JSON.parse(localStorage.getItem(key)).action', key) == 'grant'
    expect(p.locator('#reward')).to_have_text('Preparing your session')
    expect(p.locator('#start')).to_have_text('Practice while you wait')
    play('11211112')
    expect(p.locator('#round')).to_contain_text('Practice win')
    expect(p.locator('#first strong')).to_have_text('—')
    assert p.evaluate('window.execCount') == 0
    capture('hosted-practice')
    if width == 1280:
        # A second tab may see the updated grant before the extension
        # replies in the first tab. It must leave the live guard intact.
        p.evaluate("window.state='grant'")
        observer = open_tab()
        observer.goto(URL)
        observer.click('#connect')
        expect(observer.locator('#status')).to_contain_text('Do not submit again')
        expect(observer.locator('#authorize')).to_be_hidden()
        assert observer.evaluate('window.grantCount') == 0
        assert p.evaluate('key=>JSON.parse(localStorage.getItem(key)).action', key) == 'grant'
        observer.close()
        p.bring_to_front()
        p.evaluate("window.state='none'")
    play('112')
    p.evaluate('window.grantReply.resolve()')
    expect(p.locator('#mode')).to_have_text('Free practice')
    expect(p.locator('#help')).to_contain_text('Finish this practice')
    expect(p.locator('#timeLeft')).to_contain_text(re.compile('1[45]:'))
    choose('11112')
    expect(p.locator('#round')).to_contain_text('Practice win')
    expect(p.locator('#first strong')).to_have_text('—')
    expect(p.locator('#start')).to_contain_text('win 1')
    assert not p.evaluate('key=>localStorage.getItem(key)', key)
    assert p.evaluate('window.execCount') == 0
    play('11211112')
    p.evaluate("window.state='grant'")
    click('check')
    expect(p.locator('#check')).to_be_enabled()
    expect(p.locator('#start')).to_contain_text('win 2')
    play('11212112')
    expect(p.locator('html')).to_have_attribute('data-qa-pending', 'settleReply')
    expect(p.locator('#reward')).to_have_text('Sending both wins')
    expect(p.locator('#help')).to_contain_text('Keep this game open')
    assert 'Safe to quit' not in p.inner_text('body')
    submitted_once()
    scores()
    p.evaluate('window.settleReply.resolve()')
    expect(p.locator('#reward')).to_have_text('Safe to quit Chrome')
    expect(p.locator('#grant')).to_contain_text('Job ababababab')
    expect(p.locator('#receipt')).to_be_hidden()
    click('terms')
    expect(p.locator('#hostedTerms')).to_be_visible()
    expect(p.locator('#privateTerms')).to_be_hidden()
    assert 'Keep Chrome open' not in p.inner_text('body')
    capture('hosted-saved')
    submitted_once()
    # Even a marker patched with a fake job ID and durable flag cannot
    # reproduce the wallet acceptance or authorize spending in a new tab.
    p.evaluate("""key=>{
        const m=JSON.parse(localStorage.getItem(key))
        localStorage.setItem(key,JSON.stringify({...m,jobId:'ab'.repeat(32),durable:true}))
    }""", key)
    hosted()
    p.evaluate("window.state='grant'")
    click('connect')
    expect(p.locator('#reward')).to_have_text('Checking settlement')
    expect(p.locator('#authorize')).to_be_hidden()
    assert 'Safe to quit' not in p.inner_text('body')
    p.evaluate("window.state='mint'")
    click('check')
    expect(p.locator('#reward')).to_have_text('NFT confirmed')
    assert p.input_value('#receiptURL') == URL+'?owner=524288'
    assert p.evaluate('[window.grantCount,window.execCount]') == [0, 0]
    assert not p.evaluate('key=>localStorage.getItem(key)', key)

    # Reopen after the paid grant; simulate an older chain head even after
    # clearing the settled attempt. The independent public grant marker blocks
    # a second grant despite the stale empty nonce. No second wallet prompt.
    hosted()
    click('connect')
    expect(p.locator('#authorize')).to_be_hidden()
    expect(p.locator('#help')).to_contain_text('paid grant may still be active')
    assert p.evaluate('[window.grantCount,window.execCount]') == [0, 0]
    assert p.evaluate('key=>JSON.parse(localStorage.getItem(key)).nonce', key+':last-hosted-grant') == 1
    # Reset the *mock* fixture for the following unrelated cases. The actual
    # user flow has no such clearing action.
    p.evaluate('key=>localStorage.removeItem(key)', key+':last-hosted-grant')

    if width == 1280:
        # Changing wallet capabilities while the user reads the fees cannot
        # silently upgrade to a paid grant or downgrade to a private mode.
        hosted()
        p.evaluate('delete window.hosted')
        click('connect')
        expect(p.locator('#authorize')).to_have_text('Authorize in Psy Wallet')
        p.evaluate("window.hosted='arcade-hosted/1'")
        click('authorize')
        expect(p.locator('#status')).to_contain_text('Hosted support does not establish account admission')
        expect(p.locator('#authorize')).to_have_text('Check access & prepare session')
        p.evaluate('delete window.hosted')
        click('authorize')
        expect(p.locator('#status')).to_contain_text('Hosted settlement is unavailable')
        assert p.evaluate('window.grantCount') == 0

        # Existing grants retain the hosted default, even on rejection.
        # Changing to the on-device key takes another explicit user action.
        hosted()
        p.evaluate("window.state='grant';window.mode='reject'")
        click('connect')
        expect(p.locator('#authorize')).to_be_hidden()
        expect(p.locator('#help')).to_contain_text('paid grant may still be active')
        assert p.evaluate('window.grantCount') == 0
        p.evaluate("window.state='revoked'")
        click('check')
        expect(p.locator('#legacyChoice')).to_be_visible()
        expect(p.locator('#previousWallet')).not_to_be_checked()
        expect(p.locator('#authorize')).to_have_text('Check access & prepare renewal')
        capture('hosted-existing-grant')
        click('authorize')
        expect(p.locator('#status')).to_contain_text('Cancelled')
        assert p.evaluate('window.grantArgs[1].transport') == 'hosted'
        assert p.evaluate('window.grantCount') == 1
        click('previousWallet')
        expect(p.locator('#authorize')).to_have_text('Renew in Psy Wallet')
        click('authorize')
        expect(p.locator('#status')).to_contain_text('Cancelled')
        assert p.evaluate('window.grantArgs[1].transport') == 'wallet'
        assert p.evaluate('window.grantCount') == 2

        # Lost responses, partial ACKs and stale grants cannot progress,
        # reauthorize or authorize the fallback transport automatically.
        hosted()
        click('connect')
        click('authorize')
        expect(p.locator('html')).to_have_attribute('data-qa-pending', 'grantReply')
        p.evaluate("window.grantReply.reject('Disconnected')")
        expect(p.locator('#status')).to_contain_text('Do not submit again')
        expect(p.locator('#authorize')).to_be_hidden()
        assert p.evaluate('window.grantCount') == 1
        hosted()
        click('connect')
        expect(p.locator('#reward')).to_have_text('Checking grant')
        expect(p.locator('#authorize')).to_be_hidden()
        play('11211112')
        expect(p.locator('#first strong')).to_have_text('—')
        assert p.evaluate('[window.grantCount,window.execCount]') == [0, 0]
        p.evaluate('key=>localStorage.removeItem(key)',key)
        hosted()
        p.evaluate("window.mode='approve';window.ackOverride.durable=false")
        click('connect')
        click('authorize')
        expect(p.locator('#reward')).to_have_text('Session ready')
        play('11211112')
        play('11212112')
        expect(p.locator('#status')).to_contain_text('Do not submit again')
        expect(p.locator('#reward')).to_have_text('Checking settlement')
        expect(p.locator('#authorize')).to_be_hidden()
        assert 'Safe to quit' not in p.inner_text('body')
        submitted_once()
        p.evaluate("window.state='mint'")
        click('check')
        expect(p.locator('#reward')).to_have_text('NFT confirmed')
        submitted_once()

    p.goto(URL+'?game=moon-mirror')
    expect(p.locator('#network')).to_contain_text('#1670')
    expect(p.locator('#connect')).to_be_visible()
    expect(p.locator('#reward')).to_have_text('Win twice to collect')
    p.goto(URL+'?game=moon-mirror&practice=1')
    expect(p.locator('#title')).to_have_text('Moon Mirror')
    expect(p.locator('#reward')).to_have_text('Practice only')
    expect(p.locator('#connect')).to_be_hidden()
    play('121121221122')
    expect(p.locator('#score')).to_have_text('12')
    expect(p.frames[1].locator('#mode')).to_have_text('Moonrise!')
    assert p.evaluate('window.grantCount') == 0

    # A separate deployment on a creator origin uses its own scene, rules,
    # fingerprint and score range. The browser sees only a tab acknowledgement.
    release = data['arcade']['release']
    host = LOOPBACK + 'aster.html?game=release'
    p.goto(host)
    expect(p.locator('#network')).to_contain_text('#9001')
    click('connect')
    click('authorize')
    expect(p.locator('#status')).to_contain_text('Update Psy Wallet')
    assert p.evaluate('window.grantCount') == 0
    p.evaluate("window.arcade='arcade-v2';window.relay=true;window.hosted='arcade-hosted/1'")
    click('authorize')
    expect(p.locator('#reward')).to_have_text('Session ready')
    expect(p.locator('#help')).to_contain_text('at least 9')
    assert p.evaluate('window.grantArgs') == ['qa-addr', dict(contractId=9001, expectedNonce=0,
        method='settle_moon_pass', methodId=3969826962, methodHash=data['arcade']['methodHash'],
        inputMax=[16777215, 16777215], ttlSeconds=900, background='arcade-v2',
        transport='relay', release={k: release[k] for k in ('game','html','deployCp','fingerprint')})]
    play('121121221122')
    expect(p.locator('#first strong')).to_have_text('12 pts')
    play(''.join(str((10856038 >> (2*i)) & 3) for i in range(12)))
    expect(p.locator('#second strong')).to_have_text('9 pts')
    expect(p.locator('#reward')).to_have_text('Safe to close this tab')
    expect(p.locator('#status')).to_contain_text('until the wallet says')
    expect(p.locator('#receipt')).to_be_hidden()
    assert p.evaluate('window.execArgs') == ['fixture-handle', [10856025, 10856038]]
    assert p.evaluate('[window.grantCount,window.execCount]') == [1, 1]
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    if output := os.environ.get('ASTER_QA_DIR'):
        p.screenshot(path=Path(output) / f'moon-handoff-{width}.png', full_page=True)
    p.goto(host+'&owner=524288')
    expect(p.locator('#reward')).to_have_text('NFT confirmed')
    assert p.input_value('#token') == '0x'+data['arcade']['rows'][3]
    assert p.input_value('#receiptURL') == host+'&owner=524288'
    assert p.evaluate('typeof window.psy') == 'undefined'
    # Tampering with even a whitespace byte changes the collection commitment.
    release = {**release,'html': release['html']+' '}
    p.goto(host)
    click('connect')
    expect(p.locator('#status')).to_contain_text('does not match')
    expect(p.locator('#authorize')).to_be_hidden()
    assert p.evaluate('window.grantCount') == 0
    assert not errors, errors
    print('Verified offline play, delayed grants, denials, account change, Aster and Moon Mirror handoffs and receipts at', width)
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
