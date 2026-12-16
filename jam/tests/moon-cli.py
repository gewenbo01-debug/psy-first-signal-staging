"""Offline Moon Mirror automation tests. No native signer, credentials or live RPC."""
from contextlib import redirect_stdout
import hashlib
import importlib.util
from io import StringIO
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from types import SimpleNamespace
import unittest
from unittest.mock import patch

path = Path(__file__).resolve().parents[1] / 'scripts/moon-staging.py'
spec = importlib.util.spec_from_file_location('moon_cli', path)
moon = importlib.util.module_from_spec(spec)
spec.loader.exec_module(moon)

PILOT = 42
HASH = 'aa' * 32
CODE = {'state_tree_height': 3, 'functions': [
    dict(method_id=643843111, num_inputs=2, num_outputs=0, vm_type=1, code=[1, 2, 3])]}
PERFECT = ['--expected-round', '0', '--moves', 'LRLLRLRRLLRR']


class MoonCLI(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.base = Path(tmp.name)
        self.work = self.base / 'receipts'
        self.config = self.base / 'cfg'
        self.config.write_text(json.dumps({'defaultNetwork': 'test', 'networks': {'test': moon.PINNED}}))
        self.calls = []
        self.registered = self.owner = PILOT
        self.code = CODE
        self.available = 100
        self.fail = False
        self.data = [0] * 8
        self.events = []
        for mock in [
            patch.object(moon, 'os', SimpleNamespace(environ={'PSY_CONFIG_PATH': str(self.config)}, fsync=moon.os.fsync)),
            patch.object(moon, 'CODE_SHA', hashlib.sha256(bytes([1, 2, 3])).hexdigest()),
            patch.object(moon, 'fetch', self.fake_fetch),
            patch.object(moon, 'subprocess', SimpleNamespace(run=self.fake_native, DEVNULL=-3)),
        ]:
            mock.start()
            self.addCleanup(mock.stop)

    def fake_fetch(self, url, body=None):
        self.events.append(url)
        if body is None:
            self.assertEqual(url, moon.SERVICES + '/api/v1/transaction/hash/' + HASH)
            return {'data': dict(content_hash=HASH, tx_type='DeployContract', owner_user_id=self.owner,
                                 status='included', result={'contract_id': 55}, included_checkpoint_id=10)}
        method = body['method']
        self.assertIn(url, [moon.COORD, moon.REALMS[0]])
        if method == 'psy_get_user_contract_state_tree_leaf_hash':
            cp, uid, cid, index = body['params']
            self.assertEqual(uid, PILOT)
            words = self.data[4*index:4*index+4] if cid == 55 else [self.available]
            value = sum(x << (64*i) for i, x in enumerate(words))
            return {'result': f'{value:064x}'}
        return {'result': {
            'psy_get_latest_checkpoint_id': 12,
            'psy_get_user_leaf_data': {'public_key': HASH, 'user_id': PILOT},
            'psy_get_contract_code_definition': self.code,
        }[method]}

    def fake_native(self, args, **kwargs):
        self.assertEqual([kwargs[k] for k in ('stdin', 'stdout', 'stderr')], [-3]*3)
        cmd = args[1]
        self.calls.append(cmd)
        if cmd == 'wallet':
            result = dict(public_key_hash=HASH)
        elif cmd == 'get-user-id':
            result = dict(status='registered', user_id=self.registered, public_key_hash=HASH)
        elif cmd == 'deploy-contract':
            target = args[args.index('--output-path') + 1]
            Path(target).write_text(json.dumps({'deploy_contract': {'code_definition': CODE}}))
            result = dict(tx_hash=HASH)
        else:
            self.assertEqual(cmd, 'call')
            self.assertEqual(args[args.index('--method-name')+1], 'settle_moon')
            self.assertEqual(json.loads(args[args.index('--inputs')+1]), [0, 10856025])
            self.assertIn('--wait-until-confirmation', args)
            if self.fail:
                return SimpleNamespace(returncode=1)
            self.data = [1, 10856025, 12, 1500, 1500, 1, 11, 1]
            result = dict(transaction_hash=HASH, status='confirmed', user_id=PILOT, confirmed_checkpoint=12)
        Path(args[-1]).write_text(json.dumps(result))
        return SimpleNamespace(returncode=0)

    def invoke(self, *args):
        with redirect_stdout(StringIO()) as log:
            moon.main([*args, '--uid', str(PILOT), '--work', str(self.work)])
        return json.loads(log.getvalue().splitlines()[-1])

    def test_plan_never_runs_cli_or_rpc(self):
        self.assertEqual(self.invoke()['action'], 'offline_plan')
        self.assertEqual(self.invoke('settle', *PERFECT)['points'], 1500)
        self.assertEqual(self.invoke('plan', '--moves=------------')['points'], 0)
        self.assertEqual(self.invoke('plan', '--moves=LLLLLLLLLLLL')['points'], 620)
        for args in [['--send'], ['confirm', '--send'], ['plan', '--moves=wrong']]:
            with self.assertRaises(moon.Stop):
                self.invoke(*args)
        self.assertFalse(self.work.exists() or self.events or self.calls)

    def test_one_send_and_read_only_recovery(self):
        self.assertEqual(self.invoke('deploy', '--send')['current_round'], 0)
        with self.assertRaises(moon.Stop):
            self.invoke('deploy', '--send')
        self.assertEqual(self.invoke('settle', *PERFECT, '--send')['points'], 1500)
        calls = list(self.calls)
        self.assertEqual(self.invoke('confirm', '--expected-round', '0')['action'], 'settled')
        with self.assertRaises(moon.Stop):
            self.invoke('settle', *PERFECT, '--send')
        self.data[3] -= 1
        with self.assertRaises(moon.Stop):
            self.invoke('confirm', '--expected-round', '0')
        self.assertEqual(self.calls, calls)

    def test_wrong_account_balance_or_network_stops_before_deploy(self):
        self.registered = PILOT+1
        with self.assertRaises(moon.Stop):
            self.invoke('deploy', '--send')
        self.registered, self.available = PILOT, 0
        with self.assertRaises(moon.Stop):
            self.invoke('deploy', '--send')
        self.config.write_text(self.config.read_text().replace(moon.COORD, 'https://invalid.example'))
        self.available = 100
        with self.assertRaises(moon.Stop):
            self.invoke('deploy', '--send')
        self.assertNotIn('deploy-contract', self.calls)

    def test_wrong_owner_and_wrong_contract(self):
        self.invoke('deploy', '--send')
        self.owner += 1
        with self.assertRaises(moon.Stop):
            self.invoke('settle', *PERFECT, '--send')
        self.owner = PILOT
        self.code = dict(CODE, state_tree_height=4)
        with self.assertRaises(moon.Stop):
            self.invoke('settle', *PERFECT, '--send')
        self.assertNotIn('call', self.calls)

    def test_unknown_outcome_never_retried(self):
        self.invoke('deploy', '--send')
        self.fail = True
        for _ in range(2):
            with self.assertRaises(moon.Stop):
                self.invoke('settle', *PERFECT, '--send')
        self.assertEqual(self.calls.count('call'), 1)
        with self.assertRaises(moon.Stop):
            self.invoke('confirm', '--expected-round', '0')


if __name__ == '__main__':
    unittest.main()
