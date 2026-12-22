import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {encodeCircuit} from '../src/arcade-cbor.js'
import {bindingHash} from '../src/browser-compiler.js'
import {assetMetadata,assetToken} from '../src/game-assets.js'
import {hashOutToHex} from '../src/poseidon.js'
import {parseOwner,decodeAster,verifyAsterCode,winningScore,fingerprintHex} from '../src/aster-chain.js'

const file=path=>readFileSync(new URL('../'+path,import.meta.url))
const load=path=>JSON.parse(file(path))
const plan=load('aster-sd/plan.json')
const bytes=file('aster-sd/build/compilation_artifact.json')
const deployed=JSON.parse(bytes)
const hash=buf=>createHash('sha256').update(buf).digest('hex')
const cid=320,owner=122,delegate=123
const base={cid,owner,deployCp:1000,cp:1020,grant:[1,delegate,1370,1010]}
const empty=()=>[[0,0,0,0],[0,0,0,0],['0','0','0','0'],['0','0','0','0']]
const mint=()=>({...base,records:[[owner,1,1018,62],[38245,38501,30,32],
  assetToken(cid,owner).map(String),assetMetadata(plan.metadataSha256).map(String)]})

test('Aster release pins artifact, collection and every deployed method',async()=>{
  assert.equal(hash(bytes),plan.artifactSha256)
  assert.equal(hash(file('aster-sd/collection.json')),plan.metadataSha256)
  const binding=await bindingHash(load('examples/asters-return/game.json'),file('examples/asters-return/scene.html').toString())
  assert.equal(binding,load('aster-sd/collection.json').binding)
  const code={state_tree_height:deployed.state_tree_height,functions:deployed.circuit_definitions.map(fn=>({
    method_id:fn.method_id,num_inputs:fn.circuit_inputs.length,num_outputs:fn.circuit_outputs.length,
    vm_type:1,code:[...encodeCircuit(fn)],
  }))}
  await verifyAsterCode(code)
  for(const edit of [
    c=>{c.state_tree_height++},c=>{c.map_layout_opening={}},c=>c.functions.push(c.functions[0]),
    c=>{c.functions[0].method_id++},c=>{c.functions[0].num_inputs++},c=>{c.functions[1].vm_type++},
    c=>{c.functions[1].num_outputs++},c=>{c.functions[1].code[0]++},c=>{c.functions[2].code[0]+=256},
  ]){
    const changed=structuredClone(code)
    edit(changed)
    await assert.rejects(verifyAsterCode(changed),/does not match/)
  }
})
test('Aster read handles empty, active, revoked and expired grants without a mint',()=>{
  assert.equal(decodeAster({...base,grant:[0,0,0,0]}).delegate,0)
  const blank={...base,records:empty()}
  assert.ok(decodeAster(blank).active)
  assert.equal(decodeAster({...blank,cp:1370}).active,false)
  assert.equal(decodeAster({...blank,grant:[1,delegate,0,1010]}).active,false)
  for(const grant of [[0,delegate,0,0],[1,owner,1370,1010],[1,0,1370,1010],[1,delegate,1371,1010],[1,delegate,1381,1021]]){
    assert.throws(()=>decodeAster({...blank,grant}))
  }
  blank.records[2][0]='1'
  assert.throws(()=>decodeAster(blank))
})
test('Aster independently checks the recipient, delegate, replay scores, token, metadata and timeline',()=>{
  const result=decodeAster(mint())
  assert.equal(result.tokenId,hashOutToHex(assetToken(cid,owner)))
  assert.equal(result.delegate,delegate)
  assert.equal(result.active,false)
  assert.equal(result.claimed,true)
  assert.equal(result.total,62)
  assert.deepEqual(result.scores,[30,32])
  for(const edit of [
    m=>{m.grant[1]=owner},m=>{m.records[0][0]=delegate},m=>{m.records[0][1]=2},
    m=>{m.records[0][2]=101},m=>{m.records[0][2]=1021},m=>{m.records[0][3]=60},
    m=>{m.records[1][1]=38245},m=>{m.records[1][2]=31},m=>{m.records[2][1]='0'},
    m=>{m.records[3][0]='0'},m=>{m.records[1][1]=38501+65536},m=>{m.grant[0]=0},
  ]){
    const changed=mint()
    edit(changed)
    assert.throws(()=>decodeAster(changed))
  }
  for(const grant of [[1,delegate,0,1010],[2,delegate,1379,1019]]){
    assert.equal(decodeAster({...mint(),grant}).tokenId,result.tokenId)
  }
})
test('Aster accepts complete winning replays only, and rejects ambiguous receipt IDs',()=>{
  for(const n of [0,1,38245-1,38501+2,38501+65536,0x5555,-1,'38501'])assert.throws(()=>winningScore(n))
  for(const n of ['0','0123','+1','1.0','1e2','2097152','1 2'])assert.throws(()=>parseOwner(n))
  assert.equal(parseOwner('2097151'),2097151)
  assert.equal(fingerprintHex('0x'+'A'.repeat(64)),'a'.repeat(64))
  assert.throws(()=>fingerprintHex('0'.repeat(64)))
})
