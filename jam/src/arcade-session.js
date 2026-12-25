// Browser client for a single delegated table-game release. The scene is only
// data to the SDK. It must never execute in the wallet-enabled host document.
import {validateGame} from './creator-rules.js'
import {compileDelegated} from '../aster-sd/compiler.js'
import {activeUid,connectPilot,exclusive,txHash} from './chain.js'
import {account,fingerprintHex,readAster,winningScore} from './aster-chain.js'
import {reviewedHostedRelease} from './hosted-registry.js'
import {assetMetadata} from './game-assets.js'
import {hashOutToHex} from './poseidon.js'

export const arcadeMode='arcade-v2'
const method='settle_moon_pass'
export function grantPolicy(contractId,expectedNonce,plan,max){
  return {contractId,expectedNonce,method,methodId:plan.methods[method],
    methodHash:plan.codeSha256[method],inputMax:[max,max],ttlSeconds:900}
}
export async function walletCapabilities(wallet){
  const info=await wallet.request({method:'psy_getWalletBuildInfo',params:[]})
  check(wallet===window.psy&&typeof wallet.request==='function','Session blocked: Reconnect Psy Wallet.')
  return info?.capabilities
}
// Hosted play begins after the owner grant and uses the remaining time.
// Legacy transports need the last six minutes to register, grant and sign.
export const playDeadline=(expiresAt,transport)=>transport==='hosted'?expiresAt:expiresAt-360_000
// Transport capability only; never an account admission, readiness or ownership claim.
export const hostedAvailable=(cid,caps)=>!!reviewedHostedRelease(cid)&&
  caps?.sessions==='sd-key/1'&&caps.arcadeSettlement===arcadeMode&&caps.arcadeHosted==='arcade-hosted/1'
