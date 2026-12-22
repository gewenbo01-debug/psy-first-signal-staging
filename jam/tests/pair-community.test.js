import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {candidate,pairCandidate,pairRelease,communityGame,communityPage} from '../src/community.js'
import {compilePair} from '../src/pair-compiler.js'
import {evaluate,validateEntry,validateSocialEntry} from '../src/creator-rules.js'
import {checkGame,settleGame,verifyGame} from '../src/creator-chain.js'
import {canRemix,remixGame,remixParent,remixOptIn} from '../src/remix.js'
import {makeChallenge,verifyChallenge} from '../src/challenge.js'
import {encodeCircuit} from '../src/arcade-cbor.js'
import {assetMetadata,assetToken} from '../src/game-assets.js'
import {calculateMerkleRoot,hashOutToHex,twoToOneHex} from '../src/poseidon.js'

const read=file=>readFileSync(new URL('../examples/duskseed/'+file,import.meta.url),'utf8')
const game=JSON.parse(read('game.json')),html=remixOptIn+read('scene.html')
const cid=7200,uid=2**19,deployCp=45
const {binding,codeHash,artifactHash,artifact}=await compilePair(game,html)
const meta={game,html,binding,codeHash,artifactHash}
const row={contract_id:cid,deployer:uid,checkpoint_id:deployCp,metadata:{psy_arcade_v3:meta}}
const tokenId=hashOutToHex(assetToken(cid,uid))
const mint={cid,owner:uid,cp:60,execution:54,claimed:true,binding,tokenId}

test('pre-mint package validation recompiles every V3 release and rejects ambiguous versions',async()=>{
  const copy=structuredClone(row)
  const pending=pairCandidate(copy)
  copy.metadata.psy_arcade_v3.game.title='Edited during verification'
  assert.deepEqual(await pending,{...meta,cid,uid,deployCp})
  await assert.rejects(candidate(row))
  const ambiguous={...row,metadata:{...row.metadata,psy_arcade_v2:meta}}
  await assert.rejects(candidate(ambiguous))
  await assert.rejects(pairCandidate(ambiguous))
  for(const edit of [{deployer:0},{deployer:2**21},{checkpoint_id:'45'},{contract_id:2**32}])
    await assert.rejects(pairCandidate({...row,...edit}))
  for(const change of [
    m=>{m.game.title='Borrowed title'},m=>{m.game.rules.target=1},m=>{m.html+=' '},
    m=>{m.html=' '},m=>{m.html='🌗'.repeat(12289)},m=>{m.extra=1},m=>{delete m.artifactHash},
    ...['codeHash','artifactHash','binding'].map(key=>m=>{m[key]='0'.repeat(64)})
  ]){
    const edited=structuredClone(row)
    change(edited.metadata.psy_arcade_v3)
    await assert.rejects(pairCandidate(edited))
  }
})

test('only a confirmed mint for this exact author, contract and release can be listed',async()=>{
  const entry=await pairCandidate(row)
  for(const edit of [
    {claimed:false},{claimed:'true'},{owner:uid+1},{cid:cid+1},{binding:'f'.repeat(64)},
    {cp:deployCp,execution:deployCp},{execution:deployCp-1},{execution:61},{tokenId:''},
  ])await assert.rejects(pairRelease(entry,async()=>({...mint,...edit})))
  await assert.rejects(pairRelease(entry,async()=>{throw Error('Unreadable state')}))
})

test('V3 guest play supports challenges and opted-in remixes but never V2 settlement',async()=>{
  const entry=await pairRelease(await pairCandidate(row),async(release,owner)=>{
    assert.deepEqual(release,{game,html,cid})
    assert.equal(owner,uid)
    return mint
  })
  assert.equal(entry.proof.methodId,1123957345)
  assert.equal(validateSocialEntry(entry),entry)
  assert.throws(()=>validateEntry(entry),/Invalid Staging game receipt/)
  for(const pending of [settleGame(entry,game.solution),checkGame(entry),verifyGame(entry)])
    await assert.rejects(pending,/Invalid Staging game receipt/)
  const hash=await makeChallenge('community-'+cid,entry,game.solution)
  assert.deepEqual((await verifyChallenge(hash,entry)).choices,game.solution)
  await assert.rejects(verifyChallenge(hash,{...entry,html:html+' '}))
  assert.equal(canRemix(entry),true)
  assert.equal(canRemix({...entry,html:html.slice(remixOptIn.length)}),false)
  assert.deepEqual(remixParent(remixGame(entry,{preset:'sprint'}).html),{cid,uid,digest:binding,preset:'sprint'})
})

