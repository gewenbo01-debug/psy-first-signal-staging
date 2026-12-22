// Unit fixtures only. No Discord, Staging, extension, account or live key.
import assert from 'node:assert/strict'
import {getEventListeners} from 'node:events'
import test from 'node:test'
import {discordClient} from '../src/discord-claim.js'
import {FLIGHT_ID,NFT_ID,ISSUER_ID} from '../src/flight-config.js'

const issuer='https://issuer.example',origin='https://arcade.example'
const uid=42,pilot={uid,address:'fixture-pilot'}
const login='l'.repeat(43),status='s'.repeat(43)
const grant={uid,cid:NFT_ID,issuer:ISSUER_ID,deadline:945}
const proof={uid,proof:'synthetic',publicKeyHash:'fixture',publicKeyParam:'fixture'}
const json=(body,status=200)=>Response.json(body,{status})
const stage='https://coordinator-stg.psy-protocol.xyz'

function fixture(t) {
  t.mock.timers.enable({apis:['Date','setTimeout'],now:Date.parse('2026-02-10T12:00:00Z')})
  const claim={network:'Psy Staging',providerId:'discord',collection:'psy-arcade-pilot-v1',
    uid,cid:NFT_ID,issuer:ISSUER_ID,passport:FLIGHT_ID,signal:'ab'.repeat(32),nonce:'ce'.repeat(32),
    ticket:'fixture.'+'ed'.repeat(32),expiresAt:Math.floor(Date.now()/1000)+300}
  const controller=new AbortController(),handlers=new Map()
  const mock={
    claim,controller,handlers,address:pilot.address,uid,network:stage,
    forms:[],requests:[],signed:[],messages:[],
    sign:()=>proof,
    routes:{
      '/challenge':()=>json(claim),
      '/wallet':()=>json({login,status}),
      '/verify':()=>json(grant)
    }
  }
  const wallet={
    on:(name,fn)=>handlers.set(name,fn),
    removeListener:(name,fn)=>{if(handlers.get(name)===fn)handlers.delete(name)},
    accounts:async()=>[mock.address],
    request:async({method,params})=>{
      if(method==='psy_getNetworkConfig')return {coordinator_configs:[{rpc_url:[mock.network]}]}
      if(method==='psy_getUserId')return mock.uid
      assert.equal(method,'psy_signChallenge')
      mock.signed.push(params)
      return mock.sign()
    }
  }
  for(const [key,value] of Object.entries({window:{psy:wallet},location:{origin}})){
    const prior=Object.getOwnPropertyDescriptor(globalThis,key)
    Object.defineProperty(globalThis,key,{configurable:true,value})
    t.after(()=>{if(prior)Object.defineProperty(globalThis,key,prior);else delete globalThis[key]})
  }
  t.mock.method(globalThis,'fetch',async(url,options)=>{
    const path=new URL(url).pathname
    mock.requests.push({url,path,options,body:JSON.parse(options.body)})
    assert.equal(url,issuer+path)
    return mock.routes[path](options)
  })
  const authorize=discordClient(issuer)
  mock.start=(extra={})=>authorize({pilot,signal:controller.signal,
    present:data=>mock.forms.push(data),report:msg=>mock.messages.push(msg),...extra})
  mock.paths=()=>mock.requests.map(r=>r.path)
  t.after(()=>assert.equal(handlers.size,0))
  t.after(()=>assert.equal(getEventListeners(controller.signal,'abort').length,0))
  return mock
}

test('first link uses the pinned origin and a single scoped free wallet challenge',async t=>{
  const m=fixture(t)
  assert.deepEqual(await m.start(),grant)
  const {ticket,network,collection,cid,signal,expiresAt}=m.claim
  assert.deepEqual(m.signed,[[pilot.address,{network,collection,cid,uid,origin,signal,expiresAt}]])
  assert.deepEqual(m.paths(),['/challenge','/wallet','/verify'])
  assert.deepEqual(m.requests.map(r=>r.body),[{cid,uid},{ticket,proof},{status}])
  assert.equal(m.forms.length,1)
  const form=m.forms[0]
  assert.deepEqual(Object.keys(form).sort(),['expiresAt','login','signal','url'])
  assert.equal(form.url,issuer+'/oauth/discord/start')
  assert.equal(form.login,login)
  assert.equal(form.expiresAt,expiresAt)
  for(const {options} of m.requests){
    assert.equal(options.method,'POST')
    assert.equal(options.credentials,'omit')
    assert.equal(options.redirect,'error')
    assert.equal(options.referrerPolicy,'no-referrer')
    assert.equal(options.cache,'no-store')
  }
})

