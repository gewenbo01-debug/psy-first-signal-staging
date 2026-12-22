"""Offline byte parity and in-memory execution of Psy Arcade V3.

Run python3 -B tests/pair-compiler.py -v with PILOT_PSY_CLI, DARGO_STD_PATH,
and PILOT_COMPANION_VM set to mcp-16, its std.psy, and the offline VM built
by pilot-companion/build_vm.sh. No network access or wallet is required.
"""
import hashlib
import json
import os
from pathlib import Path
import struct
import subprocess
import tempfile
import unittest


ROOT = Path(__file__).resolve().parents[1]
ASTER = ROOT / 'examples/asters-return'
CID, OWNER, START, DIRECT = 777, 42, 1000, 1 << 32
TWIN = {
    'id': 'twin-lanterns', 'title': 'Twin Lanterns', 'genre': 'Puzzle', 'crew': 'Ghost',
    'pitch': 'Charge a lantern and light the second flame.', 'buttons': ['Charge', 'Light'],
    'rules': dict(turns=2, actions=2, start=0, target=3,
                  table=[[[0, 0], [1, 3], [0, 1]], [[0, 0], [0, 2], [0, 3]]]),
    'solution': [1, 2]
}
CHECK = """
import {readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {compilePair} from './src/pair-compiler.js'
import {encodeCircuit} from './src/arcade-cbor.js'
import {twoToOne} from './src/poseidon.js'
const {game,html,dir,cid,owner,binding}=JSON.parse(readFileSync(0,'utf8'))
const r=await compilePair(game,html)
const digest=bytes=>createHash('sha256').update(bytes).digest('hex')
const binary=readFileSync(dir+'/contract_code.bin')
const artifact=readFileSync(dir+'/compilation_artifact.json')
assert.equal(r.binding,binding)
assert.equal(r.metadataHash,binding)
assert.equal(r.artifactHash,digest(artifact))
assert.equal(r.codeHash,digest(binary))
assert.ok(artifact.equals(Buffer.from(JSON.stringify(r.artifact))))
assert.equal(binary.readUInt16LE(),4)
assert.equal(binary.readBigUInt64LE(2),3n)
let p=10
for(const [i,circuit] of r.artifact.circuit_definitions.entries()){
  const size=Number(binary.readBigUInt64LE(p+16))
  const expected=binary.subarray(p+24,p+24+size)
  assert.ok(expected.equals(encodeCircuit(circuit)),circuit.name)
  assert.equal(r.methods[i].hash,digest(expected))
  p+=24+size
}
assert.deepEqual([...binary.subarray(p)],[0])
writeFileSync(dir+'/browser.json',JSON.stringify(r.artifact.circuit_definitions))
const hash=words=>twoToOne(words.slice(0,4).map(BigInt),words.slice(4).map(BigInt)).map(String)
console.log(JSON.stringify([...hash([cid,1,0,0,owner,0,0,0]),
  ...hash(binding.match(/.{8}/g).map(x=>parseInt(x,16)))]))
"""


def source(rules, digest):
    # Compile Psy code independently. Use the fixed grant, expiry, event and
    # mint code from the owner contract, substituting only bounded rule data.
    reachable = [rules['start']]
    lines = []
    for turn in range(rules['turns']):
        rows = [rules['table'][i][1:] for i in reachable]
        reachable = sorted({edge[0] for row in rows for edge in row})
        targets, gains = [], []
        for row in rows:
            targets.extend([0] + [reachable.index(x) for x, _ in row] + [0] * (3 - len(row)))
            gains.extend([0] + [gain for _, gain in row] + [0] * (3 - len(row)))
        lines.append(f"""
    let action{turn} = bits[{2*turn}] + 2 * bits[{2*turn+1}];
    assert(action{turn} > 0 && action{turn} <= {rules['actions']}, "invalid action");
    let index{turn} = state * 4 + action{turn};
    let targets{turn}: [Felt; {len(targets)}] = {targets};
    let gains{turn}: [Felt; {len(gains)}] = {gains};
    points += gains{turn}[index{turn}];
    state = targets{turn}[index{turn}];""")
    template = (ROOT / 'moon-browser/main.psy').read_text()
    code = template[:template.index('// Same twelve waves')] + f"""fn score_run(moves: Felt) -> Felt {{
    let fits = moves < {4**rules['turns']};
    assert(fits, "extra turn data");
    let bits = split_bits(moves * (fits as Felt), {2*rules['turns']});
    let mut state: Felt = 0;
    let mut points: Felt = 0;
    {''.join(lines)}
    assert(points >= {rules['target']}, "winning replay required");
    points
}}

""" + template[template.index('#[derive(Event)]'):]
    code = code.replace('settle_moon_pass', 'settle_game').replace('MoonBrowser', 'ArcadePair')
    code = code.replace('left_run', 'first').replace('right_run', 'second')
    words = struct.unpack('>8I', digest)
    return (code[:code.index('let metadata =')] +
            f'let metadata = hash_two_to_one({list(words[:4])}, {list(words[4:])});\n        ' +
            code[code.index('wallet.records[1] ='):])


