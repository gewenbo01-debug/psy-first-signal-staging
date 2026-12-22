import assert from 'node:assert/strict'
import test from 'node:test'
import {encodeCircuit} from '../src/arcade-cbor.js'
import {bindingHash} from '../src/browser-compiler.js'
import {assetMetadata, assetToken} from '../src/game-assets.js'
import {readPair, verifyPairCode} from '../src/pair-chain.js'
import {compilePair} from '../src/pair-compiler.js'
import {calculateMerkleRoot, hashOutToHex, twoToOneHex} from '../src/poseidon.js'

const owner = 1048576
const cid = 1234
const game = {
  id: 'twin-lanterns', title: 'Twin Lanterns', pitch: 'Charge a lantern and light the second flame.',
  genre: 'Puzzle', crew: 'Ghost', buttons: ['Charge', 'Light'], solution: [1, 2],
  rules: {turns: 2, actions: 2, start: 0, target: 3,
    table: [[[0, 0], [1, 3], [0, 1]], [[0, 0], [0, 2], [0, 3]]]},
}
const html = '<main>Twin Lanterns</main>'
const release = {cid, game, html}
const zero = () => [0, 0, 0, 0]
const hex = row => hashOutToHex(row.map(BigInt)).slice(2)

async function fixture(t) {
  const compiled = await compilePair(game, html)
  const binding = await bindingHash(game, html)
  assert.equal(compiled.metadataHash, binding)
  const functions = compiled.artifact.circuit_definitions.map(fn => ({
    method_id: fn.method_id, num_inputs: fn.circuit_inputs.length,
    num_outputs: fn.circuit_outputs.length, vm_type: 1, code: [...encodeCircuit(fn)],
  }))
  const key = {fingerprint: hex([10, 2, 3, 4]), public_key_param: hex([6, 7, 8, 9])}
  const value = twoToOneHex(key.fingerprint, key.public_key_param).slice(2)
  const siblings = Array(32).fill(hex(zero()))
  const root = calculateMerkleRoot(1, value, siblings)
  const chain = {
    cp: 1100, head: 1100, compiled, binding, code: {state_tree_height: 4, functions},
    proof: {index: 1, value, siblings, root}, leaf: {user_id: owner, public_key: value},
    rows: Array.from({length: 5}, zero), reads: [],
    mint() {
      this.rows = [[1, owner, 1360, 1000], [owner, 1, 1001, 11], [9, 5, 6, 5],
        assetToken(cid, owner), assetMetadata(binding)]
    },
  }
  // All requests are mocked, including the registration proof on Realm 1.
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    const {method, params} = JSON.parse(init.body)
    const {cp} = chain
    const reply = result => Response.json({jsonrpc: '2.0', id: 1, result})
    if (method === 'psy_check_user_id_in_realm') {
      assert.deepEqual(params, [owner])
      return reply(url.includes('realm1-'))
    }
    if (method === 'psy_get_user_contract_state_tree_leaf_hash') {
      assert.equal(url, 'https://realm1-stg.psy-protocol.xyz')
      assert.deepEqual(params.slice(0, 3), [cp, owner, cid])
      chain.reads.push(params[3])
      return reply(hex(chain.rows[params[3]]))
    }
    if (method === 'psy_get_user_leaf_data') {
      assert.equal(url, 'https://realm1-stg.psy-protocol.xyz')
      assert.deepEqual(params, [cp, owner])
      return reply(chain.leaf)
    }
    assert.equal(url, 'https://coordinator-stg.psy-protocol.xyz')
    const [expected, result] = {
      psy_get_latest_checkpoint_id: [[], chain.head],
      psy_get_contract_code_definition: [[cp, cid], chain.code],
      psy_get_public_key_for_user_id: [[owner], key],
      psy_get_user_registration_tree_merkle_proof: [[cp, 1], chain.proof],
      psy_get_checkpoint_global_state_roots: [[cp], {user_registration_tree_root: root}],
    }[method]
    assert.deepEqual(params, expected)
    return reply(result)
  })
  return chain
}

test('bind the release to all three CBOR payloads and the exact scene', async t => {
  const chain = await fixture(t)
  assert.equal(chain.binding, 'cc97f066fe535a07bd26f6753d36e2c16b67e6324cc9445c1424ba8f67577a1a')
  assert.equal(chain.compiled.codeHash, '980e2fc37cd7c40515608eaa42d0df13bde3806e3ee82990527958a5e3681620')
  assert.deepEqual(chain.compiled.methods.map(m => m.hash), [
    'e1f96e8e6333268720a9693c8b61db8afc437959a6ab54f0d03913cb7e733bef',
    '61763030649de1cbc364dc37cdab8d8ff4f38c1838b8cb18adc027ac6420872b',
    '5e416edaf47c076948265f67075ab4b6505b7620dab43066d7301e22e62d3a30',
  ])
  assert.deepEqual(await verifyPairCode(release, chain.cp), chain.compiled)
  await assert.rejects(verifyPairCode({...release, html: html + ' '}, chain.cp), /differs/)
  const original = structuredClone(chain.code)
  for (const mutate of [
    c => { c.state_tree_height = 3 },
    c => { c.map_layout_opening = {} },
    c => { c.functions.reverse() },
    c => { c.functions.pop() },
    c => { c.functions.push(c.functions[0]) },
    c => { c.functions[0].vm_type = 2 },
    c => { c.functions[2].num_inputs = 2 },
    c => { c.functions[1].num_outputs = 1 },
    c => { c.functions[1].method_id = c.functions[0].method_id },
    c => { c.functions[2].code[0] += 256 },
    ...[0, 1, 2].map(i => c => { c.functions[i].code[10] ^= 1 }),
  ]) {
    chain.code = structuredClone(original)
    mutate(chain.code)
    await assert.rejects(verifyPairCode(release, chain.cp), /differs/)
  }
})

