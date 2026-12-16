// Optional, local-only, two-day Rush diary. No remote event endpoint.
import {dayKey,decode} from './rush.js'
import {validateReport} from './cohorts.js'

export const studyKey='psy-arcade:study:v1'
const day=86400000
const token=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)), n=>n.toString(16).padStart(2,'0')).join('')
const isId=id=>typeof id==='string'&&/^[a-f0-9]{16}$/.test(id)

export function splitChallenge(hash) {
  const [replay,invite,...extra]=hash.split('~')
  const {course,moves}=decode(replay)
  if(extra.length || (invite!==undefined && (!isId(invite)||!moves))) throw Error('Invalid playtest link.')
  return {course,moves,invite:invite??null}
}

export function studyStatus(first,today=dayKey()) {
  const elapsed=(Date.parse(today)-Date.parse(first))/day
  return {active:elapsed===0||elapsed===1, due:dayKey(Date.parse(first)+2*day), elapsed}
}

export function createStudy({storage,clock=Date.now,random=token}={}) {
  const today=()=>dayKey(clock())
  const store=()=>storage??globalThis.localStorage
  function read() {
    try {
      const raw=store().getItem(studyKey)
      if(!raw||raw.length>4096) return null
      return validateReport(JSON.parse(raw),today())
    } catch {return null}
  }
  function save(r) {
    try {
      r.revision++
      r.observed=today()
      store().setItem(studyKey, JSON.stringify(validateReport(r,today())))
      return true
    } catch {return false}
  }
  function start({join=false,invite=null,rematch=false}={}) {
    const now=today()
    let r=read()
    if(!r && !join) return null
    if(!r) r={v:1,pilot:random(),revision:0,first:now,observed:now,finished:false,rematch:false,returned:false,sent:[],received:[]}
    const status=studyStatus(r.first,now)
    if(!status.active) return null
    if(status.elapsed===1) r.returned=true
    if(now===r.first && r.finished && rematch) r.rematch=true
    if(isId(invite) && !r.sent.includes(invite) && !r.received.some(x=>x.id===invite) && r.received.length<16)
      r.received.push({id:invite,finished:false})
    if(!save(r)) return null
    return {pilot:r.pilot,day:now,invite}
  }
  function finish(run) {
    const r=read()
    if(!run || !r || r.pilot!==run.pilot) return false
    if(run.day===r.first) r.finished=true
    const receipt=r.received.find(x=>x.id===run.invite)
    if(receipt) receipt.finished=true
    return save(r)
  }
  function issue(run) {
    const r=read()
    if(!run||!r||r.pilot!==run.pilot||!r.finished||r.first!==today()) return null
    if(run.link && r.sent.includes(run.link)) return run.link
    if(r.sent.length>=16) return null
    const id=random()
    if(r.sent.includes(id)||r.received.some(x=>x.id===id)) return null
    r.sent.push(id)
    if(!save(r)) return null
    run.link=id
    return id
  }
  function snapshot() {
    const r=read()
    return r ? {...r,observed:today()} : null
  }
  function erase() {
    try { store().removeItem(studyKey);return true } catch { return false }
  }
  return {read,start,finish,issue,snapshot,erase}
}
