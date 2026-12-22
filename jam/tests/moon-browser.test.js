import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import test from 'node:test'
import {BROWSER_CID as cid, refreshBrowser, verifyBrowserCode} from '../src/moon-browser.js'
import {assetMetadata, assetToken, moonPassDigest, verifyMoonPass} from '../src/game-assets.js'
import {calculateMerkleRoot, hashOutToHex, twoToOneHex} from '../src/poseidon.js'

const owner = 524288
const perfect = 10856025
const nine = perfect & ~63
const zero = () => [0, 0, 0, 0]
const hex = row => hashOutToHex(row.map(BigInt)).slice(2)
const release = name => readFileSync(new URL('../moon-browser/' + name, import.meta.url))

function artifact() {
  const bytes = release('build/contract_code.bin')
  const state_tree_height = bytes.readUInt16LE(0)
  const count = Number(bytes.readBigUInt64LE(2))
  let offset = 10
  const functions = Array.from({length: count}, () => {
    const [method_id, num_inputs, num_outputs, vm_type] =
      [0, 4, 8, 12].map(i => bytes.readUInt32LE(offset + i))
    const size = Number(bytes.readBigUInt64LE(offset + 16))
    offset += 24
    const code = Array.from(bytes.subarray(offset, offset + size))
    offset += size
    return {method_id, num_inputs, num_outputs, vm_type, code}
  })
  assert.deepEqual([...bytes.subarray(offset)], [0]) // map_layout_opening is None.
  return {state_tree_height, functions}
}

function fixture(t) {
  const key = {fingerprint: hex([1, 2, 3, 4]), public_key_param: hex([5, 6, 7, 8])}
  const value = twoToOneHex(key.fingerprint, key.public_key_param).slice(2)
  const siblings = Array(32).fill(hex(zero()))
  const root = calculateMerkleRoot(2, value, siblings)
  const state = {cp: 1100, code: artifact(), leaves: Array.from({length: 5}, zero), reads: [],
    proof: {value, root, siblings, index: 2}}
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    const {method, params} = JSON.parse(init.body)
    const {cp} = state
    const reply = result => Response.json({jsonrpc: '2.0', id: 1, result})
    if (method === 'psy_get_latest_checkpoint_id') return reply(cp)
    if (method === 'psy_check_user_id_in_realm') return reply(url.includes('realm0-'))
    if (method === 'psy_get_user_contract_state_tree_leaf_hash') {
      assert.equal(url, 'https://realm0-stg.psy-protocol.xyz')
      assert.deepEqual(params.slice(0, 3), [cp, owner, cid])
      state.reads.push(params[3])
      return reply(hex(state.leaves[params[3]]))
    }
    if (method === 'psy_get_user_leaf_data') {
      assert.deepEqual(params, [cp, owner])
      return reply({user_id: owner, public_key: value})
    }
    assert.equal(url, 'https://coordinator-stg.psy-protocol.xyz')
    const [expected, result] = {
      psy_get_contract_code_definition: [[cp, cid], state.code],
      psy_get_public_key_for_user_id: [[owner], key],
      psy_get_user_registration_tree_merkle_proof: [[cp, 2], state.proof],
      psy_get_checkpoint_global_state_roots: [[cp], {user_registration_tree_root: root}],
    }[method]
    assert.deepEqual(params, expected)
    return reply(result)
  })
  return state
}

function minted(contract) {
  return [[1, owner, 1360, 1000], [owner, 1, 1001, 2610], [perfect, nine, 1500, 1110],
    assetToken(contract, owner), assetMetadata(moonPassDigest)]
}

test('the direct collection uses the same metadata and an explicitly separate owner-only mode', () => {
  assert.equal(createHash('sha256').update(release('collection.json')).digest('hex'), moonPassDigest)
  const [grant, ...records] = minted(777)
  const request = {owner, cid: 777, cp: 1100, delegate: owner, grant, records}
  const mode = {ownerOnly: true}
  assert.throws(() => verifyMoonPass(request), /distinct/)
  assert.throws(() => verifyMoonPass({...request, delegate: owner + 1}, mode))
  const token = verifyMoonPass(request, mode)
  assert.equal(token.claimed, true)
  assert.equal(token.active, false)
  assert.equal(verifyMoonPass({...request, cp: 9999}, mode).tokenId, token.tokenId)
  // The owner-only program rejects revocation or renewal after settlement.
  for (const grant of [[1, owner, 0, 1000], [2, owner, 1410, 1050]])
    assert.throws(() => verifyMoonPass({...request, grant}, mode))
})

test('reject bad account and checkpoint IDs before reading any RPC', async t => {
  const network = t.mock.method(globalThis, 'fetch', () => assert.fail('unexpected request'))
  for (const id of [0, -1, '1', 1.1, 2 ** 21, false]) await assert.rejects(refreshBrowser(id))
  for (const cp of [0, '1', 2 ** 32, NaN]) await assert.rejects(verifyBrowserCode(cp))
  if (!cid) await assert.rejects(refreshBrowser(owner), /deployment/)
  assert.equal(network.mock.callCount(), 0)
})

test('verify the three deployed payloads, VM and ABI against the compiler output', {skip: !cid}, async t => {
  const state = fixture(t)
  await verifyBrowserCode(state.cp)
  for (const change of [
    code => { code.state_tree_height++ },
    code => { code.map_layout_opening = {} },
    code => { code.functions.reverse().pop() },
    code => { code.functions[0] = code.functions[1] },
    code => { code.functions[0].vm_type = 0 },
    code => { code.functions[2].num_inputs++ },
    code => { code.functions[1].num_outputs++ },
    code => { code.functions[0].code[0] += 256 },
    ...[0, 1, 2].map(i => code => { code.functions[i].code[10] ^= 1 }),
  ]) {
    state.code = artifact()
    change(state.code)
    await assert.rejects(verifyBrowserCode(state.cp), /code mismatch/)
  }
})

test('read exactly five owner leaves and preserve both winning scores after expiry', {skip: !cid}, async t => {
  const state = fixture(t)
  assert.deepEqual(await refreshBrowser(owner), {owner, cid, cp: 1100, nonce: 0, deadline: 0,
    active: false, claimed: false, tokenId: '', total: 0, runs: [0, 0], scores: [0, 0]})
  assert.deepEqual(state.reads.sort(), [0, 1, 2, 3, 4])
  state.leaves[0] = [1, owner, 1360, 1000]
  state.cp = 1360
  assert.equal((await refreshBrowser(owner)).active, true)
  state.cp++
  assert.equal((await refreshBrowser(owner)).active, false)
  state.leaves = minted(cid)
  assert.deepEqual(await refreshBrowser(owner), {owner, cid, cp: 1361, nonce: 1, deadline: 1360,
    active: false, claimed: true, total: 2610, tokenId: hashOutToHex(state.leaves[3]),
    runs: [perfect, nine], scores: [1500, 1110]})
})

test('a bad registration, grant, mint, replay or either digest blocks display', {skip: !cid}, async t => {
  const state = fixture(t)
  for (const [row, column] of [[0, 1], [1, 0], [1, 3], [2, 0], [2, 3], [3, 3], [4, 1]]) {
    state.leaves = minted(cid)
    state.leaves[row][column]++
    await assert.rejects(refreshBrowser(owner))
  }
  state.leaves = minted(cid)
  state.proof.index++
  await assert.rejects(refreshBrowser(owner), /registration mismatch/)
})