test('returning wallet skips the login form and still supplies a fresh wallet proof',async t=>{
  const m=fixture(t)
  m.routes['/wallet']=()=>json({login:null,status})
  assert.deepEqual(await m.start({present:undefined}),grant)
  assert.equal(m.forms.length,0)
  assert.equal(m.signed.length,1)
  assert.deepEqual(m.paths(),['/challenge','/wallet','/verify'])
})

test('mismatched, malformed or expired challenges never reach the wallet signer',async t=>{
  const m=fixture(t)
  for (const patch of [{uid:43},{cid:FLIGHT_ID},{issuer:43},{passport:777},{providerId:'other'},
    {network:'mainnet'},{collection:'other'},{signal:'00'.repeat(32)},{signal:'zz'},
    {expiresAt:m.claim.expiresAt+1},{expiresAt:m.claim.expiresAt-300},{ticket:'missing-tag'}]){
    m.routes['/challenge']=()=>json({...m.claim,...patch})
    await assert.rejects(m.start(),/Invalid Discord/)
  }
  assert.equal(m.signed.length,0)
  assert.equal(m.forms.length,0)
  assert.ok(m.paths().every(path=>path==='/challenge'))
})

test('an untrusted URL cannot replace the issuer or the Discord login form',async t=>{
  const m=fixture(t)
  for(const value of ['https://*.example','https://evil@issuer.example','http://issuer.example',
    'https://issuer.example/','https://issuer.example?x','https://issuer.example#form','//issuer.example'])
    assert.throws(()=>discordClient(value),/Invalid Discord/)
  m.routes['/wallet']=()=>json({login:'https://other.example',status})
  await assert.rejects(m.start(),/Invalid claim/)
  m.routes['/wallet']=()=>json({login:status,status})
  await assert.rejects(m.start(),/Invalid claim/)
  assert.equal(m.forms.length,0)
  assert.equal(m.paths().includes('/verify'),false)
})

test('a rejected signature and an oversized wallet proof leave the browser without submission',async t=>{
  const m=fixture(t)
  m.sign=()=>{throw Object.assign(Error('synthetic detail'),{code:4001})}
  await assert.rejects(m.start(),/cancelled/)
  m.sign=()=>({...proof,proof:'é'.repeat(131072)})
  await assert.rejects(m.start(),/too large/)
  m.sign=()=>({...proof,uid:43})
  await assert.rejects(m.start(),/ownership/)
  assert.deepEqual(m.paths(),['/challenge','/challenge','/challenge'])
})

test('switching the wallet while signing prevents the proof from leaving the tab',async t=>{
  const m=fixture(t)
  m.sign=()=>{m.address='another';return proof}
  await assert.rejects(m.start(),/changed|reconnect/i)
  assert.deepEqual(m.paths(),['/challenge'])
})

test('a grant arriving after a wallet or network switch cannot complete the flow',async t=>{
  const m=fixture(t)
  m.routes['/verify']=()=>{m.uid=uid+1;return json(grant)}
  await assert.rejects(m.start(),/reconnect/i)
  m.uid=uid
  m.routes['/verify']=()=>{m.network='https://other.example';return json(grant)}
  await assert.rejects(m.start(),/Staging/)
})

test('a cancelled or replayed OAuth status is terminal and never starts another signature',async t=>{
  const m=fixture(t)
  for (const [error,code,expected] of [['cancelled',403,/cancelled/],['replayed',409,/already used/],
    ['already_bound',409,/already linked/],['expired',410,/expired/],['pending',409,/Check status/]]){
    m.routes['/verify']=()=>json({error},code)
    const count=m.signed.length
    await assert.rejects(m.start(),expected)
    assert.equal(m.signed.length,count+1)
    assert.equal(m.paths().filter(p=>p==='/verify').length,count+1)
  }
})

test('a waiting status polls only the verification handle',async t=>{
  const m=fixture(t)
  const called=Promise.withResolvers()
  let attempts=0
  m.routes['/verify']=()=>{
    if(++attempts===1){called.resolve();return json({waiting:true},202)}
    return json(grant)
  }
  const result=m.start()
  await called.promise
  await new Promise(resolve=>setImmediate(resolve))
  t.mock.timers.tick(1800)
  assert.deepEqual(await result,grant)
  assert.equal(m.signed.length,1)
  assert.deepEqual(m.paths(),['/challenge','/wallet','/verify','/verify'])
})

