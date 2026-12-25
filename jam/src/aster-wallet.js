import plan from '../aster-sd/plan.json' with {type:'json'}
import {arcadeMode,hostedAvailable,requireActivePilot,oneShotGrant} from './arcade-session.js'
import {publicGame} from './aster-chain.js'
import {reviewedHostedRelease} from './hosted-registry.js'
export const backgroundMode='aster-v1'
const blocked = reason => new Error('Session blocked: ' + reason)
function provider() {
  if(typeof window.psy?.request !== 'function') throw blocked('Open Psy Wallet with SD Key session support.')
  return window.psy
}
export function sessionPolicy(contractId,expectedNonce) {
  return {contractId,expectedNonce,method:'settle_moon_pass',methodId:plan.methods.settle_moon_pass,
    methodHash:plan.codeSha256.settle_moon_pass,inputMax:[65535,65535],ttlSeconds:900}
}
function backgroundPage(contractId){
  return contractId===1665&&location.origin+location.pathname===publicGame
}
// This is only a transport offer, not a verified admission or authority to
// charge. The game never receives scoped tickets, proofs, or wallet secrets.
export const hostedAdmissionNotice='Hosted support does not establish account admission. If access is unavailable, use Psy Wallet extension options → Hosted enrollment request. Do not pay to request admission here. The separate game grant approval costs up to 2.000128 test PSY even if you leave before winning.'
export async function offersHosted(wallet,contractId,arcade){
  if(arcade?.cid!==contractId||arcade.reviewedRelease!=='exact')return false
  try {
    const info=await wallet.request({method:'psy_getWalletBuildInfo',params:[]})
    return wallet===provider()&&hostedAvailable(contractId,info?.capabilities)
  }catch{return false}
}
export async function prepareAuthorization(address,owner,contractId,expectedNonce,arcade,legacy=true,usePreviousWallet=false) {
  if(arcade&&arcade.cid!==contractId)throw blocked('Game deployment changed.')
  if(arcade?.reviewedRelease==='mismatch'||(reviewedHostedRelease(contractId)&&arcade?.reviewedRelease!=='exact'))
    throw blocked('This game does not match the reviewed deployment. Do not sign.')
  const wallet=provider()
  try {
    const info=await wallet.request({method:'psy_getWalletBuildInfo',params:[]})
    if(info?.capabilities?.sessions!=='sd-key/1')throw blocked('Update Psy Wallet to the Staging version with SD Key sessions.')
    if(arcade&&info.capabilities.arcadeSettlement===arcadeMode){
      if(arcade.cid!==contractId)throw blocked('Game deployment changed.')
      return await arcade.prepare(wallet,address,owner,expectedNonce,info.capabilities,usePreviousWallet)
    }
    if(!legacy||usePreviousWallet)throw blocked('Update Psy Wallet to the Staging build with Arcade support.')
    const policy=sessionPolicy(contractId,expectedNonce)
    if(info.capabilities.backgroundSettlement===backgroundMode&&backgroundPage(contractId))
      policy.background=backgroundMode
    await requireActivePilot(wallet,address,owner)
    return oneShotGrant(wallet,address,owner,policy)
  } catch (error) {
    if (error?.message?.startsWith('Session blocked:')) throw error
    throw blocked('Reconnect Psy Wallet on Staging and check SD Key session support.')
  }
}
export async function authorize(address,owner,contractId,expectedNonce){
  return (await prepareAuthorization(address,owner,contractId,expectedNonce)).request()
}
// Preserve the local pair of winning runs if the caller has not reached the
// wallet boundary. Once dispatched, even a missing reply is one-shot.
export async function sendWinsOnce(session,send){
  if(session.submitting||session.dispatched)return
  session.submitting=true
  try{return await send(()=>{session.dispatched=true})}
  finally{session.submitting=false}
}
export function execute(sessionId,owner,nonce,first,second,expectedWallet,markDispatched){
  if(!Number.isSafeInteger(owner)||owner<1||!Number.isSafeInteger(nonce)||nonce<1)throw blocked('Read your grant again.')
  const wallet=provider()
  if(wallet!==expectedWallet||typeof markDispatched!=='function')throw blocked('Reconnect Psy Wallet.')
  markDispatched()
  return wallet.request({method:'psy_executeSession',params:[sessionId,[first,second]]})
}
export function end(sessionId,expectedWallet){
  const wallet=provider()
  if(wallet!==expectedWallet)throw blocked('Reconnect Psy Wallet.')
  return wallet.request({method:'psy_endSession',params:[sessionId]})
}
