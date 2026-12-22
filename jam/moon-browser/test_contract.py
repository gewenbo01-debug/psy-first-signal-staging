"""Offline Moon Browser tests with the unmodified mcp-16 VM and game rules.

Set PILOT_PSY_CLI to the mcp-16 psy_user_cli executable, DARGO_STD_PATH
to its std.psy and PILOT_DEPS to the release/deps folder. Run
    bash ../pilot-companion/build_vm.sh /tmp/moon-vm
    PILOT_COMPANION_VM=/tmp/moon-vm python3 -B test_contract.py -v
These tests simulate the account context. They do not sign or broadcast.
"""
import hashlib
import json
import os
from pathlib import Path
import struct
import subprocess
import tempfile
import unittest

ROOT = Path(__file__).resolve().parent
BUILD = ROOT / 'build'
CID, OWNER, CP = 777, 42, 1000
LIMIT, MAX, DIRECT = 1 << 21, (1 << 32) - 1, 1 << 32
PERFECT = 0xA5A659
AUTH, REVOKE, SETTLE = 'authorize_moon', 'revoke_moon', 'settle_moon_pass'
METHODS = [
    (AUTH, 2744182197, ['expected_nonce']),
    (REVOKE, 2984929841, ['nonce']),
    (SETTLE, 2022326337, ['nonce', 'left_run', 'right_run']),
]


def offline(cmd, packet=None):
    with tempfile.TemporaryDirectory(dir=ROOT) as home:
        env = {'PATH': os.environ['PATH'], 'HOME': home, 'RUST_LOG': 'off'}
        if 'DARGO_STD_PATH' in os.environ:
            env['DARGO_STD_PATH'] = os.environ['DARGO_STD_PATH']
        return subprocess.check_output(cmd, input=packet, text=True, timeout=30, env=env)


def sdk(words, cid=CID, owner=OWNER):
    # Compare execution directly with the browser game's scoring and hash code.
    source = """
      import {moonScore} from './src/moon-chain.js'
      import {twoToOne} from './src/poseidon.js'
      const [cid,owner,digest,words]=JSON.parse(process.argv[1])
      const hash=xs=>twoToOne(xs.slice(0,4).map(BigInt),xs.slice(4).map(BigInt)).map(String)
      const scores=words.map(w=>{
        const {win,points}=moonScore(w)
        return win?points:0
      })
      console.log(JSON.stringify([hash([cid,1,0,0,owner,0,0,0]),hash(digest),scores]))
    """.replace("'./src/", "'" + (ROOT.parent / 'src').as_uri() + '/')
    digest = struct.unpack('>8I', hashlib.sha256((ROOT / 'collection.json').read_bytes()).digest())
    data = json.dumps([cid, owner, digest, words])
    token, metadata, scores = json.loads(offline(['node', '--input-type=module', '-e', source, data]))
    return list(map(int, token)), list(map(int, metadata)), scores


