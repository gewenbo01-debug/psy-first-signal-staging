"""CLI release boundaries with offline doubles for wallet, browser, publisher and network."""
import argparse
from contextlib import redirect_stdout
from io import StringIO
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]/'scripts'))
import arcade

GAME = dict(id='cloud-pump', title='Cloud Pump', pitch='Fill a tank to make it rain.',
            genre='Strategy', crew='Ghost', buttons=['Fill', 'Rain'], solution=[1,2,1,2],
            rules=dict(turns=4, actions=2, start=0, target=200,
                       table=[[[0,0],[1,0],[0,0]],[[1,0],[1,0],[0,100]]]))
PROOF = dict(cid=43, uid=37, deployHash='a'*64, deployCp=8, txHash='b'*64, cp=14, execution=12,
             moves=153, state=0, points=200, win=True, artifactHash='c'*64, codeHash='d'*64, methodId=397247112)


class Tests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.game = Path(tmp.name)/'src'
        self.game.mkdir()
        (self.game/'game.json').write_bytes(arcade.canonical(GAME))
        (self.game/'scene.html').write_text('<canvas></canvas>')
        self.work = Path(tmp.name)/'out'
        self.args = argparse.Namespace(path=self.game, work=self.work, uid=37, send=True,
                                       command='ship', publish=True)
        for target in ('check_circuit', 'compiler.compile_rules', 'compiler.simulate_check', 'test','staging.stage',
                       'staging.verify','publisher.check_available','publisher.publish',
                       'publisher.wait_published','play'):
            stub = patch('arcade.'+target)
            setattr(self, target.split('.')[-1], stub.start())
            self.addCleanup(stub.stop)
        self.test.return_value = 153
        self.stage.return_value = PROOF
        self.wait_published.return_value = 'local'

    def invoke(self):
        with redirect_stdout(StringIO()) as out:
            arcade.run(self.args)
            return json.loads(out.getvalue())

    def test_ship(self):
        result = self.invoke()
        self.assertEqual(result['proof'], PROOF)
        self.stage.assert_called_once_with(GAME, self.work.resolve()/'chain', 37, 153, send=True)
        self.verify.assert_called_once_with(GAME, PROOF)
        self.assertEqual(self.test.call_count, 2)
        ready = Path(result['release'])
        self.publish.assert_called_once_with(json.loads(ready.read_text()))
        self.play.assert_called_once()
        self.stage.reset_mock()
        self.args.path = ready
        self.args.command = 'publish'
        self.invoke()
        self.stage.assert_not_called()

    def test_check_is_local(self):
        self.args.command, self.args.send, self.args.publish = 'check',False,False
        self.assertTrue(self.invoke()['win'])
        self.stage.assert_not_called()
        self.check_available.assert_not_called()
        self.publish.assert_not_called()

    def test_no_send(self):
        self.args.send = False
        with self.assertRaisesRegex(ValueError, '--send'):
            self.invoke()
        self.stage.assert_not_called()

    def test_duplicate_id_fails_before_signing(self):
        self.check_available.side_effect = ValueError('already listed')
        with self.assertRaisesRegex(ValueError, 'already listed'):
            self.invoke()
        self.stage.assert_not_called()

    def test_invalid_proof_not_published(self):
        self.stage.return_value = dict(PROOF, points=100)
        with self.assertRaises(subprocess.CalledProcessError):
            self.invoke()
        self.publish.assert_not_called()

    def test_source_cannot_change(self):
        self.invoke()
        self.stage.reset_mock()
        (self.game/'scene.html').write_text('<p>Different</p>')
        with self.assertRaisesRegex(ValueError, 'frozen'):
            self.invoke()
        self.stage.assert_not_called()

    def test_hostile_inputs(self):
        for html in ['<iframe></iframe>', '<meta http-equiv="refresh">', '<script src="abc"></script>', 'x'*49153]:
            (self.game/'scene.html').write_text(html)
            with self.assertRaises(ValueError):
                self.invoke()
        self.stage.assert_not_called()

    def test_reserved_ids(self):
        for slug in ['index', 'games', 'moon-mirror', 'echo', 'pulse', 'constructor','../escape']:
            (self.game/'game.json').write_bytes(arcade.canonical(dict(GAME,id=slug)))
            with self.assertRaises(subprocess.CalledProcessError):
                self.invoke()
        self.stage.assert_not_called()


if __name__ == '__main__':
    unittest.main()
