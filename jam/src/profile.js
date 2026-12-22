// Personal progress only. None of this data is used by a wallet or a contract.
import { dayKey } from './rush.js'
import { recordMission } from './season.js'

export const colors = [
  {id:'azure', name:'Azure', color:'#4687ff', requirement:'Original flight colors.'},
  {id:'solar', name:'Solar', color:'#ff9045', requirement:'Earn bronze in Rush.'},
  {id:'mint', name:'Mint', color:'#57f4cc', requirement:'Finish 3 different games in the library.'},
  {id:'nova', name:'Nova', color:'#b090ff', requirement:'Earn gold in Rush.'},
  {id:'coral', name:'Coral', color:'#ff688c', requirement:'Finish Daily Rush on 3 different UTC days.'},
  {id:'orbit', name:'Orbit', color:'#ffcf47', requirement:'Finish the daily Star Circuit 3 UTC days in a row.'},
  {id:'explorer', name:'Explorer', color:'#26d5ff', requirement:'Reach verified Level 2 in Passport.'},
  {id:'comet', name:'Comet', color:'#ffc33b', requirement:'Ship · Connect a Level 10 pilot in Passport.'}
]
const base = 'psy-arcade:'
const explorerKey = base+'stg:flight:s1:explorer'
const clearedKey = id => base+'cleared:v1:'+id
const bestKey = id => base+'best:v1:'+id
const daysKey = base+'rush-days:v1'
const circuitKey = base+'circuit-day:v1:'
const dayGoal = 3
// Hangar, Passport and the game host share progress even when the browser
// blocks storage. A separate Storage instance still gets a separate profile.
const sessions = new WeakMap()
const unavailable = {}

// Call after the connected pilot reaches verified Level 2. Only a cosmetic
// flag persists here. A public profile view must never award paint.
export function unlockExplorer(uid, profile = createProfile()) {
  if (!Number.isSafeInteger(uid) || uid < 1 || uid >= 2**21) return false
  return profile.write(explorerKey,'1')
}

function validDay(day) {
  if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return false
  const ms = Date.parse(day+'T00:00:00Z')
  return Number.isFinite(ms) && dayKey(ms) === day
}

