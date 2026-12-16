import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {compileGame} from '../src/browser-compiler.js'
import {registerMetadata} from '../src/browser-metadata.js'

// Public deployment of Tango Tow. Every request is intercepted in memory.
const tx='5f7e086f58317c10935f62c86f61350dc5cc2f2eefa1c994e8a611dd9e445c27'
const stored={success:true,data:{status:'stored',content_hash:tx}}
async function fixture(scene){
  const read=name=>readFileSync(new URL('../examples/tango-tow/'+name,import.meta.url),'utf8')
  const game=JSON.parse(read('game.json')),html=scene??read('scene.html')
  const {artifact,...hashes}=await compileGame(game,html)
  return {artifact,entry:{game,html,...hashes}}
}

test('starts exactly one same-turn upload to Staging and checks the echoed hash',async t=>{
  const request=t.mock.method(globalThis,'fetch',async()=>Response.json(stored))
  const {artifact,entry}=await fixture()
  const expected=structuredClone(entry)
  const pending=registerMetadata(tx,artifact,entry)
  assert.equal(request.mock.callCount(),1)
  entry.html='Edited during upload'
  const [url,init]=request.mock.calls[0].arguments
  assert.equal(url,'https://services-stg.psy-protocol.xyz/api/v1/contract/abi/pending')
  assert.equal(init.method,'POST')
  assert.equal(init.credentials,'omit')
  assert.equal(init.redirect,'error')
  assert.equal(init.mode,'cors')
  assert.equal(init.referrerPolicy,'no-referrer')
  assert.equal(init.keepalive,true)
  assert.equal(init.signal.aborted,false)
  assert.deepEqual(init.headers,{'Content-Type':'application/json'})
  assert.deepEqual(JSON.parse(init.body),{content_hash:tx,abi:artifact.abi,metadata:{psy_arcade_v2:expected}})
  assert.equal(await pending,tx)
  assert.equal(request.mock.callCount(),1)
})

test('keeps scene markup as JSON data and respects the 64 KiB keepalive limit',async t=>{
  const request=t.mock.method(globalThis,'fetch',async()=>Response.json(stored))
  const html='<script>throw Error("🔆")</script>'+'"'.repeat(40000)
  const {artifact,entry}=await fixture(html)
  await registerMetadata(tx,artifact,entry)
  const [,init]=request.mock.calls[0].arguments
  assert.ok(Buffer.byteLength(init.body)>65536)
  assert.equal(init.keepalive,false)
  assert.equal(JSON.parse(init.body).metadata.psy_arcade_v2.html,html)
})

test('rejects malformed deploy hashes, foreign ABIs and unexpected release fields before fetch',async t=>{
  const request=t.mock.method(globalThis,'fetch',async()=>{throw Error('Unexpected upload')})
  const {artifact,entry}=await fixture()
  for(const invalid of [undefined,tx.toUpperCase(),tx.slice(1),'0x'+tx,tx+'?','x'.repeat(64),[tx]])
    await assert.rejects(registerMetadata(invalid,artifact,entry))
  for(const change of [{state_tree_height:2},{abi:{...artifact.abi,extra:true}},
                       {circuit_definitions:{0:artifact.circuit_definitions[0],length:1}},
                       {circuit_definitions:[]},{circuit_definitions:[{name:'other',method_id:397247112}]}])
    await assert.rejects(registerMetadata(tx,{...artifact,...change},entry))
  for(const change of [{binding:null},{codeHash:42},{artifactHash:''},{proof:{}},{html:' '},
                       {game:{...entry.game,toJSON(){return {title:'Substituted'}}}},
                       {html:'界'.repeat(16385)},{game:{...entry.game,extra:true}}])
    await assert.rejects(registerMetadata(tx,artifact,{...entry,...change}))
  assert.equal(request.mock.callCount(),0)
})

test('never retries or accepts an unconfirmed, oversized or mismatched reply',async t=>{
  const replies=[
    Response.json(stored,{status:403}),Response.json(null),new Response('bad JSON'),
    new Response(JSON.stringify(stored)+' '.repeat(65536)),
    Response.json({...stored,success:false}),Response.json({success:true}),
    Response.json({success:true,data:{status:'pending',content_hash:tx}}),
    Response.json({success:true,data:{status:'stored',content_hash:'f'.repeat(64)}}),
    null
  ]
  const request=t.mock.method(globalThis,'fetch',async()=>{
    const response=replies.shift()
    if(!response)throw Error('Private network failure details')
    return response
  })
  const {artifact,entry}=await fixture()
  for(let attempts=1;replies.length;attempts++){
    await assert.rejects(registerMetadata(tx,artifact,entry),/Staging did not confirm/)
    assert.equal(request.mock.callCount(),attempts)
  }
})
