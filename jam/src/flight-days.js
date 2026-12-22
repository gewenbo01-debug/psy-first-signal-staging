import {stagingRead} from './staging-read.js'
// Passport stores execution checkpoints, not the later inclusion checkpoint
// or a client date. The issuer must read these slots from Staging itself.
const coordinator = 'https://coordinator-stg.psy-protocol.xyz'
const word = n => Number.isInteger(n) && n >= 0 && n <= 0xffffffff
const three = (slots, valid) => Array.isArray(slots) && slots.length === 3 &&
  [0,1,2].every(i => valid(slots[i]))
const isoDay = ms => new Date(ms).toISOString().slice(0,10)
function validDay(day) {
  if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return false
  const ms = Date.parse(day + 'T00:00:00Z')
  return Number.isFinite(ms) && isoDay(ms) === day
}

// Slots are one-based. Zero means do not write a day. Even during a clock
// outage the player can reserve an empty slot without losing a prior visit.
export function openSlot(checkpoints) {
  return three(checkpoints,word) ? checkpoints.indexOf(0) + 1 : 0
}

export function nextSlot(slots, latestDay) {
  if (!validDay(latestDay) || !three(slots, d => d === null ||
    (validDay(d) && d < latestDay))) return 0
  if (slots.includes(null)) return slots.indexOf(null) + 1
  // Two transactions can execute on the same day. Replace only a duplicate.
  return slots.findIndex((day,i) => slots.indexOf(day) < i) + 1
}

export async function blockTime(cp) {
  const res = await stagingRead(coordinator, {
    method:'POST', headers:{'Content-Type':'application/json'},
    credentials:'omit', redirect:'error', cache:'no-store', signal:AbortSignal.timeout(10000),
    body:JSON.stringify({jsonrpc:'2.0',id:cp,method:'psy_get_checkpoint_leaf_data',params:[cp]})
  })
  if (!res.ok) throw Error('Staging clock unavailable.')
  const {jsonrpc,id,result,error} = await res.json()
  const seconds = result?.stats?.block_time
  const root = result?.global_chain_root
  if (jsonrpc !== '2.0' || id !== cp || error != null ||
    typeof root !== 'string' || !/^[a-f0-9]{64}$/i.test(root) || /^0+$/.test(root) ||
    !word(seconds) || seconds === 0) throw Error('Invalid Staging checkpoint time.')
  return seconds
}

// Derive all three dates at a single confirmed Passport snapshot. Never
// substitute the local clock or partial results for missing evidence.
export async function activeDays(checkpoints, latestCP) {
  const unavailable = {available:false,slots:[null,null,null],days:[],count:0,
    latestDay:null,todayPlayed:false,nextUTC:null}
  if (!word(latestCP) || !latestCP || !three(checkpoints,n => word(n) && n <= latestCP))
    return unavailable
  const saved = [...checkpoints]
  const ids = [...new Set([...saved.filter(Boolean),latestCP])].sort((a,b) => a-b)
  try {
    const times = await Promise.all(ids.map(blockTime))
    if (times.some((t,i) => i && t <= times[i-1])) return unavailable
    const dates = new Map(ids.map((cp,i) => [cp,isoDay(times[i]*1000)]))
    const slots = saved.map(cp => dates.get(cp) ?? null)
    const days = [...new Set(slots.filter(Boolean))].sort()
    const latestDay = dates.get(latestCP)
    const nextUTC = new Date(Date.parse(latestDay + 'T00:00:00Z') + 86400000).toISOString()
    return {available:true,slots,days,count:days.length,latestDay,
      todayPlayed:days.includes(latestDay),nextUTC}
  } catch {
    return unavailable
  }
}
