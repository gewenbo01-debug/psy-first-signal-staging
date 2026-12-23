import plan from '../aster-sd/plan.json' with {type:'json'}
import {arcadeMode,hostedAvailable} from './arcade-session.js'
import {publicGame} from './aster-chain.js'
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
export async function offersHosted(wallet,contractId){
  try {
    const info=await wallet.request({method:'psy_getWalletBuildInfo',params:[]})
    return wallet===provider()&&hostedAvailable(contractId,info?.capabilities)
  }catch{return false}
}
export async function prepareAuthorization(address,owner,contractId,expectedNonce,arcade,legacy=true,usePreviousWallet=false) {
  const wallet=provider()
  const policy=sessionPolicy(contractId,expectedNonce)
  try {
    const info=await wallet.request({method:'psy_getWalletBuildInfo',params:[]})
    if(info?.capabilities?.sessions!=='sd-key/1')throw blocked('Update Psy Wallet to the Staging version with SD Key sessions.')
    if(arcade&&info.capabilities.arcadeSettlement===arcadeMode){
      if(arcade.cid!==contractId)throw blocked('Game deployment changed.')
      return await arcade.prepare(wallet,address,owner,expectedNonce,info.capabilities,usePreviousWallet)
    }
    if(!legacy||usePreviousWallet)throw blocked('Update Psy Wallet to the Staging build with Arcade support.')
    if(info.capabilities.backgroundSettlement===backgroundMode&&backgroundPage(contractId))
      policy.background=backgroundMode
    if(Number(await wallet.request({method:'psy_getUserId',params:[address]}))!==owner)throw blocked('Reconnect the same account.')
  } catch (error) {
    if (error?.message?.startsWith('Session blocked:')) throw error
    throw blocked('Reconnect Psy Wallet on Staging and check SD Key session support.')
  }
  return {
    background:policy.background,
    request(){
      if(provider()!==wallet)throw blocked('Reconnect Psy Wallet.')
      return wallet.request({method:'psy_requestSession',params:[address,policy]})
    },
  }
}
export async function authorize(address,owner,contractId,expectedNonce){
  return (await prepareAuthorization(address,owner,contractId,expectedNonce)).request()
}
export function execute(sessionId,owner,nonce,first,second){
  if(!Number.isSafeInteger(owner)||owner<1||!Number.isSafeInteger(nonce)||nonce<1)throw blocked('Read your grant again.')
  return provider().request({method:'psy_executeSession',params:[sessionId,[first,second]]})
}
export function end(sessionId){
  return provider().request({method:'psy_endSession',params:[sessionId]})
}
