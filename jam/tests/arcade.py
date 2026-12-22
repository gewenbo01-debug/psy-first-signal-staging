"""CLI release boundaries with offline doubles for wallet, browser, publisher and network."""
import argparse
import base64
from contextlib import redirect_stderr, redirect_stdout
import gzip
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
        self.assertNotIn('#v1.', err.getvalue())
        if '--share-preview' not in flags:
            self.assertNotIn('#v1.', out.getvalue())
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
        self.assertNotIn('previewUrl', result)
        self.assertFalse((self.work/'preview.md').exists())
        data = Path(result['package']).read_bytes()
        self.assertEqual(json.loads(data), dict(game=game, html=scene))
        launcher = Path(result['launcher']).read_text(encoding='utf-8')
        self.assertIn('Cloud &amp; &quot;星&quot; ☁', launcher)
        self.assertNotIn(scene, launcher)
        self.assertIn('location.replace(', launcher)
        token = re.search(r'href="' + re.escape(result['url']) + r'#game=([A-Za-z0-9_-]+)"', launcher)[1]
        self.assertEqual(base64.urlsafe_b64decode(token + '=' * (-len(token) % 4)), data)

    def test_contract_plan_matches_duskseed_native_release_before_wallet_use(self):
        # Same Psy 0.1.2 reference as tests/browser-compiler.test.js.
        self.game = arcade.ROOT/'examples'/'duskseed'
        self.test.return_value = 38294
        with patch.object(arcade.webbrowser, 'open') as opener:
            result = self.browser_cli('--no-open')
        opener.assert_not_called()
        plan = Path(result['contractPlan'])
        self.assertEqual(plan, self.work.resolve()/'contract-plan.json')
        expected = dict(
            status='prepared', network='Psy Staging', gameId='duskseed',
            method='settle_game', methodId=397247112, expected_round=0,
            moves=38294, points=19, state=10, win=True,
            binding='7f1c7d35c158b05d27b33bddf74d576fdbf48e7f71e8bdbfe7e7e28b5beefcb3',
            codeHash='f970de5d76fd5f6fd379542523251a9fef1579b6dc4487eec31fc9e3389d103e',
            artifactHash='7c0118703aec53b2c5082d97a801d5eb0a82465570c1f9c6fadb0f15f00b0434')
        self.assertEqual(json.loads(plan.read_bytes()), expected)
        for key in ('moves', 'points', 'state', 'win', 'binding', 'codeHash', 'artifactHash'):
            self.assertEqual(result[key], expected[key])
        self.assertEqual(set(json.loads(Path(result['package']).read_bytes())), {'game', 'html'})
        for stub in (self.compile_rules, self.stage, self.verify, self.publish):
            stub.assert_not_called()

    def test_contract_plan_binds_the_exact_scene_for_both_handoff_modes(self):
        first = self.browser_cli('--no-open')
        (self.game/'scene.html').write_text('<canvas></canvas>\n')
        second = self.browser_cli('--share-preview')
        plan = json.loads(Path(second['contractPlan']).read_bytes())
        for key in ('binding', 'codeHash', 'artifactHash'):
            self.assertNotEqual(first[key], second[key])
            self.assertEqual(plan[key], second[key])
        self.assertEqual(plan['binding'], arcade.compiler.binding_hash(GAME, '<canvas></canvas>\n'))
        self.assertEqual((plan['expected_round'], plan['moves'], plan['points']), (0, 153, 200))

    def test_failed_compilation_or_replay_mismatch_never_exports_or_opens_a_launcher(self):
        with patch.object(arcade.webbrowser, 'open') as opener:
            with patch.object(arcade, 'isolated', side_effect=[b'153', subprocess.CalledProcessError(1, 'node')]):
                with self.assertRaises(subprocess.CalledProcessError):
                    self.browser_cli()
            self.test.return_value = 0
            with self.assertRaisesRegex(ValueError, 'does not match'):
                self.browser_cli('--share-preview')
            self.test.return_value = 153
            with patch.object(arcade.compiler, 'binding_hash', return_value='0'*64):
                with self.assertRaisesRegex(ValueError, 'does not match'):
                    self.browser_cli()
        opener.assert_not_called()
        self.assertEqual(list(self.work.iterdir()), [])
        self.stage.assert_not_called()
        self.publish.assert_not_called()

    def test_share_preview_round_trips_only_tested_source_without_opening_or_publishing(self):
        game = dict(GAME, title='[Star](file:///test) ☁')
        scene = '<p>星 ☁</p>'
        (self.game/'game.json').write_bytes(arcade.canonical(game))
        (self.game/'scene.html').write_text(scene, encoding='utf-8')
        (self.game/'private.txt').write_text('Do not share this.')
        with patch.object(arcade.webbrowser, 'open') as opener:
            result = self.browser_cli('--share-preview')
            again = self.browser_cli('--no-open', '--share-preview')
        opener.assert_not_called()
        for stub in (self.stage, self.verify, self.check_available, self.publish):
            stub.assert_not_called()
        self.assertFalse(result['opened'])
        self.assertEqual(result['previewUrl'], again['previewUrl'])
        self.assertNotIn('previewWarning', result)
        self.assertEqual(result['previewImportUrl'],
                         'https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/preview.html')
        url, token = result['previewUrl'].split('#v1.')
        self.assertEqual(url, result['previewImportUrl'])
        self.assertRegex(token, r'^[A-Za-z0-9_-]+$')
        packed = base64.urlsafe_b64decode(token + '=' * (-len(token) % 4))
        data = Path(result['package']).read_bytes()
        self.assertEqual(gzip.decompress(packed), data)
        self.assertEqual(json.loads(data), dict(game=game, html=scene))
        self.assertTrue(Path(result['launcher']).is_file())
        self.assertEqual(Path(result['previewFile']), self.work.resolve()/'preview.md')
        markdown = Path(result['previewFile']).read_text(encoding='utf-8')
        self.assertIn('](' + result['previewUrl'] + ')', markdown)
        self.assertIn('](' + url + ')', markdown)
        self.assertIn('game.psy.json', markdown)
        self.assertNotIn(game['title'], markdown)
        self.assertNotIn(scene, markdown)
        self.assertNotIn(str(self.work), markdown)

    def test_preview_command_shares_only_by_explicit_request(self):
        self.args.command = 'preview'
        arcade.run(self.args)
        self.test.assert_called_once_with(arcade.source(self.game), self.work.resolve(), 153, serve=True)
        self.assertFalse((self.work/'preview.md').exists())
        argv = ['arcade.py', 'preview', str(self.game), '--work', str(self.work), '--share-preview']
        with patch.object(sys, 'argv', argv), patch.object(arcade.os, 'umask'), \
                patch.object(arcade.webbrowser, 'open') as opener, redirect_stdout(StringIO()) as out:
            arcade.main()
        opener.assert_not_called()
        result = json.loads(out.getvalue())
        self.assertEqual(result['previewUrl'], self.browser_cli('--share-preview')['previewUrl'])
        self.compile_rules.assert_not_called()
        self.simulate_check.assert_not_called()
        self.stage.assert_not_called()
        self.publish.assert_not_called()

    def test_long_preview_keeps_the_complete_link_and_file_fallback(self):
        scene = '<p>' + ''.join(f'{i*i:06}' for i in range(1800)) + '</p>'
        (self.game/'scene.html').write_text(scene)
        result = self.browser_cli('--share-preview', '--no-open')
        self.assertGreater(len(result['previewUrl']), 2000)
        self.assertIn('game.psy.json', result['previewWarning'])
        self.assertIn(result['previewUrl'], Path(result['previewFile']).read_text())
        token = result['previewUrl'].split('#v1.')[1]
        data = gzip.decompress(base64.urlsafe_b64decode(token + '=' * (-len(token) % 4)))
        self.assertEqual(json.loads(data)['html'], scene)

    def test_preview_rejects_invalid_source_before_handoff(self):
        (self.game/'scene.html').write_text('<script src="bad"></script>')
        with patch.object(arcade.webbrowser, 'open') as opener, self.assertRaises(ValueError):
            self.browser_cli('--share-preview')
        opener.assert_not_called()
        self.test.assert_not_called()
        self.assertFalse(self.work.exists())

    def test_expanded_json_must_fit_the_browser_before_handoff(self):
        # A small, highly compressible scene can exceed the package bound after JSON escaping.
        (self.game/'scene.html').write_text('<p>' + '\0'*30000 + '</p>')
        with patch.object(arcade.webbrowser, 'open') as opener, self.assertRaisesRegex(ValueError, 'too large'):
            self.browser_cli('--share-preview')
        opener.assert_not_called()
        self.assertFalse((self.work/'game.psy.json').exists())
        self.assertFalse((self.work/'preview.md').exists())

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
        with patch.object(arcade.webbrowser, 'open') as opener:
            for flags in [(), ('--share-preview',)]:
                with self.assertRaises(subprocess.CalledProcessError):
                    self.browser_cli(*flags)
        opener.assert_not_called()
        self.assertFalse((self.work/'game.psy.json').exists())
        self.assertFalse((self.work/'launch.html').exists())
        self.assertFalse((self.work/'preview.md').exists())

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
