import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import {openArcadeGame,pendingKey,hostedAvailable,validHandoff,validHostedGrant,hostedGrantKey,hostedRenewalBlocked,rememberHostedGrant,canClearHostedSettlement} from '../src/arcade-session.js'
import {compileDelegated} from '../aster-sd/compiler.js'
import {reservePendingIntent,requireActivePilot} from '../src/arcade-session.js'
import {execute,end,sendWinsOnce,prepareAuthorization,offersHosted,hostedAdmissionNotice} from '../src/aster-wallet.js'
import {exclusive} from '../src/chain.js'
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
async function fixture(t,cid=9001){
  const release=cid===1670?input('moon-mirror',JSON.parse(read('moon-sd/deployment.json'))):{...moon(),cid}
  const {artifact,methods}=await compileDelegated(release.game,release.html)
  const code={state_tree_height:4,functions:artifact.circuit_definitions.map(fn=>({
    method_id:fn.method_id,num_inputs:fn.circuit_inputs.length,num_outputs:0,vm_type:1,code:[...encodeCircuit(fn)]
  }))}
  const keys={},proofs={},values={}
  for(const [uid,index] of [[owner,2],[1048576,1]]){
    const key=keys[uid]={fingerprint:release.fingerprint,public_key_param:hashOutToHex([BigInt(uid),4n,5n,6n]).slice(2)}
    const value=values[uid]=twoToOneHex(key.fingerprint,key.public_key_param).slice(2)
    proofs[index]={index,value,siblings:Array(32).fill(zero)}
  }
  for(const [index,other] of [[1,2],[2,1]]){
    const proof=proofs[index],sibling=proofs[other]
    proof.siblings[1]=calculateMerkleRoot(other,sibling.value,[zero]).slice(2)
    proof.root=calculateMerkleRoot(index,proof.value,proof.siblings).slice(2)
  }
  assert.equal(proofs[1].root,proofs[2].root)
  const responses={
    psy_get_latest_checkpoint_id:release.deployCp+20,
    psy_get_user_contract_state_tree_leaf_hash:zero,
    psy_get_contract_code_definition:code,
    psy_get_checkpoint_global_state_roots:{user_registration_tree_root:proofs[2].root},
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
        sessions:'sd-key/1',arcadeSettlement:'arcade-v2',arcadeRelay:state.relay,arcadeHosted:state.hosted
      }}
      if(method==='psy_requestSession'){
        state.requests.push(params)
        if(state.grantError)throw Error(state.grantError)
        return {background:'arcade-v2',sessionId:'single-ticket',expiresAt:Date.now()+900000,
          ...(params[1].transport==='hosted'?{transport:'hosted',delegate:1048576,nonce:params[1].expectedNonce+1}:{}),
          ...state.grantOverride}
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
    const {method,params}=JSON.parse(init.body)
    const result=method==='psy_check_user_id_in_realm'?url.includes(Number(params[0])>=2**20?'realm1':'realm0'):
      method==='psy_get_latest_checkpoint_id'&&state.cp!==undefined?state.cp:
      method==='psy_get_user_leaf_data'?{user_id:params[1],public_key:values[params[1]]}:
      method==='psy_get_public_key_for_user_id'?keys[params[0]]:
      method==='psy_get_user_registration_tree_merkle_proof'?proofs[params[1]]:
      method==='psy_get_user_contract_state_tree_leaf_hash'&&params[1]===owner&&params[3]===0&&state.grant?
        hashOutToHex(state.grant.map(BigInt)).slice(2):responses[method]
    assert.notEqual(result,undefined)
    return Response.json({id:1,jsonrpc:'2.0',result})
  }
  for(const [name,value] of Object.entries({window:{psy:wallet},fetch,localStorage})){
    const original=Object.getOwnPropertyDescriptor(globalThis,name)
    Object.defineProperty(globalThis,name,{value,configurable:true})
    t.after(()=>original?Object.defineProperty(globalThis,name,original):delete globalThis[name])
  }
  return {...state,wallet,client:await openArcadeGame(release),state}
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

