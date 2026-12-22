import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import timers from 'node:timers/promises'
import {fileURLToPath} from 'node:url'
import {compileGame} from '../src/browser-compiler.js'
import {encodeCircuit} from '../src/arcade-cbor.js'
import {watchGame} from '../scripts/watch-game.mjs'

const read=name=>readFileSync(new URL('../examples/duskseed/'+name,import.meta.url),'utf8')
const game=JSON.parse(read('game.json')),html=read('scene.html')
const text=JSON.stringify({game,html})
const {artifact,...hashes}=await compileGame(game,html)
const code=[...encodeCircuit(artifact.circuit_definitions[0])]
const row={contract_id:71,deployer:42,checkpoint_id:41,metadata:{psy_arcade_v2:{game,html,...hashes}}}
const index='https://services-stg.psy-protocol.xyz/api/v1/get/search/contracts?function_name=settle_game&limit=12&offset=0'
const info=cid=>'https://services-stg.psy-protocol.xyz/api/v1/get/contract/info?contract_id='+cid

// Exercise the actual index parser, authorHistory, firstRound and code checks.
function mockNetwork(t,{rows=()=>[row],record=()=>row,pending=false,points=19,bytes=code}={}){
  const reads=[],waits=[],lookups=[]
  t.mock.method(timers,'setTimeout',async ms=>{
    waits.push(ms)
    if(waits.length>3)throw Error('Unexpected extra poll')
  })
  t.mock.method(globalThis,'fetch',async(url,opts)=>{
    assert.equal(opts.redirect,'error')
    assert.equal(opts.credentials,'omit')
    if(url===index||url.startsWith(info(''))){
      lookups.push(url)
      assert.equal(opts.method??'GET','GET')
      assert.equal(opts.body,undefined)
      assert.equal(opts.cache,'no-store')
      assert.ok(opts.signal instanceof AbortSignal)
      return Response.json({success:true,data:url===index?rows(waits.length):record(waits.length)})
    }
    const {method,params}=JSON.parse(opts.body)
    assert.equal(opts.method,'POST')
    reads.push([url,method,params])
    let result
    switch(method){
      case 'psy_get_latest_checkpoint_id':result=120;break
      case 'psy_check_user_id_in_realm':result=true;break
      case 'psy_get_contract_code_definition':
        result={state_tree_height:3,functions:[{method_id:397247112,num_inputs:2,num_outputs:0,vm_type:1,code:bytes}]}
        break
      case 'psy_get_user_contract_state_tree_leaf_hash':{
        const [cp,,,i]=params
        const values=cp<68||(pending&&!waits.length)?Array(8).fill(0):
          cp<115?[1,38294,10,points,19,1,53,1]:[2,0,0,0,19,1,109,0]
        result=values.slice(i*4,i*4+4).reverse().map(n=>n.toString(16).padStart(16,'0')).join('')
        break
      }
      default:throw Error('Unexpected RPC')
    }
    return Response.json({result})
  })
  return {reads,waits,lookups}
}

test('reports the first confirmed round without claiming account ownership',async t=>{
  const {reads,waits}=mockNetwork(t)
  const result=await watchGame(text)
  assert.deepEqual(waits,[])
  assert.equal(result.url,'https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/#community-71')
  assert.deepEqual([result.contractId,result.owner,result.ownerMatched],[71,42,null])
  assert.deepEqual(result.proof,{cid:71,uid:42,deployCp:41,execution:53,cp:68,methodId:397247112,
    binding:hashes.binding,codeHash:hashes.codeHash,win:true,moves:38294,state:10,points:19})
  for(const [url,method] of reads){
    const host=['psy_get_latest_checkpoint_id','psy_get_contract_code_definition'].includes(method)?'coordinator':'realm0'
    assert.equal(url,'https://'+host+'-stg.psy-protocol.xyz')
  }
})

test('ignores stale or altered source, binding and artifact, then waits for first settlement',async t=>{
  const changes=[{html:html+' '},{game:{...game,title:'Other'}},{binding:'0'.repeat(64)},
    {artifactHash:'0'.repeat(64)},{codeHash:'0'.repeat(64)}]
  const altered=changes.map(x=>({...row,metadata:{psy_arcade_v2:{...row.metadata.psy_arcade_v2,...x}}}))
  const {waits}=mockNetwork(t,{rows:n=>n?[row]:altered})
  assert.equal((await watchGame(text)).contractId,71)
  assert.deepEqual(waits,[8000])
})

test('rechecks pending history and filters by an explicit Staging user ID',async t=>{
  const {waits,reads}=mockNetwork(t,{pending:true,rows:()=>[row,{...row,contract_id:72,deployer:32}]})
  await assert.rejects(watchGame(text),/Ambiguous/)
  assert.equal(reads.length,0)
  const result=await watchGame(text,{uid:42})
  assert.deepEqual([result.owner,result.ownerMatched,waits],[42,true,[8000]])
})

test('rejects ambiguous deployments even for a specified user',async t=>{
  const {lookups}=mockNetwork(t,{rows:()=>[row,{...row,contract_id:72}]})
  await assert.rejects(watchGame(text,{uid:42}),/Ambiguous.*--cid/)
  assert.equal((await watchGame(text,{uid:42,cid:71})).ownerMatched,true)
  assert.deepEqual(lookups,[index,info(71)])
})

