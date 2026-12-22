import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {allowMethods, compilerArguments, verifyDelegate} from '../scripts/verify-sd-delegate.mjs'
import {calculateMerkleRoot, hashOutToHex, twoToOneHex} from '../src/poseidon.js'
import {encodeCircuit} from '../src/arcade-cbor.js'

// Synthetic registrations share one 32-level tree, with one account per realm.
const zero = '0'.repeat(64), owner = 524288, delegate = 1048576, cid = 72, cp = 500
const fingerprint = '1'.repeat(64)
const check = overrides => verifyDelegate({cid, owner, delegate, fingerprint, ...overrides})
const digest = row => hashOutToHex(row.map(BigInt)).slice(-64)
const load = name => JSON.parse(readFileSync(new URL('../aster-sd/' + name, import.meta.url)))

function fixture(t) {
  const key = {
    [delegate]: {fingerprint, public_key_param: '2'.repeat(64)},
    [owner]: {fingerprint: '3'.repeat(64), public_key_param: '4'.repeat(64)},
  }
  const pk = uid => twoToOneHex(key[uid].fingerprint, key[uid].public_key_param).slice(-64)
  const proof = (index, value, sibling) => {
    const siblings = [zero, sibling, ...Array(30).fill(zero)]
    return {index, value, siblings, root: calculateMerkleRoot(index, value, siblings)}
  }
  const proofs = {
    1: proof(1, pk(delegate), twoToOneHex(pk(owner), zero)),
    2: proof(2, pk(owner), twoToOneHex(zero, pk(delegate))),
  }
  assert.equal(proofs[1].root, proofs[2].root)
  const functions = load('build/compilation_artifact.json').circuit_definitions.map(fn => ({
    method_id: fn.method_id, num_inputs: fn.circuit_inputs.length, num_outputs: 0,
    vm_type: 1, code: [...encodeCircuit(fn)],
  }))
  const state = {
    proofs, code: {state_tree_height: 4, functions}, root: proofs[1].root,
    grant: [1, delegate, 760, 400], mint: [0, 0, 0, 0],
    leaf: {user_id: delegate, public_key: pk(delegate), nonce: 1, last_checkpoint_id: 100},
  }
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    const {method, params} = JSON.parse(init.body)
    const reply = result => Response.json({jsonrpc: '2.0', id: 1, result})
    const location = name => assert.equal(url, 'https://' + name + '-stg.psy-protocol.xyz')
    const inRealm = uid => location('realm' + (uid >>> 20))
    if (method === 'psy_check_user_id_in_realm') return reply(url.includes('realm' + (params[0] >>> 20) + '-'))
    if (method === 'psy_get_user_leaf_data') {
      const uid = params[1]
      assert.deepEqual(params, [cp, uid])
      inRealm(uid)
      return reply(uid === delegate ? state.leaf : {user_id: owner, public_key: pk(owner)})
    }
    if (method === 'psy_get_user_contract_state_tree_leaf_hash') {
      const uid = params[1]
      assert.deepEqual(params, [cp, uid, cid, uid === owner ? 0 : 1])
      inRealm(uid)
      return reply(digest(uid === owner ? state.grant : state.mint))
    }
    location('coordinator')
    const [expected, result] = {
      psy_get_latest_checkpoint_id: [[], cp],
      psy_get_contract_code_definition: [[cp, cid], state.code],
      psy_get_public_key_for_user_id: [[params[0]], key[params[0]]],
      psy_get_user_registration_tree_merkle_proof: [[cp, params[1]], state.proofs[params[1]]],
      psy_get_checkpoint_global_state_roots: [[cp], {user_registration_tree_root: state.root}],
    }[method]
    assert.deepEqual(params, expected)
    return reply(result)
  })
  return state
}

test('allow-method compiler arguments zip native claim, game settlement and fee burn', () => {
  assert.deepEqual(allowMethods(cid), {
    contractIds: [0, 72, 0], methodIds: [3824212239, 3969826962, 3998182541], expectedTxCount: 3,
  })
  assert.deepEqual(compilerArguments(cid), ['wallet', 'sd-key-fingerprint',
    '--allowed-contract-id', '0', '--allowed-contract-id', '72', '--allowed-contract-id', '0',
    '--allowed-method-id', '3824212239', '--allowed-method-id', '3969826962', '--allowed-method-id', '3998182541',
    '--min-tx-count', '3', '--max-tx-count', '3'])
})

test('policy confirmation requires an independent pin, even for a proven account', async t => {
  const state = fixture(t)
  const observed = await check({fingerprint: undefined})
  assert.equal(observed.policyMatched, false)
  assert.equal(observed.registrationVerified, true)
  assert.equal(observed.compiledPolicy, null)
  assert.equal(observed.pinSource, 'observation only')
  assert.equal(observed.grant.status, 'active')
  assert.equal(observed.settlementSha256, load('plan.json').codeSha256.settle_moon_pass)
  state.mint = [owner, 1, 488, 62]
  const settled = await check({fingerprint: '0x' + fingerprint})
  assert.equal(settled.policyMatched, true)
  assert.equal(settled.grant.status, 'settled')
  assert.deepEqual(settled.settlement, {recipient: owner, nonce: 1, execution: 488})
  await assert.rejects(check({fingerprint: '5'.repeat(64)}), /expected policy/)
})

test('an unused registration is distinct from a funded and settled delegate', async t => {
  const state = fixture(t)
  Object.assign(state.leaf, {public_key: zero, nonce: 0, last_checkpoint_id: 0})
  assert.equal((await check()).realmKey, 'untouched')
  state.grant = [1, delegate, 0, 400]
  assert.equal((await check()).grant.status, 'revoked')
  state.grant = [1, delegate, 460, 100]
  assert.equal((await check()).grant.status, 'expired')
  state.mint = [owner, 1, 440, 62]
  await assert.rejects(check(), /settlement/)
})

test('account, grant, registration, code and settlement must agree', async t => {
  const state = fixture(t)
  const clean = structuredClone(state)
  for (const edit of [
    s => s.grant[1]++, s => s.grant[2]++, s => {s.grant[0] = 0},
    s => {s.proofs[1].siblings[2] = fingerprint}, s => {s.root = fingerprint},
    s => {s.leaf.public_key = fingerprint}, s => {s.code.functions[1].code[0]++},
    s => {s.code.functions[0].method_id++}, s => {s.code.functions[2].num_inputs++},
    s => {s.mint = [owner, 2, 488, 62]}, s => {s.mint = [owner, 1, 501, 62]},
    s => {s.mint = [owner + 1, 1, 488, 62]}, s => {s.mint = [0, 1, 488, 62]},
  ]) {
    Object.assign(state, structuredClone(clean))
    edit(state)
    await assert.rejects(check())
  }
})

test('malformed IDs, pins and compiler paths fail before public reads', async t => {
  const network = t.mock.method(globalThis, 'fetch', () => assert.fail('unexpected read'))
  for (const patch of [{owner: delegate}, {cid: 0}, {cid: 2 ** 32}, {delegate: 2 ** 21},
    {fingerprint: zero}, {fingerprint: ''}, {compiler: 'untrusted-relative-path'}]) {
    await assert.rejects(check(patch))
  }
  assert.equal(network.mock.callCount(), 0)
})
