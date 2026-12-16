// This suite simulates the wallet, Staging index, both RPC realms and browser
// storage in-process. No real requests, accounts or signing keys are used.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareRelease,readPackage,deploy,settle,inspect,progress} from '../src/browser-release.js'
import {encodeCircuit} from '../src/arcade-cbor.js'

const pilot={uid:42,address:'test-pilot'}
const deployHash='ab'.repeat(32)
const settlementHash='cd'.repeat(32)
const coordinator='https://coordinator-stg.psy-protocol.xyz'
const services='https://services-stg.psy-protocol.xyz/api/v1/'
const pending=services+'contract/abi/pending'
const example=f=>readFileSync(new URL('../examples/duskseed/'+f,import.meta.url),'utf8')
function source(){
  return {game:JSON.parse(example('game.json')),html:example('scene.html')}
}

function offline(t){
  const storage=new Map()
  const localStorage={
    getItem:k=>storage.get(k)??null,
    setItem:(k,v)=>storage.set(k,String(v)),
    removeItem:k=>storage.delete(k)
  }
  const mock={
    uid:pilot.uid,address:pilot.address,network:coordinator,storage,
    deployments:[],transfers:[],requests:[],uploads:[],
    approve:()=>({content_hash:deployHash}),
    submit:()=>({transaction_hash:settlementHash}),
    register:()=>Response.json({success:true,data:{status:'stored',content_hash:deployHash}})
  }
  const psy={
    accounts:async()=>[mock.address],
    requestAccounts:async()=>[mock.address],
    async request({method,params,onProgress}){
      if(method==='psy_getNetworkConfig')return {coordinator_configs:[{rpc_url:[mock.network]}]}
      if(method==='psy_getUserId')return mock.uid
      if(method==='psy_deployContract'){
        mock.deployments.push(params)
        for(const phase of ['approved','proving','unknown-phase','submitting'])onProgress?.(phase)
        return mock.approve()
      }
      throw Error('Unexpected wallet method '+method)
    },
    async sendTransaction(...args){
      mock.transfers.push(args)
      return mock.submit()
    }
  }
  for(const [name,value] of Object.entries({window:{psy,localStorage},localStorage})){
    const previous=Object.getOwnPropertyDescriptor(globalThis,name)
    Object.defineProperty(globalThis,name,{value,configurable:true})
    t.after(()=>{if(previous)Object.defineProperty(globalThis,name,previous);else delete globalThis[name]})
  }
  t.mock.method(globalThis,'fetch',async(url,options={})=>{
    mock.requests.push(url)
    if(url===pending){
      mock.uploads.push(JSON.parse(options.body))
      return mock.register()
    }
    if(mock.read)return mock.read(url,options)
    throw Error('Unexpected offline request '+url)
  })
  return mock
}

function indexRelease(mock,release){
  const cid=81,deployCp=10
  const entry=structuredClone(release.entry)
  const tx={content_hash:deployHash,tx_type:'DeployContract',owner_user_id:pilot.uid,status:'included',
    included_checkpoint_id:deployCp,result:{contract_id:cid}}
  const row={contract_id:cid,deployer:pilot.uid,checkpoint_id:deployCp,metadata:{psy_arcade_v2:entry}}
  const code=Array.from(encodeCircuit(release.artifact.circuit_definitions[0]))
  const state={tx,row,code,initial:Array(8).fill(0),after:[1,38294,10,19,19,1,17,1],included:false}
  mock.read=(url,options)=>{
    if(url===services+'transaction/hash/'+deployHash)return Response.json({success:true,data:tx})
    if(url===services+'get/contract/info?contract_id='+cid)return Response.json({success:true,data:row})
    const {method,params}=JSON.parse(options.body)
    let result
    if(url===coordinator&&method==='psy_get_latest_checkpoint_id')result=state.included?21:16
    else if(url===coordinator&&method==='psy_get_contract_code_definition'&&params[1]===cid)
      result={state_tree_height:3,functions:[{method_id:397247112,num_inputs:2,num_outputs:0,vm_type:1,code}]}
    else if(url==='https://realm0-stg.psy-protocol.xyz'&&method==='psy_check_user_id_in_realm')result=params[0]===pilot.uid
    else if(url==='https://realm0-stg.psy-protocol.xyz'&&method==='psy_get_user_contract_state_tree_leaf_hash'){
      const [cp,uid,contract,i]=params
      if(uid!==pilot.uid||contract!==cid||![0,1].includes(i))throw Error('Unexpected user or slot')
      const slots=state.included&&cp>=20?state.after:state.initial
      result=slots.slice(i*4,i*4+4).reverse().map(n=>n.toString(16).padStart(16,'0')).join('')
    }else throw Error('Unexpected RPC '+method)
    return Response.json({result})
  }
  return state
}

