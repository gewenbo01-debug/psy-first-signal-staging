// Browser client for a single delegated table-game release. The scene is only
// data to the SDK. It must never execute in the wallet-enabled host document.
import {compileDelegated} from '../aster-sd/compiler.js'
import {activeUid,connectPilot,exclusive,txHash} from './chain.js'
import {account,fingerprintHex,readAster,winningScore} from './aster-chain.js'

export const arcadeMode='arcade-v2'
// Hosted play begins after the owner grant and uses the remaining time.
// Legacy transports need the last six minutes to register, grant and sign.
export const playDeadline=(expiresAt,transport)=>transport==='hosted'?expiresAt:expiresAt-360_000
export const hostedAvailable=(cid,caps)=>(cid===1665||cid===1670)&&
  caps?.sessions==='sd-key/1'&&caps.arcadeSettlement===arcadeMode&&caps.arcadeHosted==='arcade-hosted/1'
export function validHostedGrant(value,owner,nonce,previousDelegate){
  return value?.background===arcadeMode&&value.transport==='hosted'&&
    account(value.delegate)&&value.delegate!==owner&&
    (!previousDelegate||previousDelegate===value.delegate)&&value.nonce===nonce
}
// A storage marker, a local acknowledgement or a nominal job ID by itself
// cannot tell a player to quit Chrome. Only trust this wallet response.
export function validHandoff(reply,background,transport,owner,nonce){
  if(reply?.accepted!==true||reply.background!==background||reply.owner!==owner||reply.nonce!==nonce)return false
  if(transport!=='hosted')return reply.transport!=='hosted'&&reply.durable!==true
  return background===arcadeMode&&reply.transport==='hosted'&&reply.durable===true&&
    typeof reply.jobId==='string'&&/^(?!0{64}$)[0-9a-f]{64}$/i.test(reply.jobId)&&
    Object.keys(reply).sort().join(',')==='accepted,background,durable,jobId,nonce,owner,transport'
}
export function refusedBeforeSubmission(error){
  const message=String(error?.error?.message||error?.error||error?.message||error)
  return !txHash(error)&&(error?.code===4001||/^(Session blocked:|User rejected$|Unsupported method: psy_|Not Support$)/i.test(message))
}
export const pendingKey=(cid,owner)=>['psy-aster','staging',cid,owner].join(':')
const positive=n=>Number.isSafeInteger(n)&&n>0&&n<=0xffffffff
const check=(ok,reason)=>{if(!ok)throw Error(reason)}
const pendingMessage='Check Psy Wallet and the on-chain receipt. Do not submit again.'

