// Pins this published test fixture. A fork can change its playable contract ID
// without changing the historical proof. The RPC checks concern code and state.
import {moonScore, packMoon, readMoon, verifyMoonCode, MOON_CODE_SHA256, MOON_METHOD_ID} from './moon-chain.js'
export async function validateMoonReference(raw) {
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw))
  const hash=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')
  if(hash!=='2c88dfe18120ca14d1a4a767eb3ba0c0aad9c75314ab4eea2233cb3464c9fea2')
    throw Error('The Moon Mirror reference receipt has changed.')
  const proof=JSON.parse(raw)
  const {state,settlement,method}=proof
  const packed=packMoon(Array.from(proof.choices))
  const {points,catches,win}=moonScore(packed)
  if(proof.network!=='Psy Staging'||proof.contract_id!==1581||proof.owner!==994800||
     method.code_sha256!==MOON_CODE_SHA256||method.id!==MOON_METHOD_ID||
     settlement.status!=='confirmed'||settlement.inputs[0]!==0||settlement.inputs[1]!==packed||
     settlement.checkpoint!==proof.after_checkpoint||proof.before_checkpoint+1!==proof.after_checkpoint||
     state.moves!==packed||state.points!==points||state.catches!==catches||
     state.win!==win||state.round!==1||state.wins!==win||state.best!==points)
    throw Error('Inconsistent Moon Mirror receipt.')
  return proof
}
export async function confirmMoonReference(raw) {
  const p=await validateMoonReference(raw)
  const [before,after]=await Promise.all([
    readMoon(p.owner,p.before_checkpoint,p.contract_id),
    readMoon(p.owner,p.after_checkpoint,p.contract_id),
    verifyMoonCode(p.after_checkpoint,p.contract_id)
  ])
  if(before.round!==0||Object.entries(p.state).some(([k,v])=>after[k]!==v))
    throw Error('The historical contract state differs from this receipt.')
  return after
}
