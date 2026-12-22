import {stagingRead} from './staging-read.js'
// Staging events locate pilots. Standings come from changes to the pinned
// Passport at confirmed checkpoints. A practice score cannot enter this path.
import {readLeaves} from './chain.js'
import {FLIGHT_ID} from './flight-config.js'
import {decodeFlight, verifyFlightCode} from './flight-chain.js'
import {activeDays} from './flight-days.js'
import {progress} from './flight.js'

const services='https://services-stg.psy-protocol.xyz/api/v1/'
const coordinator='https://coordinator-stg.psy-protocol.xyz'
const eventLimit=512, pilotLimit=24
const valid=(n,max=0xffffffff)=>Number.isSafeInteger(n)&&n>0&&n<=max
function check(ok){if(!ok)throw Error('Could not verify weekly Passport activity.')}

export function weekStart(date){
  check(typeof date==='string'&&/^\d{4}-\d\d-\d\d$/.test(date))
  const day=new Date(date+'T00:00:00Z')
  check(Number.isFinite(day.valueOf())&&day.toISOString().slice(0,10)===date)
  day.setUTCDate(day.getUTCDate()-(day.getUTCDay()+6)%7)
  return day.toISOString().slice(0,10)
}

// These fields can only advance on #1642. A weekly reset never erases a mark.
// Deliberately independent of the local Passport, clock, and identity service.
export function seasonAchievements(state){
  if(!state||state.cid!==FLIGHT_ID||state.season!==1||!valid(state.uid,2**21-1))return []
  const {mask,trialCount,xp,level,round,crew,cp,lastCp}=state
  if(!valid(cp)||!Number.isInteger(mask)||mask<0||mask>7||
      !Number.isInteger(trialCount)||trialCount<0||trialCount>95||
      (trialCount>0&&mask!==7)||(mask?!valid(crew,3)||!valid(lastCp,cp):crew!==0||lastCp!==0))return []
  const expected=progress(mask,trialCount)
  if(xp!==expected.xp||level!==expected.level||
      (mask===0?round!==0:!valid(round,xp/50)||round<trialCount))return []
  return [
    ['First contact','Save a win',mask!==0],
    ['Full orbit','Win all three games',mask===7],
    ['Return flight','Finish 3 trials',trialCount>=3],
    ['Deep space','Finish 10 trials',trialCount>=10],
    ['Long range','Finish 30 trials',trialCount>=30],
    ['Endurance','Finish 95 trials',trialCount===95]
  ].map(([name,goal,earned])=>({name,goal,earned}))
}

async function request(url,signal,options={}){
  const res=await stagingRead(url,{credentials:'omit',redirect:'error',cache:'no-store',
    signal:AbortSignal.any([signal,AbortSignal.timeout(12000)]),...options})
  check(res.ok)
  const body=res.body.getReader(), decoder=new TextDecoder('utf8',{fatal:true})
  let text='', left=1048576
  for(;;){
    const {value,done}=await body.read()
    if(done)break
    if((left-=value.byteLength)<0){await body.cancel();check(false)}
    text+=decoder.decode(value,{stream:true})
  }
  return JSON.parse(text+decoder.decode())
}
async function head(signal){
  const {result,id,error,jsonrpc}=await request(coordinator,signal,{method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({jsonrpc:'2.0',method:'psy_get_latest_checkpoint_id',params:[],id:1})})
  check(valid(result)&&id===1&&error==null&&jsonrpc==='2.0')
  return result
}

function parseEvent(event,cp){
  const {user_id:uid,checkpoint_id:included,contract_id,method_id,data}=event
  check(contract_id===FLIGHT_ID&&method_id===2294536652&&valid(uid,2**21-1)&&
    valid(included,cp)&&Array.isArray(data)&&data.length===8&&
    data.every(x=>typeof x==='string'&&/^0x[0-9a-f]{1,8}$/i.test(x)))
  const [kind,owner,round,mask,xp,crew,lastCp,slot]=data.map(Number)
  check(kind===1&&uid===owner&&valid(round,98)&&valid(mask,7)&&valid(xp,4900)&&
    xp%50===0&&valid(crew,3)&&valid(lastCp,included)&&slot<=3)
  return {uid,included,round,mask,xp,crew,lastCp}
}

async function discovery(cp,signal){
  // Query a fixed head so a new inclusion cannot shift offsets mid-read.
  async function page(offset){
    const result=await request(services+'events?contract_ids='+FLIGHT_ID+
      '&method_ids=2294536652&to_checkpoint='+cp+'&limit='+eventLimit+'&offset='+offset,signal)
    const data=result?.data
    check(result?.success===true&&Number.isSafeInteger(data?.total)&&data.total>=offset&&
      Array.isArray(data.events)&&data.events.length===Math.min(eventLimit,data.total-offset))
    return data
  }
  const first=await page(0)
  // Psy Services returns events in ascending checkpoint order.
  const tail=first.total<=eventLimit?first:await page(first.total-eventLimit)
  check(tail.total===first.total)
  let partial=tail.total>eventLimit
  const records=[]
  for(const item of tail.events){
    try{records.push(parseEvent(item,cp))}catch{partial=true}
  }
  return {records,partial}
}