// Each method hash is recomputed from the game, scene and fixed compiler. The
// chain reader checks the full method set and both replay scores at one checkpoint.
export async function openArcadeGame(input){
  const {game,html,cid,deployCp,fingerprint:pin,network}=structuredClone(input)
  check(network===undefined||network==='Psy Staging','This SDK only supports Psy Staging.')
  check(positive(cid)&&positive(deployCp),'Missing a confirmed Psy Staging deployment.')
  const fingerprint=fingerprintHex(pin)
  const {methods,metadataHash,binding,artifactHash}=await compileDelegated(game,html)
  const plan={
    metadataSha256:metadataHash,
    methods:Object.fromEntries(methods.map(({name,id})=>[name,id])),
    codeSha256:Object.fromEntries(methods.map(({name,hash})=>[name,hash]))
  }
  const deployment={cid,deployCp,fingerprint}
  const read=owner=>readAster(deployment,owner,undefined,plan,game.rules)
  const score=moves=>winningScore(moves,game.rules)
  const method='settle_moon_pass'
  const max=4**game.rules.turns-1
  function policy(expectedNonce,transport){
    check(Number.isSafeInteger(expectedNonce)&&expectedNonce>=0&&expectedNonce<0xffffffff,
      'Read the current Staging nonce.')
    check(transport==='wallet'||transport==='relay'||transport==='hosted','Unsupported settlement transport.')
    return {contractId:cid,expectedNonce,method,methodId:plan.methods[method],
      methodHash:plan.codeSha256[method],inputMax:[max,max],ttlSeconds:900,
      background:arcadeMode,transport,release:{game:structuredClone(game),html,deployCp,fingerprint}}
  }

  // Low-level host path. The included host adds local play while the wallet
  // prompts and shares the same persistent per-account guard as authorize().
  async function prepare(wallet,address,owner,nonce,capabilities,usePreviousWallet=false){
    check(wallet===globalThis.window?.psy&&account(owner)&&await activeUid(wallet,address)===owner,
      'Reconnect the same Staging account.')
    check(capabilities?.sessions==='sd-key/1'&&capabilities.arcadeSettlement===arcadeMode,
      'Update Psy Wallet to the Staging build with Arcade support.')
    const hosted=hostedAvailable(cid,capabilities)
    check(usePreviousWallet===false||(usePreviousWallet===true&&hosted&&nonce>0),
      'The previous wallet option requires an existing grant.')
    const transport=usePreviousWallet?'wallet':hosted?'hosted':capabilities.arcadeRelay===true?'relay':'wallet'
    const request=policy(nonce,transport)
    let used=false
    return {
      background:arcadeMode,transport,
      async request(){
        check(!used&&wallet===window.psy,'Reconnect Psy Wallet.')
        used=true
        return wallet.request({method:'psy_requestSession',params:[address,request]})
      }
    }
  }

  async function authorize({usePreviousWallet=false}={}){
    const wallet=globalThis.window?.psy
    const {address,uid:owner}=await connectPilot()
    const key=pendingKey(cid,owner)
    return exclusive(key,async()=>{
      const state=await read(owner)
      check(!state.claimed,'This pilot already owns the collectible.')
      check(localStorage.getItem(key)===null,pendingMessage)
      check(wallet===window.psy,'Reconnect Psy Wallet.')
      const {capabilities}=await wallet.request({method:'psy_getWalletBuildInfo',params:[]})
      const prompt=await prepare(wallet,address,owner,state.nonce,capabilities,usePreviousWallet)
      const nonce=state.nonce+1,transport=prompt.transport,hosted=transport==='hosted'
      // Unlike private modes, approval can immediately spend an owner fee
      // and fund the restricted service account. Guard uncertain grants too.
      const intent=JSON.stringify({action:'grant',nonce:state.nonce,background:arcadeMode,transport})
      check(localStorage.getItem(key)===null,pendingMessage)
      if(hosted)localStorage.setItem(key,intent)
      let response
      try{
        response=await prompt.request()
      }catch(error){
        if(hosted){
          if(!refusedBeforeSubmission(error))throw Error(pendingMessage)
          if(localStorage.getItem(key)===intent)localStorage.removeItem(key)
        }
        throw error
      }
      const {sessionId,expiresAt,background}=response??{}
      check(wallet===window.psy&&background===arcadeMode&&typeof sessionId==='string'&&sessionId&&
        Number.isSafeInteger(expiresAt)&&expiresAt>Date.now()&&
        (hosted?validHostedGrant(response,owner,nonce,state.delegate):response.transport!=='hosted'),
        hosted?pendingMessage:'Invalid Psy Wallet session.')
      const playUntil=playDeadline(expiresAt,transport)
      check(playUntil>Date.now(),'Play window closed. Start a new session.')
      if(hosted){
        check(localStorage.getItem(key)===intent,pendingMessage)
        localStorage.removeItem(key)
      }
      let used=false
      async function settle(first,second){
        check(!used&&Date.now()<playUntil,'Session expired or used.')
        score(first)
        score(second)
        used=true
        return exclusive(key,async()=>{
          check(wallet===window.psy&&await activeUid(wallet,address)===owner,'Reconnect Psy Wallet.')
          check(Date.now()<playUntil,'Session expired or used.')
          check(localStorage.getItem(key)===null,pendingMessage)
          const runs=[first,second]
          const record=JSON.stringify({action:'settle',nonce,background,transport,runs,startedAt:Date.now()})
          localStorage.setItem(key,record)
          let ack
          try{
            ack=await wallet.request({method:'psy_executeSession',params:[sessionId,runs]})
          }catch(error){
            // Release the local guard only on an explicit pre-dispatch refusal.
            if(refusedBeforeSubmission(error)&&localStorage.getItem(key)===record){
              localStorage.removeItem(key)
              throw error
            }
            throw Error(pendingMessage)
          }
          check(wallet===window.psy&&validHandoff(ack,background,transport,owner,nonce),pendingMessage)
          if(hosted)return {accepted:true,background,owner,nonce,transport,jobId:ack.jobId,durable:true,
            safeToCloseTab:true,safeToQuitChrome:true}
          return {accepted:true,owner,nonce,transport,safeToCloseTab:true}
        })
      }
      async function end(){
        check(!used&&wallet===window.psy,'Session changed or used.')
        used=true
        return wallet.request({method:'psy_endSession',params:[sessionId]})
      }
      return Object.freeze({owner,nonce,expiresAt,playUntil,transport,settle,end})
    })
  }
  return Object.freeze({cid,binding,artifactHash,read,score,authorize,prepare})
}
