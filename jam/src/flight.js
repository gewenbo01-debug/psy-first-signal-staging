// The order is also the bit order of the Season 1 contract's mission mask.
// Individual games have public solutions. These replays establish rule
// compliance only. They carry no XP, wallet identity or evidence of humanity.
import {evaluate} from './creator-rules.js'
import {savedGames} from './fast-games.js'
import {createProfile} from './profile.js'

export const MISSIONS = Object.freeze([
  Object.freeze({cid:1584, title:'Starweave'}),
  Object.freeze({cid:1636, title:'Starweave Sprint'}),
  Object.freeze({cid:1583, title:'Duskseed'})
])

// All winning, complete (no timeouts) paths for these three rule sets.
// tests/flight.test.js enumerates them independently from the pinned games.
const wins = [[2393], [150], [38294,38297,39257]]
const replayKey = cid => 'psy-arcade:stg:flight:s1:replay:' + cid
const integer = (n,min,max) => Number.isSafeInteger(n) && n >= min && n <= max

// Called only when the player finishes entering the moves. Never import the
// creator's launch receipt, another player's invite or a pasted preview.
export function saveCandidate(entry, choices, profile = createProfile()) {
  const proof = entry?.proof
  const i = MISSIONS.findIndex(m => m.cid === proof?.cid)
  if (i < 0) return false
  const pinned = JSON.parse(savedGames[proof.cid])
  if (entry.game?.id !== pinned.game.id || proof.binding !== pinned.proof.binding ||
      proof.codeHash !== pinned.proof.codeHash || proof.uid !== pinned.proof.uid) return false
  let score
  try { score = evaluate(pinned.game.rules,choices) } catch { return false }
  if (!score.win || !wins[i].includes(score.moves)) return false
  profile.write(replayKey(proof.cid),score.moves)
  return true
}

// Only packed moves travel to Passport. The chain checks them again, awards
// each mission once per pilot, and decides whether any progress was made.
export function candidates(profile = createProfile()) {
  return MISSIONS.map(({cid},i) => {
    const raw = profile.read(replayKey(cid))
    return wins[i].find(n => raw === String(n)) ?? 0
  })
}

export function signal(uid,round) {
  if (!integer(uid,1,2**21-1) || !integer(round,0,0xffffffff)) throw Error('Invalid pilot or flight round.')
  const value = (uid*37 + round*811 + 137) % 4096
  return Array.from({length:6},(_,i) => (value >>> (2*i)) & 3)
}

export function packSignal(taps) {
  if (!Array.isArray(taps) || taps.length !== 6) throw Error('Enter six signal taps.')
  let value = 0
  for (let i=0; i<6; i++) {
    if (!integer(taps[i],0,3)) throw Error('Invalid signal tap.')
    value += taps[i] * 4**i
  }
  return value
}

const ranks = [[50,'Architect'],[20,'Pioneer'],[10,'Captain'],[5,'Commander'],[3,'Pilot'],[2,'Explorer'],[1,'Cadet']]
export function verifiedRank(level) {
  if (!integer(level,1,50)) throw Error('Invalid pilot level.')
  return ranks.find(([threshold]) => level >= threshold)[1]
}

export function progress(mask,trials) {
  if (!integer(mask,0,7) || !integer(trials,0,95)) throw Error('Invalid flight progress.')
  const games = MISSIONS.filter((_,i) => mask & (1 << i)).length
  const xp = (games + trials)*50
  const level = 1 + Math.floor(xp/100)
  return {xp,level,rank:verifiedRank(level)}
}
