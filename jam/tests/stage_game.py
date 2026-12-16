"""Hermetic release tests. All compiler, signer, service and chain calls are local doubles."""
import hashlib
from contextlib import redirect_stderr
from io import StringIO
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from scripts import stage_game as runner

chain = runner.chain
GAME = dict(id='test-game', rules={'version': 1})
DEPLOY, SETTLE = '12' * 32, '34' * 32
CODE = dict(state_tree_height=3, functions=[
    dict(method_id=987654, num_inputs=2, num_outputs=0, vm_type=1, code=[1, 2, 3])])
AFTER = [1, 5, 2, 60, 60, 1, 12, 1]


class Rules:
    @staticmethod
    def validate_rules(definition):
        if not definition.get('version'):
            raise ValueError('Invalid game')

    @staticmethod
    def score(definition, moves):
        return dict(state=2, points=60, win=True)

    @staticmethod
    def compile_rules(definition, out):
        (out / 'build').mkdir()
        (out / 'build/compilation_artifact.json').write_bytes(b'{}')
        return dict(artifact_sha256=hashlib.sha256(b'{}').hexdigest(),
                    code_sha256=hashlib.sha256(bytes([1, 2, 3])).hexdigest(), method_id=987654)

    @staticmethod
    def simulate_check(definition, out):
        pass


class StageGame(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.work = Path(tmp.name) / 'release'
        self.calls = []
        self.fail = None
        self.owner = 32
        self.code = CODE
        self.slots = {11: [0]*8, 14: [0]*8, 15: AFTER[:]}
        for mock in (patch.object(runner, 'rules', Rules),
                     patch.object(chain, 'native', self.native),
                     patch.object(chain, 'fetch', self.fetch),
                     patch.object(chain, 'preflight', return_value=('fake-cli', []))):
            result = mock.start()
            if mock.attribute == 'preflight':
                self.preflight = result
            self.addCleanup(mock.stop)
        log = redirect_stderr(StringIO())
        log.__enter__()
        self.addCleanup(log.__exit__, None, None, None)

    def fetch(self, url, payload=None):
        if payload is None:
            self.assertEqual(url, chain.SERVICES + '/api/v1/transaction/hash/' + DEPLOY)
            return {'data': dict(content_hash=DEPLOY, tx_type='DeployContract', owner_user_id=self.owner,
                                 status='included', result={'contract_id': 101}, included_checkpoint_id=10)}
        method, params = payload['method'], payload['params']
        if method == 'psy_get_user_contract_state_tree_leaf_hash':
            self.assertEqual(url, chain.REALMS[0])
            cp, uid, cid, index = params
            self.assertEqual((uid, cid), (32, 101))
            words = self.slots[cp][4*index:4*index+4]
            return {'result': ''.join(f'{v:016x}' for v in reversed(words))}
        self.assertEqual(url, chain.COORD)
        return {'result': {'psy_get_latest_checkpoint_id': 11, 'psy_get_contract_code_definition': self.code}[method]}

    def native(self, cli, args, path):
        self.assertEqual(cli, 'fake-cli')
        self.calls.append(args[0])
        if self.fail == args[0]:
            raise chain.Stop('Simulated uncertain submission.')
        if args[0] == 'deploy-contract':
            self.assertEqual(Path(args[args.index('--contract-path')+1]).read_bytes(), b'{}')
            ready = Path(args[args.index('--output-path')+1])
            ready.write_text(json.dumps({'deploy_contract': {'code_definition': CODE}}))
            result = dict(tx_hash=DEPLOY)
        else:
            self.assertEqual(args, ['call', '--contract-id', '101', '--method-name', 'settle_game',
                                    '--inputs', '[0, 5]', '--wait-until-confirmation'])
            result = dict(status='confirmed', transaction_hash=SETTLE, user_id=32, confirmed_checkpoint=15)
        path.write_text(json.dumps(result))
        return result

    def run_release(self, **kwargs):
        args = dict(game=GAME, workspace=self.work, uid=32, moves=5)
        return runner.stage(**{**args, **kwargs})

    def test_fresh_and_read_only_recovery(self):
        with self.assertRaises(chain.Stop):
            self.run_release()
        self.assertFalse(self.work.exists() or self.calls)
        proof = self.run_release(send=True)
        self.assertEqual(proof, dict(cid=101, uid=32, deployHash=DEPLOY, deployCp=10, txHash=SETTLE,
                                    cp=15, execution=12, moves=5, state=2, points=60, win=True,
                                    artifactHash=hashlib.sha256(b'{}').hexdigest(),
                                    codeHash=hashlib.sha256(bytes([1, 2, 3])).hexdigest(), methodId=987654))
        self.assertEqual(proof, self.run_release())
        self.assertEqual(proof, self.run_release(send=True))
        self.assertEqual(proof, runner.verify(GAME, proof))
        self.assertEqual(self.calls, ['deploy-contract', 'call'])
        self.assertEqual(self.preflight.call_count, 2)

    def test_invalid_release_workspace_and_inputs(self):
        for kwargs in [dict(workspace=chain.ROOT), dict(moves=True), dict(uid=0), dict(send='yes')]:
            with self.assertRaises(chain.Stop):
                self.run_release(**{'send': True, **kwargs})
        self.assertFalse(self.calls)
        self.run_release(send=True)
        for kwargs in [dict(game=dict(GAME, id='another')), dict(game=dict(GAME, rules={'version': 2})),
                       dict(moves=4), dict(uid=55)]:
            with self.assertRaises(chain.Stop):
                self.run_release(send=True, **kwargs)
        self.assertEqual(self.calls, ['deploy-contract', 'call'])

    def test_unsafe_deployment_never_settled(self):
        self.owner = 99
        with self.assertRaises(chain.Stop):
            self.run_release(send=True)
        self.owner = 32
        self.code = dict(CODE, state_tree_height=2)
        with self.assertRaises(chain.Stop):
            self.run_release(send=True)
        self.code = CODE
        self.slots[11][7] = 1
        with self.assertRaises(chain.Stop):
            self.run_release(send=True)
        self.slots[11][7] = 0
        with self.assertRaises(chain.Stop):
            self.run_release()
        self.assertEqual(self.calls, ['deploy-contract'])
        self.run_release(send=True)
        self.assertEqual(self.calls, ['deploy-contract', 'call'])

    def test_unresolved_sends_never_retried(self):
        for cmd in ['deploy-contract', 'call']:
            self.work = self.work.parent / cmd
            self.fail = cmd
            self.calls.clear()
            for permission in [True, False, True]:
                with self.assertRaises(chain.Stop):
                    self.run_release(send=permission)
            self.assertEqual(self.calls.count(cmd), 1)

    def test_reject_public_proof_tampering_and_history_mismatch(self):
        proof = self.run_release(send=True)
        for key, value in [('uid', 100), ('cid', 212), ('win', 1), ('points', 61), ('execution', 9),
                           ('codeHash', SETTLE), ('artifactHash', DEPLOY), ('txHash', 'x')]:
            with self.assertRaises(chain.Stop):
                runner.verify(GAME, {**proof, key: value})
        for cp in [14, 15]:
            for i in range(8):
                self.slots[cp][i] ^= 1
                with self.assertRaises(chain.Stop):
                    runner.verify(GAME, proof)
                self.slots[cp][i] ^= 1
        self.code = dict(CODE, functions=[dict(CODE['functions'][0], code=[0])])
        with self.assertRaises(chain.Stop):
            runner.verify(GAME, proof)
        self.assertEqual(self.preflight.call_count, 2)


if __name__ == '__main__':
    unittest.main()
