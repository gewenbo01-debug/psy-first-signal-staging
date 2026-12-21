import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {encodeCircuit} from '../src/arcade-cbor.js'
import {hashOutToHex,twoToOne} from '../src/poseidon.js'
import {readSnapshot} from '../src/fast-releases.js'
import {packSignal,saveCandidate,signal,verifiedRank} from '../src/flight.js'
import {FLIGHT_ID as cid,NFT_ID as nftCid,flightAuthority,manifestWords,methodHashes} from '../src/flight-config.js'
import {claimFlight,connectFlight,decodeFlight,flightConfig,planFlight,readFlight,
  syncFlight,verifyFlightCode} from '../src/flight-chain.js'

const file=name=>readFileSync(new URL('../flight-contract/'+name,import.meta.url))
const digest=bytes=>createHash('sha256').update(bytes).digest('hex')
const uid=42
const coordinator='https://coordinator-stg.psy-protocol.xyz'
const winning=[2393,150,38294]
const firstTrial=packSignal(signal(uid,0))
const hash=(a,b)=>twoToOne(a.map(BigInt),b.map(BigInt))
const token=hash([nftCid,1,0,0],[uid,0,0,0])
const metadata=hash(manifestWords.slice(0,4),manifestWords.slice(4))
function definition(folder) {
  const artifact=JSON.parse(file(folder+'/build/compilation_artifact.json'))
  assert.equal(artifact.circuit_definitions.length,1)
  const [c]=artifact.circuit_definitions
  return {state_tree_height:artifact.state_tree_height,functions:[{
    method_id:c.method_id,num_inputs:c.circuit_inputs.length,num_outputs:c.circuit_outputs.length,
    vm_type:1,code:[...encodeCircuit(c)]
  }]}
}
const code=definition('.')
const nftCode=definition('../flight-nft')
function ownership(minted=false) {
  return [minted?[1,2,9100,3]:[0,0,0,0],
    ...[token,metadata].map(row=>minted?row.map(String):Array(4).fill('0'))]
}

// A Passport has eleven data words and a reserved zero, never an NFT balance.
function raw(words=Array(12).fill(0),cp=10000) {
  return {cp,leaves:[words.slice(0,4),words.slice(4,8),words.slice(8,12)]}
}
const pilot=[3,7,2,1,200,3,9000,9000,100,4700,9000,0]
const decode=(words,cp)=>decodeFlight(uid,raw(words,cp),ownership())
const fresh=()=>({...decode(),days:{available:true,slots:[null,null,null],latestDay:'2028-03-01',count:0}})

// In-process fixtures only. No wallet, network or external signing service.
function offline(t) {
  const store=new Map()
  const localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)}
  const contracts=new Map([[cid,structuredClone(code)]])
  if(nftCid)contracts.set(nftCid,structuredClone(nftCode))
  const mock={snapshot:raw(),nft:ownership(),contracts,calls:[],reads:[],network:coordinator,
    current:'pilot',clock:cp=>1800000000+cp*28,submit(){throw Error('User rejected')}}
  const wallet={
    requestAccounts:async()=>['pilot'],accounts:async()=>[mock.current],
    request:async({method})=>method==='psy_getUserId'?uid:{coordinator_configs:[{rpc_url:[mock.network]}]},
    sendTransaction:async(address,call)=>{mock.calls.push([address,call]);return mock.submit()}
  }
  for(const [key,value] of Object.entries({localStorage,window:{psy:wallet,localStorage}})){
    const old=Object.getOwnPropertyDescriptor(globalThis,key)
    Object.defineProperty(globalThis,key,{value,configurable:true})
    t.after(()=>{if(old)Object.defineProperty(globalThis,key,old);else delete globalThis[key]})
  }
  t.mock.method(globalThis,'fetch',async(url,{body})=>{
    const {id,method,params}=JSON.parse(body)
    mock.reads.push([url,method,params])
    let result
    if(method==='psy_get_latest_checkpoint_id')result=mock.snapshot.cp
    else if(method==='psy_check_user_id_in_realm')result=url==='https://realm0-stg.psy-protocol.xyz'
    else if(method==='psy_get_contract_code_definition')result=mock.contracts.get(params[1])
    else if(method==='psy_get_checkpoint_leaf_data')result={global_chain_root:'ab'.repeat(32),
      stats:{block_time:mock.clock(params[0])}}
    else if(method==='psy_get_user_contract_state_tree_leaf_hash'){
      const [cp,who,contract,index]=params
      assert.deepEqual([cp,who],[mock.snapshot.cp,uid])
      const leaves=contract===cid?mock.snapshot.leaves:nftCid&&contract===nftCid?mock.nft:null
      result=[...leaves[index]].reverse().map(n=>BigInt(n).toString(16).padStart(16,'0')).join('')
    }else throw Error('Unexpected request '+method)
    return {ok:true,json:async()=>({jsonrpc:'2.0',id,result})}
  })
  return mock
}

