import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import {openArcadeGame,pendingKey} from '../src/arcade-session.js'
import {compileDelegated} from '../aster-sd/compiler.js'
import {encodeCircuit} from '../src/arcade-cbor.js'
import {calculateMerkleRoot,hashOutToHex,twoToOneHex} from '../src/poseidon.js'

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8')
const input=(name,deployment)=>({
  game:JSON.parse(read('examples/'+name+'/game.json')),html:read('examples/'+name+'/scene.html'),...deployment
})
const owner=524288
const moon=()=>input('moon-mirror',{cid:9001,deployCp:1000,fingerprint:'1'.repeat(64)})
const aster=()=>input('asters-return',JSON.parse(read('aster-sd/deployment.json')))
const perfect=10856025,exact=10856038
const zero='0'.repeat(64)
const storageKey=pendingKey(9001,owner)

// The RPC and extension are fakes. The release compiler, registration proof
// reader, score checks, pending guard and SDK requests are real.
async function fixture(t){
  const release=moon()
  const {artifact,methods}=await compileDelegated(release.game,release.html)
  const code={state_tree_height:4,functions:artifact.circuit_definitions.map(fn=>({
    method_id:fn.method_id,num_inputs:fn.circuit_inputs.length,num_outputs:0,vm_type:1,code:[...encodeCircuit(fn)]
  }))}
  const key={fingerprint:'1'.repeat(64),public_key_param:hashOutToHex([3n,4n,5n,6n]).slice(2)}
  const value=twoToOneHex(key.fingerprint,key.public_key_param).slice(2)
  const siblings=Array(32).fill(zero)
  const proof={index:2,value,siblings,root:calculateMerkleRoot(2,value,siblings).slice(2)}
  const responses={
    psy_get_latest_checkpoint_id:1020,
    psy_get_user_contract_state_tree_leaf_hash:zero,
    psy_get_contract_code_definition:code,
    psy_get_public_key_for_user_id:key,
    psy_get_user_registration_tree_merkle_proof:proof,
    psy_get_checkpoint_global_state_roots:{user_registration_tree_root:proof.root},
    psy_get_user_leaf_data:{user_id:owner,public_key:value},
  }
  const config={coordinator_configs:[{rpc_url:['https://coordinator-stg.psy-protocol.xyz']}]}
  const state={release,methods,code,selected:'pilot',requests:[],submissions:[],relay:true,ack:{
    background:'arcade-v2',accepted:true,owner,nonce:1
  }}
  const wallet={
    accounts:async()=>[state.selected],requestAccounts:async()=>[state.selected],
    async request({method,params}){
      if(method==='psy_getNetworkConfig')return config
      if(method==='psy_getUserId')return owner
      if(method==='psy_getWalletBuildInfo')return {capabilities:{
        sessions:'sd-key/1',arcadeSettlement:'arcade-v2',arcadeRelay:state.relay
      }}
      if(method==='psy_requestSession'){
        state.requests.push(params)
        return {background:'arcade-v2',sessionId:'single-ticket',expiresAt:Date.now()+900000}
      }
      if(method==='psy_executeSession'){
        state.submissions.push(params)
        if(state.failure)throw Error(state.failure)
        return state.ack
      }
      throw Error('Unexpected wallet call.')
    }
  }
  const store=new Map()
  const localStorage={
    getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)
  }
  const fetch=async(url,init)=>{
    const {method}=JSON.parse(init.body)
    const result=method==='psy_check_user_id_in_realm'?url.includes('realm0'):responses[method]
    assert.notEqual(result,undefined)
    return Response.json({id:1,jsonrpc:'2.0',result})
  }
  for(const [name,value] of Object.entries({window:{psy:wallet},fetch,localStorage})){
    const original=Object.getOwnPropertyDescriptor(globalThis,name)
    Object.defineProperty(globalThis,name,{value,configurable:true})
    t.after(()=>original?Object.defineProperty(globalThis,name,original):delete globalThis[name])
  }
  return {...state,client:await openArcadeGame(release),state}
}