export function createProfile(storage) {
  try { storage ??= globalThis.localStorage } catch {}
  storage ??= unavailable
  if (!sessions.has(storage)) sessions.set(storage,{memory:new Map(),known:new Set()})
  const session = sessions.get(storage)
  const {memory,known} = session
  function read(key) {
    if (memory.has(key)) return memory.get(key)
    try { return storage.getItem(key) } catch { return null }
  }
  function write(key, value) {
    known.add(key)
    try {
      storage.setItem(key, String(value))
      memory.delete(key)
      return true
    } catch {
      memory.set(key,String(value))
      return false
    }
  }
  function persisted() {
    try { return memory.size === 0 && typeof storage.setItem === 'function' }
    catch { return false }
  }
  // Enumerate only Arcade records. The original standalone games write
  // completion flags directly, independently of the current catalog page.
  function keys(prefix) {
    const found = new Set()
    for (const key of known) if (key.startsWith(prefix)) found.add(key)
    try {
      const length = storage.length
      for (let i = 0; i < length; i++) {
        const key = storage.key(i)
        if (key?.startsWith(prefix)) found.add(key)
      }
    } catch {}
    return [...found]
  }
  function best(game) {
    const value = Number(read(bestKey(game.id)))
    return Number.isSafeInteger(value) && value >= 0 && value <= game.max ? value : 0
  }
  function finish(game, points) {
    if (!Number.isSafeInteger(points) || points < 0 || points > game.max) throw Error('Score outside this game’s range.')
    recordMission(game.id,points,{read,write})
    const prior = best(game)
    const score = Math.max(prior, points)
    const persisted = write(bestKey(game.id),score)
    const saved = write(clearedKey(game.id),'1') && persisted
    return {best:score,record:points > prior,saved}
  }
  const cleared = id => read(clearedKey(id)) === '1'
  function completedIds(entries = []) {
    const prefix = clearedKey('')
    const ids = new Set(entries.map(g => g.id))
    for (const key of keys(prefix)) ids.add(key.slice(prefix.length))
    return [...ids].filter(id => typeof id === 'string' && /^[a-z][a-z0-9-]{0,30}$/.test(id) &&
      (!/^community-\d+$/.test(id) || /^community-[1-9]\d{0,9}$/.test(id) && Number(id.slice(10)) <= 0xffffffff) &&
      cleared(id))
  }
  const count = entries => completedIds(entries).length
  function award(medal) {
    if (!medal) return true
    const rank = ['Bronze','Silver','Gold'].indexOf(medal)+1
    if (!rank) throw Error('Invalid medal.')
    return write(base+'rush-medal:v1', Math.max(rank,medalRank()))
  }
  function medalRank() {
    const value = Number(read(base+'rush-medal:v1'))
    return [1,2,3].includes(value) ? value : 0
  }
  // Keep only three distinct completion dates. A missed day never resets
  // progress, and continuing after Coral still updates today's checkmark.
  function completedDays() {
    try {
      const raw = read(daysKey)
      if (!raw || raw.length > 128) return []
      const days = JSON.parse(raw)
      if (!Array.isArray(days) || days.length > dayGoal) return []
      return [...new Set(days.filter(validDay))]
    } catch { return [] }
  }
  function dailyProgress(now = Date.now()) {
    const days = completedDays()
    return {days:days.length, today:days.includes(dayKey(now))}
  }
  function completeDay(day, now = Date.now()) {
    const today = dayKey(now)
    const days = completedDays()
    const counted = days.includes(today)
    let saved = !memory.has(daysKey)
    if (day !== today || (counted && saved)) {
      return {days:days.length, today:counted, unlocked:false, saved}
    }
    const unlocked = !counted && days.length === dayGoal - 1
    if (!counted) days.push(today)
    if (days.length > dayGoal) days.shift()
    saved = write(daysKey,JSON.stringify(days))
    return {days:days.length, today:true, unlocked, saved}
  }
  // Star Circuit has its own consecutive-day streak. Store the best result
  // per UTC day so replaying a puzzle never advances the streak twice.
  function validCircuit(result) {
    return Number.isSafeInteger(result?.points) && result.points >= 0 &&
      result.points <= 162 && typeof result.won === 'boolean'
  }
  function resultOn(day) {
    const raw = read(circuitKey+day)
    if (!raw || raw.length > 80) return null
    try {
      const result = JSON.parse(raw)
      if (validCircuit(result)) return result
    } catch {}
    return null
  }
  function recordDaily(result, now = Date.now()) {
    if (!validCircuit(result) || result.day !== dayKey(now)) return false
    const prior = resultOn(result.day)
    return write(circuitKey+result.day,JSON.stringify({
      points:Math.max(prior?.points ?? 0,result.points),
      won:result.won || !!prior?.won
    }))
  }
  function circuitProgress(now = Date.now()) {
    const today = dayKey(now)
    let streak = 0, bestStreak = 0, dailyDays = 0, previous
    for (const key of keys(circuitKey).sort()) {
      const day = key.slice(circuitKey.length)
      if (!validDay(day) || day > today || !resultOn(day)) continue
      const ms = Date.parse(day)
      streak = ms - previous === 86400000 ? streak + 1 : 1
      previous = ms
      bestStreak = Math.max(bestStreak,streak)
      dailyDays++
    }
    if (Date.parse(today) - previous > 86400000) streak = 0
    const result = resultOn(today)
    return {streak,bestStreak,dailyDays,today:!!result,todayBest:result?.points ?? 0,todayWon:!!result?.won}
  }
  // The owner is set by a connected, verified Passport. Stored paint
  // preferences can never unlock a ship for a guest or another pilot.
  function setCaptain(uid) {
    session.captain = Number.isSafeInteger(uid) && uid > 0 && uid < 2**21 ? uid : null
  }
  function available(id,entries) {
    return id === 'azure' || (id === 'solar' && medalRank() >= 1) ||
      (id === 'nova' && medalRank() === 3) || (id === 'mint' && count(entries) >= 3) ||
      (id === 'coral' && dailyProgress().days === dayGoal) ||
      (id === 'orbit' && circuitProgress().bestStreak >= dayGoal) ||
      (id === 'explorer' && read(explorerKey) === '1') ||
      (id === 'comet' && !!session.captain)
  }
  function current(entries) {
    const chosen = read(base+'paint:v1')
    if (chosen === 'comet' && read(base+'comet:v1') !== String(session.captain)) return 'azure'
    return available(chosen, entries) ? chosen : 'azure'
  }
  function equip(id,entries) {
    if (!available(id,entries)) throw Error('This paint is locked.')
    const saved = id !== 'comet' || write(base+'comet:v1',session.captain)
    return write(base+'paint:v1',id) && saved
  }
  return {read,write,keys,persisted,finish,best,cleared,count,completedIds,award,available,current,equip,
    dailyProgress,completeDay,recordDaily,circuitProgress,setCaptain}
}
