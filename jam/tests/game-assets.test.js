// Offline snapshots only. The hash limbs and expected outcomes are fixed
// fixtures, independent of the verifier and replay decoder under test.
import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {assetToken,assetMetadata,moonPassDigest,verifyMoonPass} from '../src/game-assets.js'

const cid=777,owner=42,delegate=55,max=0xffffffff
const perfect=0xa5a659,nine=perfect&~63
const token=[8470458948267921722n,9240968445008476188n,4090774744701011590n,16304755444765059101n]
const metadata=[11577263296955904623n,16726653939267496068n,6813205322355800240n,5761149034279476306n]
const tokenId='0xe24620b0d2d6681d38c559f4da0b0686803e83d70952f81c758d1d88f809d13a'
function empty(){
  return {cid,owner,delegate,cp:1100,grant:[0,0,0,0],
    records:[[0,0,0,0],[0,0,0,0],[0n,0n,0n,0n],[0n,0n,0n,0n]]}
}
function minted(){
  return {...empty(),grant:[1,delegate,1360,1000],
    records:[[owner,1,1001,2610],[perfect,nine,1500,1110],token.slice(),metadata.slice()]}
}
const reject=s=>assert.throws(()=>verifyMoonPass(s))

test('asset helpers match the published manifest and token in contract slot order',()=>{
  const bytes=readFileSync(new URL('../moon-pass/collection.json',import.meta.url))
  const digest=createHash('sha256').update(bytes).digest('hex')
  assert.equal(digest,moonPassDigest)
  assert.deepEqual(assetMetadata(digest),metadata)
  assert.notDeepEqual(assetMetadata(createHash('sha256').update(bytes).update(' ').digest('hex')),metadata)
  assert.deepEqual(assetToken(cid,owner),token)
  assert.notDeepEqual(assetToken(cid,owner,2),token)
  assert.notDeepEqual(assetToken(cid+1,owner),token)
  assert.notDeepEqual(assetToken(cid,owner+1),token)
  for(const bad of [null,digest.slice(1),digest+'a','0x'+digest,'x'.repeat(64),bytes])
    assert.throws(()=>assetMetadata(bad))
  for(const bad of [null,0,-1,1.1,max+1,'777',1n]){
    assert.throws(()=>assetToken(bad,owner))
    assert.throws(()=>assetToken(cid,bad))
    assert.throws(()=>assetToken(cid,owner,bad))
  }
})

test('empty state, inclusive grant boundaries, expiry and revocation never infer ownership',()=>{
  const s=empty()
  assert.deepEqual(verifyMoonPass(s),{cid,owner,delegate,cp:1100,deadline:0,nonce:0,active:false,
    claimed:false,tokenId:'',total:0})
  s.grant=[1,delegate,1360,1000]
  for(const cp of [1000,1359,1360,1361]){
    const asset=verifyMoonPass({...s,cp})
    assert.equal(asset.active,cp<=1360)
    assert.equal(asset.claimed,false)
  }
  s.grant[2]=0
  assert.equal(verifyMoonPass(s).active,false)
  assert.equal(verifyMoonPass({...s,cp:max,grant:[max,delegate,max,max-360]}).active,true)
})

test('two winning replays mint once and ownership survives expiry, revocation and renewal',()=>{
  const s=minted(), original=structuredClone(s)
  assert.deepEqual(verifyMoonPass(s),{cid,owner,delegate,cp:1100,nonce:1,deadline:1360,active:true,
    claimed:true,tokenId,total:2610})
  assert.deepEqual(s,original)
  for(const [cp,nonce,start,deadline] of [[1361,1,1000,1360],[1100,1,1000,0],
    [1500,2,1400,1760],[1500,3,1500,0],[1100,2,1001,1361]]){
    const result=verifyMoonPass({...s,cp,grant:[nonce,delegate,deadline,start]})
    assert.equal(result.active,cp<=deadline)
    assert.equal(result.nonce,nonce)
    assert.equal(result.claimed,true)
    assert.equal(result.tokenId,tokenId)
  }
  s.records[1]=[perfect,perfect,1500,1500]
  s.records[0][3]=3000
  for(const cp of [1000,1360]){
    s.cp=s.records[0][2]=cp
    assert.equal(verifyMoonPass(s).total,3000)
  }
})

test('reject invalid identifiers, wrong owner and delegate, and broken grant constraints',()=>{
  for(const key of ['cid','owner','delegate','cp']){
    for(const bad of [0,-1,1.2,'42',false,1n,NaN,Infinity,max+1])reject({...empty(),[key]:bad})
  }
  for(const key of ['owner','delegate'])reject({...empty(),[key]:2**21})
  reject({...empty(),owner:delegate})
  for(const [key,value] of [['cid',cid+1],['owner',owner+1],['delegate',delegate+1]])
    reject({...minted(),[key]:value})
  for(const grant of [[0,delegate,0,0],[1,0,1360,1000],[1,delegate+1,1360,1000],
    [1,delegate,1361,1001.5],[1,delegate,1461,1101],[1,delegate,0,0],
    [1,delegate,1000,1000],[1,delegate,1359,1000],[1,delegate,1361,1000]])
    reject({...empty(),grant})
  reject({...empty(),cp:max,grant:[1,delegate,0,max-359]})
  reject({...minted(),grant:empty().grant})
})

test('reject impossible mint dates and nonce history',()=>{
  for(const [nonce,cp] of [[0,1000],[2,1001],[1,999],[1,1101],[1,0]]){
    const s=minted()
    s.records[0]=[owner,nonce,cp,2610]
    reject(s)
  }
  const s=minted()
  s.cp=2000
  s.records[0][2]=1361
  reject(s)
  s.grant[2]=0
  reject(s)
  s.grant=[2,delegate,1660,1300]
  reject(s)
})

test('verify every replay, each score and their sum independently',()=>{
  for(const side of [0,1]){
    for(const moves of [0,perfect&~255,perfect+2**24,...Array.from({length:12},(_,i)=>perfect|(3<<(i*2)))]){
      const s=minted()
      s.records[1][side]=moves
      reject(s)
    }
    const s=minted()
    s.records[1][side]=perfect&~255
    s.records[1][side+2]=980
    s.records[0][3]=s.records[1][2]+s.records[1][3]
    reject(s)
  }
  const s=minted()
  s.records[1][2]++
  s.records[1][3]--
  reject(s)
  s.records[1][2]--
  s.records[1][3]++
  s.records[0][3]++
  reject(s)
})

test('reject partial records, sparse leaves, type confusion, wrong hashes and noncanonical limbs',()=>{
  for(let i=0;i<4;i++){
    const missing=minted()
    delete missing.records[i]
    reject(missing)
    for(let j=0;j<4;j++){
      const dirty=empty()
      dirty.records[i][j]=i<2?1:1n
      reject(dirty)
      const sparse=minted()
      delete sparse.records[i][j]
      reject(sparse)
      const text=minted()
      text.records[i][j]=String(text.records[i][j])
      reject(text)
      if(i>=2){
        for(const value of [0n,0xffffffff00000001n,-1n,token[j]^1n,metadata[j]^1n]){
          const changed=minted()
          changed.records[i][j]=value
          reject(changed)
        }
      }
    }
  }
  for(const bad of [null,[],{},[0,0,0],[0,0,0,0,0],Array(4)]){
    reject({...empty(),grant:bad})
    reject({...empty(),records:bad})
  }
})
