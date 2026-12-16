// Personal progress only. None of this data is used by a wallet or a contract.
import { dayKey } from './rush.js'

export const colors = [
  {id:'azure', name:'Azure', color:'#4687ff', requirement:'Original flight colors.'},
  {id:'solar', name:'Solar', color:'#ff9045', requirement:'Earn bronze in Rush.'},
  {id:'mint', name:'Mint', color:'#57f4cc', requirement:'Finish 3 different games in the library.'},
  {id:'nova', name:'Nova', color:'#b090ff', requirement:'Earn gold in Rush.'},
  {id:'coral', name:'Coral', color:'#ff688c', requirement:'Finish Daily Rush on 3 different UTC days.'}
]
const base = 'psy-arcade:'
const clearedKey = id => base+'cleared:v1:'+id
const bestKey = id => base+'best:v1:'+id
const daysKey = base+'rush-days:v1'
const dayGoal = 3

function validDay(day) {
  if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return false
  const ms = Date.parse(day+'T00:00:00Z')
  return Number.isFinite(ms) && dayKey(ms) === day
}

export function createProfile(storage) {
  const memory = new Map()
  function read(key) {
    if (memory.has(key)) return memory.get(key)
    try { return (storage ?? globalThis.localStorage).getItem(key) } catch { return null }
  }
  function write(key, value) {
    try {
      (storage ?? globalThis.localStorage).setItem(key, String(value))
      memory.delete(key)
      return true
    } catch {
      memory.set(key,String(value))
      return false
    }
  }
  function best(game) {
    const value = Number(read(bestKey(game.id)))
    return Number.isSafeInteger(value) && value >= 0 && value <= game.max ? value : 0
  }
  function finish(game, points) {
    if (!Number.isSafeInteger(points) || points < 0 || points > game.max) throw Error('Score outside this game’s range.')
    const prior = best(game)
    const score = Math.max(prior, points)
    const persisted = write(bestKey(game.id),score)
    const saved = write(clearedKey(game.id),'1') && persisted
    return {best:score,record:points > prior,saved}
  }
  const cleared = id => read(clearedKey(id)) === '1'
  const count = entries => entries.filter(g => cleared(g.id)).length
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
  function available(id,entries) {
    return id === 'azure' || (id === 'solar' && medalRank() >= 1) ||
      (id === 'nova' && medalRank() === 3) || (id === 'mint' && count(entries) >= 3) ||
      (id === 'coral' && dailyProgress().days === dayGoal)
  }
  function current(entries) {
    const chosen = read(base+'paint:v1')
    return available(chosen, entries) ? chosen : 'azure'
  }
  function equip(id,entries) {
    if (!available(id,entries)) throw Error('This paint is locked.')
    return write(base+'paint:v1',id)
  }
  return {read,write,finish,best,cleared,count,award,available,current,equip,dailyProgress,completeDay}
}
