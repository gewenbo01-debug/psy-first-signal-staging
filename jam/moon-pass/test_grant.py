"""Isolated owner-grant tests. No external process, account or network is used."""
import json
import os
from pathlib import Path
import struct
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
import moon_grant as g
import moon_session as m

OWNER, DELEGATE, CID, CP = 42, 1317800, 1657, 480000
KEY, SD_KEY, POLICY, TX = ('1a'*32, '2b'*32, '3c'*32, '4d'*32)
OPERATOR, AMOUNT = 1690536, 100_000_000_000
INVITE = dict(cid=CID, owner=OWNER, delegate=DELEGATE)


class GrantTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name).resolve()
        self.work = self.root / 'session'
        self.work.mkdir(mode=0o700)
        m.reserve(self.work / 'session.json', dict(owner=OWNER, cid=CID, key=SD_KEY))
        m.reserve(self.work / 'invitation.json', INVITE)
        (self.work / 'session.keystore').touch(mode=0o600)  # Empty placeholder
        self.cfg = self.root / 'staging.json'
        m.reserve(self.cfg, dict(defaultNetwork='stage', networks={'stage':m.NETWORK}))
        self.owner_path = str(self.root / 'owner-placeholder')
        self.env = dict(MOON_SESSION_PASSWORD='mock-sd-session-only', WALLET_PASSWORD='mock-owner-only',
                        KEYSTORE_PATH=self.owner_path, PSY_CONFIG_PATH=str(self.cfg), PSY_STAGING_CLI=sys.executable)
        self.enterContext(patch.dict(os.environ, self.env, clear=True))
        self.calls = []
        self.commands = []
        self.cp = CP
        self.state = {}
        self.state[OWNER,0,0] = 3*g.FUND
        self.faucet = dict(enabled=True, operator_user_ids=[OPERATOR], amount=str(AMOUNT))
        self.keys = {OWNER:KEY, DELEGATE:SD_KEY}
        self.signer, self.session, self.fingerprint = KEY, SD_KEY, POLICY
        self.rpc_count = 0
        self.failure = None
        self.enterContext(patch.object(m, 'rpc', side_effect=self.rpc))
        self.enterContext(patch.object(m, 'registration', side_effect=self.registration))
        self.enterContext(patch.object(subprocess, 'run', side_effect=self.native))

    def invoke(self, source=None, send=True):
        cmd = ['--owner', str(OWNER), '--work', str(self.work)]
        if source is not None:
            cmd += ['--claim-from', str(source)]
        return g.run(cmd + (['--send'] if send else []))

    def registration(self, uid, cp, fingerprint):
        self.assertEqual((uid, cp), (DELEGATE, CP))
        m.require(fingerprint == POLICY)
        return self.keys[uid]

    def rpc(self, server, method, params):
        self.rpc_count += 1
        if server == g.FAUCET:
            self.assertEqual((method,params), ('get_psy_faucet_config', []))
            return self.faucet
        if server == m.COORD:
            if method == 'get_latest_checkpoint_id':
                return self.cp
            self.assertEqual((method,params), ('get_contract_code_definition', [self.cp,CID]))
            code = (m.PASS / 'build/contract_code.bin').read_bytes()
            offset, functions = 10, []
            for _ in range(3):
                mid, n, out, vm, size = struct.unpack_from('<IIIIQ', code, offset)
                offset += 24
                functions.append(dict(method_id=mid, num_inputs=n, num_outputs=out,
                                      vm_type=vm, code=list(code[offset:offset+size])))
                offset += size
            if self.failure == 'code':
                functions[0]['code'][0] ^= 1
            return dict(state_tree_height=4, functions=functions)
        cp, uid, *args = params
        self.assertEqual(server, m.REALMS[uid >> 20])
        self.assertEqual(cp, self.cp)
        if method == 'get_user_leaf_data':
            return dict(user_id=uid, public_key=self.keys[uid] if uid==OWNER else '0'*64,
                        nonce=0, last_checkpoint_id=0)
        self.assertEqual(method, 'get_user_contract_state_tree_leaf_hash')
        cid, index = args
        return ''.join(f'{self.state.get((uid,cid,i),0):016x}'
                       for i in reversed(range(index*4,index*4+4)))

    def native(self, argv, env, **kwargs):
        self.commands.append(argv)
        self.assertFalse(kwargs['shell'])
        self.assertEqual(kwargs['stdin'], subprocess.DEVNULL)
        self.assertEqual(kwargs['stderr'], subprocess.DEVNULL)
        self.assertNotIn('MOON_SESSION_PASSWORD', env)
        self.assertNotIn('mock-', repr(argv))
        if argv[1:3] == ['wallet','sd-key-policy-fingerprint']:
            self.assertNotIn('WALLET_PASSWORD', env)
            self.assertEqual(m.load(argv[-1]), m.sd.policy(OWNER,CID))
            return subprocess.CompletedProcess(argv,0,self.fingerprint.encode())
        self.assertEqual(kwargs['stdout'], subprocess.DEVNULL)
        out = Path(argv[argv.index('--result-file')+1])
        self.assertNotIn(self.work, out.parents)
        if argv[1]=='get-user-id':
            self.assertNotIn('WALLET_PASSWORD', env)
            h = argv[argv.index('--pub-key')+1]
            uid = DELEGATE if h==SD_KEY else OWNER if h==KEY else 43
            result = dict(status='registered',user_id=uid,public_key_hash=h)
        elif '--sd-key-definition' in argv:
            self.assertEqual(argv[1:3], ['wallet','info'])
            self.assertEqual(m.load(argv[argv.index('--sd-key-definition')+1]), m.sd.policy(OWNER,CID))
            self.assertEqual(env['WALLET_PASSWORD'], self.env['MOON_SESSION_PASSWORD'])
            self.assertEqual(env['KEYSTORE_PATH'], str(self.work/'session.keystore'))
            result = dict(keystore_path=env['KEYSTORE_PATH'],public_key_hash=self.session)
        else:
            self.assertEqual(env['WALLET_PASSWORD'], self.env['WALLET_PASSWORD'])
            self.assertEqual(env['KEYSTORE_PATH'], self.owner_path)
            if argv[1:3]==['wallet','info']:
                result = dict(public_key_hash=self.signer)
            else:
                self.assertEqual(argv[1], 'call')
                self.assertIn('--wait-until-confirmation', argv)
                call = m.load(argv[argv.index('--contract-calls-file')+1])
                self.assertTrue((self.work/'grant.started').is_file())
                self.calls.append(call)
                if self.failure=='timeout':
                    raise subprocess.TimeoutExpired('native',300)
                if self.failure=='concurrent':
                    with self.assertRaises(m.Stop):
                        self.invoke()
                self.cp += 1
                for i, v in enumerate([1, DELEGATE, self.cp+360, self.cp]):
                    self.state[OWNER,CID,i]=v
                self.state[OWNER,0,3+2*DELEGATE]=g.FUND - int(self.failure=='funding')
                if len(call) == 3:
                    self.state[OWNER,0,4+2*OPERATOR]=AMOUNT
                result = dict(status='confirmed', user_id=OWNER, network='stage',
                              transaction_hash=TX, confirmed_checkpoint=self.cp)
                if self.failure=='receipt':
                    result['user_id']=DELEGATE
        m.reserve(out, result)
        return subprocess.CompletedProcess(argv,0)

    def test_offline_plan(self):
        with patch.dict(os.environ, {}, clear=True):
            for source in [None, OPERATOR]:
                result = self.invoke(source,send=False)
                self.assertEqual(result['action'],'offline_plan')
                self.assertEqual(result['funding'],1_000_064_000)
                self.assertEqual(len(result['calls']), 2 + int(source is not None))
        self.assertEqual((self.rpc_count,self.commands), (0,[]))
        self.assertFalse((self.work/'grant.started').exists())

    def test_single_approval_and_exclusive_reservation(self):
        self.failure='concurrent'
        result = self.invoke()
        self.assertEqual(result['transactionHash'], TX)
        self.assertEqual(result['policyFingerprint'], POLICY)
        self.assertEqual(self.calls, [[
            dict(contract_id=CID, method_name='authorize_moon', inputs=[0,DELEGATE]),
            dict(contract_id=0, method_name='transfer', inputs=[DELEGATE,1_000_064_000])]])
        for file in self.work.iterdir():
            self.assertNotIn('mock-',file.read_text())
            self.assertEqual(file.stat().st_mode & 0o077,0)
        with self.assertRaises(m.Stop):
            self.invoke()
        self.assertEqual(len(self.calls),1)

    def test_pending_operator_transfer_claimed_before_grant(self):
        self.state[OWNER,0,0]=0
        self.state[OPERATOR,0,3+2*OWNER]=AMOUNT
        result = self.invoke(OPERATOR)
        self.assertEqual(result['claimed'],AMOUNT)
        self.assertEqual(result['inward'],1_000_064_000)
        self.assertEqual(self.calls, [g.calls(CID,DELEGATE,OPERATOR)])
        self.assertEqual(self.calls[0][0], dict(contract_id=0, method_name='claim', inputs=[OPERATOR]))

    def test_faucet_requires_one_current_pending_transfer(self):
        for amount in [0, AMOUNT-1, AMOUNT+1, AMOUNT*2]:
            self.state[OPERATOR,0,3+2*OWNER]=amount
            with self.assertRaises(m.Stop):
                self.invoke(OPERATOR)
        self.state[OPERATOR,0,3+2*OWNER]=AMOUNT
        self.faucet['operator_user_ids']=[57]
        for uid in [57, OPERATOR, OWNER, DELEGATE]:
            with self.assertRaises(m.Stop):
                self.invoke(uid)
        self.assertFalse(self.calls)

    def test_unauthorized_or_preexisting_state(self):
        for key, value in [((OWNER,CID,0),1), ((DELEGATE,CID,4),OWNER),
                           ((OWNER,0,3+2*DELEGATE),1), ((OWNER,0,0),2*g.FUND-1)]:
            with patch.dict(self.state,{key:value}), self.assertRaises(m.Stop):
                self.invoke()
        for field in ['signer','session','fingerprint','failure']:
            with patch.object(self,field,'code' if field=='failure' else '7e'*32), self.assertRaises(m.Stop):
                self.invoke()
        with patch.dict(self.keys,{DELEGATE:'cd'*32}), self.assertRaises(m.Stop):
            self.invoke()
        self.assertFalse(self.calls)
        self.assertFalse((self.work/'grant.started').exists())

    def test_unknown_submission_stops_retry(self):
        self.failure='timeout'
        with self.assertRaises(subprocess.TimeoutExpired):
            self.invoke()
        with self.assertRaises(m.Stop):
            self.invoke()
        self.assertEqual(len(self.calls),1)
        self.assertFalse((self.work/'grant.json').exists())

    def test_wrong_receipt(self):
        self.failure='receipt'
        with self.assertRaises(m.Stop):
            self.invoke()
        self.assertFalse((self.work/'grant.json').exists())

    def test_wrong_funding_fails_verification(self):
        self.failure='funding'
        with self.assertRaises(m.Stop):
            self.invoke()
        self.assertEqual(m.load(self.work/'grant.json')['transactionHash'],TX)


if __name__=='__main__':
    unittest.main()
