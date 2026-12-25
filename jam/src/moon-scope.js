import {registeredKey} from './chain.js'
import {hexToHashOut, isMerkleProofValid, twoToOneHex} from './poseidon.js'
import {stagingRead} from './staging-read.js'

const coordinator = 'https://coordinator-stg.psy-protocol.xyz'
const uid = n => Number.isSafeInteger(n) && n > 0 && n < 2 ** 21
const goldilocksOrder = 0xffffffff00000001n

// Reproduce with scripts/moon_policy.py --owner 994800 --cid 1657 followed by
// mcp-16 wallet sd-key-policy-fingerprint --definition policy.json.
// This is the compiled policy fingerprint. The delegate public key varies.
const pinnedFingerprint = 'ce02ca16d49579da5363ab62e056a7dc6ec9732275a9a5e2a9be39c30d27ceee'

function digest(value, allowZero = false) {
  if (typeof value !== 'string' || !/^(?:0x)?[a-f0-9]{64}$/i.test(value))
    throw Error('Invalid Staging registration digest.')
  const hex = value.slice(-64).toLowerCase()
  if ((!allowZero && /^0+$/.test(hex)) || hexToHashOut(hex).some(word => word >= goldilocksOrder))
    throw Error('Invalid Staging registration digest.')
  return hex
}

async function read(method, params, signal) {
  const response = await stagingRead(coordinator, {
    method: 'POST', headers: {'Content-Type': 'application/json'}, signal,
    body: JSON.stringify({jsonrpc: '2.0', id: 1, method, params}),
  })
  if (!response.ok) throw Error('Could not read the Psy Staging registration.')
  const body = await response.json()
  if (body?.jsonrpc !== '2.0' || body.id !== 1 || body.error != null || !body.result)
    throw Error('Could not verify the Psy Staging registration.')
  return body.result
}

/**
 * Verify the registered key against the coordinator's registration root and
 * the Realm account at the same checkpoint. The returned fingerprint is an
 * observation only. It does not identify a policy without an independent pin.
 */
export async function verifiedRegistration({delegate,cp}) {
  return registrationAt(cp)(delegate)
}

// A grant and its delegate must share the same coordinator root. Scope
// the promise to this one snapshot, including failed or concurrent reads.
export async function verifiedKeys(cp,accounts) {
  if (!Array.isArray(accounts) || !accounts.length || accounts.length>2 || !Array.from(accounts).every(uid))
    throw Error('Invalid session wallet or Staging checkpoint.')
  const verify = registrationAt(cp)
  const first = verify(accounts[0])
  return Promise.all(accounts.map(id => id === accounts[0] ? first : verify(id)))
}

// The grant can reveal the second account after verification has started.
export function registrationAt(cp) {
  if (!Number.isSafeInteger(cp) || cp<=0 || cp>0xffffffff)
    throw Error('Invalid session wallet or Staging checkpoint.')
  let roots
  return id => {
    if (!uid(id)) throw Error('Invalid session wallet or Staging checkpoint.')
    const signal=AbortSignal.timeout(12000)
    roots ??= read('psy_get_checkpoint_global_state_roots',[cp],signal)
    return verifyKey(id,cp,signal,roots)
  }
}

async function verifyKey(delegate,cp,signal,root) {
  // mcp-16 UserIdBitsStrategy5, 20 user bits and one realm bit on Staging.
  let index = 0
  for (let bit = 0; bit < 21; bit++) index = index * 2 + ((delegate >>> bit) & 1)
  const [key, proof, roots, realmKey] = await Promise.all([
    read('psy_get_public_key_for_user_id', [delegate], signal),
    read('psy_get_user_registration_tree_merkle_proof', [cp, index], signal),
    root,
    // A newly registered wallet has no Realm state until its first write.
    // The registration proof remains mandatory in both cases.
    registeredKey(delegate, cp, {allowUntouched: true}),
  ])
  const fingerprint = digest(key.fingerprint)
  const publicKey = digest(twoToOneHex(fingerprint, digest(key.public_key_param)))
  if ((realmKey !== null && digest(realmKey) !== publicKey) ||
      proof.index !== index || digest(proof.value) !== publicKey ||
      !Array.isArray(proof.siblings) || proof.siblings.length !== 32 ||
      digest(proof.root) !== digest(roots.user_registration_tree_root) ||
      !isMerkleProofValid({index, value: publicKey, root: digest(proof.root),
        siblings: proof.siblings.map(sibling => digest(sibling, true))}))
    throw Error('Session wallet registration mismatch. Do not sign.')
  return Object.freeze({delegate, cp, fingerprint, publicKey})
}

/**
 * A non-demo owner must supply the fingerprint independently compiled by
 * their local CLI for this owner, CID and fee policy. Never pass an invitation
 * or the observed chain fingerprint as expectedFingerprint. The check proves
 * scope for this registered account, not possession of its signing key.
 */
export async function verifyMoonScope({owner, cid, delegate, cp, expectedFingerprint}) {
  if (cid !== 1657 || !uid(owner) || !uid(delegate) || owner === delegate)
    throw Error('Invalid Moon Pass owner, session wallet or contract.')
  const expected = owner === 994800 ? pinnedFingerprint : expectedFingerprint
  if (!expected) throw Error('Check the Moon Pass policy fingerprint with your local CLI first.')
  const pin = digest(expected)
  // The demo hides the CLI field. Its HTML input still supplies an empty string.
  if (expectedFingerprint !== undefined && expectedFingerprint !== '' && digest(expectedFingerprint) !== pin)
    throw Error('The supplied fingerprint differs from the pinned Moon Pass policy.')
  const registration = await verifiedRegistration({delegate, cp})
  if (registration.fingerprint !== pin)
    throw Error('This session wallet has a different Moon Pass policy. Do not sign.')
  return Object.freeze({owner, cid, ...registration})
}