function assertBinary(folder,definition,pin) {
  const binary=file(folder+'/build/contract_code.bin')
  assert.equal(binary.readUInt16LE(),definition.state_tree_height)
  assert.equal(binary.readBigUInt64LE(2),1n)
  const [f]=definition.functions
  assert.equal(binary.readUInt32LE(10),f.method_id)
  assert.equal(binary.readUInt32LE(14),f.num_inputs)
  assert.equal(binary.readUInt32LE(18),f.num_outputs)
  assert.equal(binary.readUInt32LE(22),f.vm_type)
  assert.equal(Number(binary.readBigUInt64LE(26)),f.code.length)
  const end=34+f.code.length
  assert.deepEqual(binary.subarray(34,end),Buffer.from(f.code))
  // The current compiler appends a zero for map_layout_opening = None.
  assert.deepEqual([...binary.subarray(end)],folder==='.'?[]:[0])
  assert.equal(digest(binary.subarray(34,end)),pin)
}

test('The shipped circuit bytes, companion artwork and rank names match the Season 1 pins',()=>{
  assert.equal(flightConfig.cid,cid)
  assert.equal(flightConfig.nft,nftCid)
  assert.equal(flightConfig.season,1)
  assert.equal(flightConfig.provider,false)
  assert.ok(Number.isSafeInteger(cid)&&cid>0)
  assert.ok(Number.isSafeInteger(nftCid)&&nftCid>=0&&cid!==nftCid)
  assert.equal(flightAuthority,null)
  assertBinary('.',code,methodHashes[0])
  assertBinary('../flight-nft',nftCode,methodHashes[1])
  const deployment=JSON.parse(file('deployment.json'))
  assert.equal(deployment.network,'Psy Staging')
  assert.equal(deployment.cid,cid)
  assert.equal(deployment.artifact,digest(file('build/compilation_artifact.json')))
  const bytes=file('collection.json'), collection=JSON.parse(bytes)
  assert.deepEqual(digest(bytes).match(/.{8}/g).map(h=>parseInt(h,16)),manifestWords)
  assert.equal(collection.transferable,false)
  assert.equal(collection.season,flightConfig.season)
  assert.deepEqual(collection.companions.map(c=>[c.crew,c.name]),[[1,'Psychonaut'],[2,'Ghost'],[3,'66']])
  for(const {image,sha256} of collection.companions)assert.equal(digest(file(image)),sha256)
  for(const [level,title] of Object.entries(collection.evolutions))assert.equal(verifiedRank(+level),title)
})