const hostedCaps={sessions:'sd-key/1',arcadeSettlement:'arcade-v2',arcadeHosted:'arcade-hosted/1',arcadeRelay:true}
const saved={accepted:true,background:'arcade-v2',transport:'hosted',owner,nonce:1,jobId:'ba'.repeat(32),durable:true}

test('hosted capability is opt-in and limited to supported Staging games',async t=>{
  for(const cid of [1665,1670])assert.equal(hostedAvailable(cid,hostedCaps),true)
  for(const cid of [0,'1665',9001])assert.equal(hostedAvailable(cid,hostedCaps),false)
  for(const key of ['sessions','arcadeSettlement','arcadeHosted']){
    assert.equal(hostedAvailable(1665,{...hostedCaps,[key]:true}),false)
  }
  const {state,client}=await fixture(t)
  state.hosted=hostedCaps.arcadeHosted
  assert.equal((await client.authorize()).transport,'relay')
})

test('hosted takes priority over pairing, starts a fresh clock and quits only after durable acceptance',async t=>{
  const {state,client,requests,submissions}=await fixture(t,1670)
  state.hosted=hostedCaps.arcadeHosted
  state.ack=saved
  const session=await client.authorize()
  assert.equal(session.transport,'hosted')
  assert.equal(requests[0][1].transport,'hosted')
  assert.equal(session.playUntil,session.expiresAt)
  const key=pendingKey(1670,owner)
  assert.equal(localStorage.getItem(key),null)
  t.mock.method(Date,'now',()=>session.playUntil-30000)
  assert.deepEqual(await session.settle(perfect,exact),{...saved,safeToCloseTab:true,safeToQuitChrome:true})
  assert.deepEqual(submissions,[['single-ticket',[perfect,exact]]])
  const marker=JSON.parse(localStorage.getItem(key))
  assert.equal(marker.transport,'hosted')
  assert.equal(marker.action,'settle')
  assert.equal(marker.jobId,undefined)
  assert.equal(marker.durable,undefined)
  await assert.rejects(client.authorize(),/Do not submit/)
  assert.equal(requests.length,1)
})

test('a legacy SD Key opt-in applies only to an existing grant',async t=>{
  const {state,client,wallet,requests}=await fixture(t,1670)
  state.hosted=hostedCaps.arcadeHosted
  await assert.rejects(client.authorize({usePreviousWallet:true}),/existing grant/)
  assert.equal(requests.length,0)
  state.grant=[1,1048576,0,state.release.deployCp+10] // previous revoked grant, verified before renewal
  const prepare=choice=>client.prepare(wallet,'pilot',owner,1,hostedCaps,choice)
  assert.equal((await prepare()).transport,'hosted')
  const local=await prepare(true)
  assert.equal(local.transport,'wallet')
  await local.request()
  assert.equal(requests[0][1].transport,'wallet')
  await assert.rejects(local.request())
  assert.equal(requests.length,1)
})

test('unknown grant outcomes retain the guard and do not fall back to another transport',async t=>{
  const {state,client,requests}=await fixture(t,1670)
  state.hosted=hostedCaps.arcadeHosted
  const key=pendingKey(1670,owner)
  state.grantError='User rejected'
  await assert.rejects(client.authorize(),/User rejected/)
  assert.equal(localStorage.getItem(key),null)
  for(const override of [null,{delegate:owner},{nonce:2},{transport:'relay'},{expiresAt:0}]){
    state.grantError=override?null:'Connection lost'
    state.grantOverride=override
    const n=requests.length
    await assert.rejects(client.authorize(),/Do not submit/)
    assert.deepEqual(JSON.parse(localStorage.getItem(key)),
      {action:'grant',nonce:0,transport:'hosted',background:'arcade-v2'})
    await assert.rejects(client.authorize(),/Do not submit/)
    assert.equal(requests.length,n+1)
    assert.equal(requests[n][1].transport,'hosted')
    localStorage.removeItem(key)
  }
  const grant={background:'arcade-v2',transport:'hosted',delegate:1048576,nonce:2}
  assert.equal(validHostedGrant(grant,owner,2,1048576),true)
  assert.equal(validHostedGrant(grant,owner,2,1048575),false)
})

