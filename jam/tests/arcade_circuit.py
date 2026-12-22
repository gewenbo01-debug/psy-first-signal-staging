"""Compare the browser V2 compiler to the local psy-0.1.2 toolchain (CLI banner 0.1.0), entirely offline.

Run python3 -B tests/arcade_circuit.py with Node 20+ on PATH.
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


COMPARE = """
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {releaseCircuit,releaseCode} from './src/arcade-circuit.js'

const cases=JSON.parse(readFileSync(0,'utf8'))
for(const {name,rules,binding,build} of cases){
  const [expected]=JSON.parse(readFileSync(build+'/circuit_defs.json'))
  const actual=releaseCircuit(rules,binding)
  for(const k of Object.keys(expected)){
    if(JSON.stringify(actual[k])===JSON.stringify(expected[k]))continue
    const i=Array.isArray(expected[k]) ? expected[k].findIndex((v,j)=>
      JSON.stringify(v)!==JSON.stringify(actual[k]?.[j])) : -1
    if(i>=0)assert.deepEqual(actual[k]?.[i],expected[k][i],name+' '+k+'['+i+']')
    assert.fail(name+' differs in '+k)
  }
  assert.deepEqual(actual,expected,name)
  const bytes=releaseCode(rules,binding)
  const code=readFileSync(build+'/contract_code.bin').subarray(34)
  assert.ok(bytes instanceof Uint8Array && code.equals(bytes),name+' CBOR bytes differ')
}
const {rules,binding}=cases[0]
for(const bad of [null,'',binding.toUpperCase(),binding.slice(1),binding+'0','g'.repeat(64)]){
  assert.throws(()=>releaseCode(rules,bad))
}
for(const bad of [{turns:16},{turns:0},{start:-1},{target:1.5},{actions:4},{table:[]},{source:'ignored'},
    {table:Array(33).fill(rules.table[0])},{table:[[[0,1],[0,2],[0,3]]],start:0}]){
  assert.throws(()=>releaseCode({...rules,...bad},binding))
}
"""


def fixtures():
    for name in ['duskseed', 'tango-tow']:
        path = ROOT / 'examples' / name
        game = json.loads((path / 'game.json').read_bytes())
        html = (path / 'scene.html').read_bytes().decode('utf8')
        yield name, game['rules'], native.binding_hash(game, html)

    # Include fully folded, sparse and repeated expressions. Use repeated
    # digest limbs to exercise interning with existing constants and masks.
    empty = dict(turns=1, actions=2, start=0, target=1, table=[[[0,0],[0,0],[0,0]]])
    yield 'minimum', empty, '0' * 64
    yield 'zero rows', dict(empty, turns=15), 'f' * 64
    yield 'sparse', dict(empty, turns=3, table=[[[1,0],[0,1],[0,0]], empty['table'][0]]), '00000000ffffffff' * 4
    yield 'repeated', dict(turns=15, actions=3, start=31, target=14985,
                           table=[[[31,0],[31,999],[31,999],[31,999]]] * 32), '00000001' * 8

    rng = random.Random(20261216)
    for i in range(30):
        turns = 1 + i % 15
        actions = 2 + i % 2
        states = (1, 2, 3, 6, 10, 31, 32)[i % 7]
        def edge(j):
            if i % 3 == 0 and rng.randrange(2):
                return [0, 0]
            return [rng.randrange(states), rng.randrange(1000) if j else 0]
        table = [[edge(j) for j in range(actions+1)] for _ in range(states)]
        rules = dict(turns=turns, actions=actions, start=rng.randrange(states),
                     target=rng.randint(1, turns*999), table=table)
        yield 'seeded ' + str(i), rules, rng.randbytes(32).hex()


class BrowserCircuit(unittest.TestCase):
    def test_native_parity(self):
        with TemporaryDirectory() as tmp:
            cases = []
            for name, rules, binding in fixtures():
                out = Path(tmp) / str(len(cases))
                native.compile_rules(rules, out, binding)
                cases.append(dict(name=name, rules=rules, binding=binding, build=str(out / 'build')))
            result = subprocess.run(['node', '--input-type=module', '-e', COMPARE],
                                    cwd=ROOT, env={'HOME':tmp, 'PATH':os.environ.get('PATH', os.defpath)},
                                    input=json.dumps(cases), text=True, capture_output=True, timeout=60)
            self.assertEqual(result.returncode, 0, result.stderr[:1800])


if __name__ == '__main__':
    unittest.main()
