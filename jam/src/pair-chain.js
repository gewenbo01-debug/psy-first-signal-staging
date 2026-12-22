import {contractAt, readLeaves} from './chain.js'
import {replay, validateEntry} from './creator-rules.js'
import {assetMetadata, assetToken} from './game-assets.js'
import {verifiedRegistration} from './moon-scope.js'
import {compilePair} from './pair-compiler.js'
import {hashOutToHex} from './poseidon.js'

const maxWord = 0xffffffff
const grantWindow = 360
const methods = [
  ['authorize_moon', 2744182197, 1],
  ['revoke_moon', 2984929841, 1],
  ['settle_game', 1123957345, 3],
]
const positive = n => Number.isSafeInteger(n) && n > 0 && n <= maxWord
const empty = row => row.every(n => n === 0 || n === '0')
const matches = (row, hash) => hash.every((n, i) => row[i] === String(n))

function snapshot({game, html, cid}) {
  if (!positive(cid)) throw Error('Invalid game contract ID.')
  const copy = structuredClone(game)
  validateEntry({game: copy, html, proof: null}, true)
  if (!html.trim()) throw Error('Missing game scene.')
  return {game: copy, html, cid}
}

async function verify(snapshot, cp) {
  if (!positive(cp)) throw Error('Invalid game checkpoint.')
  const {game, html, cid} = snapshot
  const [compiled, code] = await Promise.all([compilePair(game, html), contractAt(cp, cid)])
  const mismatch = () => { throw Error('The deployed contract differs from this game. Do not sign.') }
  if (compiled.metadataHash !== compiled.binding || !/^[0-9a-f]{64}$/.test(compiled.binding) ||
      code?.state_tree_height !== 4 || code.map_layout_opening != null ||
      !Array.isArray(code.functions) || code.functions.length !== methods.length ||
      compiled.methods.length !== methods.length) mismatch()
  for (const [i, [name, id, inputs]] of methods.entries()) {
    const expected = compiled.methods[i]
    const fn = code.functions[i]
    if (expected.name !== name || expected.id !== id || expected.inputs !== inputs ||
        fn?.method_id !== id || fn.num_inputs !== inputs || fn.num_outputs !== 0 || fn.vm_type !== 1 ||
        !Array.isArray(fn.code) || !fn.code.every(n => Number.isInteger(n) && n >= 0 && n <= 255))
      mismatch()
    const hash = await crypto.subtle.digest('SHA-256', Uint8Array.from(fn.code))
    if (Array.from(new Uint8Array(hash), n => n.toString(16).padStart(2, '0')).join('') !== expected.hash)
      mismatch()
  }
  return compiled
}

// Compile the release locally. Never trust a method hash supplied by its author.
export async function verifyPairCode(entry, cp) {
  return verify(snapshot(entry), cp)
}

function check(ok) {
  if (!ok) throw Error('Inconsistent game records on Psy Staging.')
}

function winningScore(rules, packed) {
  const result = replay(rules, packed)
  // A timeout can leave enough points to win. Settlement requires every move.
  for (let i = 0; i < rules.turns; i++) check(((packed >>> (i * 2)) & 3) !== 0)
  check(result.win)
  return result.points
}

export async function readPair(entry, owner, checkpoint) {
  if (!positive(owner) || owner >= 2 ** 21) throw Error('Invalid Psy Staging owner.')
  if (checkpoint !== undefined && !positive(checkpoint)) throw Error('Invalid game checkpoint.')
  // Capture before the first RPC so a scene edit cannot change the rules mid-read.
  const release = snapshot(entry)
  const {game, cid} = release
  const {cp, leaves} = await readLeaves(cid, owner, 5, 3, checkpoint)
  const [{binding}] = await Promise.all([
    verify(release, cp), verifiedRegistration({delegate: owner, cp}),
  ])
  const [grant, mint, plays, token, metadata] = leaves
  const [nonce, actor, deadline, start] = grant
  const [recipient, settled, execution, total] = mint
  const runs = plays.slice(0, 2)
  const scores = plays.slice(2)
  const claimed = recipient !== 0
  if (!nonce) check(empty(grant))
  else check(actor === owner && start > 0 && start <= cp && start <= maxWord - grantWindow &&
    (deadline === 0 || deadline === start + grantWindow))
  if (!claimed) {
    check([mint, plays, token, metadata].every(empty))
  } else {
    check(recipient === owner && nonce > 0 && nonce === settled &&
      start <= execution && execution <= deadline && execution <= cp)
    check(runs.every((moves, i) => winningScore(game.rules, moves) === scores[i]))
    check(total === scores[0] + scores[1] && matches(token, assetToken(cid, owner)) &&
      matches(metadata, assetMetadata(binding)))
  }
  return {cp, cid, owner, nonce, deadline, active: !claimed && deadline >= cp, claimed,
    tokenId: claimed ? hashOutToHex(token.map(BigInt)) : '', total, runs, scores, execution, binding}
}