test('only the exact job acknowledgement permits quitting, with no automatic retries on ambiguity',async t=>{
  const valid=value=>validHandoff(value,'arcade-v2','hosted',owner,1)
  assert.equal(valid(saved),true)
  for(const key of Object.keys(saved)){
    const copy={...saved}
    delete copy[key]
    assert.equal(valid(copy),false)
  }
  for(const mismatch of [{durable:1},{nonce:2},{owner:1},{background:'aster-v1'},{transport:'wallet'},
    {accepted:false},{jobId:zero},{jobId:'xyz'},{jobId:'abc'.repeat(21)},{jobId:'x'.repeat(64)},{error:'failed'}])
    assert.equal(valid({...saved,...mismatch}),false)
  for(const transport of ['wallet','relay'])assert.equal(validHandoff(saved,'arcade-v2',transport,owner,1),false)
  const {state,client,requests,submissions}=await fixture(t,1670)
  state.hosted=hostedCaps.arcadeHosted
  const session=await client.authorize()
  await assert.rejects(session.settle(perfect,exact),/Do not submit/)
  await assert.rejects(session.settle(perfect,exact))
  await assert.rejects(client.authorize(),/Do not submit/)
  assert.equal(requests.length,1)
  assert.equal(submissions.length,1)
  assert.equal(JSON.parse(localStorage.getItem(pendingKey(1670,owner))).action,'settle')
})


test('paid hosted grant survives refresh and stale checkpoints; no second wallet approval before verified chain expiry',async t=>{
  const {client,state,requests}=await fixture(t,1670)
  state.hosted=hostedCaps.arcadeHosted
  await client.authorize()
  const key=hostedGrantKey(1670,owner)
  assert.deepEqual(JSON.parse(localStorage.getItem(key)),{nonce:1,delegate:1048576,minCp:state.release.deployCp+20})
  // Stale head still shows zero nonce after the wallet has confirmed payment.
  await assert.rejects(client.authorize(),/paid grant may still be active/)
  state.grant=[1,1048576,state.release.deployCp+370,state.release.deployCp+10]
  await assert.rejects(client.authorize(),/paid grant may still be active/)
  // Selecting legacy transport or changing capability does not bypass the guard.
  await assert.rejects(client.authorize({usePreviousWallet:true}),/paid grant may still be active/)
  state.hosted=undefined
  await assert.rejects(client.authorize(),/paid grant may still be active/)
  state.hosted=hostedCaps.arcadeHosted
  state.cp=state.release.deployCp+370
  await assert.rejects(client.authorize(),/paid grant may still be active/)
  assert.equal(requests.length,1)
  state.cp=state.release.deployCp+371
  await client.authorize()
  assert.equal(requests.length,2)
  assert.equal(requests[1][1].expectedNonce,1)
  assert.deepEqual(JSON.parse(localStorage.getItem(key)),{nonce:2,delegate:1048576,minCp:state.release.deployCp+371})
})

test('invalid or conflicting hosted recovery markers fail closed; records do not leak handles',async t=>{
  const {client,state,requests}=await fixture(t,1670)
  state.hosted=hostedCaps.arcadeHosted
  const key=hostedGrantKey(1670,owner)
  localStorage.setItem(key,'{"nonce":1,"delegate":1048576,"sessionId":"untrusted"}')
  await assert.rejects(client.authorize(),/Do not submit/)
  assert.equal(requests.length,0)
  localStorage.removeItem(key)
  rememberHostedGrant(1670,owner,2,1048576)
  assert.throws(()=>rememberHostedGrant(1670,owner,1,1048576),/Do not submit/)
  assert.throws(()=>rememberHostedGrant(1670,owner,2,1048577),/Do not submit/)
  assert.equal(hostedRenewalBlocked(1670,owner,{nonce:2,delegate:1048577,deadline:0,cp:1400,active:false}),true)
  assert.equal(hostedRenewalBlocked(1670,owner,{nonce:2,delegate:1048576,deadline:0,cp:1400,active:false}),false)
  assert.equal(hostedRenewalBlocked(1670,owner,{nonce:2,delegate:1048576,deadline:0,cp:1400}),true)
})