test('The release wizard compiles a source package locally without a wallet',async t=>{
  const mock=offline(t)
  delete window.psy
  const input=source()
  const raw=readPackage(JSON.stringify(input))
  assert.deepEqual(raw,input)
  const {artifact,entry}=await prepareRelease(raw)
  assert.deepEqual(entry,{...input,
    binding:'7f1c7d35c158b05d27b33bddf74d576fdbf48e7f71e8bdbfe7e7e28b5beefcb3',
    codeHash:'f970de5d76fd5f6fd379542523251a9fef1579b6dc4487eec31fc9e3389d103e',
    artifactHash:'7c0118703aec53b2c5082d97a801d5eb0a82465570c1f9c6fadb0f15f00b0434'})
  assert.equal(artifact.abi.contract.methods[0].name,'settle_game')
  assert.equal(mock.requests.length,0)
  assert.equal(mock.storage.size,0)
})

test('Reject malformed JSON, unexpected package fields, invalid rules and oversized scenes',()=>{
  const input=source()
  for(const raw of ['','null','[]','{}','{','{"html":"only a scene"}',JSON.stringify(input.game),
    JSON.stringify(input)+' '.repeat(160*1024)])
    assert.throws(()=>readPackage(raw))
  for(const patch of [{proof:null},{artifact:{}},{wallet:pilot},{html:''},{html:'界'.repeat(16385)},
    {game:{...input.game,solution:[]}},{game:{...input.game,rules:{...input.game.rules,turns:16}}}])
    assert.throws(()=>readPackage(JSON.stringify({...input,...patch})))
})

test('A changed account, wrong pilot or non-Staging network cannot request deployment',async t=>{
  const mock=offline(t)
  const release=await prepareRelease(source())
  for(const patch of [{network:'https://other.example'},{uid:43},{address:'switched'}]){
    Object.assign(mock,{...pilot,network:coordinator},patch)
    await assert.rejects(deploy(release,pilot))
  }
  assert.equal(mock.deployments.length,0)
  assert.equal(mock.uploads.length,0)
})

test('Deployment approves only the compiled circuit and posts its public metadata once',async t=>{
  const mock=offline(t)
  const release=await prepareRelease(source())
  const {artifact,entry}=release
  const messages=[]
  let atApproval
  mock.approve=()=>{
    atApproval=progress(release,pilot)
    return {result:{tx_hash:'0x'+deployHash.toUpperCase()}}
  }
  const hash=await deploy(release,pilot,message=>messages.push(message))
  assert.equal(hash,deployHash)
  assert.deepEqual(atApproval,{deployment:true})
  assert.ok(messages.some(message=>/proof/i.test(message)))
  assert.ok(!messages.includes('unknown-phase'))
  assert.deepEqual(mock.deployments,[[pilot.address,artifact.circuit_definitions,artifact.abi]])
  assert.deepEqual(mock.uploads,[{content_hash:deployHash,abi:artifact.abi,metadata:{psy_arcade_v2:entry}}])
  assert.equal(mock.transfers.length,0)
  await assert.rejects(deploy(release,pilot))
  assert.equal(mock.deployments.length,1)
  assert.equal(mock.uploads.length,1)
})

test('A deliberate rejection permits a new attempt. An uncertain wallet response blocks resubmission',async t=>{
  const mock=offline(t)
  const release=await prepareRelease(source())
  mock.approve=()=>{throw Object.assign(Error('User rejected'),{code:4001})}
  await assert.rejects(deploy(release,pilot))
  assert.deepEqual(progress(release,pilot),{})
  mock.approve=()=>{throw Error('Wallet disconnected while proving')}
  await assert.rejects(deploy(release,pilot))
  assert.deepEqual(progress(release,pilot),{deployment:true})
  await assert.rejects(deploy(release,pilot))
  assert.equal(mock.deployments.length,2)
  assert.equal(mock.uploads.length,0)
})

test('An interrupted metadata POST never repeats a deployment, even on a double click',async t=>{
  const mock=offline(t)
  const release=await prepareRelease(source())
  mock.register=()=>{throw Error('Lost connection')}
  const launch=deploy(release,pilot)
  await assert.rejects(deploy(release,pilot))
  assert.equal(await launch,deployHash)
  assert.deepEqual(progress(release,pilot),{deployment:deployHash})
  const reloaded=await prepareRelease(source())
  await assert.rejects(deploy(reloaded,pilot))
  assert.deepEqual(progress(reloaded,{...pilot,uid:43}),{})
  assert.equal(mock.uploads.length,1)
  assert.equal(mock.deployments.length,1)
})

