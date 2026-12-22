// The issuer origin is set by the Arcade release. No provider URLs from a game,
// query string or wallet. The browser never handles a Discord code or token.
import {activeUid} from './chain.js'
import {FLIGHT_ID, NFT_ID, ISSUER_ID} from './flight-config.js'

const check=(value,message='Invalid claim response. Check your Passport.')=>{
  if(!value)throw Error(message)
}
const handle=s=>typeof s==='string' && /^[a-zA-Z0-9_-]{43}$/.test(s)
const cancelled='Linking cancelled. Your progress is saved.'
const late='Approval arrived after the link expired. Use Check status to recover it before trying again.'
const errors=new Map([
  ['expired','This link expired. Return to Passport and start again.'],
  ['denied','Discord linking cancelled. Your game progress is saved.'],
  ['cancelled','Discord linking cancelled. Your game progress is saved.'],
  ['replayed','This request was already used. Use Check status before trying again.'],
  ['already_bound','This Discord account or wallet is already linked. Use the original wallet.'],
  ['pending','Approval pending. Use Check status before trying again.'],
  ['already_claimed','Already collected. Check status to refresh your Passport.'],
  ['bad_proof','Could not confirm wallet ownership. Reconnect the original Psy Wallet.'],
  ['ineligible','Sync your game stamps, trial and three UTC dates first.'],
  ['unfunded','Check your test PSY balance before continuing.'],
  ['rate_limited','Too many attempts. Check status in a minute. Daily approval limits reset at 00:00 UTC.'],
  ['timeout','The request timed out. Use Check status before trying again.']
])

// Ignore late wallet answers. A child signal also closes the linking form
// or stops a response body read when the player leaves the Passport.
async function bounded(signal,ms,timeout,work) {
  check(!signal.aborted,cancelled)
  check(ms>0,timeout)
  const controller=new AbortController()
  let timer,stop
  const interrupted=new Promise((_,reject)=>{
    const end=reason=>{reject(Error(reason));controller.abort()}
    stop=()=>end(cancelled)
    signal.addEventListener('abort',stop,{once:true})
    timer=setTimeout(()=>end(timeout),ms)
  })
  try {
    const result=Promise.resolve().then(()=>{
      check(!controller.signal.aborted,cancelled)
      return work(controller.signal)
    })
    return await Promise.race([interrupted,result])
  } finally {
    clearTimeout(timer)
    signal.removeEventListener('abort',stop)
  }
}

async function readJson(response,signal) {
  const max=16384
  const reader=response.body?.getReader()
  check(reader)
  const cancel=()=>reader.cancel().catch(()=>{})
  let done=false
  signal.addEventListener('abort',cancel,{once:true})
  try {
    const length=response.headers.get('Content-Length')
    check(!signal.aborted && /^application\/json(?:\s*;|$)/i.test(response.headers.get('Content-Type')||'') &&
      (length===null||(/^\d+$/.test(length)&&Number(length)<=max)))
    const decoder=new TextDecoder('utf-8',{fatal:true})
    let bytes=0,text=''
    while(!done){
      const chunk=await reader.read()
      done=chunk.done
      if(done)break
      bytes+=chunk.value.byteLength
      check(bytes<=max)
      text+=decoder.decode(chunk.value,{stream:true})
    }
    return JSON.parse(text+decoder.decode())
  } finally {
    signal.removeEventListener('abort',cancel)
    if(!done)cancel()
    reader.releaseLock()
  }
}