test('a forged Cid with valid-looking Staging code and wallet capability is not an operator-reviewed hosted release',async t=>{
  const {client,state,requests}=await fixture(t,1670)
  state.hosted=hostedCaps.arcadeHosted
  const forged=await openArcadeGame({...state.release,deployCp:state.release.deployCp-1})
  await assert.rejects(forged.authorize(),/does not match the reviewed deployment/)
  assert.equal(requests.length,0)
  assert.ok(client)
})


test('recovery of a hosted settlement is read-only and unlocks only the exact ended grant',async t=>{
  const {client,state,requests,submissions}=await fixture(t,1670)
  state.hosted=hostedCaps.arcadeHosted
  state.ack=saved
  const session=await client.authorize()
  await session.settle(perfect,exact)
  const key=pendingKey(1670,owner)
  assert.ok(localStorage.getItem(key))
  assert.equal((await client.reconcilePending(owner)).pending,true)
  state.grant=[1,1048576,state.release.deployCp+370,state.release.deployCp+10]
  assert.equal((await client.reconcilePending(owner)).pending,true)
  state.cp=state.release.deployCp+370
  assert.equal((await client.reconcilePending(owner)).pending,true)
  state.cp=state.release.deployCp+371
  const result=await client.reconcilePending(owner)
  assert.equal(result.cleared,true)
  assert.equal(result.state.claimed,false)
  assert.equal(localStorage.getItem(key),null)
  assert.equal(requests.length,1)
  assert.equal(submissions.length,1)
  // Only a separate new call explicitly asks the wallet to authorize again.
  await client.authorize()
  assert.equal(requests.length,2)
})

test('recovery rejects service-only or stale state and legacy markers missing checkpoint',async t=>{
  const {state}=await fixture(t,1670)
  const marker={action:'settle',transport:'hosted',background:'arcade-v2',nonce:1,runs:[perfect,exact]}
  const result={cid:1670,owner,policyMatched:true,cp:state.release.deployCp+371,nonce:1,delegate:1048576,deadline:state.release.deployCp+370,claimed:false,active:false}
  rememberHostedGrant(1670,owner,1,1048576)
  assert.equal(canClearHostedSettlement(1670,owner,result,marker),false)
  rememberHostedGrant(1670,owner,1,1048576,state.release.deployCp+20)
  assert.equal(canClearHostedSettlement(1670,owner,result,marker),true)
  for(const patch of [{policyMatched:false},{nonce:2},{delegate:1048577},{owner:owner+1},{cid:1665},{cp:state.release.deployCp+5},{active:true},{claimed:true},{deadline:result.cp}]){
    assert.equal(canClearHostedSettlement(1670,owner,{...result,...patch},marker),false)
  }
  assert.equal(canClearHostedSettlement(1670,owner,{phase:'confirmed'},marker),false)
})

test('predispatch: reconnect original account and complete an already paid hosted session',async t=>{
  const {state,client,submissions,requests}=await fixture(t,1670)
  state.hosted=hostedCaps.arcadeHosted
  state.ack=saved
  const session=await client.authorize()
  assert.equal(session.transport,'hosted')
  state.selected='another account'
  await assert.rejects(session.settle(perfect,exact),/changed/)
  assert.equal(submissions.length,0)
  state.selected='pilot'
  assert.equal((await session.settle(perfect,exact)).accepted,true)
  await assert.rejects(session.settle(perfect,exact),/used/)
  assert.equal(requests.length,1)
  assert.equal(submissions.length,1)
})