test('read all five leaves at a single historical checkpoint and verify the owner registration', async t => {
  const chain = await fixture(t)
  chain.head = 1400
  assert.deepEqual(await readPair(release, owner, chain.cp), {
    owner, cid, cp: 1100, nonce: 0, deadline: 0, active: false, claimed: false,
    tokenId: '', total: 0, runs: [0, 0], scores: [0, 0], execution: 0, binding: chain.binding,
  })
  assert.deepEqual(chain.reads.sort(), [0, 1, 2, 3, 4])
  chain.rows[0] = [1, owner, 1360, 1000]
  for (const cp of [1000, 1360, 1361]) {
    chain.cp = cp
    assert.equal((await readPair(release, owner, cp)).active, cp <= 1360)
  }
  chain.cp = 1050
  chain.rows[0][2] = 0
  assert.equal((await readPair(release, owner, chain.cp)).active, false)
  chain.proof.index++
  await assert.rejects(readPair(release, owner, chain.cp), /registration mismatch/)
})

test('verified replay words, scores and NFT survive expiry and edits during the read', async t => {
  const chain = await fixture(t)
  chain.mint()
  const entry = structuredClone(release)
  const pending = readPair(entry, owner)
  entry.game.rules.table[1][2][1] = 999
  entry.html += 'changed'
  entry.cid++
  const receipt = await pending
  assert.deepEqual(receipt, {owner, cid, cp: 1100, nonce: 1, deadline: 1360,
    active: false, claimed: true, tokenId: hashOutToHex(assetToken(cid, owner)),
    total: 11, runs: [9, 5], scores: [6, 5], execution: 1001, binding: chain.binding})
  chain.cp = chain.head = 1600
  chain.rows[2] = [9, 9, 6, 6]
  chain.rows[1][3] = 12
  assert.equal((await readPair(release, owner)).total, 12)
})

test('reject timeouts even with winning points, losses, malformed actions and swapped scores', async t => {
  const chain = await fixture(t)
  for (const i of [0, 1]) {
    for (const [packed, points] of [[1, 3], [4, 3], [10, 2], [13, 6], [25, 6]]) {
      chain.mint()
      chain.rows[2][i] = packed
      chain.rows[2][i + 2] = points
      chain.rows[1][3] = chain.rows[2][2] + chain.rows[2][3]
      await assert.rejects(readPair(release, owner))
    }
  }
  chain.mint()
  chain.rows[2] = [9, 5, 5, 6]
  await assert.rejects(readPair(release, owner), /Inconsistent/)
})

test('deny impossible grants, partial records and mismatched collection or recipient', async t => {
  const chain = await fixture(t)
  for (const change of [
    r => { r[0] = zero() }, r => { r[0][1]++ }, r => { r[0][2]++ }, r => { r[0][2] = 0 },
    r => { r[0][3] = 1101 }, r => { r[1][0]++ }, r => { r[1][1]++ },
    r => { r[1][2] = 999 }, r => { r[1][2] = 1101 }, r => { r[1][3]++ },
    r => { r[1] = zero() }, r => { r[3] = assetToken(cid + 1, owner) },
    r => { r[4] = assetMetadata('0'.repeat(64)) }, r => { r[4][2] = 0xffffffff00000001n },
  ]) {
    chain.mint()
    change(chain.rows)
    await assert.rejects(readPair(release, owner))
  }
})

test('bound account, release and checkpoint values before network reads', async t => {
  const network = t.mock.method(globalThis, 'fetch', () => assert.fail('Unexpected read'))
  for (const invalid of ['1', 0, -1, 1.5, 2 ** 32, true, null]) {
    await assert.rejects(readPair(release, invalid))
    await assert.rejects(readPair(release, owner, invalid))
    await assert.rejects(verifyPairCode({...release, cid: invalid}, 1000))
    await assert.rejects(verifyPairCode(release, invalid))
  }
  await assert.rejects(readPair(release, 2 ** 21))
  await assert.rejects(readPair({...release, html: ' '}, owner))
  assert.equal(network.mock.callCount(), 0)
})