function delay(ms,signal) {
  return new Promise((resolve,reject)=>{
    const stop=()=>{clearTimeout(timer);reject(Error('Linking cancelled. Your progress is saved.'))}
    const timer=setTimeout(()=>{signal.removeEventListener('abort',stop);resolve()},ms)
    signal.addEventListener('abort',stop,{once:true})
    if(signal.aborted)stop()
  })
}
export function discordClient(apiOrigin){
  check(typeof apiOrigin==='string' && !apiOrigin.includes('*') && URL.canParse(apiOrigin) && new URL(apiOrigin).protocol==='https:' &&
    new URL(apiOrigin).origin===apiOrigin,'Invalid Discord service.')
  return async function authorize({pilot,report=()=>{},present,signal=new AbortController().signal}){
    const {uid,address}=pilot
    check(Number.isSafeInteger(uid)&&uid>0&&uid<2**21&&uid!==ISSUER_ID,'Invalid Pilot recipient.')
    const wallet=window.psy
    let expiresAt=Infinity
    const remaining=()=>expiresAt*1000-Date.now()
    async function current(approved=false){
      const expired=approved?late:errors.get('expired')
      check(!signal.aborted,cancelled)
      check(remaining()>0,expired)
      check(wallet?.request && window.psy===wallet && await activeUid(wallet,address)===uid,
        'Reconnect the original Psy Wallet.')
      check(!signal.aborted,cancelled)
      check(remaining()>0,expired)
    }
    async function post(path,data){
      const json=JSON.stringify(data)
      check(new TextEncoder().encode(json).length<=(path==='/wallet'?262144:16384),'Wallet proof too large.')
      let response,body
      try {
        // A verification already in flight may commit an approval even after
        // the local challenge expires. Finish the read before deciding.
        await bounded(signal,path==='/verify'?210000:30000,errors.get('timeout'),async transport=>{
          response=await fetch(apiOrigin+path,{method:'POST',body:json,cache:'no-store',credentials:'omit',
            headers:{'Content-Type':'application/json'},redirect:'error',referrerPolicy:'no-referrer',
            signal:transport})
          body=await readJson(response,transport)
        })
      } catch {
        throw Error(signal.aborted?'Linking cancelled. Your progress is saved.':
          'Unable to reach the claim service. Check status before starting again.')
      }
      if(!response.ok)throw Error(errors.get(body?.error)||
        (response.status===429?errors.get('rate_limited'):'Claim service unavailable. Your progress is saved.'))
      if(response.status===202){
        check(path==='/verify'&&body?.waiting===true)
        return null
      }
      check(response.status===200&&body&&typeof body==='object')
      return body
    }
    await current()
    const challenge=await post('/challenge',{cid:NFT_ID,uid})
    const now=Math.floor(Date.now()/1000)
    check(challenge.network==='Psy Staging' && challenge.collection==='psy-arcade-pilot-v1' &&
      challenge.providerId==='discord' && challenge.uid===uid && challenge.issuer===ISSUER_ID &&
      challenge.cid===NFT_ID && challenge.passport===FLIGHT_ID && typeof challenge.signal==='string' &&
      /^[a-f0-9]{64}$/.test(challenge.signal)&&!/^0+$/.test(challenge.signal) &&
      Number.isSafeInteger(challenge.expiresAt)&&challenge.expiresAt>now&&challenge.expiresAt<=now+300 &&
      typeof challenge.ticket==='string'&&/^[a-zA-Z0-9_-]{1,512}\.[a-f0-9]{64}$/.test(challenge.ticket),
      'Invalid Discord link request.')
    expiresAt=challenge.expiresAt
    await current()
    const {network,collection,cid,signal:nonce,ticket}=challenge
    report('Confirm your wallet in Psy Wallet. This signature is free.')
    let proof
    try {
      proof=await bounded(signal,remaining(),errors.get('expired'),()=>
        wallet.request({method:'psy_signChallenge',params:[address,
          {network,collection,cid,uid,origin:location.origin,signal:nonce,expiresAt}]}))
    } catch(e){
      check(!signal.aborted,cancelled)
      check(remaining()>0 && e?.message!==errors.get('expired'),errors.get('expired'))
      throw Error(Number(e?.code)===4001||/reject|cancel|declin/i.test(e?.message)?
        'Wallet verification cancelled. Your progress is saved.':
        'This wallet could not sign in. Use a Psy Wallet version with Passport sign-in.')
    }
    await current()
    check(proof?.uid===uid && typeof proof.proof==='string' && proof.proof.length>0 &&
      Object.keys(proof).sort().join(',')==='proof,publicKeyHash,publicKeyParam,uid',errors.get('bad_proof'))
    const {login,status}=await post('/wallet',{ticket,proof})
    check(handle(status) && (login===null || handle(login)&&login!==status))
    await current()
    if(login!==null){
      check(typeof present==='function','Open your Passport to link Discord.')
      await bounded(signal,remaining(),errors.get('expired'),child=>
        present({url:apiOrigin+'/oauth/discord/start',login,signal:child,expiresAt}))
      report('Finish linking in Discord, then return to this tab. No post is required.')
    }else report('Restoring your existing Discord link…')
    for(;;){
      await current()
      const grant=await post('/verify',{status})
      if(grant){
        check(!signal.aborted && grant.uid===uid && grant.issuer===ISSUER_ID && grant.cid===cid &&
          Number.isSafeInteger(grant.deadline) && grant.deadline>0 && grant.deadline<=0xffffffff)
        await current(true)
        return {uid,issuer:ISSUER_ID,cid,deadline:grant.deadline}
      }
      check(remaining()>0,errors.get('expired'))
      await delay(Math.min(1800,remaining()),signal)
    }
  }
}