test('predispatch: refuse a non-persisted settlement marker, retry the same session after storage recovers',async t=>{
  const {client,submissions,requests}=await fixture(t)
  const session=await client.authorize()
  const dropped=t.mock.method(localStorage,'setItem',()=>{})
  await assert.rejects(session.settle(perfect,exact),/Do not submit/)
  assert.equal(submissions.length,0)
  dropped.mock.restore()
  assert.equal((await session.settle(perfect,exact)).accepted,true)
  assert.equal(submissions.length,1)
  assert.equal(requests.length,1)
})

test('predispatch: do not request a paid hosted grant without a persisted reservation',async t=>{
  const {state,client,requests}=await fixture(t,1670)
  state.hosted=hostedCaps.arcadeHosted
  t.mock.method(localStorage,'setItem',()=>{})
  await assert.rejects(client.authorize(),/Do not submit/)
  assert.equal(requests.length,0)
})

test('predispatch: an occupied Web Lock does not retire this unsubmitted session',async t=>{
  const {client,submissions}=await fixture(t)
  const session=await client.authorize()
  const original=Object.getOwnPropertyDescriptor(globalThis,'navigator')
  let busy=true
  Object.defineProperty(globalThis,'navigator',{configurable:true,value:{
    locks:{request:async(key,options,callback)=>callback(busy?null:{name:key})}
  }})
  t.after(()=>original?Object.defineProperty(globalThis,'navigator',original):delete globalThis.navigator)
  await assert.rejects(session.settle(perfect,exact),/Another tab/)
  assert.equal(submissions.length,0)
  busy=false
  assert.equal((await session.settle(perfect,exact)).accepted,true)
  assert.equal(submissions.length,1)
})

test('predispatch: a replaced provider during identity check cannot receive a settlement',async t=>{
  const {wallet,client,submissions}=await fixture(t)
  const session=await client.authorize()
  const readAccounts=wallet.accounts
  const replacement=t.mock.method(wallet,'accounts',async()=>{
    window.psy={request:wallet.request}
    return readAccounts()
  })
  await assert.rejects(session.settle(perfect,exact),/Reconnect/)
  assert.equal(submissions.length,0)
  replacement.mock.restore()
  window.psy=wallet
  assert.equal((await session.settle(perfect,exact)).accepted,true)
  assert.equal(submissions.length,1)
})

test('host low-level: hosted preparation cannot request a grant without its exact durable intent',async t=>{
  const {wallet,client,requests,state}=await fixture(t,1670)
  state.hosted=hostedCaps.arcadeHosted
  const key=pendingKey(1670,owner)
  const prepare=()=>client.prepare(wallet,'pilot',owner,0,hostedCaps)
  const intent={action:'grant',nonce:0,background:'arcade-v2',transport:'hosted'}
  await assert.rejects((await prepare()).request(),/Do not submit/)
  assert.equal(requests.length,0)
  localStorage.setItem(key,JSON.stringify({...intent,nonce:1}))
  await assert.rejects((await prepare()).request(),/Do not submit/)
  assert.equal(requests.length,0)
  localStorage.setItem(key,JSON.stringify(intent))
  const approved=await prepare()
  assert.equal((await approved.request()).transport,'hosted')
  await assert.rejects(approved.request())
  assert.equal(requests.length,1)
})

test('host low-level: changing account after prepare cannot reach the wallet grant request',async t=>{
  const {wallet,client,requests,state}=await fixture(t,1670)
  state.hosted=hostedCaps.arcadeHosted
  const prompt=await client.prepare(wallet,'pilot',owner,0,hostedCaps)
  localStorage.setItem(pendingKey(1670,owner),JSON.stringify({action:'grant',nonce:0,background:'arcade-v2',transport:'hosted'}))
  state.selected='another account'
  await assert.rejects(prompt.request(),/Session blocked/)
  assert.equal(requests.length,0)
})