test('live Community search and detail check all mint leaves, reject pending and revalidate cached metadata',async t=>{
  const hex=words=>hashOutToHex(words.map(BigInt)).slice(2)
  const zero=[0,0,0,0]
  const key={fingerprint:hex([1,2,3,4]),public_key_param:hex([5,6,7,8])}
  const value=twoToOneHex(key.fingerprint,key.public_key_param).slice(2)
  const index=2 // Staging registration reverses 21 UID bits.
  const siblings=Array(32).fill(hex(zero)),root=calculateMerkleRoot(index,value,siblings)
  const functions=artifact.circuit_definitions.map(fn=>({
    method_id:fn.method_id,num_inputs:fn.circuit_inputs.length,num_outputs:0,vm_type:1,code:[...encodeCircuit(fn)]}))
  const {moves,points}=evaluate(game.rules,game.solution)
  const leaves=[[1,uid,410,50],[uid,1,mint.execution,2*points],[moves,moves,points,points],
    assetToken(cid,uid),assetMetadata(binding)]
  let pending=true,listing=row
  const slots=new Set()
  t.mock.method(globalThis,'fetch',async(url,init)=>{
    if(url.endsWith('/get/search/contracts?function_name=settle_game&limit=12&offset=0'))
      return Response.json({success:true,data:[listing]})
    if(url.endsWith('/get/contract/info?contract_id='+cid))return Response.json({success:true,data:listing})
    const {method,params}=JSON.parse(init.body)
    const results={
      psy_check_user_id_in_realm:url.includes('realm0-'),
      psy_get_latest_checkpoint_id:mint.cp,
      psy_get_contract_code_definition:{state_tree_height:4,functions},
      psy_get_public_key_for_user_id:key,
      psy_get_user_leaf_data:{user_id:uid,public_key:value},
      psy_get_user_registration_tree_merkle_proof:{index,value,siblings,root},
      psy_get_checkpoint_global_state_roots:{user_registration_tree_root:root},
    }
    if(method==='psy_get_user_contract_state_tree_leaf_hash'){
      assert.deepEqual(params.slice(0,3),[mint.cp,uid,cid])
      slots.add(params[3])
      results[method]=hex(pending?zero:leaves[params[3]])
    }
    assert.ok(Object.hasOwn(results,method),method)
    return Response.json({jsonrpc:'2.0',id:1,result:results[method]})
  })
  const found=[],page=()=>communityPage(0,item=>found.push(item))
  assert.deepEqual(await page(),{rejected:1,more:false})
  assert.equal(found.length,0)
  slots.clear()
  pending=false
  assert.deepEqual(await page(),{rejected:0,more:false})
  assert.deepEqual(slots,new Set([0,1,2,3,4]))
  assert.equal(found[0].id,'community-'+cid)
  assert.equal(found[0].author,uid)
  assert.equal(found[0].pairHref,'#pair-'+cid)
  assert.equal(found[0].remixable,true)
  assert.equal(typeof found[0].mount,'function')
  assert.equal((await communityGame(cid,{live:true})).binding,binding)
  listing=structuredClone(row)
  listing.metadata.psy_arcade_v3.html+='!'
  assert.deepEqual(await page(),{rejected:1,more:false})
  assert.equal(found.length,1)
  await assert.rejects(communityGame(cid,{live:true}))
  listing=row
  leaves[2][1]=0
  await assert.rejects(communityGame(cid,{live:true}))
})