test('The NFT reads the configured Passport and its actual stamp, level and date offsets',()=>{
  const [claim]=JSON.parse(file('../flight-nft/build/compilation_artifact.json')).circuit_definitions
  const constants=new Map(claim.definitions.filter(op=>op.data_type===0&&op.op_type===1)
    .map(op=>[op.index,op.inputs[0]]))
  const reads=claim.state_commands.filter(op=>op.type==='GetSelfUserExternalContractStateSlotSingle')
  const offsets=reads.map(op=>{
    assert.equal(constants.get(op.contract_id),cid)
    // The compiler reads field 9 (height) from the second contract leaf.
    const defs=new Map(claim.definitions.map(d=>[d.data_type*2**32+d.index,d]))
    const height=defs.get(op.contract_state_tree_height)
    assert.equal(height.op_type,20)
    const [leaf,field]=height.inputs
    assert.equal(constants.get(field),9)
    assert.equal(defs.get(leaf).op_type,55)
    assert.deepEqual(defs.get(leaf).inputs,[1])
    assert.deepEqual(claim.state_commands[1],{type:'GetContractLeaf',contract_id:op.contract_id})
    return constants.get(op.sub_slot_index)
  })
  assert.deepEqual(offsets.sort((a,b)=>a-b),[1,2,3,4,5,8,9,10])
})

test('Each deployed method must match its own contract ABI and bytecode before signing',async t=>{
  const mock=offline(t)
  const ids=nftCid?[cid,nftCid]:[cid]
  await verifyFlightCode(997)
  assert.deepEqual(mock.reads.sort(),ids.map(id=>[coordinator,'psy_get_contract_code_definition',[997,id]]).sort())
  for(const id of ids){
    const original=mock.contracts.get(id)
    const [f]=original.functions
    for(const patch of [{state_tree_height:5},{functions:[]},{functions:[f,f]}]){
      mock.contracts.set(id,{...original,...patch})
      await assert.rejects(verifyFlightCode(997),/verified/)
    }
    for(const bad of [{method_id:0},{num_inputs:f.num_inputs+1},{num_outputs:1},{vm_type:0},
      {code:f.code.slice(1)},{code:[f.code[0]+256,...f.code.slice(1)]}]){
      mock.contracts.set(id,{...original,functions:[{...f,...bad}]})
      await assert.rejects(verifyFlightCode(997),/verified/)
    }
    mock.contracts.set(id,original)
  }
  if(nftCid){
    mock.contracts.set(nftCid,code)
    await assert.rejects(verifyFlightCode(997),/verified/)
  }
  assert.deepEqual(mock.calls,[])
})

test('Uninitialized pilots start at Level 1 and invalid public records fail closed',()=>{
  const initial=decode()
  assert.deepEqual([initial.cid,initial.uid,initial.xp,initial.level,initial.minted],[cid,uid,0,1,false])
  for(const who of [0,-1,2**21,'42',NaN])assert.throws(()=>decodeFlight(who,raw(),ownership()))
  for(const cp of [0,-1,2**32,1.2])assert.throws(()=>decode(pilot,cp))
  for(const [i,n] of [[0,0],[0,5],[1,6],[1,8],[2,0],[2,4],[3,96],[4,4900],[5,50],[6,10001],
    [7,0],[7,8999],[8,4700],[8,9001],[9,-1],[10,'9000'],[11,1]]){
    const forged=[...pilot]
    forged[i]=n
    assert.throws(()=>decode(forged),undefined,'word '+i)
  }
  const stale=raw(pilot)
  stale.leaves.push(Array(4).fill('0'),Array(4).fill('0'))
  assert.throws(()=>decodeFlight(uid,stale,ownership()))
  assert.throws(()=>decode([0,0,0,0,0,1,0,0,0,0,0,0]))
  assert.throws(()=>decode([1,7,2,1,200,3,9,9,3,4,9,0]))
  assert.throws(()=>decode([3,7,2,2,250,3,7200,7200,0,0,0,0]))
})

