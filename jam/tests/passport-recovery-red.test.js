// Synthetic wallet and checkpoint fixtures. No extension, RPC or chain writes.
import test from 'node:test'
import assert from 'node:assert/strict'
import {transact,walletAttempt} from '../src/chain.js'
import {FLIGHT_ID,NFT_ID,ISSUER_ID} from '../src/flight-config.js'
import {confirmedApproval,recoverApproval} from '../src/pilot-approval.js'
import {planFlight} from '../src/flight-chain.js'
import {twoToOne} from '../src/poseidon.js'

const pilot={uid:43,address:'fixture-pilot'}
const receipt='93'.repeat(32)
const snapshot={uid:pilot.uid,cid:FLIGHT_ID,cp:10000,round:3,mask:7,crew:2,trialCount:1,
  lastCp:9000,checkpoints:[100,4500,9000],minted:false,eligible:true}

function fixture(t) {
  const records=new Map(), listeners=new Map()
  const localStorage={getItem:k=>records.get(k)??null,setItem:(k,v)=>records.set(k,v),removeItem:k=>records.delete(k)}
  const mock={calls:[],listeners,latest:snapshot,send:()=>receipt}
  const psy={
    on:(name,fn)=>listeners.set(name,fn),
    removeListener:(name,fn)=>{if(listeners.get(name)===fn)listeners.delete(name)},
    accounts:async()=>[pilot.address],
    request:async({method})=>{
      if(method==='psy_getUserId')return pilot.uid
      if(method==='psy_getNetworkConfig')return {coordinator_configs:[{rpc_url:['https://coordinator-stg.psy-protocol.xyz']}]}
      throw Error('Unexpected wallet call')
    },
    sendTransaction:async(address,call)=>{mock.calls.push({address,call});return mock.send()}
  }
  const previous=Object.getOwnPropertyDescriptor(globalThis,'window')
  Object.defineProperty(globalThis,'window',{value:{psy,localStorage},configurable:true})
  t.after(()=>{if(previous)Object.defineProperty(globalThis,'window',previous);else delete globalThis.window})
  t.mock.method(globalThis,'fetch',async(url,options)=>{assert.ok(mock.fetch,'Unexpected request');return mock.fetch(url,options)})
  // Advance the polling deadline deterministically, retaining the real send path.
  let clock=0
  t.mock.method(Date,'now',()=>clock+=200000)
  mock.psy=psy
  mock.start=(send=transact,method='sync_pilot')=>{
    const claim=method==='claim_pilot'
    return send(claim?NFT_ID:FLIGHT_ID,pilot,method,claim?'season1-10100':'3',
      state=>state.minted||state.round>3?{confirmed:state}:
        {inputs:claim?[ISSUER_ID,10100]:[3,2,0,0,0,1,0],check:()=>null},
      undefined,async()=>mock.latest)
  }
  return mock
}

test('a returned timeout without a hash survives reload and cannot trigger two sync sends',async t=>{
  const mock=fixture(t)
  mock.send=()=>({success:false,message:'Connection timeout after submission'})
  await assert.rejects(mock.start(),{pending:true})
  const reloaded=await import('../src/chain.js?passport-recovery-sync')
  assert.deepEqual(reloaded.walletAttempt(FLIGHT_ID,pilot.uid,'sync_pilot','3'),{hash:null})
  await assert.rejects(mock.start(reloaded.transact),{pending:true})
  assert.equal(mock.calls.length,1)
})

test('a disconnect during preflight invalidates the cached wallet address and removes listeners',async t=>{
  const mock=fixture(t)
  mock.psy.accounts=async()=>{
    mock.listeners.get('disconnect')?.()
    return [pilot.address]
  }
  await assert.rejects(mock.start(),/changed|reconnect|disconnect/i)
  assert.equal(mock.calls.length,0)
  assert.equal(mock.listeners.size,0)
})

test('a transient account switch blocks the write even when the original address returns',async t=>{
  const mock=fixture(t)
  mock.psy.accounts=async()=>{
    mock.listeners.get('accountsChanged')?.(['other'])
    mock.listeners.get('accountsChanged')?.([pilot.address])
    return [pilot.address]
  }
  await assert.rejects(mock.start(),/changed/i)
  assert.equal(mock.calls.length,0)
  assert.equal(mock.listeners.size,0)
})

test('a late claim hash overrides a cancellation label and recovery needs no second wallet call',async t=>{
  const mock=fixture(t)
  mock.send=()=>{throw Object.assign(Error('User rejected'),{code:4001,txHash:'0x'+receipt})}
  await assert.rejects(mock.start(transact,'claim_pilot'),{pending:true,hash:receipt})
  assert.equal(walletAttempt(NFT_ID,pilot.uid+1,'claim_pilot','season1-10100'),null)
  const reloaded=await import('../src/chain.js?passport-recovery-claim')
  delete window.psy
  await assert.rejects(mock.start(reloaded.transact,'claim_pilot'),{pending:true,hash:receipt})
  mock.latest={...snapshot,minted:true,cp:10007}
  const confirmed=await mock.start(reloaded.transact,'claim_pilot')
  assert.equal(confirmed.hash,receipt)
  assert.equal(confirmed.minted,true)
  assert.equal(mock.calls.length,1)
})

