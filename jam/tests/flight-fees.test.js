import test from 'node:test'
import assert from 'node:assert/strict'
import {readFlightBalance,formatTestPsy,flightFeeFloor,faucetUrl} from '../src/flight-fees.js'

const cp = 471400
const coordinator = 'https://coordinator-stg.psy-protocol.xyz'
const realms = [0,1].map(i=>'https://realm'+i+'-stg.psy-protocol.xyz')
const leaf = n=>'000000000000000100000000000000020000000000000003'+n.toString(16).padStart(16,'0')

function network(t) {
  const mock={reads:[],latest:cp+5,membership:[true,false],leaf:leaf(1999944000n)}
  t.mock.method(globalThis,'fetch',async (url,options)=>{
    const {id,jsonrpc,method,params}=JSON.parse(options.body)
    mock.reads.push([url,method,params])
    assert.equal(jsonrpc,'2.0')
    assert.equal(options.method,'POST')
    assert.equal(options.credentials,'omit')
    assert.equal(options.redirect,'error')
    assert.equal(options.cache,'no-store')
    assert.ok(options.signal instanceof AbortSignal)
    let result
    if(method==='psy_get_latest_checkpoint_id') result=mock.latest
    else if(method==='psy_check_user_id_in_realm') result=mock.membership[realms.indexOf(url)]
    else if(method==='psy_get_user_contract_state_tree_leaf_hash') result=mock.leaf
    else assert.fail('Unexpected RPC '+method)
    const reply={id,jsonrpc,result}
    if (mock.reply) return mock.reply(reply)
    return Response.json(reply)
  })
  return mock
}

test('Staging faucet contains no player data and the base fee excludes variable slot charges',()=>{
  assert.equal(faucetUrl,'https://app-stg.psy-protocol.xyz/wallet/start')
  assert.equal(flightFeeFloor,1000000000n)
  for(const [units,want] of [[0n,'0'],[1n,'0.000000001'],[1000000n,'0.001'],
    [1000000000n,'1'],[1000004000n,'1.000004'],[1999944000n,'1.999944'],
    [18446744069414584320n,'18446744069.41458432']])
    assert.equal(formatTestPsy(units),want)
  for(const bad of [0,-1n,null,undefined,'123']) assert.throws(()=>formatTestPsy(bad))
})

test('only contract zero at the specified confirmed checkpoint is counted in either realm',async t=>{
  const mock=network(t)
  for(const [uid,realm,amount] of [[994800,0,1999944000n],[1567656,1,0n],[2097151,1,0xffffffff00000000n]]){
    mock.membership=realms.map((_,i)=>i===realm)
    mock.reads.length=0
    mock.leaf=leaf(amount)
    assert.equal(await readFlightBalance(uid,cp),amount)
    assert.deepEqual(mock.reads,[
      [coordinator,'psy_get_latest_checkpoint_id',[]],
      ...realms.map(host=>[host,'psy_check_user_id_in_realm',[uid]]),
      [realms[realm],'psy_get_user_contract_state_tree_leaf_hash',[cp,uid,0,0]]
    ])
  }
})

test('invalid arguments, ambiguous membership and future checkpoints cannot produce a balance',async t=>{
  const mock=network(t)
  for(const bad of [NaN,1.5,0,-1,null,undefined,'4',true,2**32]){
    await assert.rejects(readFlightBalance(bad,cp))
    await assert.rejects(readFlightBalance(42,bad))
  }
  await assert.rejects(readFlightBalance(2**21,cp))
  assert.deepEqual(mock.reads,[])
  await assert.rejects(readFlightBalance(42,mock.latest+1))
  for(const pair of [[false,false],[true,true],[false,1],['true',true]]){
    mock.membership=pair
    await assert.rejects(readFlightBalance(42,cp),/unavailable/)
  }
  assert.ok(mock.reads.every(([,method])=>!method.includes('leaf')))
})

test('failed reads, malformed replies and noncanonical leaf words never look like zero funds',async t=>{
  const mock=network(t)
  for(const bad of [null,0,'','0'.repeat(63),'a'.repeat(65),'z'.repeat(64),
    leaf(0xffffffff00000001n),'f'.repeat(16)+'0'.repeat(48),[leaf(0n)]]){
    mock.leaf=bad
    await assert.rejects(readFlightBalance(42,cp),/unavailable/)
  }
  mock.leaf=leaf(0n)
  for(const reply of [r=>Response.json({...r,id:8}),r=>Response.json({...r,jsonrpc:'1.0'}),
    r=>Response.json({...r,error:{code:1}}),()=>new Response('offline',{status:503}),
    ()=>new Response('invalid json'),()=>{throw Error('unreachable')}]){
    mock.reply=reply
    await assert.rejects(readFlightBalance(42,cp),/unavailable/)
  }
})
