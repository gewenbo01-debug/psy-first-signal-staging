import assert from 'node:assert/strict'
import test from 'node:test'
import {verifiedRegistration, verifyMoonScope} from '../src/moon-scope.js'
import {calculateMerkleRoot, twoToOneHex} from '../src/poseidon.js'

// mcp-16 policy fingerprints for adjacent owners of this release. All account
// data and proofs below are synthetic, with no wallet or network dependency.
const demo = 'ce02ca16d49579da5363ab62e056a7dc6ec9732275a9a5e2a9be39c30d27ceee'
const other = '86f712a7624176048164cee2584d2d1427001d837c79c080d10e6e42dbb0e262'
const invite = {owner: 994800, cid: 1657, delegate: 1048576, cp: 473492}
const zero = '0'.repeat(64)
const param = '1'.padStart(64, '0')

function fixture(t, fingerprint = demo, delegate = invite.delegate, index = 1) {
  const hash = twoToOneHex(fingerprint, param).slice(2)
  const siblings = Array(32).fill(zero)
  const root = calculateMerkleRoot(index, hash, siblings)
  const data = {
    key: {fingerprint, public_key_param: param},
    proof: {index, value: hash, siblings, root},
    roots: {user_registration_tree_root: root},
    leaf: {user_id: delegate, public_key: hash},
  }
  const {cp} = invite
  const requests = {
    psy_get_public_key_for_user_id: ['coordinator', [delegate], 'key'],
    psy_get_user_registration_tree_merkle_proof: ['coordinator', [cp, index], 'proof'],
    psy_get_checkpoint_global_state_roots: ['coordinator', [cp], 'roots'],
    psy_get_user_leaf_data: ['realm' + (delegate >>> 20), [cp, delegate], 'leaf'],
  }
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    const {method, params} = JSON.parse(init.body)
    const [host, args, name] = requests[method]
    assert.equal(url, `https://${host}-stg.psy-protocol.xyz`)
    assert.deepEqual(params, args)
    assert.equal(init.redirect, 'error')
    assert.equal(init.credentials, 'omit')
    assert.equal(init.cache, 'no-store')
    return Response.json({jsonrpc: '2.0', id: 1, result: data[name], ...data.override})
  })
  return data
}

test('pinned policy, registration path and realm leaf must agree at one checkpoint', async t => {
  const data = fixture(t)
  data.key.fingerprint = '0x' + demo.toUpperCase()
  const result = await verifyMoonScope(invite)
  assert.deepEqual(result, {...invite, fingerprint: demo,
    publicKey: '18d27ba6eca8c01d17bd90b45ecc03ff4c2e1622935cc29ad36e266c9ae41a39'})
  assert.ok(Object.isFrozen(result))
  assert.equal(fetch.mock.callCount(), 4)
  assert.deepEqual(await verifyMoonScope({...invite, expectedFingerprint: ''}), result)
})

test('registration is independent of policy approval and binds either realm', async t => {
  const delegate = 524288
  fixture(t, other, delegate, 2)
  const request = {...invite, delegate}
  assert.equal((await verifiedRegistration(request)).fingerprint, other)
  await assert.rejects(verifyMoonScope(request), /different Moon Pass policy/)
  await assert.rejects(verifyMoonScope({...request, expectedFingerprint: other}), /pinned/)
  request.owner++
  await assert.rejects(verifyMoonScope(request), /local CLI/)
  await assert.rejects(verifyMoonScope({...request, expectedFingerprint: ''}), /local CLI/)
  await assert.rejects(verifyMoonScope({...request, expectedFingerprint: demo}), /different Moon Pass policy/)
  assert.equal((await verifyMoonScope({...request, expectedFingerprint: other})).fingerprint, other)
})

test('an untouched account still requires a complete proof at the requested checkpoint', async t => {
  const delegate = 1317800
  const data = fixture(t, demo, delegate, 178949)
  const request = {...invite, delegate}
  Object.assign(data.leaf, {public_key: zero, nonce: 0, last_checkpoint_id: 0, event_index: 0})
  assert.equal((await verifyMoonScope(request)).publicKey, data.proof.value)
  data.leaf.nonce = 1
  await assert.rejects(verifyMoonScope(request))
  data.leaf.nonce = 0
  data.leaf.last_checkpoint_id = 100
  await assert.rejects(verifyMoonScope(request))
  data.leaf.last_checkpoint_id = 0
  data.proof.value = zero
  await assert.rejects(verifyMoonScope(request))
})

test('invalid IDs, checkpoint and untrusted pin overrides fail before network reads', async t => {
  const network = t.mock.method(globalThis, 'fetch', () => assert.fail('unexpected read'))
  for (const patch of [{owner: '994800'}, {owner: invite.delegate}, {delegate: 2 ** 21},
    {delegate: 0}, {cid: 1658}, {cp: -1}, {cp: 0.1}, {cp: 2 ** 32},
    {expectedFingerprint: other}, {owner: 22, expectedFingerprint: zero}]) {
    await assert.rejects(verifyMoonScope({...invite, ...patch}))
  }
  assert.equal(network.mock.callCount(), 0)
})

test('reject malformed, inconsistent and substituted registration data', async t => {
  const data = fixture(t)
  const clean = structuredClone(data)
  for (const change of [
    d => { d.key.public_key_param = zero },
    d => { d.key.public_key_param = 'f'.repeat(64) },
    d => { d.key.fingerprint = demo + '00' },
    d => { d.leaf.user_id++ },
    d => { d.leaf.public_key = param },
    d => { d.proof.index++ },
    d => { d.proof.value = param },
    d => { d.proof.siblings[7] = param },
    d => { d.proof.siblings.pop() },
    d => { d.proof.siblings[7] = 'ffffffff00000001'.repeat(4) },
    d => { d.proof.root = param },
    d => { d.roots.user_registration_tree_root = param },
    d => { d.override = {error: {code: -1}} },
    d => { d.override = {id: 2} },
  ]) {
    Object.assign(data, structuredClone(clean), {override: {}})
    change(data)
    await assert.rejects(verifyMoonScope(invite))
  }
})

test('a pair shares a checkpoint root only within one verification', async t => {
  const {verifiedKeys} = await import('../src/moon-scope.js')
  const data = fixture(t)
  const read = () => verifiedKeys(invite.cp, [invite.delegate, invite.delegate])
  const [a,b] = await read()
  assert.deepEqual(a,b)
  const count = () => fetch.mock.calls.filter(c =>
    JSON.parse(c.arguments[1].body).method === 'psy_get_checkpoint_global_state_roots').length
  assert.equal(count(),1)
  data.roots.user_registration_tree_root = param
  await assert.rejects(read(), /mismatch/)
  assert.equal(count(),2)
})