test('A separate NFT must match the pilot, companion, current level, metadata and active checkpoints',()=>{
  const minted=ownership(true)
  assert.throws(()=>decodeFlight(uid,raw(pilot),minted.slice(0,2)))
  assert.throws(()=>decodeFlight(uid,raw(pilot),[...ownership(),[0,0,0,0]]))
  if(!nftCid) {
    assert.throws(()=>decodeFlight(uid,raw(pilot),minted))
    return
  }
  assert.equal(decodeFlight(uid,raw(pilot),minted).tokenId,hashOutToHex(token))
  const evolved=decodeFlight(uid,raw([7,7,2,5,400,5,37800,37800,100,4700,9000,0],38000),minted)
  assert.deepEqual([evolved.mintedAt,evolved.levelAtMint,evolved.level,evolved.tokenId],
    [9100,3,5,hashOutToHex(token)])
  assert.throws(()=>decodeFlight(uid+1,raw(pilot),minted))
  const missingDay=raw(pilot)
  missingDay.leaves[2][0]=0
  assert.throws(()=>decodeFlight(uid,missingDay,minted))
  for(const [row,col,n] of [[0,0,0],[0,0,2],[0,1,1],[0,2,0],[0,2,10001],[0,3,2],[0,3,4],[1,0,'0'],[2,3,'0']]){
    const other=structuredClone(minted)
    other[row][col]=n
    assert.throws(()=>decodeFlight(uid,raw(pilot),other),undefined,'NFT leaf '+row+', word '+col)
  }
})

test('Planning filters previously stamped games and rejects invalid signals or a companion swap',()=>{
  const old={...decode([1,1,2,0,50,1,300,0,300,0,0,0]),days:{available:false}}
  const valid=packSignal(signal(uid,1))
  const plan=planFlight(old,2,valid,winning)
  assert.deepEqual(plan.inputs,[1,2,0,150,38294,valid+1,2])
  assert.equal(plan.check(old),null)
  const next=decode([2,7,2,1,200,3,9999,9999,300,9999,0,0])
  assert.equal(plan.check(next),next)
  for(const diff of [{uid:77},{round:3},{mask:3},{crew:3},{trialCount:0},{minted:true},
    {checkpoints:[9999,300,0]},{lastCp:250}])assert.throws(()=>plan.check({...next,...diff}))
  assert.throws(()=>planFlight(old,2,null,[2393,0,0]),/No new/)
  for(const crew of [0,1,3,4,'2'])assert.throws(()=>planFlight(old,crew,valid,winning))
  for(const moves of [[2393,150],[2393,0,1],[150,2393,38294],[2393,'150',38294]])
    assert.throws(()=>planFlight(fresh(),2,null,moves))
  for(const bad of [firstTrial,-1,4096,'0',NaN])assert.throws(()=>planFlight(old,2,bad,winning))
  assert.throws(()=>planFlight(old,2,valid,[0,150,0]))
})

test('Each active UID has one valid six-tap response for its current round, including packed zero',()=>{
  const seen=new Set()
  for(let id=1;id<=4096;id++){
    const state={...fresh(),uid:id}
    const packed=packSignal(signal(id,0))
    const result=planFlight(state,3,packed,winning)
    seen.add(result.inputs[5])
    assert.deepEqual(result.inputs,[0,3,...winning,packed+1,1])
  }
  assert.equal(seen.size,4096)
  assert.ok(seen.has(1)&&!seen.has(0))
  assert.equal(planFlight(fresh(),3,null,winning).inputs[5],0)
})

test('The 7,200-checkpoint delay and finite trials protect opportunities to save three UTC dates',()=>{
  const pack=packSignal(signal(uid,3))
  const before={...decode(pilot,16199),days:{available:false}}
  assert.throws(()=>planFlight(before,2,pack,winning))
  const ready={...decode(pilot,16200),days:{available:false}}
  assert.deepEqual(planFlight(ready,2,pack,winning).inputs,[3,2,0,0,0,pack+1,0])
  const near={...decode([94,7,2,94,4850,49,700000,700000,1,2,0,0],707200),
    days:{available:true,count:2,slots:['2028-01-01','2028-01-02',null],latestDay:'2028-01-02'}}
  const last=packSignal(signal(uid,94))
  assert.throws(()=>planFlight(near,2,last,winning),/UTC/)
  near.days.latestDay='2028-01-03'
  assert.equal(planFlight(near,2,last,winning).inputs[6],3)
  const capped=decode([95,7,2,95,4900,50,707200,707200,1,2,707200,0],714400)
  assert.equal(capped.canTrial,false)
  assert.throws(()=>planFlight(capped,2,packSignal(signal(uid,95)),winning))
})

