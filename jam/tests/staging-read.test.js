import assert from 'node:assert/strict'
import test from 'node:test'
import {stagingRead} from '../src/staging-read.js'
const host='https://coordinator-stg.psy-protocol.xyz'
const service='https://services-stg.psy-protocol.xyz/api/v1/'
const rpc=method=>({method:'POST',signal:AbortSignal.timeout(5000),
  body:JSON.stringify({jsonrpc:'2.0',id:1,method,params:[]})})
test('only pinned Staging reads may run and all attempts share the same deadline',async t=>{
  const opts=rpc('psy_get_latest_checkpoint_id')
  let reads=0
  t.mock.method(globalThis,'fetch',async (url,init)=>{
    assert.equal(url,host)
    assert.equal(init.signal,opts.signal)
    assert.equal(init.redirect,'error')
    assert.equal(init.credentials,'omit')
    if(++reads===1)throw new TypeError('Connection closed')
    if(reads===2)return new Response(null,{status:502})
    return Response.json({result:12})
  })
  assert.deepEqual(await (await stagingRead(host,opts)).json(),{result:12})
  assert.equal(reads,3)
})
test('wallet, issuer, other endpoints and state-changing calls cannot enter the retry path',async t=>{
  const m=t.mock.method(globalThis,'fetch',()=>assert.fail('Unsafe read'))
  for(const [url,opts] of [[host,rpc('psy_submit_transaction')],[host,rpc('psy_signChallenge')],
    [host+'.example',rpc('psy_get_latest_checkpoint_id')],[service+'events',rpc('psy_get_latest_checkpoint_id')],
    [service+'verify',{}],[service+'events',{method:'PUT'}],[service+'../wallet',{}]]){
    await assert.rejects(stagingRead(url,{signal:AbortSignal.timeout(5000),...opts}))
  }
  assert.equal(m.mock.callCount(),0)
})
test('limit retries and respect cancellation, throttling and application errors',async t=>{
  const controller=new AbortController(), init={signal:controller.signal},url=service+'events?limit=1'
  let n=0
  const m=t.mock.method(globalThis,'fetch',async ()=>{
    if(++n<=3)throw new TypeError('offline')
    return n===4?new Response(null,{status:429}):Response.json({error:'invalid'})
  })
  await assert.rejects(stagingRead(url,init),/offline/)
  assert.equal(n,3)
  assert.equal((await stagingRead(url,init)).status,429)
  assert.deepEqual(await (await stagingRead(url,init)).json(),{error:'invalid'})
  controller.abort()
  await assert.rejects(stagingRead(url,init),{name:'AbortError'})
  assert.equal(m.mock.callCount(),5)
})
