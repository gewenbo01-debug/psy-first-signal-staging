import {connectPilot,contractAt,readLeaves,transact,walletAttempt} from './chain.js'
import {evaluate,replay,validateEntry} from './creator-rules.js'

export async function sha256(bytes) {
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('')
}
const method='settle_game'
const key=e=>'psy-arcade:release:'+e.game.id+':'+e.proof.cid
const attempts=new Map()
const active=new Set()
function load(entry) {
  if(!entry.proof)return null
  const k=key(entry)
  try {
    const r=attempts.has(k)?attempts.get(k):JSON.parse(window.localStorage.getItem(k))
    if(!r||!Number.isSafeInteger(r.uid)||r.uid<1||r.uid>=2**21||
       !Number.isSafeInteger(r.round)||r.round<1||r.round>0xffffffff)return null
    replay(entry.game.rules,r.moves)
    return r
  }catch{return null}
}
function save(e,r) {
  const k=key(e)
  try {
    if(r) window.localStorage.setItem(k,JSON.stringify(r))
    else window.localStorage.removeItem(k)
    attempts.delete(k)
  }catch{attempts.set(k,r)}
}
export const hasPendingGame=e=>!!load(e)
function forget(e,r) {
  const old=load(e)
  if(old&&old.uid===r.uid&&old.round===r.round&&old.moves===r.moves)save(e,null)
}
const id=r=>r.round+':'+r.moves
const attempt=(e,r)=>walletAttempt(e.proof.cid,r.uid,method,id(r))
export async function codeAt(e,cp) {
  const code=await contractAt(cp,e.proof.cid)
  const f=code.functions?.[0]
  if(code.state_tree_height!==3||code.functions?.length!==1||f?.method_id!==397247112||f.num_inputs!==2||
    f.num_outputs!==0||f.vm_type!==1||!Array.isArray(f.code)||!f.code.every(n=>Number.isInteger(n)&&n>=0&&n<=255)||
    await sha256(Uint8Array.from(f.code))!==e.proof.codeHash)throw Error('The deployed method differs from the verified game.')
}
async function read(e,uid,at) {
  const {cp,leaves}=await readLeaves(e.proof.cid,uid,2,2,at)
  const slots=leaves.flat()
  const [round,moves,state,points,best,wins,checkpoint,win]=slots
  const s=replay(e.game.rules,moves)
  if(round===0?slots.some(Boolean):
    s.state!==state||s.points!==points||Number(s.win)!==win||best<points||best>999*e.game.rules.turns||
    !checkpoint||checkpoint>cp||wins<win||wins-win>=round)throw Error('Unexpected Staging game state.')
  return {cp,uid,round,moves,state,points,best,wins,checkpoint,win}
}
export async function verifyGame(e) {
  const {proof:p}=validateEntry(e)
  const [before,after]=await Promise.all([read(e,p.uid,p.cp-1),read(e,p.uid,p.cp),codeAt(e,p.cp)])
  if(before.round||after.round!==1||after.checkpoint!==p.execution||after.moves!==p.moves||
    after.points!==p.points||after.best!==p.points||after.wins!==Number(p.win))throw Error('Game proof differs from Staging.')
  return after
}
function match(e,r,s) {
  if(s.round<r.round)return null
  if(s.round!==r.round||s.moves!==r.moves){
    forget(e,r)
    throw Error('The wallet has a different result. Check its activity.')
  }
  if(s.best!==Math.max(r.best,s.points)||s.wins!==r.wins+s.win)throw Error('Unexpected best or win count.')
  return s
}
export async function checkGame(entry) {
  validateEntry(entry)
  const r=load(entry)
  if(!r)throw Error('No pending game.')
  const current=await read(entry,r.uid)
  const result=match(entry,r,current)
  if(!result)throw Error('Still waiting. Check your wallet activity and recheck later.')
  const hash=attempt(entry,r)?.hash??null
  forget(entry,r)
  return {...result,hash}
}
export async function settleGame(entry,choices,report=()=>{}) {
  const {game,proof}=validateEntry(entry)
  if(!Array.isArray(choices)||choices.length!==game.rules.turns||choices.includes(0))throw Error('Finish the game first.')
  const {moves}=evaluate(game.rules,choices)
  const k=key(entry)
  if(active.has(k)||load(entry))throw Error('A game is already pending.')
  active.add(k)
  let r
  try {
    const pilot=await connectPilot()
    report('Checking contract '+proof.cid+' on Psy Staging…')
    const before=await read(entry,pilot.uid)
    await codeAt(entry,before.cp)
    if(before.round>=0xffffffff)throw Error('Round limit reached.')
    r={uid:pilot.uid,round:before.round+1,moves,best:before.best,wins:before.wins}
    function plan(s){
      if(s.round!==before.round)throw Error('The wallet round changed.')
      return {inputs:[before.round,moves],check:state=>match(entry,r,state)}
    }
    const result=await transact(proof.cid,pilot,method,id(r),plan,report,(_,uid)=>read(entry,uid),()=>{
      if(load(entry))throw Error('Another tab is already settling.')
      save(entry,r)
    })
    forget(entry,r)
    return result
  }catch(error){
    if(r&&!attempt(entry,r)&&!error.pending)forget(entry,r)
    throw error
  }finally{active.delete(k)}
}
