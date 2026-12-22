"""Offline Chromium test. Run npm run build, then python3 -B moon-pass/test_browser.py.

Only the loopback game is reachable. All chain reads use synthetic records.
The server receives a test callback in place of the signer.
"""
import json
from pathlib import Path
import struct
import subprocess
import sys
import tempfile
import threading
import unittest

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import moon_play
from play_game import _launch

PAIR = dict(owner=1234, delegate=4321, nonce=1, cid=1657)
REQUEST = dict(schema='psy.moon-pass.v1', runs=[10856025, 10856793], **PAIR)


def fixtures():
    # Use the compiled release bytes, including all three method digests.
    blob = (ROOT / 'moon-pass/build/contract_code.bin').read_bytes()
    height, count = struct.unpack_from('<HQ', blob)
    methods, offset = [], 10
    for _ in range(count):
        method, inputs, outputs, vm, size = struct.unpack_from('<IIIIQ', blob, offset)
        offset += 24
        methods.append(dict(method_id=method, num_inputs=inputs, num_outputs=outputs,
                            vm_type=vm, code=list(blob[offset:offset+size])))
        offset += size

    # Two synthetic registrations sharing one root, plus a matching mint receipt.
    program = """
    import {calculateMerkleRoot, twoToOneHex, hashOutToHex} from './src/poseidon.js'
    import {assetToken, assetMetadata, moonPassDigest} from './src/game-assets.js'
    const ids=[1234,4321], zero='0'.repeat(64)
    const index=ids.map(n=>parseInt(n.toString(2).padStart(21,'0').split('').reverse().join(''),2))
    const split=31-Math.clz32(index[0]^index[1])
    const keys=ids.map(n=>({fingerprint:'a'.repeat(64),public_key_param:n.toString(16).padStart(64,'0')}))
    const values=keys.map(k=>twoToOneHex(k.fingerprint,k.public_key_param).slice(2))
    const branches=values.map((v,i)=>calculateMerkleRoot(index[i],v,Array(split).fill(zero)))
    const proofs=values.map((value,i)=>{
      const siblings=Array(32).fill(zero)
      siblings[split]=branches[1-i]
      return {index:index[i],value,siblings,root:calculateMerkleRoot(index[i],value,siblings)}
    })
    if(proofs[0].root!==proofs[1].root)throw Error('invalid fixture')
    const hex=xs=>hashOutToHex(xs).slice(2)
    console.log(JSON.stringify({keys,proofs,token:hex(assetToken(1657,1234)),metadata:hex(assetMetadata(moonPassDigest))}))
    """
    data = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', program], cwd=ROOT))
    data['code'] = dict(state_tree_height=height, functions=methods)
    return data


def leaf(*slots):
    return ''.join(f'{word:016x}' for word in reversed(slots))


def rpc(data, request, minted):
    method, args = request.post_data_json['method'], request.post_data_json['params']
    ids = [PAIR['owner'], PAIR['delegate']]
    if method == 'psy_get_latest_checkpoint_id':
        return 103
    if method == 'psy_check_user_id_in_realm':
        return 'realm0-' in request.url
    if method == 'psy_get_contract_code_definition':
        return data['code']
    if method == 'psy_get_user_leaf_data':
        return dict(user_id=args[1], public_key=data['proofs'][ids.index(args[1])]['value'])
    if method == 'psy_get_public_key_for_user_id':
        return data['keys'][ids.index(args[0])]
    if method == 'psy_get_checkpoint_global_state_roots':
        return dict(user_registration_tree_root=data['proofs'][0]['root'])
    if method == 'psy_get_user_registration_tree_merkle_proof':
        return next(p for p in data['proofs'] if p['index'] == args[1])
    if method == 'psy_get_user_contract_state_tree_leaf_hash':
        _, uid, cid, slot = args
        if cid == 1657 and uid == 1234 and slot == 0:
            return leaf(1, 4321, 462, 102)
        if cid == 1657 and uid == 4321 and 1 <= slot <= 4:
            records = [leaf(1234, 1, 103, 2680), leaf(*REQUEST['runs'], 1500, 1180),
                       data['token'], data['metadata']]
            return records[slot-1] if minted else '0'*64
    return None


