import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareRelease,deploy,progress,settle} from '../src/browser-release.js'
import {registerMetadata} from '../src/browser-metadata.js'
import {pairCandidate} from '../src/community.js'
import {replay} from '../src/creator-rules.js'

const fixture=f=>readFileSync(new URL('../examples/asters-return/'+f,import.meta.url),'utf8')
const source={game:JSON.parse(fixture('game.json')),html:fixture('scene.html')}
const pilot={address:'fixture',uid:42}
const hash='24'.repeat(32)
function fixtureWallet(t){
  const db=new Map()
  const ops=[]
  const localStorage={getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v),removeItem:k=>db.delete(k)}
  const old=Object.getOwnPropertyDescriptor(globalThis,'window')
  const psy={version:'0.4.50.2',accounts:async()=>[pilot.address],request:async({method,params})=>{
    if(method==='psy_getWalletBuildInfo')return {version:psy.version,mode:'staging'}
    if(method==='psy_getNetworkConfig')return {coordinator_configs:[{rpc_url:['https://coordinator-stg.psy-protocol.xyz']}]}
    if(method==='psy_getUserId')return pilot.uid
    if(method==='psy_deployContract'){
      ops.push(params)
      return {content_hash:hash}
    }
    throw Error('Unexpected wallet operation')
  }}
  Object.defineProperty(globalThis,'window',{value:{psy,localStorage},configurable:true})
  t.after(()=>{if(old)Object.defineProperty(globalThis,'window',old);else delete globalThis.window})
  const uploads=[]
  t.mock.method(globalThis,'fetch',async(url,opts)=>{
    assert.equal(url,'https://services-stg.psy-protocol.xyz/api/v1/contract/abi/pending')
    assert.equal(opts.method,'POST')
    uploads.push(JSON.parse(opts.body))
    return Response.json({success:true,data:{content_hash:hash,status:'stored'}})
  })
  return {psy,ops,uploads}
}
test('pair launch submits only locally compiled methods, preserves the score-only namespace and binds public metadata',async t=>{
  const {ops,uploads}=fixtureWallet(t)
  const score=await prepareRelease(source)
  const pair=await prepareRelease(source,{pair:true})
  assert.equal(pair.entry.binding,score.entry.binding)
  assert.notEqual(pair.entry.codeHash,score.entry.codeHash)
  assert.equal(await deploy(pair,pilot),hash)
  assert.deepEqual(progress(pair,pilot),{deployment:hash})
  assert.deepEqual(progress(score,pilot),{})
  await assert.rejects(deploy(pair,pilot),/already requested/)
  assert.throws(()=>settle(pair,pilot),/two games/)
  assert.deepEqual(ops,[[pilot.address,pair.artifact.circuit_definitions,pair.artifact.abi]])
  assert.deepEqual(uploads,[{content_hash:hash,abi:pair.artifact.abi,metadata:{psy_arcade_v3:pair.entry}}])
  const row={deployer:42,contract_id:7000,checkpoint_id:66,metadata:uploads[0].metadata}
  assert.equal((await pairCandidate(row)).binding,pair.entry.binding)
  row.metadata.psy_arcade_v3.html+=' '
  await assert.rejects(pairCandidate(row))
})
test('unsupported wallets and wrong method sets cannot initiate an NFT release',async t=>{
  const {psy,ops,uploads}=fixtureWallet(t)
  const pair=await prepareRelease(source,{pair:true})
  psy.version='0.4.50.1'
  await assert.rejects(deploy(pair,pilot),/0.4.50.2/)
  await assert.rejects(registerMetadata(hash,(await prepareRelease(source)).artifact,pair.entry,true))
  assert.deepEqual(progress(pair,pilot),{})
  assert.equal(ops.length+uploads.length,0)
})
test('Aster has two winning routes and both qualify for paired settlement',()=>{
  const wins=[]
  for(let n=0;n<256;n++){
    let m=0
    for(let i=0;i<8;i++)m+=(1+((n>>i)&1))*4**i
    const result=replay(source.game.rules,m)
    if(result.win)wins.push([m,result.points])
  }
  assert.deepEqual(wins,[[38245,30],[38501,32]])
})