test('oversized declared or streamed responses and wrong content types stop before signing',async t=>{
  const m=fixture(t)
  const body=JSON.stringify(m.claim)
  const type={'Content-Type':'application/json'}
  m.routes['/challenge']=()=>new Response(body,{headers:{...type,'Content-Length':'65536'}})
  await assert.rejects(m.start())
  m.routes['/challenge']=()=>new Response(body,{headers:{'Content-Type':'text/html'}})
  await assert.rejects(m.start())
  let cancelled=false
  m.routes['/challenge']=()=>new Response(new ReadableStream({
    start(stream){
      const encode=s=>new TextEncoder().encode(s)
      stream.enqueue(encode(body))
      stream.enqueue(encode(' '.repeat(65536)))
    },
    cancel(){cancelled=true}
  }),{headers:type})
  await assert.rejects(m.start())
  assert.equal(cancelled,true)
  assert.equal(m.signed.length,0)
})

test('cancelling a stalled wallet prompt ignores its eventual answer',async t=>{
  const m=fixture(t)
  const entered=Promise.withResolvers(),late=Promise.withResolvers()
  m.sign=()=>{entered.resolve();return late.promise}
  const result=m.start()
  await entered.promise
  m.controller.abort()
  await assert.rejects(result,/cancelled/)
  late.resolve(proof)
  await new Promise(resolve=>setImmediate(resolve))
  assert.deepEqual(m.paths(),['/challenge'])
})

test('a stalled login form expires and receives an abort signal',async t=>{
  const m=fixture(t)
  const entered=Promise.withResolvers()
  const result=m.start({present:form=>{entered.resolve(form);return new Promise(()=>{})}})
  const form=await entered.promise
  t.mock.timers.tick(300000)
  await assert.rejects(result,/expired/)
  assert.ok(form.signal.aborted)
  assert.deepEqual(m.paths(),['/challenge','/wallet'])
})

test('cancelling during a partial JSON body releases the response reader',async t=>{
  const m=fixture(t)
  const cancelled=Promise.withResolvers(),entered=Promise.withResolvers()
  m.routes['/challenge']=()=>new Response(new ReadableStream({
    pull(){entered.resolve()},
    cancel(){cancelled.resolve()}
  }),{headers:{'Content-Type':'application/json'}})
  const result=m.start()
  await entered.promise
  await new Promise(resolve=>setImmediate(resolve))
  m.controller.abort()
  await assert.rejects(result,/cancelled/)
  await cancelled.promise
  assert.equal(m.signed.length,0)
})

test('a stalled transport times out, aborts the request and never retries automatically',async t=>{
  const m=fixture(t)
  const entered=Promise.withResolvers()
  m.routes['/challenge']=options=>{entered.resolve(options.signal);return new Promise(()=>{})}
  const result=m.start()
  const signal=await entered.promise
  t.mock.timers.tick(30000)
  await assert.rejects(result,/status|timed out/i)
  assert.ok(signal.aborted)
  assert.deepEqual(m.paths(),['/challenge'])
})

test('a committed approval arriving after expiry is recoverable through Check status',async t=>{
  const m=fixture(t)
  m.claim.expiresAt-=299
  const entered=Promise.withResolvers(),response=Promise.withResolvers()
  m.routes['/verify']=options=>{entered.resolve(options.signal);return response.promise}
  const result=m.start()
  const signal=await entered.promise
  t.mock.timers.tick(1100)
  assert.equal(signal.aborted,false)
  response.resolve(json(grant))
  await assert.rejects(result,/Check status/)
  assert.equal(m.signed.length,1)
  assert.deepEqual(m.paths(),['/challenge','/wallet','/verify'])
})

test('wrong recipient, issuer, collection or checkpoint in the final grant is refused',async t=>{
  const m=fixture(t)
  for (const patch of [{uid:uid+1},{cid:FLIGHT_ID},{issuer:uid},{deadline:0},{deadline:2**32},{deadline:'123'}]){
    m.routes['/verify']=()=>json({...grant,...patch})
    await assert.rejects(m.start(),/Invalid claim/)
  }
})
