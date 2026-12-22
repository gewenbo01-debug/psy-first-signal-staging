import test from 'node:test'
import assert from 'node:assert/strict'
import {passLink,readInvitation,exportPass,authorizePass,verifyPassCode} from '../src/moon-pass.js'

const pair={owner:994800,delegate:1317800,cid:1657}
const active={...pair,nonce:1,cp:100,deadline:455,active:true,claimed:false}
const runs=[10856025,10856793]

test('public links carry only bounded distinct IDs and never supply an authorization policy',()=>{
  assert.deepEqual(passLink('#moon-mirror?pass=994800.1317800'),pair)
  assert.equal(passLink('#moon-mirror'),null)
  assert.deepEqual(readInvitation(JSON.stringify(pair)),pair)
  for(const value of ['1.1','1.0','1.2097152','01.2','1.2&scope=other','2.3.4','2.-1'])
    assert.throws(()=>passLink('#moon-mirror?pass='+value))
  for(const value of [{...pair,key:'extra'},{...pair,owner:1.1},{...pair,cid:1581},{...pair,delegate:'42'}])
    assert.throws(()=>readInvitation(JSON.stringify(value)))
})

test('export requires two real winning words and an open grant window',()=>{
  assert.deepEqual(JSON.parse(exportPass({...active,unrelated:'ignored'},runs)),
    {schema:'psy.moon-pass.v1',...pair,nonce:1,runs})
  for(const bad of [{active:false},{claimed:true},{nonce:0},{cp:455},{deadline:0}])
    assert.throws(()=>exportPass({...active,...bad},runs))
  for(const data of [[],[runs[0]],[0,0],[...runs,1],[...runs.slice(0,1),3]])assert.throws(()=>exportPass(active,data))
})

test('wrong owner or wrong code stops a grant before any transaction',async t=>{
  const current=globalThis.window
  t.after(()=>{globalThis.window=current})
  let writes=0
  globalThis.window={psy:{requestAccounts:async()=>['pilot'],accounts:async()=>['pilot'],
    request:async({method})=>method==='psy_getUserId'?42:
      {coordinator_configs:[{rpc_url:['https://coordinator-stg.psy-protocol.xyz']}]},
    sendTransaction:async()=>{writes++}}}
  await assert.rejects(authorizePass(pair),/owner ID/)
  t.mock.method(globalThis,'fetch',async()=>Response.json({result:{state_tree_height:4,functions:[]}}))
  await assert.rejects(verifyPassCode(101),/mismatch/)
  assert.equal(writes,0)
})
