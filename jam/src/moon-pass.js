import {connectPilot, contractAt, readLeaves, transact} from './chain.js'
import {moonScore} from './moon-chain.js'
import {verifiedRegistration,verifyMoonScope} from './moon-scope.js'
import {verifyMoonPass} from './game-assets.js'

export const MOON_PASS_ID=1657
const methods=[
  [3901050046,2,'db42b8d9cf03fd27e8ca2ff4904c3d918af25a3f7b63c0bd7991135f9a8dfae8'],
  [2984929841,1,'a1b553d5d9e94c5cc5437de5b6eadfe84e3a6b191e9884266c45729df3391f6e'],
  [3969826962,4,'673b99a921ba1d690c1df1bff51a568f70e4428cd4b9d1ae7f708f820f77ec42']
]
const uid=id=>Number.isInteger(id)&&id>0&&id<2**21
function invitation({cid,owner,delegate}){
  if(cid!==MOON_PASS_ID||!uid(owner)||!uid(delegate)||owner===delegate)
    throw Error('Use a Moon Pass invitation with two different Psy Staging IDs.')
  return Object.freeze({cid,owner,delegate})
}
export function passLink(hash=globalThis.location?.hash??''){
  if(!hash.startsWith('#moon-mirror?pass='))return null
  const ids=/^#moon-mirror\?pass=([1-9]\d{0,6})\.([1-9]\d{0,6})$/.exec(hash)
  if(!ids)throw Error('Invalid public Moon Pass link.')
  return invitation({cid:MOON_PASS_ID,owner:Number(ids[1]),delegate:Number(ids[2])})
}
export function readInvitation(text){
  if(typeof text!=='string'||text.length>4096)throw Error('Choose a public invitation.')
  const value=JSON.parse(text)
  if(!value||Object.keys(value).sort().join()!=='cid,delegate,owner')throw Error('Choose a public invitation.')
  return invitation(value)
}
export async function verifyPassCode(cp){
  const code=await contractAt(cp,MOON_PASS_ID)
  const fail=()=>{throw Error('Moon Pass code mismatch. Do not sign.')}
  if(code.state_tree_height!==4||code.functions?.length!==methods.length)fail()
  for(const [id,count,expected] of methods){
    const fn=code.functions.find(f=>f.method_id===id)
    if(fn?.num_inputs!==count||fn.num_outputs!==0||fn.vm_type!==1||
       !Array.isArray(fn.code)||!fn.code.every(n=>Number.isInteger(n)&&n>=0&&n<=255))fail()
    const bytes=await crypto.subtle.digest('SHA-256',Uint8Array.from(fn.code))
    if(Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('')!==expected)fail()
  }
}
export async function refreshPass(invite){
  const {cid,owner,delegate}=invitation(invite)
  const {cp,leaves:[grant]}=await readLeaves(cid,owner,1,1)
  const [{leaves}]=await Promise.all([readLeaves(cid,delegate,4,2,cp,1),
    verifyPassCode(cp),verifiedRegistration({delegate:owner,cp}),verifiedRegistration({delegate,cp})])
  const state=verifyMoonPass({cid,owner,delegate,cp,grant,records:leaves.map((row,i)=>i<2?row:row.map(BigInt))})
  // Preserve inclusive contract verification but close new plays one checkpoint early.
  return {...state,active:state.active&&cp<state.deadline}
}

async function change(invite,revoke,report=()=>{},beforeSend=()=>{},expectedFingerprint){
  const pair=invitation(invite)
  const {cid,owner,delegate}=pair
  const pilot=await connectPilot()
  if(pilot.uid!==owner)throw Error('Switch Psy Wallet to the owner ID shown here.')
  const current=await refreshPass(pair)
  if(current.claimed||current.active!==revoke)return current
  if(!revoke)await verifyMoonScope({...pair,cp:current.cp,expectedFingerprint})
  const nonce=current.nonce
  const method=revoke?'revoke_moon':'authorize_moon'
  // A pending approval must also block a competing invitation with the same nonce.
  const plan=state=>{
    if(state.claimed||state.active!==revoke)return {confirmed:state}
    if(state.nonce!==nonce)throw Error('Grant changed. Check on-chain status.')
    return {inputs:revoke?[nonce]:[nonce,delegate],check:after=>{
      if(revoke&&after.nonce===nonce&&after.deadline===0)return after
      if(!revoke&&after.nonce===nonce+1&&after.active)return after
      if(after.nonce!==nonce)throw Error('Grant changed. Check on-chain status.')
      return null
    }}
  }
  return transact(cid,pilot,method,String(nonce),plan,report,()=>refreshPass(pair),beforeSend)
}
export const authorizePass=(invite,report,beforeSend,fingerprint)=>change(invite,false,report,beforeSend,fingerprint)
export const revokePass=(invite,report,beforeSend)=>change(invite,true,report,beforeSend)

export function exportPass(state,runs){
  const pair=invitation(state)
  if(!state.active||state.claimed||!Number.isSafeInteger(state.cp)||!Number.isSafeInteger(state.deadline)||state.cp>=state.deadline||!Number.isInteger(state.nonce)||state.nonce<1||state.nonce>0xffffffff||
    !Array.isArray(runs)||runs.length!==2||!moonScore(runs[0]).win||!moonScore(runs[1]).win)
    throw Error('An active grant and two winning rounds are required.')
  return JSON.stringify({schema:'psy.moon-pass.v1',...pair,nonce:state.nonce,runs:[runs[0],runs[1]]},null,2)+'\n'
}
