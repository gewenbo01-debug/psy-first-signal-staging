"""CLI release boundaries with offline doubles for wallet, browser, publisher and network."""
import argparse
import base64
from contextlib import redirect_stderr, redirect_stdout
from io import StringIO
import json
from pathlib import Path
import re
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

    def browser_cli(self, *flags):
        argv = ['arcade.py', 'browser', str(self.game), '--work', str(self.work), *flags]
        with patch.object(sys, 'argv', argv), patch.object(arcade.os, 'umask'), \
                redirect_stdout(StringIO()) as out, redirect_stderr(StringIO()) as err:
            arcade.main()
        self.assertNotIn('#game=', out.getvalue() + err.getvalue())
        return json.loads(out.getvalue())

    def test_browser_exports_only_the_tested_source(self):
        game = dict(GAME, title='Cloud & "星" ☁')
        scene = '<p>☁</p><script>document.title="test"</script>'
        (self.game/'game.json').write_bytes(arcade.canonical(game))
        (self.game/'scene.html').write_text(scene, encoding='utf-8')
        with patch.object(arcade.webbrowser, 'open') as opener:
            result = self.browser_cli('--no-open')
        opener.assert_not_called()
        for stub in (self.compile_rules, self.simulate_check, self.check_circuit,
                     self.stage, self.verify, self.check_available, self.publish):
            stub.assert_not_called()
        self.test.assert_called_once_with(arcade.source(self.game), self.work.resolve()/'browser', 153)
        self.assertEqual((result['win'], result['points'], result['opened']), (True, 200, False))
        self.assertEqual(result['url'], 'https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/launch.html')
        self.assertEqual(Path(result['package']), self.work.resolve()/'game.psy.json')
        self.assertEqual(Path(result['launcher']), self.work.resolve()/'launch.html')
        data = Path(result['package']).read_bytes()
        self.assertEqual(json.loads(data), dict(game=game, html=scene))
        launcher = Path(result['launcher']).read_text(encoding='utf-8')
        self.assertIn('Cloud &amp; &quot;星&quot; ☁', launcher)
        self.assertNotIn(scene, launcher)
        self.assertIn('location.replace(', launcher)
        token = re.search(r'href="' + re.escape(result['url']) + r'#game=([A-Za-z0-9_-]+)"', launcher)[1]
        self.assertEqual(base64.urlsafe_b64decode(token + '=' * (-len(token) % 4)), data)

    def test_browser_opens_only_the_local_launcher(self):
        self.work = self.work.parent/'space & 星'
        with patch.object(arcade.webbrowser, 'open', return_value=True) as opener:
            result = self.browser_cli()
        opener.assert_called_once_with((self.work.resolve()/'launch.html').as_uri(), new=2)
        self.assertTrue(result['opened'])
        with patch.object(arcade.webbrowser, 'open', return_value=False):
            result = self.browser_cli()
        self.assertFalse(result['opened'])
        self.assertTrue(Path(result['package']).is_file())

    def test_browser_stops_before_export_on_failed_playtest(self):
        self.test.side_effect = subprocess.CalledProcessError(1, 'play_game.py')
        with patch.object(arcade.webbrowser, 'open') as opener, self.assertRaises(subprocess.CalledProcessError):
            self.browser_cli()
        opener.assert_not_called()
        self.assertFalse((self.work/'game.psy.json').exists())
        self.assertFalse((self.work/'launch.html').exists())

    def test_browser_cannot_request_transactions(self):
        for option in ('--send', '--publish'):
            with self.assertRaises(SystemExit):
                self.browser_cli(option)
        self.test.assert_not_called()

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