test('Aster pins the original release and Moon Mirror uses an isolated 24-bit game',async()=>{
  const a=await openArcadeGame(aster())
  assert.equal(a.artifactHash,JSON.parse(read('aster-sd/plan.json')).artifactSha256)
  assert.equal(a.score(38245),30)
  assert.throws(()=>a.score(exact))
  const m=await openArcadeGame(moon())
  assert.equal(m.score(perfect),12)
  assert.equal(m.score(exact),9)
  for(const input of [38245,0,perfect-1,10856102,perfect+2**24,String(exact)])assert.throws(()=>m.score(input))
  for(const invalid of [{network:'Mainnet'},{cid:0},{deployCp:1.5},{fingerprint:zero},{html:''}])
    await assert.rejects(openArcadeGame({...moon(),...invalid}))
})

test('the SDK recompiles and checks the exact Staging code before asking for approval',async t=>{
  const {client,code,requests}=await fixture(t)
  code.functions[2].code[0]^=1
  await assert.rejects(client.authorize(),/does not match/)
  assert.equal(requests.length,0)
})

test('the wallet gets a frozen release snapshot and two winning replays exactly once',async t=>{
  const {client,release,requests,methods,submissions}=await fixture(t)
  release.game.title='Changed'
  const session=await client.authorize()
  assert.equal(session.owner,owner)
  assert.equal(session.transport,'relay')
  const [address,p]=requests[0]
  assert.equal(address,'pilot')
  assert.deepEqual(p,{
    contractId:9001,expectedNonce:0,method:'settle_moon_pass',methodId:3969826962,methodHash:methods[2].hash,
    inputMax:[16777215,16777215],ttlSeconds:900,background:'arcade-v2',transport:'relay',
    release:{game:moon().game,html:moon().html,deployCp:1000,fingerprint:moon().fingerprint}
  })
  await assert.rejects(session.settle(perfect,10856102))
  assert.equal(submissions.length,0)
  const results=await Promise.allSettled([session.settle(perfect,exact),session.settle(perfect,exact)])
  assert.equal(results[1].status,'rejected')
  assert.deepEqual(results[0].value,{accepted:true,owner,nonce:1,transport:'relay',safeToCloseTab:true})
  assert.deepEqual(submissions,[['single-ticket',[perfect,exact]]])
  assert.ok(!localStorage.getItem(storageKey).includes('single-ticket'))
  await assert.rejects(client.authorize(),/Do not submit/)
  assert.equal(requests.length,1)
})

test('wallet-only consent remains local and account switching stops a handoff',async t=>{
  const {client,submissions,state}=await fixture(t)
  state.relay=false
  const session=await client.authorize()
  assert.equal(session.transport,'wallet')
  state.selected='another account'
  await assert.rejects(session.settle(perfect,exact),/changed/)
  assert.equal(submissions.length,0)
})

test('a mismatched acknowledgement or lost response blocks another submission',async t=>{
  const {client,submissions,state}=await fixture(t)
  state.ack.owner=1
  let session=await client.authorize()
  await assert.rejects(session.settle(perfect,exact),/Do not submit/)
  assert.ok(localStorage.getItem(storageKey))
  await assert.rejects(session.settle(perfect,exact))
  assert.equal(submissions.length,1)
  localStorage.removeItem(storageKey)
  state.failure='Connection lost'
  session=await client.authorize()
  await assert.rejects(session.settle(perfect,exact),/Do not submit/)
  assert.ok(localStorage.getItem(storageKey))
  await assert.rejects(client.authorize(),/Do not submit/)
})

test('reject titles that cannot be displayed in the wallet before deployment',async()=>{
  const {game,html}=moon()
  for(const ch of ['\u061c','\u200e','\u200f','\u2028','\u2029']){
    await assert.rejects(compileDelegated({...game,title:'Moon'+ch+'Mirror'},html),/Unsupported wallet title/)
  }
})

test('the play cutoff precedes settlement expiry and never stores a late handoff',async t=>{
  const {client,submissions}=await fixture(t)
  const session=await client.authorize()
  assert.equal(session.playUntil,session.expiresAt-360_000)
  t.mock.method(Date,'now',()=>session.playUntil)
  await assert.rejects(session.settle(perfect,exact),/expired/)
  assert.equal(localStorage.getItem(storageKey),null)
  assert.equal(submissions.length,0)
})
