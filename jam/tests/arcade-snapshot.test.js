import test from 'node:test'
import assert from 'node:assert/strict'
import {arcadeSnapshot} from '../src/chain.js'
import {registrationAt,verifiedKeys} from '../src/moon-scope.js'

const owner=524288,delegate=1048576

test('a late delegate gets its own deadline and must still verify against the original root',async t=>{
  const signals=[]
  let roots=0
  t.mock.method(globalThis,'fetch',async(url,init)=>{
    const {method}=JSON.parse(init.body)
    if(method==='psy_get_checkpoint_global_state_roots')roots++
    if(method==='psy_get_public_key_for_user_id')signals.push(init.signal)
    // A malformed proof must never succeed, even after a prior rejection.
    return Response.json({jsonrpc:'2.0',id:1,result:{}})
  })
  const verify=registrationAt(1020)
  await assert.rejects(verify(owner))
  await assert.rejects(verify(delegate))
  assert.equal(roots,1)
  assert.equal(signals.length,2)
  assert.notEqual(signals[0],signals[1])
  await assert.rejects(verifiedKeys(1020,[owner,owner]))
  assert.equal(roots,2)
  assert.equal(signals.length,3)
})

test('public Arcade records overlap routing but require both realms and a fresh head',async t=>{
  const calls=[]
  let head=1020,hosts=[false,true]
  const gate=Promise.withResolvers()
  t.mock.method(globalThis,'fetch',async(url,init)=>{
    const {method,params}=JSON.parse(init.body)
    const realm=Number(url.match(/realm([01])/u)?.[1])
    if(method==='psy_get_latest_checkpoint_id')return Response.json({result:head})
    if(method==='psy_check_user_id_in_realm'){
      if(params[0]===owner)return Response.json({result:realm===0})
      await gate.promise
      return Response.json({result:hosts[realm]})
    }
    assert.equal(method,'psy_get_user_contract_state_tree_leaf_hash')
    calls.push([realm,...params])
    return Response.json({result:'0'.repeat(64)})
  })
  const first=await arcadeSnapshot(1665,owner)
  head++
  const reading=first.records(delegate)
  assert.deepEqual(calls,[1,2,3,4].map(i=>[1,1020,delegate,1665,i]))
  gate.resolve()
  assert.equal((await reading).length,4)
  const next=await arcadeSnapshot(1665,owner)
  assert.equal(next.cp,1021)
  await next.grant()
  assert.deepEqual(calls.at(-1),[0,1021,owner,1665,0])
  for(hosts of [[true,false],[true,true],[false,false],['false',true]])
    await assert.rejects(next.records(delegate),/locate/)
  hosts=[false,true]
  head--
  await assert.rejects(next.records(delegate),/checkpoint/)
})
