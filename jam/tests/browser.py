"""Offline Chrome integration test, run with python3 tests/browser.py .
The local dev server must already be running. No extension, profile, secret or live network.
"""
import argparse
import tempfile
import json
import re
import subprocess
from pathlib import Path
from urllib.parse import urlsplit
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import ec, utils
from playwright.sync_api import sync_playwright, expect

p = argparse.ArgumentParser()
p.add_argument('--url', default='http://localhost:4173/')
p.add_argument('--repo', type=Path, default=Path(__file__).resolve().parents[1])
p.add_argument('--mobile', action='store_true')
p.add_argument('--before-reload', action='store_true', help='Reload before attempting first settlement')
args = p.parse_args()
base = urlsplit(args.url)
assert base.hostname in {'localhost', '127.0.0.1', '::1'} and base.scheme == 'http'
prefix = str(Path(tempfile.mkdtemp(prefix='sky-relay-'))/'test.') + ('mobile.' if args.mobile else '')
cid = int(re.search(r'CONTRACT_ID\s*=\s*(\d+)', (args.repo/'src/config.js').read_text()).group(1))
uid, address, course = 1048582, 'local-qa-pilot', 18065
coordinator = 'https://coordinator-stg.psy-protocol.xyz'
realms = ['https://realm%d-stg.psy-protocol.xyz' % n for n in [0, 1]]
calls, errors, warnings, read_leaves = [], [], [], []
state = [0] * 28
cp = 43000
context = dict(cid=cid, uid=uid, round=1, course=course, deadline=cp+90)
replay = None

def felt_words(words, count):
    # Bridge values and replay fields are canonical decimal strings. Python ints
    # preserve all 64 bits, including words above JavaScript's safe integer range.
    assert isinstance(words, list) and len(words) == count
    assert all(isinstance(w, str) and re.fullmatch(r'0|[1-9][0-9]{0,19}', w) for w in words)
    values = [int(w) for w in words]
    assert all(w < 0xffffffff00000001 for w in values)
    return values

def validate_export(file):
    data = json.loads(file.read_text())
    assert data['context'] == context, data['context']
    assert data['publicKey'] == state[8:24]
    assert felt_words(data['routeKey'], 4) == state[24:]
    assert len(data['receipts']) == 8
    felt_words(data['receipts'][7]['routeSignature'], 24)
    result = subprocess.run(['node','scripts/verify-replay.mjs',str(file)], cwd=args.repo,
                            text=True, capture_output=True, check=True)
    print(result.stdout.strip(), flush=True)
    # Recompute the message digests, independently verify using OpenSSL secp256k1.
    code = """
    import fs from 'node:fs';
    import {twoToOne,hashOutToHex} from './src/poseidon.js';
    const {context:{cid,uid,round,course,deadline},receipts,routeKey}=JSON.parse(fs.readFileSync(0,'utf8'));
    console.log(JSON.stringify(receipts.map(({count,moves}) => {
      const digest = twoToOne([cid,uid,round,course].map(BigInt), [deadline,count,moves,1].map(BigInt));
      return hashOutToHex(twoToOne(digest, routeKey.map(BigInt))).slice(2);
    })));
    """
    digests = json.loads(subprocess.run(['node','--input-type=module','-e',code], cwd=args.repo,
                         text=True, input=file.read_text(), capture_output=True, check=True).stdout)
    def pair(limbs):
        assert len(limbs) == 16 and all(type(i) is int and 0 <= i < 0xffffffff for i in limbs)
        return [sum(word << (32*j) for j,word in enumerate(limbs[k:k+8])) for k in (0,8)]
    key = ec.EllipticCurvePublicNumbers(*pair(data['publicKey']),ec.SECP256K1()).public_key()
    for count, (receipt, digest) in enumerate(zip(data['receipts'], digests, strict=True),1):
        assert receipt['count'] == count and receipt['moves'] == course % (4**count), receipt
        # Prehashed accepts the original 32-byte Poseidon digest without hashing again.
        key.verify(utils.encode_dss_signature(*pair(receipt['signature'])), bytes.fromhex(digest),
                   ec.ECDSA(utils.Prehashed(hashes.SHA256())))
    print('Independently verified all eight secp256k1 signatures.', flush=True)
    return data

