"""Offline Moon Pass session tests. All accounts, CLI commands and RPCs are fixtures."""
import copy
import json
import os
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
import moon_session as m
import moon_policy as sd

OWNER, CID, DELEGATE, CP = 42, 1657, 1200041, 480000
WIN = sum((1 if value == 'L' else 2) << (2*i) for i, value in enumerate('LRLLRLRRLLRR'))
REQUEST = dict(schema=m.SCHEMA, cid=CID, owner=OWNER, delegate=DELEGATE, nonce=1, runs=[WIN, WIN])
KEY = 'a1' * 32
FINGERPRINT = 'ce02ca16d49579da5363ab62e056a7dc6ec9732275a9a5e2a9be39c30d27ceee'
SECRET = 'simulation-phrase-only'


class SessionTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.path = Path(tmp.name).resolve()
        self.work = self.path / 'private'
        self.file = self.path / 'replays.json'
        self.file.write_text(json.dumps(REQUEST))
        self.cfg = self.path / 'config.json'
        self.cfg.write_text(json.dumps(dict(defaultNetwork='stage', networks={'stage':m.NETWORK})))
        env = dict(MOON_SESSION_PASSWORD=SECRET, PSY_STAGING_CLI=sys.executable,
                   PSY_CONFIG_PATH=str(self.cfg), PRIVATE_KEY='never-forward',
                   KEYSTORE_PATH='/never-forward', WALLET_PASSWORD='never-forward',
                   SD_KEY_DEFINITION='never-forward', PATH=os.environ['PATH'])
        self.enterContext(patch.dict(os.environ, env, clear=True))
        self.commands = []
        self.cp = CP
        self.state = {}
        self.key = KEY
        self.registered = False
        self.uncertain = False
        self.enterContext(patch.object(m, 'rpc', side_effect=self.rpc))
        self.enterContext(patch.object(m, 'registration', return_value=KEY))
        self.enterContext(patch.object(m, 'checkpoint', side_effect=lambda _: self.cp))
        self.enterContext(patch.object(m, 'create_prompt', side_effect=self.create))
        self.enterContext(patch.object(m.subprocess, 'run', side_effect=self.native))
        self.enterContext(patch.object(m.time, 'sleep'))
        self.hashes = [[1, 2, 3, 4], [5, 6, 7, 8]]
        self.enterContext(patch.object(m, 'commitments', return_value=self.hashes))

    def invoke(self, action, *, send=True):
        argv = [action, '--owner', str(OWNER), '--work', str(self.work)]
        if action == 'settle':
            argv += ['--file', str(self.file)]
        if action not in ('status', 'confirm') and send:
            argv.append('--send')
        return m.run(argv)

    def create(self, argv, env, folder, secret):
        self.assertEqual(secret, SECRET)
        self.assertNotIn(secret, repr(argv)+repr(env))
        self.assertEqual(argv[1:4], ['wallet','create','--output'])
        self.assertFalse(set(env) & {'PRIVATE_KEY','KEYSTORE_PATH','WALLET_PASSWORD','MOON_SESSION_PASSWORD'})
        path = Path(argv[4])
        path.touch(mode=0o600)  # Stub path, no keystore generated.
        m.reserve(Path(argv[-1]), {'created': True, 'keystore_path': str(path)})

    def native(self, argv, env, **kwargs):
        self.commands.append(argv)
        self.assertNotIn(SECRET, repr(argv))
        self.assertNotIn('never-forward', repr(env))
        self.assertFalse(kwargs['shell'])
        if argv[1:3] == ['wallet', 'sd-key-policy-fingerprint']:
            self.assertNotIn(SECRET, repr(env))
            self.assertEqual(m.load(Path(argv[-1])), sd.policy(OWNER,CID))
            return m.subprocess.CompletedProcess(argv, 0, FINGERPRINT.encode()+b'\n')
        self.assertEqual(kwargs['stdout'], m.subprocess.DEVNULL)
        self.assertEqual(kwargs['stderr'], m.subprocess.DEVNULL)
        self.assertEqual(kwargs['stdin'], m.subprocess.DEVNULL)
        if argv[1] != 'get-user-id':
            self.assertEqual(env['WALLET_PASSWORD'], SECRET)
            self.assertEqual(env['KEYSTORE_PATH'], str(self.work / 'session.keystore'))
            self.assertEqual(argv[argv.index('--sign-type') + 1], 'sd-key-dpn')
            self.assertEqual(m.load(Path(argv[argv.index('--sd-key-definition')+1])), sd.policy(OWNER,CID))
        else:
            self.assertNotIn(SECRET, repr(env))
        if argv[1] == 'wallet':
            reply = dict(public_key_hash=self.key, keystore_path=env['KEYSTORE_PATH'])
        elif argv[1] == 'get-user-id':
            reply = dict(public_key_hash=KEY, status='registered' if self.registered else 'not_registered',
                         user_id=DELEGATE if self.registered else None)
        elif argv[1] == 'register-user':
            self.assertTrue((self.work / 'register.started').exists())
            self.registered = True
            reply = dict(public_key_hash=KEY, status='pending', user_id=None)
        elif argv[1] == 'call':
            self.assertTrue((self.work / 'settle-1.started').exists())
            self.assertIn('--wait-until-confirmation', argv)
            self.assertEqual(m.load(Path(argv[argv.index('--contract-calls-file')+1])), [
                {'contract_id': 0, 'method_name': 'claim', 'inputs': [OWNER]},
                {'contract_id': CID, 'method_name': 'settle_moon_pass', 'inputs': [OWNER, 1, WIN, WIN]}])
            if self.uncertain:
                return m.subprocess.CompletedProcess(argv, 1)
            self.cp += 1
            self.state[DELEGATE, CID, 1] = [OWNER, 1, self.cp, 3000]
            self.state[DELEGATE, CID, 2] = [WIN, WIN, 1500, 1500]
            self.state[DELEGATE, CID, 3], self.state[DELEGATE, CID, 4] = copy.deepcopy(self.hashes)
            reply = dict(network='stage', user_id=DELEGATE, status='confirmed',
                         confirmed_checkpoint=self.cp, transaction_hash='be'*32)
        else:
            self.fail('Unexpected CLI action.')
        m.reserve(Path(argv[argv.index('--result-file')+1]), reply)
        return m.subprocess.CompletedProcess(argv, 0)

    def rpc(self, server, method, params):
        if method == 'get_latest_checkpoint_id':
            return self.cp
        cp, uid = params[:2]
        self.assertEqual(cp, self.cp)
        self.assertEqual(server, m.REALMS[uid >> 20])
        if method == 'get_user_leaf_data':
            return dict(user_id=uid, public_key=KEY if uid == DELEGATE else 'ca'*32)
        self.assertEqual(method, 'get_user_contract_state_tree_leaf_hash')
        words = self.state.get(tuple(params[1:]), [0]*4)
        return ''.join(f'{x:016x}' for x in reversed(words))

    def funding(self, amount):
        for uid, i, value in [(OWNER, 3+2*DELEGATE, amount+110), (DELEGATE, 4+2*OWNER, 110)]:
            self.state[uid,0,i//4] = [value if j == i%4 else 0 for j in range(4)]

    def ready(self):
        self.assertEqual(self.invoke('create')['action'], 'created')
        result = self.invoke('register')
        self.assertEqual(result['delegate'], DELEGATE)
        self.assertEqual(result['policyFingerprint'], FINGERPRINT)
        self.assertEqual(result['url'], m.URL + f'{OWNER}.{DELEGATE}')
        self.assertEqual(m.load(self.work / 'invitation.json'), dict(owner=OWNER, delegate=DELEGATE, cid=CID))
        self.state[OWNER,CID,0] = [1, DELEGATE, CP+360, CP]
        self.funding(sd.MAX_FEE)

    def test_offline_plans_never_read_credentials_or_use_cli(self):
        os.environ.clear()
        for action in ['create', 'register', 'settle']:
            self.assertEqual(self.invoke(action, send=False)['action'], 'offline_plan')
        self.assertEqual(self.commands, [])
        self.assertFalse(self.work.exists())
        m.rpc.assert_not_called()
        m.create_prompt.assert_not_called()

    def test_reject_browser_control_of_accounts_and_calls(self):
        for changes in [dict(extra=0), dict(schema='unknown'), dict(delegate=OWNER), dict(delegate=2**21),
                        dict(owner=True), dict(cid=1), dict(nonce=True), dict(nonce=0), dict(nonce=2**32),
                        dict(runs=[WIN]), dict(runs=[WIN,'1']), dict(runs=[WIN, False]),
                        dict(runs=[WIN,0]), dict(runs=[WIN,WIN | 3]), dict(runs=[WIN, 1 << 24])]:
            with self.subTest(changes=changes), self.assertRaises(m.Stop):
                m.request({**REQUEST, **changes}, OWNER, CID)
        with self.assertRaises(m.Stop):
            m.parse(b'{"owner":2,"owner":42}')
        self.assertEqual(m.score(WIN), 1500)
        self.assertEqual(m.score(WIN & ~63), 1110)

    def test_all_steps_verify_both_hashes_and_recover_without_password(self):
        self.ready()
        self.assertEqual(self.invoke('status')['inward'], sd.MAX_FEE)
        result = self.invoke('settle')
        self.assertEqual(result['action'], 'mint_confirmed')
        self.assertEqual(result['scores'], [1500,1500])
        self.assertEqual(result['transactionHash'], 'be'*32)
        with self.assertRaises(m.Stop):
            self.invoke('settle')
        del os.environ['MOON_SESSION_PASSWORD']
        self.assertEqual(self.invoke('confirm'), result)
        (self.work / 'settle-1.json').unlink()
        self.assertIsNone(self.invoke('confirm')['transactionHash'])
        for i in (2,3,4):
            self.state[DELEGATE,CID,i][0] += 1
            with self.assertRaises(m.Stop):
                self.invoke('confirm')
            self.state[DELEGATE,CID,i][0] -= 1
        self.assertEqual(sum(args[1]=='call' for args in self.commands), 1)
        self.assertFalse(any(SECRET.encode() in f.read_bytes() for f in self.work.iterdir()))

    def test_no_rebroadcast_on_uncertain_receipt(self):
        self.ready()
        self.assertFalse(self.invoke('status')['pending'])
        self.uncertain = True
        for _ in range(2):
            with self.assertRaises(m.Stop):
                self.invoke('settle')
            self.assertTrue(self.invoke('status')['pending'])
        with self.assertRaises(m.Stop):
            self.invoke('confirm')
        self.assertEqual(sum(args[1]=='call' for args in self.commands), 1)

    def test_chain_recovery_handles_interrupted_receipts_without_claiming_a_hash(self):
        self.ready()
        self.invoke('settle')
        self.state[DELEGATE,CID,1][2] = CP  # Execution used the preflight ledger head.
        result = self.invoke('confirm')
        self.assertEqual(result['transactionHash'], 'be'*32)
        self.assertFalse(result['pending'])
        self.assertNotIn('warning', result)
        receipt = self.work / 'settle-1.json'
        for text in ['', '{"status":"pending"}', '{"status":"interrupted"}',
                     json.dumps(dict(status='submitted', network='stage', user_id=DELEGATE,
                                     confirmed_checkpoint=None, transaction_hash='be'*32))]:
            receipt.write_text(text)
            with self.subTest(text=text):
                recovered = self.invoke('confirm')
                self.assertEqual(recovered['action'], 'mint_confirmed')
                self.assertIn('Do not resubmit', recovered['warning'])
                self.assertIsNone(recovered['transactionHash'])
                self.assertFalse(recovered['pending'])
                self.assertEqual(self.invoke('status'), recovered)
        self.state[DELEGATE,CID,2][0] -= 1
        with self.assertRaises(m.Stop):
            self.invoke('confirm')

    def test_recovery_fails_on_receipt_conflicts_and_invalid_execution_checkpoints(self):
        self.ready()
        self.invoke('settle')
        receipt = self.work / 'settle-1.json'
        good = m.load(receipt)
        for changes in [dict(network='other'), dict(user_id=OWNER), dict(status='failed'),
                        dict(status='pending'), dict(status='pending', confirmed_checkpoint=None, user_id=OWNER),
                        dict(status='submitted', confirmed_checkpoint=None, network='other'),
                        dict(confirmed_checkpoint=CP+2), dict(transaction_hash='00'*32)]:
            receipt.write_text(json.dumps({**good, **changes}))
            with self.subTest(changes=changes), self.assertRaises(m.Stop):
                self.invoke('confirm')
        self.state[DELEGATE,CID,1][2] = CP
        receipt.write_text(json.dumps({**good, 'confirmed_checkpoint':CP}))
        with self.assertRaises(m.Stop):
            self.invoke('confirm')
        receipt.unlink()
        for earlier in (CP-1, CP+2):
            self.state[DELEGATE,CID,1][2] = earlier
            with self.assertRaises(m.Stop):
                self.invoke('confirm')

    def test_confirmed_receipt_must_match_historical_inclusion(self):
        self.ready()
        result = self.invoke('settle')
        included = self.cp
        self.cp += 5
        stored = copy.deepcopy(self.state)
        def history(server, method, params):
            if method == 'get_user_contract_state_tree_leaf_hash' and params[0] == included:
                return ''.join(f'{x:016x}' for x in reversed(stored[tuple(params[1:])]))
            return self.rpc(server, method, params)
        with patch.object(m, 'rpc', side_effect=history):
            self.assertEqual(self.invoke('confirm'), result)
            stored[DELEGATE,CID,1] = [0]*4
            with self.assertRaises(m.Stop):
                self.invoke('confirm')

    def test_revocation_during_preflight_prevents_submission(self):
        self.ready()
        def advance(server, method, args):
            if method == 'get_latest_checkpoint_id':
                self.cp += 1
                self.state[OWNER,CID,0][2] = 0
            return self.rpc(server, method, args)
        with patch.object(m, 'rpc', side_effect=advance), self.assertRaises(m.Stop):
            self.invoke('settle')
        self.assertFalse((self.work / 'settle-1.started').exists())
        self.assertFalse(any(args[1]=='call' for args in self.commands))

    def test_stale_revoked_wrong_delegate_expired_and_underfunded(self):
        self.ready()
        for record in [[0]*4, [2, DELEGATE, CP+360, CP], [1, DELEGATE, 0, CP],
                       [1, DELEGATE+1, CP+360, CP], [1, DELEGATE, CP, CP-360]]:
            self.state[OWNER,CID,0] = record
            with self.assertRaises(m.Stop):
                self.invoke('settle')
        self.state[OWNER,CID,0] = [1, DELEGATE, CP+360, CP]
        self.funding(sd.MAX_FEE - 1)
        with self.assertRaises(m.Stop):
            self.invoke('settle')
        self.assertFalse((self.work / 'settle-1.started').exists())
        self.assertFalse(any(args[1]=='call' for args in self.commands))

    def test_separate_signer_and_restricted_paths(self):
        self.ready()
        with self.assertRaises(m.Stop):
            self.invoke('create')
        self.key = '33'*32
        with self.assertRaises(m.Stop):
            self.invoke('settle')
        self.key = KEY
        (self.work / 'session.keystore').chmod(0o644)
        with self.assertRaises(m.Stop):
            self.invoke('settle')
        self.work.chmod(0o755)
        with self.assertRaises(m.Stop):
            self.invoke('status')

    def test_config_cannot_redirect_the_cli(self):
        self.ready()
        config = m.load(self.cfg)
        config['networks']['stage']['prove_proxy_url'] = ['https://invalid.example']
        self.cfg.write_text(json.dumps(config))
        with self.assertRaises(m.Stop):
            self.invoke('settle')


class LocalChecks(unittest.TestCase):
    def test_registration_tree_is_required_for_untouched_accounts(self):
        uid = 1 << 20
        key, root = m.public_node("""
            import {twoToOneHex,calculateMerkleRoot} from './src/poseidon.js'
            const key = twoToOneHex(JSON.parse(process.argv[1]), '1'.padStart(64, '0')).slice(-64)
            console.log(JSON.stringify([key,calculateMerkleRoot(1,key,Array(32).fill('0'.repeat(64)))]))
        """, FINGERPRINT)
        leaf = dict(user_id=uid, public_key='0'*64, nonce=0, last_checkpoint_id=0)
        proof = dict(index=1, value=key, root=root, siblings=['0'*64]*32)
        responses = {
            'get_user_leaf_data': ([CP, uid], leaf),
            'get_public_key_for_user_id': ([uid], dict(fingerprint=FINGERPRINT, public_key_param='0'*63+'1')),
            'get_user_registration_tree_merkle_proof': ([CP, 1], proof),
            'get_checkpoint_global_state_roots': ([CP], dict(user_registration_tree_root=root)),
        }
        def rpc(server, method, params):
            self.assertEqual(server, m.REALMS[1] if method=='get_user_leaf_data' else m.COORD)
            self.assertEqual(params, responses[method][0])
            return responses[method][1]
        with patch.object(m, 'rpc', side_effect=rpc):
            self.assertEqual(m.account(uid, CP, FINGERPRINT), key)
            for changes in [dict(nonce=1), dict(last_checkpoint_id=1), dict(user_id=0), dict(public_key=KEY)]:
                with patch.dict(leaf, changes), self.assertRaises(m.Stop):
                    m.account(uid, CP, FINGERPRINT)
            for changes in [dict(index=2), dict(root=KEY), dict(value=KEY), dict(siblings=[KEY]*32)]:
                with patch.dict(proof, changes), self.assertRaises(m.Stop):
                    m.account(uid, CP, FINGERPRINT)
            with self.assertRaises(m.Stop):
                m.account(uid, CP, '2'*64)

    def test_release_and_live_code_hashes(self):
        self.assertEqual(m.release(), CID)
        functions = []
        for k, (n, _) in m.PROGRAM.items():
            functions.append(dict(method_id=k, num_inputs=n, num_outputs=0, vm_type=1, code=[1,2]))
        response = dict(state_tree_height=4, functions=functions)
        with patch.object(m, 'rpc', side_effect=[CP,response]), self.assertRaises(m.Stop):
            m.checkpoint(CID)

    def test_private_prompt_uses_a_terminal_without_command_line_secret(self):
        with tempfile.TemporaryDirectory() as tmp:
            marker = Path(tmp) / 'ok'
            fixture = """import getpass,sys,os,pathlib
print('Enter password for wallet:',flush=True)
answer=getpass.getpass(prompt='')
if len(answer) == 22 and answer not in str(sys.argv) and answer not in str(os.environ):
    pathlib.Path('ok').touch()
"""
            m.create_prompt([sys.executable,'-c',fixture], {'HOME':tmp}, tmp, SECRET)
            self.assertTrue(marker.exists())


if __name__ == '__main__':
    unittest.main()
