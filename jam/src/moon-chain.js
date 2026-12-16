import {MOON_CONTRACT_ID as cid} from './config.js'
import {connectPilot, contractAt, readLeaves, transact, walletAttempt} from './chain.js'

export {cid as MOON_CONTRACT_ID}
export const MOON_CODE_SHA256='5926f169c6dfc49ee3d9e5c2f302cd204b57768851315bac1bc43a60509f5b54'
export const MOON_METHOD_ID=643843111
const method='settle_moon'
const pendingKey='psy-arcade:moon:staging:'+cid
const attemptId=r=>r.round+':'+r.moves
let memory, sending=false

export function packMoon(choices) {
  if(!Array.isArray(choices)||choices.length!==12) throw Error('A complete game has twelve choices.')
  let moves=0
  for(let i=0;i<12;i++) {
    const n=[null,'L','R'].indexOf(choices[i])
    if(n<0) throw Error('Invalid Moon Mirror choice.')
    moves+=n*4**i
  }
  return moves
}

// An independent decoder checks the circuit's public state without a UI clock.
export function moonScore(moves) {
  if(!Number.isInteger(moves)||moves<0||moves>=2**24) throw Error('Invalid Moon Mirror moves.')
  let points=0,catches=0,streak=0
  const choices=[]
  for(const side of 'LRLLRLRRLLRR') {
    const choice=moves&3
    if(choice===3) throw Error('Invalid Moon Mirror choice.')
    choices.push([null,'L','R'][choice])
    if(choices.at(-1)===side) {
      points+=100+Math.min(streak,3)*10
      catches++
      streak++
    } else streak=0
    moves>>>=2
  }
  return {choices,points,catches,win:Number(catches>=9)}
}

export async function verifyMoonCode(cp,contract=cid) {
  const code=await contractAt(cp,contract)
  const f=code.functions?.[0]
  if(code.state_tree_height!==3||code.functions?.length!==1||f?.method_id!==MOON_METHOD_ID||
     f.num_inputs!==2||f.num_outputs!==0||f.vm_type!==1||!Array.isArray(f.code)||
     !f.code.every(n=>Number.isInteger(n)&&n>=0&&n<=255)) throw Error('Unexpected Moon Mirror contract on Staging.')
  const bytes=await crypto.subtle.digest('SHA-256',Uint8Array.from(f.code))
  const hash=Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('')
  if(hash!==MOON_CODE_SHA256) throw Error('Moon Mirror code mismatch. Check the published contract.')
  return hash
}

export async function readMoon(uid,at,contract=cid) {
  const {cp,leaves}=await readLeaves(contract,uid,2,2,at)
  const slots=leaves.flat()
  const [round,moves,catches,points,best,wins,checkpoint,win]=slots
  const score=moonScore(moves)
  if(round===0 ? slots.some(Boolean) :
    score.catches!==catches||score.points!==points||score.win!==win||
    best<points||best>1500||wins>round||wins<win||wins-win>round-1||
    !checkpoint||checkpoint>cp) throw Error('Inconsistent Moon Mirror score on Staging.')
  return {uid,cp,round,moves,catches,points,best,wins,checkpoint,win}
}

function pending() {
  try {
    const r=memory??JSON.parse(window.localStorage.getItem(pendingKey))
    if(!r||!Number.isSafeInteger(r.uid)||r.uid<1||r.uid>=2**24||
       !Number.isSafeInteger(r.round)||r.round<1||r.round>0xffffffff) return null
    moonScore(r.moves)
    return r
  } catch { return null }
}
function remember(r) {
  try {
    if(r) window.localStorage.setItem(pendingKey,JSON.stringify(r))
    else window.localStorage.removeItem(pendingKey)
    memory=undefined
  } catch {memory=r}
}
function forget(r) {
  const p=pending()
  if(p?.uid===r.uid && p.round===r.round && p.moves===r.moves) remember(null)
}
export const hasPendingMoon=()=>Boolean(pending())
function attempt(r) {return walletAttempt(cid,r.uid,method,attemptId(r))}
function match(r,state) {
  if(state.round<r.round) return null
  if(state.round!==r.round||state.moves!==r.moves) {
    forget(r)
    throw Error('Another game took this round. Check your wallet activity before playing again.')
  }
  const {points,catches,win}=moonScore(r.moves)
  if(state.points!==points||state.catches!==catches||state.win!==win||
     state.best!==Math.max(points,r.best)||state.wins!==r.wins+win)
    throw Error('Score does not match this round. Check the Staging receipt.')
  return state
}

// Recovery is read-only, including after a reload, a wallet switch or a timeout.
export async function checkMoon() {
  const r=pending()
  if(!r) throw Error('No pending Moon Mirror score.')
  const state=await readMoon(r.uid)
  const result=match(r,state)
  if(!result) throw Error('Not confirmed yet. Check Psy Wallet activity and try checking again.')
  const hash=attempt(r)?.hash??null
  forget(r)
  return {...result,hash}
}

export async function settleMoon(choices, report=()=>{}) {
  const moves=packMoon(choices)
  if(sending||pending()) throw Error('A score is pending. Check its status before sending another.')
  sending=true
  let r
  try {
    const pilot=await connectPilot()
    report('Checking Moon Mirror on Psy Staging…')
    const before=await readMoon(pilot.uid)
    await verifyMoonCode(before.cp)
    if(before.round>=0xffffffff) throw Error('Round limit reached.')
    r={uid:pilot.uid,round:before.round+1,moves,best:before.best,wins:before.wins}
    const plan=current=>{
      if(current.round!==before.round) throw Error('Round changed before signing. Refresh your wallet activity.')
      return {inputs:[before.round,moves],check:state=>match(r,state)}
    }
    const result=await transact(cid,pilot,method,attemptId(r),plan,report,(_,uid)=>readMoon(uid),()=>{
      if(pending()) throw Error('Another score is pending. Check it first.')
      remember(r)
    })
    forget(r)
    return result
  } catch(error) {
    if(r&&!attempt(r)&&!error.pending) forget(r)
    throw error
  } finally {sending=false}
}
