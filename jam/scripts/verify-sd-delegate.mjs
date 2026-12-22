#!/usr/bin/env node
// Read-only Staging audit for the two-account Arcade grant ABI. The optional
// offline compiler computes a public circuit fingerprint. It never signs.
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {mkdtempSync, rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {isAbsolute, join, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {parseArgs} from 'node:util'
import {contractAt, readLeaves, registeredKey} from '../src/chain.js'
import {verifiedRegistration} from '../src/moon-scope.js'

const usage = 'Usage: node scripts/verify-sd-delegate.mjs CID OWNER DELEGATE [--fingerprint HEX] [--compiler /absolute/path/to/psy_user_cli]'
const uid = value => Number.isSafeInteger(value) && value > 0 && value < 2 ** 21
const u32 = value => Number.isSafeInteger(value) && value > 0 && value <= 0xffffffff
const claim = 3824212239, settle = 3969826962, burn = 3998182541
const methods = [
  [3901050046, 2, 'db42b8d9cf03fd27e8ca2ff4904c3d918af25a3f7b63c0bd7991135f9a8dfae8'],
  [2984929841, 1, 'a1b553d5d9e94c5cc5437de5b6eadfe84e3a6b191e9884266c45729df3391f6e'],
  [settle, 4],
]

function pin(value) {
  if (typeof value !== 'string' || !/^(?:0x)?[a-f0-9]{64}$/i.test(value) || /^0+$/.test(value.slice(-64)))
    throw Error('Invalid SD Key fingerprint.')
  return value.slice(-64).toLowerCase()
}

// The native preset zips contract/method IDs. It constrains the set of pairs
// and the call count per proof. It does not constrain order or call inputs.
export function allowMethods(cid) {
  if (!u32(cid)) throw Error(usage)
  return {contractIds: [0, cid, 0], methodIds: [claim, settle, burn], expectedTxCount: 3}
}

export function compilerArguments(cid) {
  const {contractIds, methodIds, expectedTxCount} = allowMethods(cid)
  return ['wallet', 'sd-key-fingerprint',
    ...contractIds.flatMap(id => ['--allowed-contract-id', String(id)]),
    ...methodIds.flatMap(id => ['--allowed-method-id', String(id)]),
    '--min-tx-count', String(expectedTxCount), '--max-tx-count', String(expectedTxCount)]
}

function compile(executable, cid) {
  if (!isAbsolute(executable)) throw Error(usage)
  const args = compilerArguments(cid)
  const work = mkdtempSync(join(tmpdir(), 'psy-policy-'))
  try {
    const result = execFileSync(executable, args, {
      encoding: 'utf8', timeout: 180_000, maxBuffer: 65536, cwd: work,
      env: {HOME: work, PATH: process.env.PATH, RUST_LOG: 'off'},
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    return pin(result.trim())
  } catch {
    throw Error('Could not compute the allow-method fingerprint with the specified compiler.')
  } finally {
    rmSync(work, {recursive: true, force: true})
  }
}

function checkMethods(code) {
  if (code?.state_tree_height !== 4 || code.map_layout_opening != null ||
    !Array.isArray(code.functions) || code.functions.length !== 3)
    throw Error('Unexpected delegation contract layout.')
  for (const [id, inputs, expected] of methods) {
    const method = code.functions.find(item => item?.method_id === id)
    if (method?.num_inputs !== inputs || method.num_outputs !== 0 || method.vm_type !== 1 ||
        !Array.isArray(method.code) || !method.code.length ||
        !method.code.every(n => Number.isInteger(n) && n >= 0 && n <= 255))
      throw Error('Unexpected delegation method.')
    const actual = createHash('sha256').update(Uint8Array.from(method.code)).digest('hex')
    if (expected && actual !== expected) throw Error('Delegation method code mismatch.')
    // Report the game-specific method hash for comparison against the game
    // plan. The game verifier handles replay, token and metadata validation.
    if (id === settle) return actual
  }
}

export async function verifyDelegate({cid, owner, delegate, fingerprint, compiler}) {
  if (!u32(cid) || !uid(owner) || !uid(delegate) || owner === delegate) throw Error(usage)
  const supplied = fingerprint === undefined ? null : pin(fingerprint)
  const derived = compiler === undefined ? null : compile(compiler, cid)
  if (derived && supplied && derived !== supplied)
    throw Error('The expected pin differs from the locally compiled policy.')
  const expected = derived ?? supplied

  const {cp, leaves: [[nonce, actor, deadline, start]]} = await readLeaves(cid, owner, 1, 1)
  if (!u32(cp) || !nonce || actor !== delegate || !start || start > cp || start > 0xffffffff - 360 ||
      (deadline !== 0 && deadline !== start + 360))
    throw Error('The on-chain grant does not match this owner and delegate.')
  const [registration, activeKey, settlementSha256, {leaves: [mint]}] = await Promise.all([
    verifiedRegistration({delegate, cp}),
    registeredKey(delegate, cp, {allowUntouched: true}),
    contractAt(cp, cid).then(checkMethods),
    readLeaves(cid, delegate, 1, 1, cp, 1),
    verifiedRegistration({delegate: owner, cp}),
  ])
  if (expected && registration.fingerprint !== expected)
    throw Error('The registered delegate fingerprint does not match the expected policy.')
  if (activeKey !== null && activeKey.toLowerCase() !== registration.publicKey)
    throw Error('The active key differs from the delegate registration.')
  const [recipient, settledNonce, execution] = mint
  if (recipient ? (!activeKey || recipient !== owner || !settledNonce || settledNonce > nonce || !execution ||
      execution > cp || (settledNonce === nonce ? execution < start || execution > start + 360 : execution > start))
      : mint.some(Boolean)) throw Error('Inconsistent delegate settlement record.')

  return {
    network: 'Psy Staging', cid, owner, ...registration, registrationVerified: true,
    realmKey: activeKey === null ? 'untouched' : 'matched', settlementSha256,
    grant: {nonce, start, deadline, status: recipient ? 'settled' : !deadline ? 'revoked' :
      cp > deadline ? 'expired' : 'active'},
    settlement: recipient ? {recipient, nonce: settledNonce, execution} : null,
    pinSource: derived ? 'local compiler' : supplied ? 'supplied fingerprint' : 'observation only',
    policyMatched: expected !== null,
    compiledPolicy: derived ? allowMethods(cid) : null,
  }
}

async function main() {
  const {positionals, values} = parseArgs({allowPositionals: true, options: {
    fingerprint: {type: 'string', multiple: true}, compiler: {type: 'string', multiple: true},
  }})
  if (positionals.length !== 3 || !positionals.every(x => /^[1-9][0-9]{0,9}$/.test(x)) ||
      Object.values(values).some(items => items.length !== 1)) throw Error(usage)
  const [cid, owner, delegate] = positionals.map(Number)
  const result = await verifyDelegate({cid, owner, delegate,
    fingerprint: values.fingerprint?.[0], compiler: values.compiler?.[0]})
  console.log(JSON.stringify(result, null, 2))
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => {
    console.error(error.message)
    process.exitCode = 1
  })
}