// The browser runtime and standalone packager use exactly the same review gate.
export function reviewedReleaseStatus({cid,deployCp,fingerprint,methodHash,metadataHash}){
  const reviewed=reviewedHostedRelease(cid)
  if(reviewed===null)return 'unlisted'
  return reviewed.deployCp===deployCp&&reviewed.fingerprint===fingerprint&&
    reviewed.methodHash===methodHash&&reviewed.metadata===hashOutToHex(assetMetadata(metadataHash))?'exact':'mismatch'
}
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
export const hostedGrantKey=(cid,owner)=>pendingKey(cid,owner)+':last-hosted-grant'
// A paid nonce survives reloads. A stale chain head cannot authorize a new debit.
export function rememberHostedGrant(cid,owner,nonce,delegate,minCp){
  check(positive(cid)&&account(owner)&&positive(nonce)&&account(delegate)&&delegate!==owner,
    'Invalid confirmed hosted grant. Check Psy Wallet before continuing.')
  check(minCp===undefined||positive(minCp),pendingMessage)
  const key=hostedGrantKey(cid,owner),raw=localStorage.getItem(key)
  if(raw!==null){
    const old=readHostedGrant(raw,owner)
    check(nonce>=old.nonce&&(nonce!==old.nonce||delegate===old.delegate),pendingMessage)
    if(nonce===old.nonce&&old.minCp!==undefined)minCp=Math.max(minCp??0,old.minCp)
  }
  persist(key,{nonce,delegate,minCp},raw)
}
function readHostedGrant(raw,owner){
  let value
  try{value=raw.length<=96&&JSON.parse(raw)}catch{}
  check(value&&['delegate,nonce','delegate,minCp,nonce'].includes(Object.keys(value).sort().join(','))&&positive(value.nonce)&&
    account(value.delegate)&&value.delegate!==owner&&(value.minCp===undefined||positive(value.minCp)),pendingMessage)
  return value
}
export function hostedRenewalBlocked(cid,owner,state,hosted=false){
  const raw=localStorage.getItem(hostedGrantKey(cid,owner))
  if(raw===null&&!hosted)return false
  const old=raw===null?null:readHostedGrant(raw,owner)
  if(!state||!Number.isSafeInteger(state.nonce)||!positive(state.cp)||
    !Number.isSafeInteger(state.deadline)||state.deadline<0||typeof state.active!=='boolean')return true
  if(old&&(state.nonce<old.nonce||(state.nonce===old.nonce&&state.delegate!==old.delegate)))return true
  return !!(old?.minCp&&state.cp<old.minCp)||state.active||state.deadline>0&&state.cp<=state.deadline
}
// Only a verified chain snapshot can clear the exact previous paid attempt.
export function canClearHostedSettlement(cid,owner,state,marker){
  if(!marker||marker.action!=='settle'||marker.transport!=='hosted'||marker.background!==arcadeMode||
    !positive(marker.nonce)||!Array.isArray(marker.runs)||marker.runs.length!==2||
    !marker.runs.every(positive)||!state||state.owner!==owner||state.cid!==cid||state.policyMatched!==true)return false
  const raw=localStorage.getItem(hostedGrantKey(cid,owner))
  if(raw===null)return false
  const grant=readHostedGrant(raw,owner)
  if(grant.nonce!==marker.nonce||!positive(grant.minCp)||!positive(state.cp)||state.cp<grant.minCp||
    state.nonce!==grant.nonce||state.delegate!==grant.delegate)return false
  if(state.claimed===true)return state.settled===marker.nonce&&Array.isArray(state.runs)&&
    state.runs.length===2&&state.runs.every((run,i)=>run===marker.runs[i])
  return state.claimed===false&&state.active===false&&Number.isSafeInteger(state.deadline)&&
    (state.deadline===0||state.deadline>0&&state.cp>state.deadline)
}
const grantBlockedMessage='A paid grant may still be active. Check Psy Wallet and wait until Staging verifies that the grant ended before starting another.'
const positive=n=>Number.isSafeInteger(n)&&n>0&&n<=0xffffffff
const check=(ok,reason)=>{if(!ok)throw Error(reason)}
const pendingMessage='Check Psy Wallet and the on-chain receipt. Do not submit again.'
// Must be called with the per-pilot lock held; a storage write must be
// visible before either a paid grant or a settlement can be dispatched.
export const reservePendingIntent=(key,intent)=>persist(key,intent,null)
function persist(key,intent,expected){
  const record=JSON.stringify(intent)
  check(localStorage.getItem(key)===expected,pendingMessage)
  localStorage.setItem(key,record)
  check(localStorage.getItem(key)===record,pendingMessage)
  return record
}
export async function requireActivePilot(wallet,address,owner){
  try{
    check(wallet===window.psy&&await activeUid(wallet,address)===owner&&wallet===window.psy,pendingMessage)
  }catch{
    // This is a local pre-dispatch check, not an uncertain wallet response.
    throw Error('Session blocked: Reconnect the same Psy Staging account.')
  }
}

// Both host generations must re-check identity after the cross-tab lock.
const grantIntent=(nonce,transport)=>({action:'grant',nonce,background:arcadeMode,transport})
export function oneShotGrant(wallet,address,owner,policy){
  const {contractId,expectedNonce,background,transport}=policy
  if(background===arcadeMode)check(['wallet','relay','hosted'].includes(transport),'Unsupported settlement transport.')
  let used=false
  async function request(){
    check(!used,'Session blocked: Authorization already used.')
    used=true
    await requireActivePilot(wallet,address,owner)
    if(transport==='hosted'){
      const expected=JSON.stringify(grantIntent(expectedNonce,transport))
      check(localStorage.getItem(pendingKey(contractId,owner))===expected,pendingMessage)
    }
    check(wallet===window.psy,'Session blocked: Reconnect the same Psy Staging account.')
    return wallet.request({method:'psy_requestSession',params:[address,policy]})
  }
  return transport?{background,transport,request}:{background,request}
}