test('host low-level: account switch during the long prepare read is a safe refusal from high-level authorize',async t=>{
  const {client,requests,state}=await fixture(t,1670)
  state.hosted=hostedCaps.arcadeHosted
  const realFetch=fetch
  let reads=0
  t.mock.method(globalThis,'fetch',async(url,init)=>{
    const {method}=JSON.parse(init.body)
    if(method==='psy_get_latest_checkpoint_id'&&++reads===2)state.selected='another account'
    return realFetch(url,init)
  })
  const key=pendingKey(1670,owner)
  await assert.rejects(client.authorize(),/Session blocked/)
  assert.equal(requests.length,0)
  assert.equal(localStorage.getItem(key),null)
})

test('host callbacks: temporary lock/identity/storage failures preserve two wins, lost wallet reply remains one-shot',async t=>{
  const {wallet,client,submissions,state}=await fixture(t)
  const consent=await client.authorize()
  const session={runs:[perfect,exact],nonce:consent.nonce,sessionId:'single-ticket'}
  let storage=t.mock.method(localStorage,'setItem',()=>{})
  const work=mark=>exclusive(storageKey,async()=>{
    await requireActivePilot(wallet,'pilot',owner)
    reservePendingIntent(storageKey,{action:'settle',nonce:session.nonce,background:'arcade-v2',transport:'relay',runs:session.runs})
    return execute(session.sessionId,owner,session.nonce,...session.runs,wallet,mark)
  })
  // A competing lock leaves the local two wins intact and makes no request.
  await exclusive(storageKey,async()=>{
    await assert.rejects(sendWinsOnce(session,work),/Another tab/)
  })
  state.selected='another account'
  await assert.rejects(sendWinsOnce(session,work),/same Psy Staging account/)
  state.selected='pilot'
  await assert.rejects(sendWinsOnce(session,work),/Do not submit/)
  assert.equal(session.dispatched,undefined)
  assert.equal(session.submitting,false)
  assert.deepEqual(session.runs,[perfect,exact])
  assert.equal(submissions.length,0)
  storage.mock.restore()
  // A marker already reserved by any other attempt must not be overwritten.
  localStorage.setItem(storageKey,'other-attempt')
  await assert.rejects(sendWinsOnce(session,work),/Do not submit/)
  assert.equal(localStorage.getItem(storageKey),'other-attempt')
  localStorage.removeItem(storageKey)
  state.failure='Connection lost'
  await assert.rejects(sendWinsOnce(session,work),/Connection lost/)
  assert.equal(session.dispatched,true)
  assert.equal(submissions.length,1)
  assert.equal(JSON.parse(localStorage.getItem(storageKey)).action,'settle')
  // Even marker loss does not let this in-memory handle submit again.
  localStorage.removeItem(storageKey)
  await sendWinsOnce(session,work)
  assert.equal(submissions.length,1)
})

test('host callbacks: single in-flight attempt and no wallet handle handed to replacement provider',async t=>{
  const {wallet,submissions}=await fixture(t)
  const session={runs:[perfect,exact],nonce:1,sessionId:'single-ticket'}
  let received=0
  window.psy={request:async()=>{received++;return {}}}
  await assert.rejects(sendWinsOnce(session,mark=>execute(session.sessionId,owner,1,...session.runs,wallet,mark)),/Reconnect/)
  assert.equal(received,0)
  assert.equal(session.dispatched,undefined)
  assert.throws(()=>end(session.sessionId,wallet),/Reconnect/)
  window.psy=wallet
  const send=mark=>execute(session.sessionId,owner,1,...session.runs,wallet,mark)
  const values=await Promise.all([sendWinsOnce(session,send),sendWinsOnce(session,send)])
  assert.equal(values[0].accepted,true)
  assert.equal(values[1],undefined)
  assert.equal(submissions.length,1)
})