def wallet_submit(account, contract, method, inputs):
    global cp
    try:
        assert account == address and contract == str(cid)
        total, u32_count = {'open_session': (22, 18), 'settle': (26, 2)}[method]
        inputs = felt_words(inputs, total)
        assert all(0 <= word < 0xffffffff for word in inputs[:u32_count])
        calls.append(method)
        if method == 'open_session':
            assert len(calls) == 1 and inputs[:2] == [state[0], course] and any(inputs[2:18])
            state[:4] = [1, course, cp+90, 1]
            state[8:] = inputs[2:]
        elif method == 'settle':
            assert calls == ['open_session','settle'] and state[3] == 1 and cp <= state[2]
            assert replay and inputs == [1, course, *felt_words(replay['receipts'][7]['routeSignature'], 24)]
            hits = sum(((inputs[1] >> i)&3) == ((state[1] >> i)&3) for i in range(0,16,2))
            state[3] = 2
            state[4:8] = [inputs[1], hits, hits, 1]
        else:
            raise AssertionError(method)
        cp += 1
        print('Mocked wallet accepted',method, 'with',len(inputs),'felts', flush=True)
        return {'result': {'tx_hash':'0x' + ('a1' if len(calls)==1 else 'b2')*32}}
    except Exception as exc:
        errors.append(f'Wallet {method}: {exc!r}')
        return {'success':False, 'message':errors[-1]}

def route_local(route):
    request = route.request
    url = urlsplit(request.url)
    if url[:2] == base[:2] and request.method in ('GET','HEAD'):
        return route.continue_()
    try:
        host = url.scheme + '://' + url.netloc
        assert host in [coordinator,*realms] and url.path == '/', request.url
        headers = {'access-control-allow-origin': '*', 'access-control-allow-headers':'content-type',
                   'access-control-allow-methods':'OPTIONS, POST'}
        if request.method == 'OPTIONS':
            return route.fulfill(status=204, headers=headers)
        assert request.method == 'POST'
        data = request.post_data_json
        method, params = data['method'], data['params']
        if method == 'psy_get_latest_checkpoint_id':
            assert host == coordinator and not params
            value = cp
        elif method == 'psy_check_user_id_in_realm':
            assert host in realms and params == [uid]
            value = host == realms[1]
        elif method == 'psy_get_user_contract_state_tree_leaf_hash':
            assert host == realms[1] and params[:3] == [cp,uid,cid], params
            i = params[3]
            assert i in range(7)
            read_leaves.append((cp,i))
            value = ''.join(f'{n:016x}' for n in reversed(state[4*i:4*i+4]))
        else:
            raise AssertionError(method)
        return route.fulfill(headers=headers, json={'jsonrpc':'2.0','id':data['id'],'result':value})
    except Exception as exc:
        errors.append(f'Blocked request {request.url}: {exc!r}')
        return route.abort()

