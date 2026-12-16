"""Offline deployment digest and registration checks. All HTTP calls are mocked."""
import hashlib
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from scripts import arcade_metadata as m, rules_contract

# Public Staging deployment of contract 1582.
HASH = '5f7e086f58317c10935f62c86f61350dc5cc2f2eefa1c994e8a611dd9e445c27'
WHITELIST = [
    'a959047d3bd3769c60e7ae054198440588dac9650ee8e376edbe733f3adeddc5',
    '0000000000000000000000000000000000000000000000020000000017ad8288',
]


class ArcadeMetadata(unittest.TestCase):
    def test_deployment_digest(self):
        deploy = dict(deployer=994800, function_whitelist=WHITELIST,
                      code_definition=dict(state_tree_height=3))
        self.assertEqual(m.content_hash(deploy), HASH)


class Registration(unittest.TestCase):
    def setUp(self):
        http = patch.object(m, 'build_opener')
        self.open = http.start().return_value.open
        self.addCleanup(http.stop)
        self.read = self.open.return_value.__enter__.return_value.read
        self.read.return_value = json.dumps(dict(success=True, data=dict(
            status='stored', content_hash=HASH))).encode()

        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.artifact = Path(tmp.name) / 'compilation_artifact.json'
        self.ready = Path(tmp.name) / 'ready.json'
        method = dict(name='settle_game', method_id=397247112)
        self.abi = dict(contract=dict(name='ArcadeGame', state_tree_height=3, methods=[method]))
        self.artifact.write_text(json.dumps(dict(abi=self.abi, state_tree_height=3)))
        function = dict(method_id=397247112, num_inputs=2, num_outputs=0, vm_type=1, code=[1, 2, 3])
        deploy = dict(deployer=994800, function_whitelist=WHITELIST,
                      code_definition=dict(state_tree_height=3, functions=[function]))
        self.ready.write_text(json.dumps(dict(deploy_contract=deploy)))
        game, html = dict(id='game'), 'Hello'
        self.entry = dict(game=game, html=html, binding=rules_contract.binding_hash(game, html),
                          codeHash=hashlib.sha256(bytes(function['code'])).hexdigest(),
                          artifactHash=hashlib.sha256(self.artifact.read_bytes()).hexdigest())

    def test_registers_bound_game_and_abi(self):
        self.assertEqual(m.register(self.artifact, self.ready, self.entry), HASH)
        self.open.assert_called_once()
        request, = self.open.call_args.args
        self.assertEqual(self.open.call_args.kwargs, dict(timeout=15))
        self.assertEqual(request.get_method(), 'POST')
        self.assertEqual(request.full_url, 'https://services-stg.psy-protocol.xyz/api/v1/contract/abi/pending')
        body = json.loads(request.data)
        self.assertEqual(set(body), {'content_hash', 'abi', 'metadata'})
        self.assertEqual(body['content_hash'], HASH)
        self.assertEqual(body['abi'], self.abi)
        self.assertEqual(body['metadata']['psy_arcade_v2'], self.entry)
        self.read.assert_called_once_with(65537)

    def test_invalid_deployments_never_reach_service(self):
        ready = json.loads(self.ready.read_text())
        for changes in ({'deployer': True}, {'function_whitelist': WHITELIST[:1]},
                        {'function_whitelist': ['ff' * 32, WHITELIST[1]]}):
            deploy = {**ready['deploy_contract'], **changes}
            self.ready.write_text(json.dumps({'deploy_contract': deploy}))
            with self.subTest(fields=list(changes)), self.assertRaises(ValueError):
                m.register(self.artifact, self.ready, self.entry)
        self.open.assert_not_called()

    def test_rejects_redirects_and_malformed_responses(self):
        with self.assertRaises(ValueError):
            m.NoRedirect().redirect_request(None, None, 307, '', {}, 'https://example.invalid/')
        for reply in (b'{}', b'null', b'[]', b'malformed', b'a' * 65537):
            self.read.return_value = reply
            with self.subTest(length=len(reply)), self.assertRaises(ValueError):
                m.register(self.artifact, self.ready, self.entry)

    def test_mismatched_release_never_reaches_service(self):
        for field in ('binding', 'codeHash', 'artifactHash'):
            with self.subTest(field=field), self.assertRaises(ValueError):
                m.register(self.artifact, self.ready, {**self.entry, field: '00' * 32})
        self.open.assert_not_called()

    def test_rejects_confirmation_for_a_different_deployment(self):
        self.read.return_value = json.dumps(dict(success=True, data=dict(
            status='stored', content_hash='00' * 32))).encode()
        with self.assertRaises(ValueError):
            m.register(self.artifact, self.ready, self.entry)
        self.open.assert_called_once()


if __name__ == '__main__':
    unittest.main()