test('direct lookup verifies the exact older contract and author at every checkpoint',async t=>{
  const cid=0xffffffff,uid=2**21-1
  const {reads,waits,lookups}=mockNetwork(t,{record:()=>({...row,contract_id:cid,deployer:uid})})
  const result=await watchGame(text,{cid,uid})
  assert.equal(result.url,'https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/#community-'+cid)
  assert.deepEqual([result.contractId,result.owner,result.ownerMatched,result.proof.cp],[cid,uid,true,68])
  assert.deepEqual(lookups,[info(cid)])
  assert.deepEqual(waits,[])
  for(const [host,method,params] of reads){
    if(method==='psy_get_contract_code_definition')assert.equal(params[1],cid)
    if(method==='psy_get_user_contract_state_tree_leaf_hash'){
      assert.equal(host,'https://realm1-stg.psy-protocol.xyz')
      assert.deepEqual(params.slice(1,3),[uid,cid])
    }
  }
})

test('direct lookup without an expected UID returns the observed author only',async t=>{
  const {lookups}=mockNetwork(t,{record:n=>n===0?{...row,metadata:null}:row})
  const result=await watchGame(text,{cid:71})
  assert.deepEqual(lookups,[info(71),info(71)])
  assert.deepEqual([result.owner,result.ownerMatched],[42,null])
})

test('a mismatched index record can never substitute another contract or fall back to discovery',async t=>{
  const {lookups,reads}=mockNetwork(t,{record:n=>n?row:{...row,contract_id:72}})
  const result=await watchGame(text,{cid:71,uid:42})
  assert.equal(result.contractId,71)
  assert.deepEqual(lookups,[info(71),info(71)])
  assert.equal(reads.filter(([,method])=>method==='psy_get_latest_checkpoint_id').length,1)
})

test('direct lookup refuses the wrong UID, source, binding or artifact before any chain reads',async t=>{
  let record=row
  const {lookups,reads,waits}=mockNetwork(t,{record:()=>record})
  await assert.rejects(watchGame(text,{cid:71,uid:1}),/Contract 71 does not belong to Staging user 1/)
  const changes=[{game:{...game,title:'Other'}},{html:html+' '},{binding:'0'.repeat(64)},
    {codeHash:'0'.repeat(64)},{artifactHash:'0'.repeat(64)}]
  for(const delta of changes){
    record={...row,metadata:{psy_arcade_v2:{...row.metadata.psy_arcade_v2,...delta}}}
    await assert.rejects(watchGame(text,{cid:71,uid:42}),/does not match this game package/)
  }
  assert.deepEqual(lookups,Array(changes.length+1).fill(info(71)))
  assert.deepEqual(reads,[])
  assert.deepEqual(waits,[])
})

test('pending settlement keeps polling the specified CID even if the index returns matching copies',async t=>{
  const {lookups,waits}=mockNetwork(t,{pending:true,rows:()=>[row,{...row,contract_id:72}]})
  assert.equal((await watchGame(text,{cid:71,uid:42})).proof.points,19)
  assert.deepEqual(lookups,[info(71),info(71)])
  assert.deepEqual(waits,[8000])
})

for(const bad of [{points:18},{bytes:[0]}])test('rejects wrong '+Object.keys(bad)[0],async t=>{
  mockNetwork(t,bad)
  await assert.rejects(watchGame(text),/Unverified|differs/)
  await assert.rejects(watchGame(text,{cid:71}),/Unverified|differs/)
})

test('invalid packages, contract IDs, account IDs and timeouts cannot trigger requests',async t=>{
  const network=t.mock.method(globalThis,'fetch',()=>{throw Error('Unexpected request')})
  for(const cid of [0,-1,2**32,'71',1.5,null,Infinity,NaN])
    await assert.rejects(watchGame(text,{uid:42,cid}),/contract ID/)
  for(const uid of [0,2**21,'42',1.5])await assert.rejects(watchGame(text,{uid}),/user ID/)
  for(const timeout of [0,1.5,Infinity])await assert.rejects(watchGame(text,{timeout}),/timeout/)
  await assert.rejects(watchGame(JSON.stringify({game,html,endpoint:'https://example.org'})),/package/)
  assert.equal(network.mock.callCount(),0)
})

test('CLI documents the exact lookup and rejects ambiguous or malformed IDs before file I/O',()=>{
  const script=fileURLToPath(new URL('../scripts/watch-game.mjs',import.meta.url))
  const run=(...args)=>spawnSync(process.execPath,[script,...args],{encoding:'utf8',timeout:5000})
  assert.match(run('--help').stdout,/--cid.*--uid/)
  for(const args of [['--cid=71','--cid','72'],['--uid','1','--uid','2'],['--cid','71?x=1']]){
    const result=run('missing-file',...args)
    assert.equal(result.status,1)
    assert.match(result.stderr,/node scripts\/watch-game\.mjs PATH/)
  }
})

test('deadline interrupts polling, leaving the original transport intact',async t=>{
  const network=t.mock.method(globalThis,'fetch',async()=>Response.json({success:true,data:[]}))
  await assert.rejects(watchGame(text,{timeout:1}),/timed out/)
  assert.equal(network.mock.callCount(),1)
  assert.equal(globalThis.fetch,network)
})