def test(page):
    global replay
    def snap(name):
        page.screenshot(path=prefix+name+'.png',timeout=15000)
    get = page.locator
    page.goto(args.url)
    expect(page).to_have_title(re.compile('Sky Relay'))
    assert page.url == args.url, page.url
    expect(get('#welcome h1')).to_have_text('Sky Relay')
    expect(get('#lights span')).to_have_count(8)
    assert not page.locator('vite-error-overlay, nextjs-portal, #webpack-dev-server-client-overlay').count()
    snap('menu')
    get('#online').click()
    expect(get('#wallet')).to_be_visible()
    get('#open').click()
    expect(get('#open')).to_have_text('Open session')
    expect(get('#progress')).to_contain_text(str(cid))
    assert calls == []
    snap('connected')
    get('#open').click()
    expect(get('#hud')).to_be_visible(timeout=15000)
    assert calls == ['open_session']
    page.keyboard.press('p')
    expect(get('#pauseMenu')).to_be_visible()
    expect(get('#pauseHelp')).to_contain_text('deadline')
    get('#resume').click()
    lane = 1
    for i in range(8):
        expect(get('#nextRing')).to_have_text(f'Ring {i+1:02}',timeout=35000)
        target = (course >> (i*2)) & 3
        expect(get('#direction')).to_have_text(['Left','Center','Right'][target])
        while lane != target:
            step = 1 if target > lane else -1
            if args.mobile:
                get('#right' if step > 0 else '#left').tap()
            else:
                page.keyboard.press('ArrowRight' if step > 0 else 'ArrowLeft')
            lane += step
        print('Ring', i+1,'target',target, 'score',get('#score').inner_text(),flush=True)
        if i == 3:
            snap('flying')
    expect(get('#result')).to_be_visible(timeout=35000)
    expect(get('#finishTitle')).to_have_text('Perfect flight')
    expect(get('#breakdown .hit')).to_have_count(8)
    assert calls == ['open_session']
    snap('result')
    with page.expect_download() as download:
        get('#download').click()
    file = Path(prefix+'replay.json')
    download.value.save_as(file)
    replay = validate_export(file)
    if args.before_reload:
        page.reload()
        get('#recover').click()
        expect(get('#settle')).to_have_text('Check run')
        get('#settle').click()
        expect(get('#settle')).to_have_text('Settle run')
        expect(get('#outcome')).to_contain_text('Round open')
        assert calls == ['open_session'] and not page.evaluate('window.walletRequested')
        snap('checked')
    get('#settle').click()
    expect(get('#logLabel')).to_have_text('Settled', timeout=15000)
    expect(get('#report')).to_contain_text('8/8')
    expect(get('#outcome')).to_contain_text(str(cp))
    expect(get('#settle')).to_be_hidden()
    snap('settled')
    get('#log').click()
    expect(get('#inspector')).to_be_visible()
    expect(get('#records li')).to_have_count(8)
    expect(get('#chainInfo')).to_contain_text(str(cp))
    snap('log')
    get('#exitLog').click()
    page.reload()
    get('#recover').click()
    get('#settle').click()
    expect(get('#logLabel')).to_have_text('Settled')
    assert not page.evaluate('window.walletRequested')
    assert calls == ['open_session','settle'], calls
    assert all((epoch,leaf) in read_leaves for epoch in range(43000,43003) for leaf in range(7))
    assert not errors, errors
    print('PASS',page.url, 'mock contract',cid, 'calls',calls,'leaf reads',len(read_leaves),
          'warnings',warnings, 'evidence',prefix+'*.png',flush=True)

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome', headless=True,
        args=['--enable-unsafe-swiftshader','--disable-background-networking','--disable-extensions'])
    browser_context = browser.new_context(viewport={'width':390,'height':844} if args.mobile else
        {'width':1280,'height':800}, is_mobile=args.mobile, has_touch=args.mobile, service_workers='block')
    browser_context.route('**/*',route_local)
    browser_context.expose_function('mockStagingWalletSubmit',wallet_submit)
    browser_context.add_init_script("""
      const mockAddress = 'local-qa-pilot';
      const listeners = new Map();
      window.psy = {
        requestAccounts: async () => { window.walletRequested = true; return [mockAddress] },
        accounts: async () => [mockAddress],
        on(name, fn) {listeners.set(name, fn)},
        removeListener(name, fn) {if(listeners.get(name)===fn)listeners.delete(name)},
        async request({method, params}) {
          if(method==='psy_getNetworkConfig')return {
            coordinator_configs:[{rpc_url:['https://coordinator-stg.psy-protocol.xyz']}],
            realm_configs:[0,1].map(n=>({id:n, rpc_url:['https://realm'+n+'-stg.psy-protocol.xyz']}))
          };
          if(method==='psy_getUserId' && params[0]===mockAddress)return 1048582n;
          throw Error('Unexpected wallet call '+method);
        },
        async sendTransaction(address,{contract_id,method_name,inputs}) {
          if(typeof contract_id !== 'bigint' || !inputs.every(n=>typeof n==='bigint'))
            return {success:false, message:'Expected BigInt ABI inputs'};
          return window.mockStagingWalletSubmit(address,String(contract_id),method_name,inputs.map(String));
        }
      };
    """)
    page = browser_context.new_page()
    page.set_default_timeout(15000)
    page.on('console', lambda msg: (errors if msg.type=='error' else warnings).append(msg.text)
            if msg.type in ('error','warning') else None)
    page.on('pageerror', lambda err: errors.append(str(err)))
    try:
        test(page)
    except Exception:
        print('FAILED', errors, warnings, calls, page.locator('body').inner_text(),flush=True)
        page.screenshot(path=prefix+'failure.png',timeout=10000)
        raise
    finally:
        # Close the sole context and let sync_playwright own browser teardown.
        # A separate Chrome close handshake can hang on this macOS build.
        browser_context.close()
