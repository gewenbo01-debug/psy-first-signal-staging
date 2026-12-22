"""Run python3 -B tests/game_assets.py -v from the SDK root.

Set PILOT_PSY_CLI and DARGO_STD_PATH for offline mcp-16 compilation.
Also set PILOT_COMPANION_VM to run the compiled calls in memory.
"""
import hashlib
import json
import os
from pathlib import Path
import struct
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from scripts import game_assets as sdk

SPEC = dict(name='Reef Light', description='Two winning dives.',
            image='https://example.org/reef.png', game='lantern-reef')
PATTERN = 'RLRLRLRLRLRL'
CLI = os.environ.get('PILOT_PSY_CLI')
STD = os.environ.get('DARGO_STD_PATH')
VM = os.environ.get('PILOT_COMPANION_VM')


class AssetKit(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.spec = self.root / 'asset.json'
        self.spec.write_text(json.dumps(SPEC))
        self.out = self.root / 'fresh'

    def test_reproducible_plan_pins_exact_source_metadata_and_rules(self):
        files = sdk.build(SPEC)
        self.assertEqual(files, sdk.build(dict(reversed(list(SPEC.items())))))
        self.assertEqual(set(files), {'main.psy', 'collection.json', 'asset-plan.json'})
        meta, plan = (json.loads(files[name]) for name in ('collection.json', 'asset-plan.json'))
        self.assertEqual((meta['transferable'], meta['maxPerOwner'], meta['wins']), (False, 1, 2))
        self.assertEqual((plan['edition'], plan['catchesPerWin'], plan['pattern']), (1, 9, 'LRLLRLRRLLRR'))
        self.assertEqual(plan['sourceSha256'], hashlib.sha256(files['main.psy']).hexdigest())
        digest = hashlib.sha256(files['collection.json']).digest()
        self.assertEqual(plan['metadataSha256'], digest.hex())
        words = list(struct.unpack('>8I', digest))
        self.assertIn(f'hash_two_to_one({words[:4]}, {words[4:]})', files['main.psy'].decode())
        self.assertNotIn('cid', plan)

    def test_custom_pattern_and_threshold_rebind(self):
        base = sdk.build(SPEC)
        custom = sdk.build(dict(SPEC, edition=7, catchesPerWin=10), PATTERN)
        for key in custom:
            self.assertNotEqual(custom[key], base[key])
        code = custom['main.psy'].decode()
        self.assertIn('[cid, 7, 0, 0]', code)
        self.assertIn('[2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1]', code)
        self.assertIn('hits >= 10', code)
        scorer = code[code.index('fn score_run('):code.index('\n\n#[derive(Event)]')]
        self.assertEqual(json.loads(custom['collection.json'])['scoreRunSha256'],
                         hashlib.sha256(scorer.encode()).hexdigest())
        self.assertNotEqual(sdk.build(SPEC, PATTERN)['collection.json'], base['collection.json'])

    def test_reject_unsupported_rules_or_invalid_input(self):
        for key, bad in [('transferable', True), ('transferable', 0), ('maxPerOwner', 2),
                         ('maxPerOwner', True), ('wins', 1), ('waves', 11), ('network', 'Mainnet'),
                         ('name', ''), ('description', '\n'), ('game', 'ab--c'), ('game', '../a'),
                         ('image', 'http://example.org'), ('image', 'https://name@example.org'),
                         ('image', 'https://'), ('image', 'https://example.org:99999'),
                         ('edition', 0), ('edition', 2**32), ('edition', True),
                         ('catchesPerWin', 1.0), ('catchesPerWin', 13), ('catchesPerWin', 0),
                         ('score_run', 'fn unsafe() {}')]:
            with self.subTest(key=key, value=bad), self.assertRaises(ValueError):
                sdk.build(SPEC | {key: bad})
        for pattern in ['R' * 11, 'L' * 13, 'R]; panic();', None]:
            with self.assertRaises(ValueError):
                sdk.build(SPEC, pattern)
        text = '"); fn injected() {} //'
        files = sdk.build(SPEC | {'description': text})
        self.assertNotIn(b'injected', files['main.psy'])
        self.assertEqual(json.loads(files['collection.json'])['description'], text)

    def test_output_is_fresh_and_verification_detects_changes(self):
        self.assertEqual(sdk.generate(self.spec, self.out), self.out / 'asset-plan.json')
        sdk.generate(self.spec, self.out, check=True)
        with self.assertRaises(FileExistsError):
            sdk.generate(self.spec, self.out)
        with self.assertRaises(ValueError):
            sdk.generate(self.spec, sdk.ROOT / 'moon-pass')
        with self.assertRaises(ValueError):
            sdk.generate(self.spec, self.out, pattern=PATTERN, check=True)
        for path in self.out.iterdir():
            original = path.read_bytes()
            path.write_bytes(original + b' ')
            with self.assertRaises(ValueError):
                sdk.generate(self.spec, self.out, check=True)
            path.write_bytes(original)
        self.assertEqual(hashlib.sha256(sdk.TEMPLATE.read_bytes()).hexdigest(), sdk.TEMPLATE_HASH)

    def test_duplicate_and_oversized_specs_do_not_create_output(self):
        for data in [json.dumps(SPEC)[:-1] + ',"name":"Extra"}', ' ' * 16385, '[]']:
            self.spec.write_text(data)
            with self.assertRaises(ValueError):
                sdk.generate(self.spec, self.out)
            self.assertFalse(self.out.exists())

    def offline(self, command, payload=None):
        return subprocess.check_output(command, input=payload, cwd=ROOT, timeout=40, text=True,
                                       env=dict(PATH=os.environ['PATH'], HOME=str(self.root),
                                                DARGO_STD_PATH=STD, RUST_LOG='off'))

    def compile(self):
        self.spec.write_text(json.dumps(SPEC | dict(edition=7, catchesPerWin=10)))
        plan = sdk.generate(self.spec, self.out, pattern=PATTERN)
        build = self.root / 'build'
        build.mkdir()
        self.offline([CLI, 'compile', '--source', self.out / 'main.psy', '--output-dir', build])
        abi = json.loads((build / 'abi.json').read_bytes())['contract']
        self.assertEqual([m['name'] for m in abi['methods']],
                         ['authorize_moon', 'revoke_moon', 'settle_moon_pass'])
        return build / 'circuit_defs.json', json.loads(plan.read_bytes())

    @unittest.skipUnless(CLI and STD, 'Set PILOT_PSY_CLI and DARGO_STD_PATH for native compilation')
    def test_native_compile(self):
        self.compile()

    @unittest.skipUnless(CLI and STD and VM, 'Set native compiler variables and PILOT_COMPANION_VM')
    def test_vm_and_js_agree_on_custom_collection(self):
        circuits, plan = self.compile()
        slots = {}

        def call(method, actor, args):
            packet = [method, actor, 777, 2**32, 1000, '0'*64,
                      [[*pos, v] for pos, v in slots.items()], args]
            result = json.loads(self.offline([VM, circuits], json.dumps(packet)))
            if result['success']:
                for write in result['state_writes']:
                    for i, value in enumerate(write['new_value'], write['slot_index']):
                        slots[actor, 777, i] = value
            return result

        self.assertTrue(call('authorize_moon', 42, [0, 55])['success'])
        perfect = 0x666666  # Twelve alternating R,L choices, low pair first.
        def settle(word):
            return call('settle_moon_pass', 55, [42, 1, perfect, word])

        self.assertFalse(settle(perfect & ~63)['success'])  # Nine hits lose with threshold ten.
        self.assertFalse(settle(0xa5a659)['success'])  # Original Moon Mirror targets.
        result = settle(perfect & ~15)
        self.assertTrue(result['success'])
        self.assertEqual([slots[55, 777, i] for i in (7, 10, 11)], [2740, 1500, 1240])
        code = """import {assetToken,assetMetadata} from './src/game-assets.js'
        const [edition,digest]=JSON.parse(process.argv[1])
        console.log(JSON.stringify([...assetToken(777,42,edition),...assetMetadata(digest)].map(String)))"""
        js = self.offline(['node', '--input-type=module', '-e', code,
                           json.dumps([plan['edition'], plan['metadataSha256']])])
        self.assertEqual([slots[55, 777, i] for i in range(12, 20)], list(map(int, json.loads(js))))
        self.assertFalse(settle(perfect)['success'])


if __name__ == '__main__':
    unittest.main()
