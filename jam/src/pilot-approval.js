import {stagingRead} from './staging-read.js'
// Only a confirmed on-chain authorization may open a claim prompt. The event
// supplies a public deadline; the issuer's four-word approval is authoritative.
import {readLeaves} from './chain.js'
import {FLIGHT_ID,NFT_ID,ISSUER_ID} from './flight-config.js'
import {twoToOne} from './poseidon.js'

const validUid=n=>Number.isSafeInteger(n)&&n>0&&n<2**21&&n!==ISSUER_ID
const validGrant=(grant,state)=>grant?.cid===NFT_ID && grant.uid===state.uid &&
  grant.issuer===ISSUER_ID && Number.isSafeInteger(grant.deadline) &&
  grant.deadline>state.cp && grant.deadline<=state.cp+120 && grant.deadline<=0xffffffff

export async function readApproval(uid,cp){
  if(!validUid(uid))throw Error('Invalid Pilot recipient.')
  // Twelve metadata words precede the array of one hash per recipient.
  const result=await readLeaves(NFT_ID,ISSUER_ID,1,0,cp,3+uid)
  return {cid:NFT_ID,uid,issuer:ISSUER_ID,cp:result.cp,words:result.leaves[0]}
}

export async function confirmedApproval(state,grant){
  if(!state?.eligible||state.minted||state.cid!==FLIGHT_ID||!validGrant(grant,state))return false
  const {words}=await readApproval(state.uid,state.cp)
  const expected=twoToOne([NFT_ID,1,state.uid,grant.deadline].map(BigInt),
    [state.crew,...state.checkpoints].map(BigInt))
  return words.length===4&&expected.every((w,i)=>words[i]===String(w))
}

// Recovery after a closed wallet, lost response or device change. No new
// Discord login, operator approval or player transaction occurs here.
export async function recoverApproval(state){
  if(!validUid(state?.uid)||!state.eligible||state.minted)return null
  const since=Math.max(1,state.cp-120)
  const url='https://services-stg.psy-protocol.xyz/api/v1/events?contract_ids='+NFT_ID+
    '&method_ids=1940403150&from_checkpoint='+since+'&to_checkpoint='+state.cp+'&limit=512&offset=0'
  const response=await stagingRead(url,{redirect:'error',cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(9000)})
  if(!response.ok)return null
  const result=await response.json()
  if(!result?.success||!Array.isArray(result.data?.events)||result.data.events.length>512)return null
  for(const event of [...result.data.events].reverse()){
    if(event?.contract_id!==NFT_ID||event.method_id!==1940403150||event.user_id!==ISSUER_ID||
      !Number.isInteger(event.checkpoint_id)||event.checkpoint_id<since||event.checkpoint_id>state.cp||
      !Array.isArray(event.data)||event.data.length!==7||
      !event.data.slice(0,3).every(x=>typeof x==='string'&&/^0x[a-f0-9]{1,16}$/i.test(x)))continue
    const [kind,uid,deadline]=event.data.slice(0,3).map(Number)
    if(kind!==1||uid!==state.uid)continue
    const grant={cid:NFT_ID,issuer:ISSUER_ID,uid,deadline}
    if(await confirmedApproval(state,grant))return grant
  }
  return null
}
