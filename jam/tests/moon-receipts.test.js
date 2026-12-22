import test from 'node:test'
import assert from 'node:assert/strict'
import {grantTx,settlementTx,verifyRun} from '../scripts/moon-receipts.mjs'

function example(){
  const batch=(content_hash,user_id,included_checkpoint_id,fees_collected,start,words)=>({
    content_hash,owner_user_id:user_id,included_checkpoint_id,status:'included',tx_type:'UserEndcap',
    result:{user_id,fees_collected},
    slot_updates:words.map((word,i)=>({contract_id:1657,slot_index:start+i,old_value:'0',new_value:String(word)}))
  })
  return [
    batch(grantTx,994800,474467,1000004000,0,[1,1317800,474815,474455]),
    batch(settlementTx,1317800,474496,1000006000,4,[994800,1,474485,2680,10856025,10856793,1500,1180,
      '16346384674489019301','15450216218610774794','9852674171252922832','9926189221669331618',
      '11577263296955904623','16726653939267496068','6813205322355800240','5761149034279476306']),
    {cid:1657,owner:994800,delegate:1317800,cp:474816,active:false,claimed:true,total:2680,
     tokenId:'0x89c0e88182e962a288bbbaf5013259d0d66a31cac546330ae2da06412cceaba5'}
  ]
}

test('Moon Pass receipt remains valid after expiry regardless of slot order',()=>{
  const [a,b,state]=example()
  b.slot_updates.reverse()
  b.slot_updates.push({contract_id:0,slot_index:0,old_value:'0',new_value:'58000'})
  assert.deepEqual(verifyRun(a,b,state).scores,[1500,1180])
})

test('Moon Pass rejects edits to any grant or mint field and duplicate slots',()=>{
  for(const [batch,count] of [[0,4],[1,16]]){
    for(let i=0;i<count;i++){
      const copy=example()
      copy[batch].slot_updates[i].new_value='0'
      assert.throws(()=>verifyRun(...copy),/receipt mismatch/)
    }
    const copy=example()
    copy[batch].slot_updates[1].slot_index=copy[batch].slot_updates[0].slot_index
    assert.throws(()=>verifyRun(...copy),/receipt mismatch/)
  }
})

test('Moon Pass fails on wrong signer, fee, receipt, inclusion or current owner',()=>{
  for(const i of [0,1]){
    for(const change of [{owner_user_id:5},{content_hash:'bad'},{included_checkpoint_id:474485},
      {status:'pending'},{result:{user_id:example()[i].owner_user_id,fees_collected:1}}]){
      const copy=example()
      Object.assign(copy[i],change)
      assert.throws(()=>verifyRun(...copy),/receipt mismatch/)
    }
  }
  for(const change of [{claimed:false},{cp:474495},{tokenId:'0x00'},{owner:1},{total:1500}]){
    const [a,b,state]=example()
    assert.throws(()=>verifyRun(a,b,{...state,...change}),/reference mint/)
  }
})