// Receipt links are supplemental evidence. Scores never depend on a hash,
// an indexer timestamp, the client clock or the availability of the link.
async function receipts(signal){
  const txs=await request(services+'transactions?contract_id='+FLIGHT_ID+'&order=desc&limit=100&offset=0',signal)
  const lookup=new Map()
  check(txs.success===true&&Array.isArray(txs.data?.items)&&txs.data.items.length<=100)
  for(const t of txs.data.items){
    if(t?.tx_type!=='UserEndcap'||t.status!=='included'||t.kind!=='execute_contract'||
      !valid(t.owner_user_id,2**21-1)||t.result?.user_id!==t.owner_user_id||
      !valid(t.included_checkpoint_id)||typeof t.content_hash!=='string'||
      !/^[0-9a-f]{64}$/.test(t.content_hash))continue
    const id=t.owner_user_id+'-'+t.included_checkpoint_id
    lookup.set(id,lookup.has(id)?null:services+'transaction/hash/'+t.content_hash)
  }
  return lookup
}

function verifySnapshot(event,s){
  check(['uid','round','mask','crew','lastCp','xp'].every(field=>s[field]===event[field]))
}
async function weeklyTotal(events,cp,date,start,signal){
  const first=events[0], last=events.at(-1)
  const snapshot=async at=>{
    signal.throwIfAborted()
    return decodeFlight(last.uid,await readLeaves(FLIGHT_ID,last.uid,3,3,at))
  }
  const current=await snapshot(cp)
  verifySnapshot(last,current)
  let prior=0
  if(current.round>1){
    // Check both sides of the first included sync. An omitted early event
    // must never turn the player's lifetime XP into this week's score.
    const [before,after]=await Promise.all([
      snapshot(first.included-1),first===last?current:snapshot(first.included)])
    verifySnapshot(first,after)
    check(before.round+1===after.round&&before.xp<after.xp&&after.xp<=current.xp&&
      (!before.lastCp||await date(before.lastCp)<start))
    prior=before.xp
  }
  return {uid:current.uid,crew:current.crew,level:current.level,rank:current.rank,
    xp:current.xp-prior,included:last.included}
}

export async function loadWeekly({signal=new AbortController().signal}={}){
  const cp=await head(signal)
  const dates=new Map(), seen=new Map()
  function date(at){
    signal.throwIfAborted()
    if(!dates.has(at))dates.set(at,activeDays([0,0,0],at).then(result=>{
      check(result.available)
      for(const [other,day] of seen)check(at<other?result.latestDay<=day:result.latestDay>=day)
      seen.set(at,result.latestDay)
      return result.latestDay
    }))
    return dates.get(at)
  }
  const txs=receipts(signal).catch(()=>new Map())
  const [today,index]=await Promise.all([date(cp),discovery(cp,signal),verifyFlightCode(cp)])
  const start=weekStart(today)
  // Execution checkpoints are monotonic. Binary search bounds clock reads.
  const records=index.records.sort((a,b)=>a.lastCp-b.lastCp)
  let lo=0,hi=records.length
  while(lo<hi){
    const mid=Math.floor((lo+hi)/2)
    if(await date(records[mid].lastCp)<start)lo=mid+1
    else hi=mid
  }
  const groups=new Map()
  for(const item of records.slice(lo)){
    if(!groups.has(item.uid))groups.set(item.uid,[])
    groups.get(item.uid).push(item)
  }
  const pilots=[...groups.values()].sort((a,b)=>b.at(-1).lastCp-a.at(-1).lastCp)
  let partial=index.partial||pilots.length>pilotLimit
  const queue=pilots.slice(0,pilotLimit),rows=[]
  async function worker(){
    while(queue.length){
      signal.throwIfAborted()
      const events=queue.shift()
      try{rows.push(await weeklyTotal(events,cp,date,start,signal))}
      catch{partial=true}
    }
  }
  await Promise.all([worker(),worker(),worker()])
  const links=await txs
  signal.throwIfAborted()
  rows.sort((a,b)=>b.xp-a.xp||a.uid-b.uid)
  rows.forEach((row,i)=>{
    row.place=i&&rows[i-1].xp===row.xp?rows[i-1].place:i+1
    row.receipt=links.get(row.uid+'-'+row.included)||null
  })
  return {cp,start,today,rows,partial,found:pilots.length,pilotLimit,eventLimit}
}