// Only a known pre-submit rejection may clear our own reservation.
function refused(error,key,record){
  if(record){
    check(refusedBeforeSubmission(error)&&localStorage.getItem(key)===record,pendingMessage)
    localStorage.removeItem(key)
  }
  throw error
}

// Reuse one immutable, compiled client for an exact release. No account,
// checkpoint read, wallet, session or approval is stored in the client.
let previous
export async function openArcadeGame(input){
  const {game,html,cid,deployCp,fingerprint:pin,network}=structuredClone(input)
  check(network===undefined||network==='Psy Staging','This SDK only supports Psy Staging.')
  check(positive(cid)&&positive(deployCp),'Missing a confirmed Psy Staging deployment.')
  const fingerprint=fingerprintHex(pin)
  // Validate even on a hit. JSON alone drops unexpected undefined fields.
  if(previous?.cid===cid&&previous.deployCp===deployCp&&previous.fingerprint===fingerprint&&
    previous.html===html&&previous.signature===JSON.stringify(validateGame(game)))return previous.client
  const {methods,metadataHash,binding,artifactHash}=await compileDelegated(game,html)
  const deployment={cid,deployCp,fingerprint}
  const plan={metadataSha256:metadataHash,methods:{},codeSha256:{}}
  for(const {name,id,hash} of methods){
    plan.methods[name]=id
    plan.codeSha256[name]=hash
  }
  const score=moves=>winningScore(moves,game.rules)
  const methodHash=plan.codeSha256[method],max=4**game.rules.turns-1
  // A listed CID must match its reviewed game and HTML on every transport.
  const reviewedRelease=reviewedReleaseStatus({...deployment,methodHash,metadataHash})
  const requireReviewed=()=>check(reviewedRelease!=='mismatch',
    'Session blocked: This game does not match the reviewed deployment. Do not sign.')
  async function read(owner){
    requireReviewed()
    return readAster(deployment,owner,undefined,plan,game.rules)
  }
  // The standalone host and authorize() use the same approval and paid grant checks.
  async function prepare(wallet,address,owner,nonce,capabilities,usePreviousWallet=false){
    requireReviewed()
    check(wallet===globalThis.window?.psy&&account(owner)&&await activeUid(wallet,address)===owner,
      'Reconnect the same Staging account.')
    check(capabilities?.sessions==='sd-key/1'&&capabilities.arcadeSettlement===arcadeMode,
      'Update Psy Wallet to the Staging build with Arcade support.')
    const hosted=reviewedRelease==='exact'&&hostedAvailable(cid,capabilities)
    check(usePreviousWallet===false||(usePreviousWallet===true&&hosted&&nonce>0),
      'The previous wallet option requires an existing grant.')
    const transport=usePreviousWallet?'wallet':hosted?'hosted':capabilities.arcadeRelay===true?'relay':'wallet'
    check(Number.isSafeInteger(nonce)&&nonce>=0&&nonce<0xffffffff,'Read the current Staging nonce.')
    // Re-read under the lock. An earlier snapshot cannot authorize a debit.
    if(hosted||localStorage.getItem(hostedGrantKey(cid,owner))!==null){
      const latest=await read(owner)
      check(!latest.claimed&&latest.nonce===nonce&&!hostedRenewalBlocked(cid,owner,latest,hosted),grantBlockedMessage)
    }
    return oneShotGrant(wallet,address,owner,{...grantPolicy(cid,nonce,plan,max),background:arcadeMode,
      transport,release:{game:structuredClone(game),html,deployCp,fingerprint}})
  }

  async function authorize({usePreviousWallet=false}={}){
    requireReviewed()
    const wallet=globalThis.window?.psy
    const {address,uid:owner}=await connectPilot()
    const key=pendingKey(cid,owner)
    return exclusive(key,async()=>{
      check(localStorage.getItem(key)===null,pendingMessage)
      check(wallet===window.psy,'Reconnect Psy Wallet.')
      const [state,capabilities]=await Promise.all([read(owner),walletCapabilities(wallet)])
      check(!state.claimed,'This pilot already owns the collectible.')
      const prompt=await prepare(wallet,address,owner,state.nonce,capabilities,usePreviousWallet)
      const nonce=state.nonce+1,transport=prompt.transport,hosted=transport==='hosted'
      // Hosted grants debit the owner on approval, before gameplay.
      const intent=hosted&&reservePendingIntent(key,grantIntent(state.nonce,transport))
      if(!hosted)check(localStorage.getItem(key)===null,pendingMessage)
      const response=await prompt.request().catch(error=>refused(error,key,intent))
      const {sessionId,expiresAt,background}=response??{}
      check(wallet===window.psy&&background===arcadeMode&&typeof sessionId==='string'&&sessionId&&
        Number.isSafeInteger(expiresAt)&&expiresAt>Date.now()&&
        (hosted?validHostedGrant(response,owner,nonce,state.delegate):response.transport!=='hosted'),
        hosted?pendingMessage:'Invalid Psy Wallet session.')
      const playUntil=playDeadline(expiresAt,transport)
      check(playUntil>Date.now(),'Play window closed. Start a new session.')
      if(hosted){
        check(localStorage.getItem(key)===intent,pendingMessage)
        rememberHostedGrant(cid,owner,nonce,response.delegate,state.cp)
        localStorage.removeItem(key)
      }
      let used=false
      async function settle(first,second){
        check(!used&&Date.now()<playUntil,'Session expired or used.')
        score(first)
        score(second)
        used=true // Reserve synchronously, including against a simultaneous end().
        let dispatched=false
        return exclusive(key,async()=>{
          check(wallet===window.psy,'Reconnect Psy Wallet.')
          check(await activeUid(wallet,address)===owner&&wallet===window.psy,'Reconnect Psy Wallet.')
          check(Date.now()<playUntil,'Session expired or used.')
          const runs=[first,second]
          const record=reservePendingIntent(key,{action:'settle',nonce,background,transport,runs,startedAt:Date.now()})
          let ack
          try{
            dispatched=true
            ack=await wallet.request({method:'psy_executeSession',params:[sessionId,runs]})
          }catch(error){refused(error,key,record)}
          check(wallet===window.psy&&validHandoff(ack,background,transport,owner,nonce),pendingMessage)
          const result={accepted:true,owner,nonce,transport,safeToCloseTab:true}
          return hosted?{...result,background,jobId:ack.jobId,durable:true,safeToQuitChrome:true}:result
        }).catch(error=>{
          // No wallet handoff occurred on lock contention, a failed identity
          // check or an unrecorded marker. Reuse the same consent, never regrant.
          if(!dispatched)used=false
          throw error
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
  // A read-only recovery explicitly separate from authorize(). Even after
  // an ended attempt, starting again requires a new user approval.
  async function reconcilePending(owner){
    check(account(owner),'Use a registered Staging account.')
    const key=pendingKey(cid,owner)
    return exclusive(key,async()=>{
      const raw=localStorage.getItem(key)
      const state=await read(owner)
      if(raw===null)return {state,cleared:false,pending:false}
      let marker
      try{marker=raw.length<320&&JSON.parse(raw)}catch{}
      if(canClearHostedSettlement(cid,owner,state,marker)&&localStorage.getItem(key)===raw){
        localStorage.removeItem(key)
        return {state,cleared:true,pending:false}
      }
      return {state,cleared:false,pending:true}
    })
  }
  // The packager and receipt CLI get copies, never the live approval policy.
  const describeRelease=()=>structuredClone({release:{...deployment,game,html},plan})
  const client=Object.freeze({cid,binding,artifactHash,reviewedRelease,read,score,authorize,prepare,reconcilePending,describeRelease})
  previous={...deployment,signature:JSON.stringify(game),html,client}
  return client
}