def play(page, choices):
    # Advance only the game's monotonic clock, preserving real click and finish handlers.
    page.evaluate("""choices => {
        const original = performance.now
        let clock = original.call(performance)
        const start = clock
        performance.now = () => clock
        try {
          document.querySelector('.mmStart').click()
          Array.from(choices).forEach((side,i)=>{
            clock = start + (i<4 ? i*2500 : i<8 ? 10000+(i-4)*2000 : 18000+(i-8)*1500)
            document.querySelector('#mm'+side).click()
          })
          clock = start + 24000
          document.querySelector('#mmL').click()
        } finally { performance.now = original }
    }""", choices)


class LocalBrowser(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = fixtures()
        home = tempfile.TemporaryDirectory()
        cls.addClassCleanup(home.cleanup)
        pw = sync_playwright().start()
        cls.addClassCleanup(pw.stop)
        cls.browser = _launch(pw, home.name)
        cls.addClassCleanup(cls.browser.close)

    def run_client(self, outcome):
        posts, received, errors = [], [], []
        grant = dict(action='registered', active=True, inward=moon_play.session.sd.MAX_FEE, **PAIR)

        def fake_signer(data):
            received.append(data)
            return dict(action='mint_confirmed', simulated=True)

        host = moon_play.server_for(grant, fake_signer, ROOT / 'dist')
        self.addCleanup(host.server_close)
        threading.Thread(target=host.serve_forever, daemon=True).start()
        self.addCleanup(host.shutdown)
        origin = 'http://' + host.authority
        context = self.browser.new_context(service_workers='block')
        self.addCleanup(context.close)

        def route(r):
            req = r.request
            if req.url == origin + '/settle' and req.method == 'POST':
                posts.append(req.post_data_json)
                self.assertTrue(req.headers.get('x-moon-session') == host.ticket)
                self.assertEqual(req.headers.get('origin'), origin)
                return r.abort('timedout') if outcome == 'timeout' else r.continue_()
            self.assertNotIn('x-moon-session', req.headers)
            if req.url.startswith(origin + '/') and req.method == 'GET':
                return r.continue_()
            if req.method == 'POST' and req.url in {moon_play.session.COORD+'/', *(h+'/' for h in moon_play.session.REALMS)}:
                result = rpc(self.data, req, bool(received) and outcome == 'success')
                return r.fulfill(json=dict(jsonrpc='2.0', id=1, result=result),
                                 headers={'Access-Control-Allow-Origin': origin})
            return r.abort()

        context.route('**/*', route)
        page = context.new_page()
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(origin + '/#moon-mirror?pass=1234.4321&local=' + host.ticket)
        start = page.locator('.mmStart')
        expect(start).to_have_text('Play for win 1 of 2')
        self.assertEqual(page.url, origin + '/#moon-mirror?pass=1234.4321')
        self.assertFalse(page.evaluate("t=>[document.documentElement.outerHTML, JSON.stringify(localStorage), JSON.stringify(sessionStorage)].some(x=>x.includes(t))", host.ticket))
        play(page, 'LRLLRLRRLLRR')
        expect(start).to_have_text('Play for win 2 of 2')
        play(page, 'LRLLLRRRLLRR')
        expect(start).to_be_disabled()
        settle = page.locator('#mpSettle')
        expect(settle).to_be_visible()
        for selector in ['#mpSave', '#moonSettle', '#mpChange', '#mpAuthorize', '#mpRevoke']:
            expect(page.locator(selector)).to_be_hidden()
        self.assertEqual(posts, [])
        settle.evaluate('button=>{button.click();button.click()}')
        if outcome == 'success':
            expect(page.locator('#mpReceipt')).to_contain_text('Owner 1234 · 2680 points')
            self.assertEqual(page.locator('#mpToken').input_value().removeprefix('0x'), self.data['token'])
        else:
            expect(page.locator('#mpProgress')).to_have_text('Settlement pending')
            page.locator('#mpCheck').click()
            expect(page.locator('#mpCheck')).to_be_enabled()
            expect(page.locator('#mpNft')).to_be_hidden()
            settle.evaluate('button=>button.click()')
        expect(settle).to_be_hidden()
        self.assertEqual(posts, [REQUEST])
        self.assertEqual(received, [] if outcome == 'timeout' else [REQUEST])
        self.assertEqual(errors, [])

    def test_two_wins_one_verified_mint(self):
        self.run_client('success')

    def test_timeout_cannot_resend(self):
        self.run_client('timeout')

    def test_server_reply_is_not_ownership(self):
        self.run_client('no_receipt')


if __name__ == '__main__':
    unittest.main()
