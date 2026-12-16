import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {moonScore,packMoon,settleMoon,checkMoon,hasPendingMoon,readMoon,MOON_CONTRACT_ID} from '../src/moon-chain.js'
const decisions=Array.from('LRLLRLRRLLRR')
const fakeHash='13'.repeat(32)
function provider(t) {
  const records=new Map()
  const chain={
    cp:781,slots:Array(8).fill(0),calls:[],uid:10000,selected:'demo',
    // This one-method contract has a 34-byte serialization header.
    code:[...readFileSync(new URL('../moon-contract/build/contract_code.bin',import.meta.url)).subarray(34)],
    update(){this.cp++;this.slots=[1,10856025,12,1500,1500,1,this.cp-2,1]},
    submit(){this.update();return {transaction_hash:fakeHash}}
  }
  const wallet={
    requestAccounts:async()=>['demo'],accounts:async()=>[chain.selected],
    request:async({method})=>method==='psy_getUserId'?chain.uid:
      {coordinator_configs:[{rpc_url:['https://coordinator-stg.psy-protocol.xyz']}]},
    async sendTransaction(address,req){chain.calls.push([address,req]);return chain.submit()}
  }
  globalThis.window={psy:wallet,localStorage:{getItem:k=>records.get(k)??null,setItem:(k,v)=>records.set(k,v),removeItem:k=>records.delete(k)}}
  t.after(()=>{delete globalThis.window})
  t.mock.method(globalThis,'fetch',async(url,{body})=>{
    let result
    const {method,params}=JSON.parse(body)
    if(method==='psy_get_latest_checkpoint_id')result=chain.cp
    else if(method==='psy_check_user_id_in_realm')result=url.includes('realm0-')
    else if(method==='psy_get_user_contract_state_tree_leaf_hash'){
      assert.equal(params[2],MOON_CONTRACT_ID)
      const start=4*params[3]
      result=chain.slots.slice(start,start+4).reverse().map(n=>n.toString(16).padStart(16,'0')).join('')
    }else if(method==='psy_get_contract_code_definition'){
      result={state_tree_height:3,functions:[{method_id:643843111,num_inputs:2,num_outputs:0,vm_type:1,code:chain.code}]}
    }else throw Error('unexpected RPC')
    return {ok:true,json:async()=>({result})}
  })
  return chain
}
test('Moon choices, timeouts, score bounds and forbidden lanes',()=>{
  assert.equal(packMoon(decisions),10856025)
  assert.equal(moonScore(10856025).points,1500)
  assert.equal(moonScore(packMoon(Array(12).fill('L'))).points,620)
  assert.deepEqual(moonScore(0),{points:0,catches:0,win:0,choices:Array(12).fill(null)})
  for(let i=0;i<12;i++)assert.throws(()=>moonScore(3*4**i))
  for(const word of [-1,2**24,1.5,NaN])assert.throws(()=>moonScore(word))
  for(const choices of [Array(12),[],[...decisions,null],Array(12).fill('X')])assert.throws(()=>packMoon(choices))
})
test('settle exactly one two-field call, then read and compare the full score',async t=>{
  const p=provider(t)
  const first=settleMoon(decisions)
  await assert.rejects(settleMoon(decisions),/pending/)
  const result=await first
  assert.deepEqual(p.calls,[['demo',{contract_id:BigInt(MOON_CONTRACT_ID),method_name:'settle_moon',inputs:[0n,10856025n]}]])
  assert.equal(result.points,1500)
  assert.equal(result.hash,fakeHash)
  assert.equal(hasPendingMoon(),false)
  p.slots[3]=1499
  await assert.rejects(readMoon(p.uid),/Inconsistent/)
})
test('decline clears the pending state and changed bytecode blocks any write',async t=>{
  const p=provider(t)
  p.submit=()=>{throw Object.assign(Error('declined'),{code:4001})}
  await assert.rejects(settleMoon(decisions),/Cancelled/)
  assert.equal(hasPendingMoon(),false)
  p.code[0]^=1
  await assert.rejects(settleMoon(decisions),/mismatch/)
  assert.equal(p.calls.length,1)
})
test('a saved pending call recovers by reading only, without the wallet',async t=>{
  const p=provider(t)
  const timer=globalThis.setTimeout
  t.mock.method(globalThis,'setTimeout',(f,ms,...args)=>timer(f,ms===2500?0:ms,...args))
  p.submit=()=>({hash:fakeHash})
  await assert.rejects(settleMoon(decisions),/pending/i)
  assert.ok(hasPendingMoon())
  delete window.psy
  await assert.rejects(settleMoon(decisions),/pending/)
  await assert.rejects(checkMoon(),/Not confirmed/)
  p.update()
  const result=await checkMoon()
  assert.equal(result.hash,fakeHash)
  assert.equal(result.points,1500)
  assert.equal(p.calls.length,1)
  assert.equal(hasPendingMoon(),false)
})
