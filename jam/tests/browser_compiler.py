"""Offline differential test. Production browser compilation has no CLI dependency.

Run python3 -B tests/browser_compiler.py with psy-0.1.2/bin (CLI banner 0.1.0) and Node 20+ on PATH.
"""
import json
import os
from pathlib import Path
import random
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from scripts import rules_contract as native


COMPILE = """
import {readFileSync,writeFileSync} from 'node:fs'
import {compileGame} from './src/browser-compiler.js'
import {encodeCircuit} from './src/arcade-cbor.js'

const output=[]
for(const [i,{game,html}] of JSON.parse(readFileSync(0,'utf8')).entries()){
  const {artifact,...summary}=await compileGame(game,html)
  writeFileSync(process.env.HOME+'/'+i+'.json',JSON.stringify(artifact))
  writeFileSync(process.env.HOME+'/'+i+'.bin',encodeCircuit(artifact.circuit_definitions[0]))
  output.push(summary)
}
console.log(JSON.stringify(output))
"""


def cases():
    for name in ['duskseed', 'tango-tow']:
        folder = ROOT / 'examples' / name
        yield dict(game=json.loads((folder/'game.json').read_bytes()),
                   html=(folder/'scene.html').read_bytes().decode('utf8'))

    # Cover every allowed turn count and both action counts. A known winning
    # route uses the last action, leaving other edges free for sparse tables.
    rng = random.Random(480)
    for i in range(14):
        turns, actions = i+2, 2+i%2
        states = [1, 2, 3, 6, 8, 31, 32][i % 7]
        table = []
        for j in range(states):
            row = [[rng.randrange(states), 0]]
            for _ in range(actions-1):
                row.append([rng.randrange(states), rng.randrange(1000)] if j % 2 else [0, 0])
            row.append([rng.randrange(states), 999])
            table.append(row)
        rules = dict(turns=turns, actions=actions, start=states-1, target=999*turns, table=table)
        game = dict(id=f'fixture-{i}', title='星空 🌙', pitch='Collect a star on every turn.',
                    genre='Puzzle', crew='Ghost', buttons=['Left','Right','Up'][:actions],
                    rules=rules, solution=[actions]*turns)
        yield dict(game=game, html=f'<p>夜空 {i}</p>\r\n')


class BrowserCompiler(unittest.TestCase):
    def test_native_artifact_parity(self):
        examples = list(cases())
        with TemporaryDirectory() as tmp:
            result = subprocess.run(['node', '--input-type=module', '-e', COMPILE],
                                    cwd=ROOT, env={'HOME':tmp, 'PATH':os.environ.get('PATH', os.defpath)},
                                    input=json.dumps(examples), text=True, capture_output=True, timeout=60)
            self.assertEqual(result.returncode, 0, result.stderr[:1200])
            releases = json.loads(result.stdout)
            self.assertEqual(len(releases), len(examples))
            for i, case in enumerate(examples):
                game, html = case['game'], case['html']
                with self.subTest(game=game['id']):
                    binding = native.binding_hash(game, html)
                    out = Path(tmp) / 'native'
                    manifest = native.compile_rules(game['rules'], out, binding)
                    build = out / 'build'
                    self.assertEqual(releases[i], dict(binding=binding, codeHash=manifest['code_sha256'],
                                                       artifactHash=manifest['artifact_sha256']))
                    artifact = (Path(tmp)/f'{i}.json').read_bytes()
                    runtime = (Path(tmp)/f'{i}.bin').read_bytes()
                    self.assertTrue(artifact == (build/'compilation_artifact.json').read_bytes())
                    self.assertTrue(runtime == (build/'contract_code.bin').read_bytes()[native.HEADER.size:])
                    self.assertEqual(json.loads(artifact)['abi'], json.loads((build/'abi.json').read_bytes()))
                    if i < 2:
                        # Verify the browser artifact in the independently rebuilt native simulator.
                        (build/'compilation_artifact.json').write_bytes(artifact)
                        native.simulate_check(game['rules'], out, binding)


if __name__ == '__main__':
    unittest.main()