def score(rules, packed):
    state, total = rules['start'], 0
    for _ in range(rules['turns']):
        state, points = rules['table'][state][packed & 3]
        total += points
        packed >>= 2
    return total


class PairCompiler(unittest.TestCase):
    def setUp(self):
        work = tempfile.TemporaryDirectory(prefix='pair-compiler-', dir=ROOT / 'tests')
        self.addCleanup(work.cleanup)
        self.work = Path(work.name)
        self.env = {'PATH': os.environ['PATH'], 'HOME': work.name, 'RUST_LOG': 'off',
                    'DARGO_STD_PATH': os.environ['DARGO_STD_PATH'], 'RAYON_NUM_THREADS': '1'}

    def call(self, cmd, data=None):
        return subprocess.check_output(cmd, cwd=ROOT, text=True, env=self.env, timeout=60,
                                       input=None if data is None else json.dumps(data))

    def check(self, game, html):
        payload = json.dumps(dict(game=game, html=html), ensure_ascii=False,
                             sort_keys=True, separators=(',', ':')).encode()
        digest = hashlib.sha256(b'Psy Arcade release v2\0' + payload).digest()
        path = self.work / 'main.psy'
        path.write_text(source(game['rules'], digest))
        self.call([os.environ['PILOT_PSY_CLI'], 'compile', '--source', path, '--output-dir', self.work])
        packet = dict(game=game, html=html, binding=digest.hex(), dir=str(self.work), cid=CID, owner=OWNER)
        self.hashes = list(map(int, json.loads(self.call(['node', '--input-type=module', '-e', CHECK], packet))))
        self.rules = game['rules']
        self.word = sum(value << (2*i) for i, value in enumerate(game['solution']))

    def execute(self, name, inputs, state=(), cp=START, reject=None, caller=DIRECT):
        slots = [[OWNER, CID, i, value] for i, value in enumerate(state)]
        packet = [name, OWNER, CID, caller, cp, '0'*64, slots, inputs]
        out = json.loads(self.call([os.environ['PILOT_COMPANION_VM'], self.work / 'browser.json'], packet))
        if reject:
            self.assertFalse(out['success'])
            self.assertEqual(out['failure']['message'], reject)
            return
        self.assertTrue(out['success'], out.get('failure'))
        result = [*state, *([0] * (20 - len(state)))]
        for w in out['state_writes']:
            self.assertEqual((w['user_id'], w['contract_id'], w['condition']), (OWNER, CID, True))
            i = w['slot_index']
            result[i:i+4] = w['new_value']
        return result

    def mint(self, second=None):
        first = self.word
        second = first if second is None else second
        a, b = score(self.rules, first), score(self.rules, second)
        grant = self.execute('authorize_moon', [0])
        self.assertEqual(grant[:4], [1, OWNER, START+360, START])
        inputs = [1, first, second]
        state = self.execute('settle_game', inputs, grant, START+360)
        self.assertEqual(state, grant[:4] + [OWNER, 1, START+360, a+b, first, second, a, b] + self.hashes)
        self.execute('settle_game', inputs, state, START+360, 'already minted')
        self.execute('authorize_moon', [1], state, START+361, 'already minted')
        return grant

    def test_twin_and_rejection_paths(self):
        self.check(TWIN, '<main>Twin Lanterns</main>')
        grant = self.mint(5)
        valid = [1, self.word, self.word]
        self.execute('settle_game', valid, grant, START+361, 'outside grant window')
        self.execute('settle_game', valid, grant, caller=CID, reject='direct wallet call required')
        revoked = self.execute('revoke_moon', [1], grant)
        self.execute('settle_game', valid, revoked, reject='revoked')
        for word, reason in [(1, 'invalid action'), (4, 'invalid action'), (7, 'invalid action'),
                             (10, 'winning replay required'), (25, 'extra turn data')]:
            self.execute('settle_game', [1, word, self.word], grant, reject=reason)
            self.execute('settle_game', [1, self.word, word], grant, reject=reason)

    def test_single_state_and_three_actions(self):
        game = dict(TWIN, buttons=['A', 'B', 'C'], solution=[3]*15,
                    rules=dict(turns=15, actions=3, start=0, target=14985,
                               table=[[[0, 0], [0, 0], [0, 3], [0, 999]]]))
        self.check(game, '<main>Maximum score</main>')
        self.mint()

    def test_aster(self):
        self.check(json.loads((ASTER / 'game.json').read_bytes()),
                   (ASTER / 'scene.html').read_bytes().decode('utf8'))
        self.assertEqual(score(self.rules, self.word), 32)
        self.mint()


if __name__ == '__main__':
    unittest.main()
