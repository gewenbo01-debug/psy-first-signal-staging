"""Release checks for the author-only command. No signer or platform access."""
from pathlib import Path
from tempfile import TemporaryDirectory
from types import SimpleNamespace
import hashlib
import json
import sys
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]/'scripts'))
import arcade
import stage_game


class Launch(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.work = Path(tmp.name)
        self.entry = arcade.source(arcade.ROOT/'examples/duskseed')
        self.args = SimpleNamespace(uid=None,send=True)
        self.proof = dict(uid=42, cid=71, deployCp=81, deployHash='1a'*32,
            execution=83, cp=93, txHash='1b'*32, state=10, points=19, moves=38294, win=True,
            binding=arcade.compiler.binding_hash(self.entry['game'],self.entry['html']),
            codeHash='2b'*32,artifactHash='3b'*32,methodId=397247112)
        for item in ('publisher.publish','publisher.check_available','staging.discover_uid','staging.stage','play'):
            mock = patch('arcade.'+item)
            setattr(self,item.split('.')[-1],mock.start())
            self.addCleanup(mock.stop)
        self.discover_uid.return_value = 42
        self.stage.return_value = self.proof
        self.publish.side_effect = self.check_available.side_effect = AssertionError('Publisher access')
    def launch(self):
        result={}
        arcade.launch(self.args,self.work,self.entry.copy(),38294,result)
        return result
    def test_discovery_then_recovery_without_signer_or_platform(self):
        result = self.launch()
        self.assertTrue(result['url'].endswith('#community-71'))
        self.assertEqual(json.loads(Path(result['release']).read_text())['proof'],self.proof)
        self.assertEqual(self.stage.call_args.kwargs,dict(send=True, html=self.entry['html']))
        self.assertEqual(self.stage.call_args.args[2],42)
        self.assertTrue(self.play.call_args.kwargs['community'])
        self.args.send = False
        self.assertEqual(self.launch(),result)
        self.assertFalse(self.stage.call_args.kwargs['send'])
        self.discover_uid.assert_called_once()
        self.publish.assert_not_called()
        self.check_available.assert_not_called()
    def test_no_implicit_deployment(self):
        self.args.send = False
        with self.assertRaisesRegex(ValueError,'--send'):
            self.launch()
        self.discover_uid.assert_not_called()
        self.stage.assert_not_called()
    def test_frozen_source_and_wallet(self):
        self.launch()
        self.stage.reset_mock()
        self.args.uid = 99
        with self.assertRaisesRegex(ValueError,'signer'):
            self.launch()
        self.args.uid = 42
        self.entry['html']+=' '
        with self.assertRaisesRegex(ValueError,'frozen'):
            self.launch()
        self.stage.assert_not_called()
    def test_registration_must_match(self):
        release=self.proof
        info=dict(contract_id=71, deployer=42, checkpoint_id=81, metadata=dict(psy_arcade_v2=self.entry))
        with patch.object(stage_game.chain,'fetch',return_value=dict(data=info)):
            stage_game.verify_metadata(release,self.entry)
            for key in ['contract_id','deployer','checkpoint_id','metadata']:
                v = info[key]
                info[key] = {} if key=='metadata' else v+1
                with self.assertRaises(stage_game.chain.Stop):
                    stage_game.verify_metadata(release,self.entry)
                info[key]=v
    def test_no_implicit_cli_deployment_through_environment(self):
        with patch.dict(stage_game.os.environ,{'IS_DEPLOY':'true'}):
            with self.assertRaisesRegex(stage_game.chain.Stop,'IS_DEPLOY'):
                stage_game._attach(None,self.proof,self.entry)
    def test_mismatched_browser_compilation(self):
        with self.assertRaisesRegex(ValueError,'compilers disagree'):
            arcade.check_circuit(self.entry['game'],self.proof['binding'],dict(code_sha256='0'*64))


if __name__=='__main__':
    unittest.main()