test('An inactive authority prevents all mint requests even with a forged eligibility flag',async t=>{
  const mock=offline(t)
  const wallet=await connectFlight()
  const state={...decode(pilot),eligible:true}
  await assert.rejects(claimFlight(wallet,state),/unavailable/)
  await assert.rejects(claimFlight(wallet,{...state,minted:true}),/unavailable/)
  await assert.rejects(claimFlight(wallet,{...state,uid:uid+1}),/original/)
  await assert.rejects(syncFlight(wallet,{...state,cid:cid+1},2,null),/original/)
  mock.current='other'
  await assert.rejects(connectFlight(),/changed/)
  mock.current='pilot'
  mock.network='https://wrong-network.invalid'
  await assert.rejects(connectFlight(),/Staging/)
  assert.deepEqual(mock.calls,[])
  assert.deepEqual(mock.reads,[])
})

test('A fresh browser reads confirmed progress and counts distinct UTC dates without a wallet',async t=>{
  const mock=offline(t)
  delete window.psy
  mock.snapshot=raw(pilot)
  const recovered=await readFlight(uid)
  assert.equal(recovered.days.count,3)
  assert.equal(recovered.eligible,true)
  const reads=mock.reads.filter(([,method])=>method==='psy_get_user_contract_state_tree_leaf_hash')
  assert.deepEqual(reads.map(([, ,args])=>args).sort(),(nftCid?[cid,nftCid]:[cid])
    .flatMap(id=>[0,1,2].map(i=>[mock.snapshot.cp,uid,id,i])).sort())
  if(nftCid){
    mock.nft=ownership(true)
    assert.equal((await readFlight(uid)).tokenId,hashOutToHex(token))
    mock.nft=ownership()
  }
  mock.clock=cp=>1800000000+cp
  assert.equal((await readFlight(uid)).eligible,false)
  mock.clock=()=>0
  assert.equal((await readFlight(uid)).eligible,false)
  assert.deepEqual(mock.calls,[])
})

test('Stale state, changed code, account changes and prior rounds cannot resubmit a sync',async t=>{
  const mock=offline(t)
  const wallet=await connectFlight()
  const old=await readFlight(uid)
  const sync=()=>syncFlight(wallet,old,2,firstTrial)
  await assert.rejects(sync(),/signal/)
  for(const id of [1584,1636,1583]){
    const entry=await readSnapshot(id)
    saveCandidate(entry,entry.game.solution)
  }
  mock.contracts.get(cid).functions[0].code[0]^=1
  await assert.rejects(sync(),/verified/)
  mock.contracts.set(cid,code)
  mock.current='other'
  await assert.rejects(sync(),/changed/)
  mock.current='pilot'
  assert.equal(mock.calls.length,0)
  await assert.rejects(sync(),/Cancelled/)
  const transaction='ff'.repeat(32)
  mock.submit=()=>{
    mock.snapshot=raw([1,7,2,1,200,3,10001,10001,10001,0,0,0],10002)
    return {transaction_hash:transaction}
  }
  const receipt=await sync()
  assert.equal(receipt.xp,200)
  assert.equal(receipt.hash,transaction)
  assert.equal(receipt.eligible,false)
  assert.deepEqual(mock.calls[1],['pilot',{contract_id:BigInt(cid),method_name:'sync_pilot',
    inputs:[0,2,...winning,firstTrial+1,1].map(BigInt)}])
  await assert.rejects(sync(),/updated/)
  assert.equal(mock.calls.length,2)
})