test('host legacy: same-account verification before the one-shot request',async t=>{
  const {wallet,state,requests}=await fixture(t)
  const wrong=await prepareAuthorization('pilot',owner,9001,0,null,true)
  state.selected='another account'
  await assert.rejects(wrong.request(),/same Psy Staging account/)
  assert.equal(requests.length,0)
  state.selected='pilot'
  const correct=await prepareAuthorization('pilot',owner,9001,0,null,true)
  await correct.request()
  await assert.rejects(correct.request(),/already used/)
  assert.equal(requests.length,1)
  assert.equal(wallet,window.psy)
})

test('pinned admission: a known CID with the wrong checkpoint is also blocked on wallet or relay transport',async t=>{
  const {state,requests}=await fixture(t,1670)
  const forged=await openArcadeGame({...state.release,deployCp:state.release.deployCp-1})
  state.hosted=undefined
  state.relay=false
  await assert.rejects(forged.authorize(),/does not match the reviewed deployment/)
  assert.equal(requests.length,0)
  state.relay=true
  await assert.rejects(forged.authorize(),/does not match the reviewed deployment/)
  assert.equal(requests.length,0)
})

test('pinned admission: prepared legacy or unknown-version wallets cannot bypass a reviewed release mismatch',async t=>{
  const {wallet,state,requests}=await fixture(t,1670)
  const forged=await openArcadeGame({...state.release,deployCp:state.release.deployCp-1})
  const unrecognized={...hostedCaps,arcadeHosted:'arcade-hosted/2'}
  await assert.rejects(forged.prepare(wallet,'pilot',owner,0,unrecognized),/does not match the reviewed deployment/)
  assert.equal(requests.length,0)
})

test('pinned admission: current reviewed releases expose transport offer only, not enrollment status',async t=>{
  const {wallet,client,state,requests}=await fixture(t,1670)
  const a=await openArcadeGame(aster())
  const m=client
  assert.equal(a.reviewedRelease,'exact')
  assert.equal(m.reviewedRelease,'exact')
  assert.equal(Object.isFrozen(a),true)
  assert.equal(Object.isFrozen(m),true)
  const methods=[]
  let capabilities={...hostedCaps,admission:'approved',arcadeEnrollment:'psy-arcade-enrollment-scope/1'}
  t.mock.method(wallet,'request',async({method})=>{
    methods.push(method)
    assert.equal(method,'psy_getWalletBuildInfo')
    return {capabilities}
  })
  assert.equal(await offersHosted(wallet,a.cid,a),true)
  assert.equal(await offersHosted(wallet,m.cid,m),true)
  capabilities={sessions:'sd-key/1',arcadeSettlement:'arcade-v2',arcadeEnrollment:'psy-arcade-enrollment-scope/1',admission:'approved'}
  assert.equal(await offersHosted(wallet,m.cid,m),false)
  capabilities={...hostedCaps,arcadeHosted:'arcade-hosted/2',arcadeEnrollment:'psy-arcade-enrollment-scope/1'}
  assert.equal(await offersHosted(wallet,m.cid,m),false)
  // Use an already distributed, unlisted example; public SDK tests must not
  // depend on a local-only third-game candidate.
  const third=await openArcadeGame(input('lantern-reef',{cid:9002,deployCp:9000,fingerprint:'2'.repeat(64)}))
  assert.equal(third.reviewedRelease,'unlisted')
  assert.equal(await offersHosted(wallet,third.cid,third),false)
  assert.equal(await offersHosted(wallet,1665,third),false)
  assert.equal(methods.length,4)
  assert.match(hostedAdmissionNotice,/does not establish account admission/)
  assert.match(hostedAdmissionNotice,/extension options/)
  assert.equal(requests.length,0)
})

