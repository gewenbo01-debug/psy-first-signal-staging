import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {compileGame,bindingHash} from '../src/browser-compiler.js'
import {encodeCircuit} from '../src/arcade-cbor.js'

const hash=value=>createHash('sha256').update(value).digest('hex')
function example(name='duskseed'){
  const read=file=>readFileSync(new URL('../examples/'+name+'/'+file,import.meta.url),'utf8')
  return {game:JSON.parse(read('game.json')),html:read('scene.html')}
}

// Captured with Psy 0.1.2. These tests need neither its binary nor a wallet.
const native={
  duskseed:{
    size:46785,
    artifactHash:'7c0118703aec53b2c5082d97a801d5eb0a82465570c1f9c6fadb0f15f00b0434',
    binding:'7f1c7d35c158b05d27b33bddf74d576fdbf48e7f71e8bdbfe7e7e28b5beefcb3',
    codeHash:'f970de5d76fd5f6fd379542523251a9fef1579b6dc4487eec31fc9e3389d103e'
  },
  'tango-tow':{
    size:58261,
    artifactHash:'0c66d08f44b85f4831bf835876dde55c3f0b46f90341cbfbb8e93024a775835d',
    binding:'6ea033023cfc79ccf276d6c3ed0c594b617785887378c7df97cbe368df21e8a9',
    codeHash:'cc85727b3c3d3eb95283337dcf27cf6336e39ab070fdfdba741426d3bed9f050'
  }
}

for(const [id,expected] of Object.entries(native))test(id+' compiles locally to the pinned native release',async t=>{
  const network=t.mock.method(globalThis,'fetch',()=>{throw Error('Unexpected network operation')})
  const {game,html}=example(id)
  const {artifact,artifactHash,codeHash,binding}=await compileGame(game,html)
  const json=JSON.stringify(artifact)
  assert.deepEqual({size:Buffer.byteLength(json),artifactHash,codeHash,binding},expected)
  assert.equal(hash(json),artifactHash)
  assert.equal(artifact.circuit_definitions.length,1)
  assert.equal(hash(encodeCircuit(artifact.circuit_definitions[0])),codeHash)
  assert.equal(network.mock.callCount(),0)
})

test('The layout describes exactly the eight public game slots and one external call',async()=>{
  const {game,html}=example()
  const {artifact}=await compileGame(game,html)
  const {contract}=artifact.abi
  assert.equal(contract.state_tree_height,3)
  assert.equal(artifact.state_tree_height,contract.state_tree_height)
  const names=['round','moves','final_state','points','best','wins','last_checkpoint','last_win']
  const type={kind:'primitive',name:'Felt'}
  assert.deepEqual(contract.state,names.map((name,offset)=>({name,type,offset,felt_size:1})))
  assert.deepEqual(contract.state_layout.fields,names.map((name,start_slot)=>({
    field_id:start_slot+1,name,type,start_slot,payload_offset:0,slot_count:1
  })))
  assert.deepEqual(contract.methods,[{name:'settle_game',method_id:397247112,state_mutability:'external',
    inputs:['expected_round','moves'].map(name=>({name,type,felt_size:1})),outputs:[],input_felt_count:2,output_felt_count:0}])
})

test('Release ordering is canonical, scene bytes and public labels are significant',async()=>{
  const {game,html}=example()
  const reversed=Object.fromEntries(Object.entries(game).reverse())
  reversed.rules=Object.fromEntries(Object.entries(game.rules).reverse())
  assert.equal((await compileGame(reversed,html)).artifactHash,native.duskseed.artifactHash)
  assert.equal(await bindingHash({z:1,a:'花'},'<p>☀</p>'),
    'cd2fb693fc860fd018de95a354e6765d193504e1eb2aa650dd5f8332cf0eab09')
  for(const [changed,scene] of [[game,html+' '],[{...game,title:'🌻 Dusk'},html]]){
    const release=await compileGame(changed,scene)
    for(const key of ['binding','codeHash','artifactHash'])assert.notEqual(release[key],native.duskseed[key])
  }
})

test('An asynchronous compilation uses one immutable input snapshot and returns a fresh ABI',async()=>{
  const {game,html}=example()
  const pending=compileGame(game,html)
  game.rules.target=1
  game.rules.table.length=0
  const first=await pending
  assert.equal(first.artifactHash,native.duskseed.artifactHash)
  first.artifact.abi.contract.methods[0].name='mutated'
  first.artifact.circuit_definitions[0].events.length=0
  assert.equal((await compileGame(example().game,html)).artifactHash,native.duskseed.artifactHash)
})

test('Refuse invalid scenes, injected fields and unwinnable or malformed inputs',async()=>{
  const {game,html}=example()
  for(const scene of [null,'  ','界'.repeat(16385),'\ud800'])
    await assert.rejects(compileGame(game,scene))
  for(const change of [{artifact:{}},{solution:[]},{title:'<button>'},{rules:{...game.rules,target:999*8}},
    {rules:{...game.rules,turns:16}},{rules:{...game.rules,table:[[[0,0]]]}}])
    await assert.rejects(compileGame({...game,...change},html))
})
