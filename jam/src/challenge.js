// Challenge v1 carries at most two public replays, newest first. The checksum
// catches broken links and changed releases. Anyone can create a replay. It
// establishes neither a player's identity nor eligibility for a reward.
import {evaluate, validId, validateSocialEntry} from './creator-rules.js'
import {bindingHash} from './browser-compiler.js'
import {sha256} from './creator-chain.js'

const prefix = '#challenge/'
// These links replay the three Starweave opponents on release 1584.
export const tierLinks = Object.freeze({
  8:  '#challenge/community-1584/1.1w5.b08c645183f3e8f4670d8a107a1c6014',
  10: '#challenge/community-1584/1.1ut.ca793fddfcdaa2e08456eee910ebf92d',
  11: '#challenge/community-1584/1.1w6.7ffe5a3ab50bfb31580255e3b9ddbe74',
})

const format = /^#challenge\/([a-z0-9-]{3,30})\/1\.([1-9a-z][0-9a-z]{0,5})(?:\.([1-9a-z][0-9a-z]{0,5}))?\.[0-9a-f]{32}$/
const check = ok => { if (!ok) throw Error('Invalid challenge. Open the original game or ask for a new link.') }
function validSource(id) {
  if (!validId(id) || id === 'community') return false
  if (!/^community-\d+$/.test(id)) return true
  const number = id.slice('community-'.length)
  return number[0] !== '0' && Number(number) <= 0xffffffff
}

// Two bits per turn, matching settle_game. Zero is a timeout in the VM,
// but shared rounds must contain one real button choice for every turn.
function unpack(moves) {
  const choices = []
  for (let n = moves; n; n >>>= 2) choices.push(n & 3)
  return choices
}

// Parse for routing only. The actual game and its rules are required before
// the host can accept either replay or show a score.
export function parseChallenge(hash) {
  if (typeof hash !== 'string' || hash.length > 96) return null
  const match = format.exec(hash)
  if (!match || !validSource(match[1])) return null
  const moves = parseInt(match[2], 36)
  const previousMoves = match[3] ? parseInt(match[3], 36) : null
  const choices = unpack(moves)
  if (choices.length < 2 || choices.length > 15 || choices.includes(0)) return null
  if (previousMoves !== null) {
    const previous = unpack(previousMoves)
    if (previous.length !== choices.length || previous.includes(0)) return null
  }
  return {sourceId: match[1], moves, previousMoves}
}

// Work backwards from each possible state. Exclude timeout transitions and
// unreachable high scores. The game target may be lower than the real maximum.
export function maxScore({start, turns, table}) {
  let best = table.map(() => 0)
  for (let i = 0; i < turns; i++) {
    best = table.map(row => Math.max(...row.slice(1).map(([next, gain]) => gain + best[next])))
  }
  return best[start]
}

export function compareScore(points, other) {
  return points === other ? 'tie' : points > other ? 'win' : 'loss'
}

function round(rules, choices) {
  check(Array.isArray(choices) && choices.length === rules.turns && !choices.includes(0))
  return {choices, ...evaluate(rules, choices)}
}

// The host already verifies Community code and author state or the catalog
// file digest. Also pin this link to the exact source, including the scene.
async function encode(sourceId, {game, html, proof}, moves, previousMoves) {
  check(validSource(sourceId) && sourceId === (proof.binding ? 'community-' + proof.cid : game.id))
  const binding = await bindingHash(game, html)
  check(!proof.binding || proof.binding === binding)
  const body = prefix + sourceId + '/1.' + moves.toString(36) +
    (previousMoves === null ? '' : '.' + previousMoves.toString(36))
  const bytes = new TextEncoder().encode('Psy Arcade challenge v1\0' + binding + '\0' + body)
  return body + '.' + (await sha256(bytes)).slice(0, 32)
}

export async function makeChallenge(sourceId, entry, choices, against = null) {
  const snapshot = validateSocialEntry(structuredClone(entry))
  const {moves} = round(snapshot.game.rules, choices)
  let previousMoves = null
  if (against !== null) {
    const hash = typeof against === 'string' ? against : against?.hash
    previousMoves = (await verifyChallenge(hash, snapshot)).moves
  }
  return encode(sourceId, snapshot, moves, previousMoves)
}

export async function verifyChallenge(hash, entry) {
  const parsed = parseChallenge(hash)
  check(parsed)
  const {sourceId, moves, previousMoves} = parsed
  const snapshot = validateSocialEntry(structuredClone(entry))
  const {rules} = snapshot.game
  const current = round(rules, unpack(moves))
  const previous = previousMoves === null ? null : round(rules, unpack(previousMoves))
  check(hash === await encode(sourceId, snapshot, moves, previousMoves))
  const maximum = maxScore(rules)
  return {
    hash, sourceId, ...current, maximum, goal: current.points === maximum ? 'Match' : 'Beat',
    previous, outcome: previous ? compareScore(current.points, previous.points) : null
  }
}