test('pinned admission: reviewed release variants cannot get hosted offer or legacy preparation',async t=>{
  const {wallet,state,client,requests}=await fixture(t,1670)
  state.hosted=hostedCaps.arcadeHosted
  for(const changes of [{deployCp:state.release.deployCp-1},{fingerprint:'5'.repeat(64)},{html:state.release.html+' '}]) {
    const wrong=await openArcadeGame({...state.release,...changes})
    assert.equal(wrong.reviewedRelease,'mismatch')
    assert.equal(await offersHosted(wallet,wrong.cid,wrong),false)
    await assert.rejects(prepareAuthorization('pilot',owner,wrong.cid,0,wrong,true),/does not match the reviewed deployment/)
    await assert.rejects(wrong.authorize({usePreviousWallet:true}),/does not match the reviewed deployment/)
  }
  assert.equal(requests.length,0)
  assert.equal(await offersHosted(wallet,client.cid,client),true)
})

test('pinned admission: legacy wrapper, unsupported game and local recovery cannot bypass a reviewed CID',async t=>{
  const {wallet,state,client,requests}=await fixture(t,1670)
  await assert.rejects(prepareAuthorization('pilot',owner,1670,0,null,true),/does not match the reviewed deployment/)
  await assert.rejects(prepareAuthorization('pilot',owner,1665,0,client,true),/deployment changed/)
  const impostor=await openArcadeGame(input('lantern-reef',{cid:1670,deployCp:state.release.deployCp,fingerprint:state.release.fingerprint}))
  assert.equal(impostor.reviewedRelease,'mismatch')
  assert.equal(await offersHosted(wallet,1670,impostor),false)
  await assert.rejects(impostor.authorize(),/does not match the reviewed deployment/)
  const wrong=await openArcadeGame({...state.release,deployCp:state.release.deployCp-1})
  const key=pendingKey(1670,owner)
  const raw=JSON.stringify({action:'settle',nonce:1,background:'arcade-v2',transport:'hosted',runs:[perfect,exact]})
  localStorage.setItem(key,raw)
  await assert.rejects(wrong.read(owner),/does not match the reviewed deployment/)
  await assert.rejects(wrong.reconcilePending(owner),/does not match the reviewed deployment/)
  assert.equal(localStorage.getItem(key),raw)
  assert.equal(requests.length,0)
})

test('receipt verification shares one compiled plan and checks each distinct checkpoint',async t=>{
  const {verifyRelease}=await import('../scripts/arcade-host.mjs')
  const {release,client,requests}=await fixture(t,1670)
  const snapshot=client.describeRelease()
  snapshot.plan.codeSha256.settle_moon_pass=zero
  snapshot.release.game.title='Tampered'
  const head=release.deployCp+20,read=globalThis.fetch
  let next=head,corrupt
  const history=[]
  t.mock.method(globalThis,'fetch',async(url,init)=>{
    const {method,params}=JSON.parse(init.body)
    if(method==='psy_get_latest_checkpoint_id'&&history.length===0){
      history.push('head')
      return Response.json({jsonrpc:'2.0',id:1,result:head})
    }
    if(method==='psy_get_latest_checkpoint_id')
      return Response.json({jsonrpc:'2.0',id:1,result:next})
    if(method==='psy_get_contract_code_definition'){
      history.push(params[0])
      if(params[0]===corrupt)return Response.json({jsonrpc:'2.0',id:1,result:{}})
    }
    return read(url,init)
  })
  async function verify(cp=head,invalid){
    history.length=0
    next=cp
    corrupt=invalid
    return verifyRelease(release,owner)
  }
  const verified=await verify()
  assert.equal(verified.release.game.title,release.game.title)
  assert.notEqual(verified.codeSha256.settle_moon_pass,zero)
  assert.equal(verified.state.cp,head)
  assert.deepEqual(history,['head',release.deployCp,head])
  assert.equal((await verify(head+1)).state.cp,head+1)
  assert.deepEqual(history,['head',release.deployCp,head+1,head])
  await assert.rejects(verify(head-1),/Stale checkpoint/)
  for(const cp of [head,head+1])await assert.rejects(verify(head+1,cp),/does not match/)
  assert.equal(requests.length,0)
})