class MoonBrowser(unittest.TestCase):
    def setUp(self):
        self.state = {}
        self.vm = os.environ['PILOT_COMPANION_VM']

    def read(self, uid, first=0, size=4):
        return [self.state.get((uid, CID, n), 0) for n in range(first, first+size)]

    def invoke(self, method, actor, args, *, cp=CP, cid=CID, caller=DIRECT, reject=None):
        slots = [[*pos, value] for pos, value in self.state.items()]
        data = [method, actor, cid, caller, cp, '0'*64, slots, args]
        out = json.loads(offline([self.vm, BUILD / 'circuit_defs.json'], json.dumps(data)))
        if reject:
            self.assertFalse(out['success'])
            self.assertEqual(out['failure']['message'], reject)
            return
        self.assertTrue(out['success'], out['failure'])
        self.assertEqual(out['outputs'], [])
        for w in out['state_writes']:
            self.assertEqual((w['user_id'], w['contract_id']), (actor, cid))
            self.assertTrue(w['condition'])
            for i, v in enumerate(w['new_value'], w['slot_index']):
                self.state[actor, cid, i] = v
        event, = out['events']
        self.assertEqual((event['user_id'], event['contract_id'], event['checkpoint_id']), (actor, cid, cp))
        return event['data']

    def grant(self, current=0, *, actor=OWNER, **kw):
        return self.invoke(AUTH, actor, [current], **kw)

    def settle(self, a=PERFECT, b=PERFECT, *, nonce=1, actor=OWNER, cp=CP+1, **kw):
        return self.invoke(SETTLE, actor, [nonce, a, b], cp=cp, **kw)

    def test_artifact_and_abi(self):
        with tempfile.TemporaryDirectory(dir=ROOT) as tmp:
            offline([os.environ['PILOT_PSY_CLI'], 'compile', '--source', ROOT / 'main.psy', '--output-dir', tmp])
            for name in ['abi.json', 'compilation_artifact.json', 'circuit_defs.json', 'contract_code.bin']:
                self.assertEqual((Path(tmp) / name).read_bytes(), (BUILD / name).read_bytes(), name)
        abi = json.loads((BUILD / 'abi.json').read_text())['contract']
        self.assertEqual(abi['state_tree_height'], 4)
        self.assertEqual([(s['offset'], s['felt_size']) for s in abi['state']], [(0, 20)])
        self.assertEqual([(m['name'], m['method_id'], [i['name'] for i in m['inputs']])
                          for m in abi['methods']], METHODS)
        self.assertEqual((ROOT / 'collection.json').read_bytes(),
                         (ROOT.parent / 'moon-pass/collection.json').read_bytes())

    def test_settlement_is_atomic_and_final(self):
        self.assertEqual(self.grant(), [1, OWNER, OWNER, 1, CP+360])
        self.assertEqual(self.read(OWNER), [1, OWNER, CP+360, CP])
        token, metadata, scores = sdk([PERFECT, PERFECT])
        self.assertEqual(scores, [1500, 1500])
        self.assertEqual(self.settle(cp=CP+360), [3, OWNER, OWNER, 1, *token, *metadata])
        self.assertEqual(self.read(OWNER, 4, 16), [OWNER, 1, CP+360, 3000, PERFECT, PERFECT,
                                                 1500, 1500, *token, *metadata])
        before = self.state.copy()
        self.settle(cp=CP+360, reject='already minted')
        self.grant(1, cp=CP+370, reject='already minted')
        self.invoke(REVOKE, OWNER, [1], cp=CP+371, reject='already minted')
        self.assertEqual(self.state, before)

    def test_revocation_and_renewal(self):
        self.grant()
        self.invoke(REVOKE, 43, [1], reject='stale nonce')
        self.invoke(REVOKE, OWNER, [2], reject='stale nonce')
        self.assertEqual(self.invoke(REVOKE, OWNER, [1]), [2, OWNER, OWNER, 1, 0])
        self.assertEqual(self.read(OWNER), [1, OWNER, 0, CP])
        self.invoke(REVOKE, OWNER, [1], reject='already revoked')
        self.settle(reject='revoked')
        self.grant(0, reject='stale nonce')
        self.grant(1, cp=CP+10)
        self.settle(cp=CP+11, reject='stale nonce')
        self.settle(nonce=2, cp=CP+11)
        self.assertEqual(self.read(OWNER, 4), [OWNER, 2, CP+11, 3000])

    def test_direct_wallet_and_authority(self):
        self.settle(reject='stale nonce')
        self.settle(nonce=0, reject='stale nonce')
        for uid in (0, LIMIT):
            self.grant(actor=uid, reject='registered account required')
            self.settle(actor=uid, reject='registered account required')
        self.grant()
        for kwargs in [dict(actor=43), dict(cid=CID+1), dict(nonce=0), dict(nonce=2)]:
            self.settle(**kwargs, reject='stale nonce')
        for method, args in [(AUTH, [1]), (REVOKE, [1]), (SETTLE, [1, PERFECT, PERFECT])]:
            self.invoke(method, OWNER, args, caller=CID, reject='direct wallet call required')
        self.state[OWNER, CID, 1] = 43
        self.settle(reject='wrong owner')
        self.invoke(REVOKE, OWNER, [1], reject='wrong owner')

    def test_boundaries(self):
        self.grant(cp=0, reject='invalid checkpoint')
        self.grant(cp=MAX-359, reject='invalid checkpoint')
        self.grant()
        self.settle(cp=CP-1, reject='outside grant window')
        self.settle(cp=CP+361, reject='outside grant window')
        self.grant(1, cp=MAX-360)
        self.assertEqual(self.read(OWNER), [2, OWNER, MAX, MAX-360])
        self.settle(nonce=1, cp=MAX, reject='stale nonce')
        self.settle(nonce=2, cp=MAX)
        self.grant(actor=LIMIT-1)
        self.settle(actor=LIMIT-1, cp=CP)
        self.state[43, CID, 0] = MAX
        self.grant(MAX, actor=43, reject='stale nonce')

    def test_token_domain(self):
        tokens = set()
        for actor, cid in [(OWNER, CID), (43, CID), (OWNER, CID+1)]:
            self.grant(actor=actor, cid=cid)
            token, metadata, _ = sdk([], cid, actor)
            self.assertEqual(self.settle(actor=actor, cid=cid), [3, actor, actor, 1, *token, *metadata])
            tokens.add(tuple(token))
        self.assertEqual(len(tokens), 3)

    def test_both_replays(self):
        self.grant()
        nine, eight = PERFECT & ~63, PERFECT & ~255
        for bad, reason in [(0, 'winning replay required'), (eight, 'winning replay required'),
                            (PERFECT | (1 << 24), 'extra wave data'), (1 << 40, 'extra wave data'),
                            *[(PERFECT | (3 << (2*i)), 'invalid choice') for i in range(12)]]:
            self.settle(bad, PERFECT, reject=reason)
            self.settle(PERFECT, bad, reject=reason)
        self.assertEqual(self.read(OWNER, 4, 16), [0]*16)
        words = [nine, PERFECT, PERFECT & ~3, PERFECT ^ (3 << 12), PERFECT & ~(3 << 22)]
        token, metadata, scores = sdk(words)
        for i, a in enumerate(words):
            b = words[-1-i]
            saved = self.state.copy()
            self.assertEqual(self.settle(a, b), [3, OWNER, OWNER, 1, *token, *metadata])
            self.assertEqual(self.read(OWNER, 8), [a, b, scores[i], scores[-1-i]])
            self.assertEqual(self.read(OWNER, 4)[3], scores[i]+scores[-1-i])
            self.state = saved


if __name__ == '__main__':
    unittest.main()
