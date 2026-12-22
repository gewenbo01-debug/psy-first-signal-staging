"""Offline Aster’s Return delegated NFT tests with the unmodified mcp-16 VM and game rules.

Set PILOT_PSY_CLI to the mcp-16 psy_user_cli executable, DARGO_STD_PATH
to its std.psy and PILOT_DEPS to the release/deps folder. Run
    bash ../pilot-companion/build_vm.sh /tmp/aster-sd-vm
    PILOT_COMPANION_VM=/tmp/aster-sd-vm python3 -B test_contract.py -v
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
CID, OWNER, DELEGATE, CP = 777, 42, 55, 1000
LIMIT, MAX, DIRECT = 1 << 21, (1 << 32) - 1, 1 << 32
FIRST, PERFECT = 38245, 38501
AUTH, REVOKE, SETTLE = 'authorize_moon', 'revoke_moon', 'settle_moon_pass'
METHODS = [
    (AUTH, 3901050046, ['expected_nonce', 'delegate']),
    (REVOKE, 2984929841, ['nonce']),
    (SETTLE, 3969826962, ['owner', 'nonce', 'left_run', 'right_run']),
]


def offline(cmd, packet=None):
    with tempfile.TemporaryDirectory() as home:
        env = {'PATH': os.environ['PATH'], 'HOME': home, 'RUST_LOG': 'off'}
        if 'DARGO_STD_PATH' in os.environ:
            env['DARGO_STD_PATH'] = os.environ['DARGO_STD_PATH']
        return subprocess.check_output(cmd, input=packet, text=True, timeout=30, env=env)


def sdk(words):
    # Compare execution directly with the browser game's scoring and hash code.
    source = """
      import {replay,validateGame} from './src/creator-rules.js'
      import {readFileSync} from 'node:fs'
      const {rules}=validateGame(JSON.parse(readFileSync(process.argv[2],'utf8')))
      import {twoToOne} from './src/poseidon.js'
      const [cid,owner,digest,words]=JSON.parse(process.argv[1])
      const hash=xs=>twoToOne(xs.slice(0,4).map(BigInt),xs.slice(4).map(BigInt)).map(String)
      const scores=words.map(w=>{
        const {win,points}=replay(rules,w)
        return win?points:0
      })
      console.log(JSON.stringify([hash([cid,1,0,0,owner,0,0,0]),hash(digest),scores]))
    """.replace("'./src/", "'" + (ROOT.parent / 'src').as_uri() + '/')
    digest = struct.unpack('>8I', hashlib.sha256((ROOT / 'collection.json').read_bytes()).digest())
    data = json.dumps([CID, OWNER, digest, words])
    token, metadata, scores = json.loads(offline(['node', '--input-type=module', '-e', source, data, ROOT.parent / 'examples/asters-return/game.json']))
    return list(map(int, token)), list(map(int, metadata)), scores


class DelegatedArcade(unittest.TestCase):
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

    def grant(self, current=0, uid=DELEGATE, **kw):
        return self.invoke(AUTH, OWNER, [current, uid], **kw)

    def settle(self, a=PERFECT, b=PERFECT, *, owner=OWNER, nonce=1, actor=DELEGATE, cp=CP+1, **kw):
        return self.invoke(SETTLE, actor, [owner, nonce, a, b], cp=cp, **kw)

    def test_artifact_and_abi(self):
        with tempfile.TemporaryDirectory() as tmp:
            offline([os.environ['PILOT_PSY_CLI'], 'compile', '--source', ROOT / 'main.psy', '--output-dir', tmp])
            for name in ['abi.json', 'compilation_artifact.json', 'circuit_defs.json', 'contract_code.bin']:
                self.assertEqual((Path(tmp) / name).read_bytes(), (BUILD / name).read_bytes(), name)
        abi = json.loads((BUILD / 'abi.json').read_text())['contract']
        self.assertEqual(abi['state_tree_height'], 4)
        self.assertEqual([(s['offset'], s['felt_size']) for s in abi['state']], [(0, 20)])
        self.assertEqual([(m['name'], m['method_id'], [i['name'] for i in m['inputs']])
                          for m in abi['methods']], METHODS)

    def test_atomic_nft_and_one_per_pair(self):
        self.assertEqual(self.grant(), [1, OWNER, DELEGATE, 1, CP+360])
        self.assertEqual(self.read(OWNER), [1, DELEGATE, CP+360, CP])
        token, metadata, scores = sdk([FIRST, PERFECT])
        self.assertEqual(scores, [30, 32])
        self.assertEqual(self.settle(FIRST, PERFECT, cp=CP+360), [3, OWNER, DELEGATE, 1, *token, *metadata])
        self.assertEqual(self.read(DELEGATE, 4, 16), [OWNER, 1, CP+360, 62, FIRST, PERFECT,
                                                      30, 32, *token, *metadata])
        self.assertEqual(self.read(OWNER, 4, 16), [0]*16)
        self.settle(reject='already minted')
        self.grant(1, cp=CP+370)
        self.settle(nonce=2, cp=CP+371, reject='already minted')
        self.grant(2, uid=56, cp=CP+372, reject='delegate locked')
        self.invoke(AUTH, 43, [0, DELEGATE])
        self.settle(owner=43, reject='already minted')

    def test_revocation_and_renewal(self):
        self.grant()
        self.invoke(REVOKE, 43, [1], reject='stale nonce')
        self.invoke(REVOKE, OWNER, [2], reject='stale nonce')
        self.assertEqual(self.invoke(REVOKE, OWNER, [1]), [2, OWNER, DELEGATE, 1, 0])
        self.assertEqual(self.read(OWNER), [1, DELEGATE, 0, CP])
        self.invoke(REVOKE, OWNER, [1], reject='already revoked')
        self.settle(reject='revoked')
        self.grant(1, uid=56, reject='delegate locked')
        self.grant(0, reject='stale nonce')
        self.grant(1, cp=CP+10)
        self.settle(cp=CP+11, reject='stale nonce')
        self.settle(nonce=2, cp=CP+11)
        self.assertEqual(self.read(DELEGATE, 4), [OWNER, 2, CP+11, 64])

    def test_identity_and_window(self):
        self.settle(reject='unauthorized delegate')
        self.grant(cp=0, reject='invalid checkpoint')
        self.grant(cp=MAX-359, reject='invalid checkpoint')
        for uid in [0, LIMIT, OWNER]:
            self.grant(uid=uid, reject='distinct delegate required')
        for uid in [0, LIMIT]:
            self.invoke(AUTH, uid, [0, 55], reject='registered account required')
            self.settle(actor=uid, reject='registered account required')
        self.grant()
        for owner in [0, LIMIT, DELEGATE]:
            self.settle(owner=owner, reject='distinct owner required')
        for cp in [CP-1, CP+361]:
            self.settle(cp=cp, reject='outside grant window')
        for args in [dict(owner=43), dict(actor=56), dict(cid=CID+1)]:
            self.settle(**args, reject='unauthorized delegate')
        for nonce in [0, 2]:
            self.settle(nonce=nonce, reject='stale nonce')
        for method, args in [(AUTH,[1, DELEGATE]), (REVOKE,[1]), (SETTLE,[OWNER,1,PERFECT,PERFECT])]:
            self.invoke(method, DELEGATE if method == SETTLE else OWNER, args,
                        caller=CID, reject='direct wallet call required')

    def test_reviewed_source(self):
        with tempfile.TemporaryDirectory() as tmp:
            report = json.loads(offline(['node', ROOT / 'generate.mjs',
                                         ROOT.parent / 'examples/asters-return', tmp]))
            for name in ['collection.json', 'main.psy', 'plan.json', 'build/contract_code.bin',
                         'build/compilation_artifact.json', 'build/abi.json', 'build/circuit_defs.json']:
                self.assertEqual((Path(tmp) / name).read_bytes(), (ROOT / name).read_bytes(), name)
            self.assertEqual(report['metadataSha256'], hashlib.sha256((ROOT / 'collection.json').read_bytes()).hexdigest())
            self.assertEqual(report['binding'], json.loads((ROOT / 'collection.json').read_text())['binding'])

    def test_other_tables_match_native(self):
        game = json.loads((ROOT.parent / 'examples/asters-return/game.json').read_text())
        small = dict(turns=2, actions=2, start=0, target=3,
                     table=[[[0,0],[1,3],[0,0]], [[0,0],[0,0],[0,3]]])
        long = dict(turns=15, actions=3, start=0, target=14985,
                    table=[[[0,0],[0,0],[0,3],[0,999]]])
        for rules, solution in [(small,[1,2]), (long,[3]*15)]:
            with self.subTest(turns=rules['turns']), tempfile.TemporaryDirectory() as tmp:
                folder = Path(tmp)
                sdk, native = folder / 'sdk', folder / 'native'
                game.update(id='new-game', title='Twilight', rules=rules, solution=solution,
                            buttons=['A','B','C'][:rules['actions']])
                (folder / 'game.json').write_text(json.dumps(game))
                (folder / 'scene.html').write_text('<main>Twilight</main>')
                offline(['node', ROOT / 'generate.mjs', folder, sdk])
                offline([os.environ['PILOT_PSY_CLI'], 'compile', '--source', sdk / 'main.psy', '--output-dir', native])
                for name in ['contract_code.bin', 'compilation_artifact.json', 'abi.json', 'circuit_defs.json']:
                    self.assertEqual((sdk / 'build' / name).read_bytes(), (native / name).read_bytes(), name)

    def test_both_replays(self):
        self.grant()
        for bad, reason in [(0, 'invalid action'), (0x5555, 'winning replay required'),
                            (PERFECT | (1 << 16), 'extra turn data'), (1 << 40, 'extra turn data'),
                            *[(PERFECT | (3 << (2*i)), 'invalid action') for i in range(8)],
                            *[(PERFECT & ~(3 << (2*i)), 'invalid action') for i in range(8)]]:
            self.settle(bad, PERFECT, reject=reason)
            self.settle(PERFECT, bad, reject=reason)
        self.assertEqual(self.read(DELEGATE, 4, 16), [0]*16)

    def test_all_256_routes_in_either_slot(self):
        self.grant()
        words = [sum((1+((n>>i)&1)) << (2*i) for i in range(8)) for n in range(256)]
        token, metadata, scores = sdk(words)
        self.assertEqual([(w,s) for w,s in zip(words,scores) if s], [(FIRST,30),(PERFECT,32)])
        for w,score in zip(words, scores):
            for a,b,left,right in [(w,PERFECT,score,32),(PERFECT,w,32,score)]:
                with self.subTest(a=a,b=b):
                    if not score:
                        self.settle(a,b,reject='winning replay required')
                        continue
                    saved = self.state.copy()
                    self.assertEqual(self.settle(a,b), [3,OWNER,DELEGATE,1,*token,*metadata])
                    self.assertEqual(self.read(DELEGATE,8), [a,b,left,right])
                    self.assertEqual(self.read(DELEGATE,4)[3], left+right)
                    self.state = saved


if __name__ == '__main__':
    unittest.main()