test('a pending sync retains its receipt when the read fails, even with the extension unavailable',async t=>{
  const mock=fixture(t)
  await assert.rejects(mock.start(),{pending:true,hash:receipt})
  delete window.psy
  const reloaded=await import('../src/chain.js?passport-recovery-outage')
  const retry=()=>reloaded.transact(FLIGHT_ID,pilot,'sync_pilot','3',
    ()=>assert.fail('No state was available for planning'),undefined,
    async()=>{throw Error('Temporary local read outage')})
  await assert.rejects(retry(),{pending:true,hash:receipt})
  assert.deepEqual(reloaded.walletAttempt(FLIGHT_ID,pilot.uid,'sync_pilot','3'),{hash:receipt})
  mock.latest={...snapshot,round:4,cp:10001}
  assert.equal((await mock.start(reloaded.transact)).hash,receipt)
  assert.equal(mock.calls.length,1)
})

test('a definitive declined result releases its own attempt without affecting another contract',async t=>{
  const mock=fixture(t)
  await assert.rejects(mock.start(transact,'claim_pilot'),{pending:true,hash:receipt})
  mock.send=()=>({success:false,code:4001,message:'User declined'})
  await assert.rejects(mock.start(),/declin|cancel|reject/i)
  assert.equal(walletAttempt(FLIGHT_ID,pilot.uid,'sync_pilot','3'),null)
  assert.deepEqual(walletAttempt(NFT_ID,pilot.uid,'claim_pilot','season1-10100'),{hash:receipt})
  assert.equal(mock.calls.length,2)
})

test('two overlapping sync clicks open one wallet request and explicit decline permits a fresh attempt',async t=>{
  const mock=fixture(t)
  const entered=Promise.withResolvers(), response=Promise.withResolvers()
  mock.send=()=>{entered.resolve();return response.promise}
  const first=mock.start()
  await entered.promise
  await assert.rejects(mock.start(),{pending:true})
  assert.equal(mock.calls.length,1)
  response.reject(Object.assign(Error('User rejected'),{code:4001}))
  await assert.rejects(first,/cancel/i)
  assert.equal(walletAttempt(FLIGHT_ID,pilot.uid,'sync_pilot','3'),null)
  mock.send=()=>receipt
  await assert.rejects(mock.start(),{pending:true,hash:receipt})
  assert.equal(mock.calls.length,2)
})

test('a late update from a different wallet, crew or activity slot cannot confirm the pending plan',()=>{
  const old={...snapshot,round:2,mask:3,trialCount:0,lastCp:4500,checkpoints:[100,4500,0],
    days:{available:true,slots:['2025-03-01','2025-03-02',null],latestDay:'2025-03-03'}}
  const plan=planFlight(old,2,null,[0,0,38294])
  const expected={...snapshot,trialCount:0}
  assert.equal(plan.check(old),null)
  for (const patch of [{uid:44},{crew:1},{checkpoints:[100,4500,8999]},{minted:true}])
    assert.throws(()=>plan.check({...expected,...patch}),/different/i)
  assert.equal(plan.check(expected),expected)
})

test('recovered approval is read-only and cannot be reused for changed checkpoints or an expired deadline',async t=>{
  const mock=fixture(t)
  delete window.psy
  const {uid,cp,crew,checkpoints}=snapshot
  const deadline=cp+100
  const grant={uid,cid:NFT_ID,issuer:ISSUER_ID,deadline}
  const words=twoToOne([NFT_ID,1,uid,deadline].map(BigInt),[crew,...checkpoints].map(BigInt))
  const event={contract_id:NFT_ID,user_id:ISSUER_ID,method_id:1940403150,checkpoint_id:cp-1,
    data:[1,uid,deadline,...words].map(n=>'0x'+n.toString(16))}
  let reads=0
  mock.fetch=(url,options)=>{
    if(!options.body)return Response.json({success:true,data:{events:[event]}})
    const {method,params,id}=JSON.parse(options.body)
    let result
    if(method==='psy_get_latest_checkpoint_id')result=cp
    else if(method==='psy_check_user_id_in_realm')result=url.includes('realm1-')
    else {
      assert.equal(method,'psy_get_user_contract_state_tree_leaf_hash')
      assert.deepEqual(params,[cp,ISSUER_ID,NFT_ID,3+uid])
      result=[...words].reverse().map(n=>n.toString(16).padStart(16,'0')).join('')
      reads++
    }
    return Response.json({jsonrpc:'2.0',id,result})
  }
  assert.deepEqual(await recoverApproval(snapshot),grant)
  assert.equal(await confirmedApproval({...snapshot,checkpoints:[100,4500,9001]},grant),false)
  assert.equal(await confirmedApproval({...snapshot,cp:deadline},grant),false)
  assert.equal(await confirmedApproval({...snapshot,minted:true},grant),false)
  assert.equal(reads,2)
  assert.equal(mock.calls.length,0)
})