test('Read-only recovery checks owner, indexed release, runtime code and empty state before accepting a hash',async t=>{
  const mock=offline(t)
  const release=await prepareRelease(source())
  const state=indexRelease(mock,release)
  delete window.psy
  await assert.rejects(inspect(release,pilot,'not-a-hash'))
  assert.equal(mock.requests.length,0)
  const read=mock.read
  mock.read=()=>{throw Error('Service unavailable')}
  await assert.rejects(inspect(release,pilot,deployHash),e=>e.waiting===true)
  mock.read=read
  state.tx.status='pending'
  await assert.rejects(inspect(release,pilot,deployHash),e=>e.waiting===true)
  state.tx.status='included'
  const entry=state.row.metadata.psy_arcade_v2
  for(const [object,key,replacement] of [
    [state.tx,'owner_user_id',43],[state.tx,'content_hash',settlementHash],[state.tx,'tx_type','Transfer'],
    [state.tx,'included_checkpoint_id',11],[state.row,'metadata',{}],[entry,'html',entry.html+' '],
    [entry,'artifactHash',settlementHash],[state.code,0,state.code[0]^1],[state.initial,7,1]
  ]){
    const before=object[key]
    object[key]=replacement
    await assert.rejects(inspect(release,pilot,deployHash))
    assert.deepEqual(progress(release,pilot),{})
    object[key]=before
  }
  const result=await inspect(release,pilot,'0x'+deployHash.toUpperCase())
  assert.equal(result.receipt,null)
  assert.equal(result.entry.proof.cid,81)
  assert.deepEqual(progress(release,pilot),{deployment:deployHash})
  assert.equal(mock.uploads.length+mock.transfers.length+mock.deployments.length,0)
})

test('The first score uses a separate wallet call and only historical inclusion produces a receipt',async t=>{
  const mock=offline(t)
  const release=await prepareRelease(source())
  const state=indexRelease(mock,release)
  await assert.rejects(settle(release,pilot))
  await deploy(release,pilot)
  mock.uid=43
  await assert.rejects(settle(release,pilot))
  mock.uid=pilot.uid
  state.code[0]^=1
  await assert.rejects(settle(release,pilot))
  state.code[0]^=1
  assert.equal(mock.transfers.length,0)
  assert.equal(await settle(release,pilot),settlementHash)
  assert.deepEqual(mock.transfers,[[pilot.address,{contract_id:81n,method_name:'settle_game',inputs:[0n,38294n]}]])
  await assert.rejects(settle(release,pilot))
  delete window.psy
  assert.equal((await inspect(release,pilot)).receipt,null)
  state.included=true
  const {receipt}=await inspect(release,pilot)
  assert.deepEqual(receipt.proof,{
    cid:81,uid:42,deployCp:10,deployHash,cp:20,execution:17,moves:38294,points:19,state:10,win:true,
    methodId:397247112,txHash:settlementHash,codeHash:release.entry.codeHash,
    artifactHash:release.entry.artifactHash,binding:release.entry.binding
  })
  state.after[4]++
  await assert.rejects(inspect(release,pilot))
  assert.equal(mock.transfers.length,1)
})

test('A rejected score can be retried. An unknown result can only be rechecked',async t=>{
  const mock=offline(t)
  const release=await prepareRelease(source())
  const state=indexRelease(mock,release)
  await deploy(release,pilot)
  mock.submit=()=>{throw Object.assign(Error('User rejected'),{code:4001})}
  await assert.rejects(settle(release,pilot))
  assert.deepEqual(progress(release,pilot),{deployment:deployHash})
  mock.submit=()=>{throw Error('Unknown outcome')}
  assert.equal(await settle(release,pilot),null)
  assert.deepEqual(progress(release,pilot),{deployment:deployHash,settlement:true})
  await assert.rejects(settle(release,pilot))
  state.included=true
  const {receipt}=await inspect(release,pilot)
  assert.equal(receipt.proof.cp,20)
  assert.equal(receipt.proof.txHash,undefined)
  assert.equal(mock.transfers.length,2)
})

test('A missing or unreadable save location blocks approval before opening a wallet prompt',async t=>{
  const mock=offline(t)
  const release=await prepareRelease(source())
  window.localStorage.setItem=()=>{throw Error('Quota exceeded')}
  await assert.rejects(deploy(release,pilot))
  window.localStorage.getItem=()=>'{'
  await assert.rejects(deploy(release,pilot))
  assert.equal(mock.deployments.length,0)
})
