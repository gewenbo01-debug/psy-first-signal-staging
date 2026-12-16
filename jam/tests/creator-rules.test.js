import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {validId,validateGame,validateListing,validateEntry,evaluate,replay} from '../src/creator-rules.js'
import {sha256,verifyGame,settleGame,hasPendingGame,checkGame} from '../src/creator-chain.js'
import {decodeGame} from '../src/creator-catalog.js'

const bytes=[0,1,255,7]
const codeHash=createHash('sha256').update(Uint8Array.from(bytes)).digest('hex')
const transaction='af'.repeat(32)
const labels={id:'catch-light',title:'Catch Light',pitch:'Collect light and release it in pairs.',genre:'Puzzle',crew:'66'}
const game={
  ...labels,buttons:['Collect','Release'],solution:[1,2,1,2],
  rules:{turns:4,actions:2,start:0,target:40,table:[
    [[0,0],[1,10],[0,0]],[[0,0],[1,0],[0,20]]
  ]}
}
const proof={
  cid:71,uid:42,deployHash:'1b'.repeat(32),deployCp:10,txHash:'2a'.repeat(32),cp:20,execution:17,
  moves:153,state:0,points:60,win:true,artifactHash:'cc'.repeat(32),codeHash,methodId:397247112
}
const entry={game,html:'<canvas></canvas>',proof}
const winning=[1,153,0,60,60,1,17,1]
const losing=[1,1,1,1]
const empty=()=>Array(8).fill(0)

test('Release IDs, labels, listing digests and scene byte limits',async()=>{
  assert.equal(await sha256(Uint8Array.from(bytes)),codeHash)
  for(const id of ['abc','arc-3-a','a'.repeat(30)])assert.ok(validId(id))
  for(const id of ['ab','a'.repeat(31),'arc--3','Arc','2arc','a/b','../a','arc-',null])assert.equal(validId(id),false)
  const listing={...labels,max:60,sha256:codeHash}
  assert.equal(validateListing(listing),listing)
  for(const bad of [{title:'<b>'},{pitch:'short'},{id:'two words'},{crew:'66 '},{genre:'Miner'},
    {title:'abc\u202edef'},{pitch:'Foo\nBar Baz'},{max:14986},{max:0},{sha256:codeHash.toUpperCase()},{cid:71}]){
    assert.throws(()=>validateListing({...listing,...bad}))
  }
  const scene='界'.repeat(16384)
  assert.ok(validateEntry({...entry,html:scene}))
  assert.throws(()=>validateEntry({...entry,html:scene+'!'}))
  const preview={...entry,proof:null}
  assert.equal(validateEntry(preview,true),preview)
  assert.throws(()=>validateEntry(preview))
  assert.throws(()=>validateEntry({...entry,script:'run'}))
})

test('Independently score every four-turn replay, including timeouts and forbidden actions',()=>{
  const {rules}=validateGame(game)
  assert.deepEqual(evaluate(rules,[1,2,1]),{state:1,points:40,win:false,moves:25})
  assert.deepEqual(evaluate(rules,losing),{state:1,points:10,win:false,moves:85})
  for(let moves=0;moves<256;moves++){
    const choices=moves.toString(4).padStart(4,'0').split('').reverse().map(Number)
    if(choices.includes(3)){
      assert.throws(()=>replay(rules,moves))
      continue
    }
    let state=0,points=0
    for(const action of choices){
      if(action===1&&!state)points+=10
      if(action===2&&state)points+=20
      state=Number(action===1)
    }
    const expected={state,points,moves,win:points>=40}
    assert.deepEqual(evaluate(rules,choices),expected)
    assert.deepEqual(replay(rules,moves),expected)
  }
  for(const bad of [-1,256,1.5,'25',null,NaN])assert.throws(()=>replay(rules,bad))
  for(const bad of [[1,2,1,2,1],[1.5],['1'],[true],[null],[-1],Array(2),null])assert.throws(()=>evaluate(rules,bad))
  const max=validateGame({...game,buttons:['A','B','C'],solution:Array(15).fill(3),
    rules:{turns:15,actions:3,start:0,target:14985,table:[[[0,0],[0,0],[0,0],[0,999]]]}})
  assert.deepEqual(replay(max.rules,2**30-1),{moves:2**30-1,points:14985,state:0,win:true})
})

test('Reject invalid transitions, unearned wins, malformed tables and ambiguous controls',()=>{
  for(const patch of [{turns:16},{actions:4},{target:0},{target:61},{start:2},{start:0.25},{extra:1},
    {table:[]},{table:Array(33).fill(game.rules.table[0])},{table:[[[0,0]]]},
    ...[[1,1],[0,1000],[0,-1],[0,true],[0,1,0]].map(edge=>({table:[[[0,0],edge,[0,0]]]})),
    {table:[[[0,1],[0,60],[0,60]]]}])assert.throws(()=>validateGame({...game,rules:{...game.rules,...patch}}))
  for(const patch of [{solution:losing},{solution:[1,2,1,0]},{solution:[1,2,1]},{buttons:['A','A']},
    {buttons:['A',' ']},{buttons:['A']},{points:200}])assert.throws(()=>validateGame({...game,...patch}))
})

test('Preview mode cannot excuse a falsified release receipt',()=>{
  assert.equal(validateEntry(entry),entry)
  for(const [name,bad] of Object.entries({cid:0,uid:2**21,deployHash:'f'.repeat(63),deployCp:20,
    txHash:'0x'+transaction,cp:0,execution:21,moves:85,state:1,points:61,win:1,artifactHash:'x'.repeat(64),
    codeHash:null,methodId:12345,extra:'spoof'})){
    for(const preview of [true,false])
      assert.throws(()=>validateEntry({...entry,proof:{...proof,[name]:bad}},preview),undefined,name)
  }
})

test('The catalog digest binds receipt hashes, creator metadata and the scene to one release',async()=>{
  const encode=o=>new TextEncoder().encode(JSON.stringify(o))
  const bytes=encode(entry)
  const item={...labels,max:3996,sha256:await sha256(bytes)}
  assert.deepEqual(await decodeGame(item,bytes),entry)
  for(const key of ['txHash','artifactHash','deployHash']){
    const forged=encode({...entry,proof:{...proof,[key]:transaction}})
    await assert.rejects(decodeGame(item,forged),/digest/)
  }
  await assert.rejects(decodeGame(item,encode({...entry,html:'<div></div>'})),/digest/)
  await assert.rejects(decodeGame({...item,id:'other-release'},bytes),/listing/)
})

// No transport or wallet leaves this process. Historical reads use the same
// four little-indexed words per big-endian RPC leaf as the Staging adapter.
function offline(t){
  const store=new Map()
  const c={head:20,history:new Map([[19,empty()],[20,winning.slice()]]),calls:[],reads:[],connections:0,
    code:{state_tree_height:3,functions:[{method_id:397247112,num_inputs:2,num_outputs:0,vm_type:1,code:bytes.slice()}]},
    commit(slots){this.history.set(++this.head,slots)},
    submit(){this.commit([2,85,1,10,60,1,20,0]);return {transaction_hash:transaction}}}
  const wallet={
    requestAccounts:async()=>{c.connections++;return ['test']},accounts:async()=>['test'],
    request:async({method})=>method==='psy_getUserId'?42:{coordinator_configs:[{rpc_url:['https://coordinator-stg.psy-protocol.xyz']}]},
    sendTransaction:async(address,call)=>{c.calls.push([address,call]);return c.submit()}
  }
  globalThis.window={psy:wallet,localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)}}
  t.after(()=>{delete globalThis.window})
  t.mock.method(globalThis,'fetch',async(url,{body})=>{
    const {method,params}=JSON.parse(body)
    let result
    if(method==='psy_get_latest_checkpoint_id')result=c.head
    else if(method==='psy_check_user_id_in_realm')result=url==='https://realm0-stg.psy-protocol.xyz'
    else if(method==='psy_get_contract_code_definition')result=c.code
    else if(method==='psy_get_user_contract_state_tree_leaf_hash'){
      c.reads.push(params)
      const [cp,,,leaf]=params
      result=c.history.get(cp).slice(4*leaf,4*leaf+4).reverse().map(n=>n.toString(16).padStart(16,'0')).join('')
    }else throw Error('Unexpected request '+method)
    return {ok:true,json:async()=>({result})}
  })
  return c
}

test('Public proof checks both snapshots and rejects changes to any of the 16 words',async t=>{
  const c=offline(t)
  const after=await verifyGame(entry)
  assert.equal(after.points,60)
  assert.equal(after.checkpoint,17)
  assert.deepEqual(c.reads.sort(),[[19,42,71,0],[19,42,71,1],[20,42,71,0],[20,42,71,1]])
  for(const cp of [19,20])for(let i=0;i<8;i++){
    const slots=c.history.get(cp)
    slots[i]^=1
    await assert.rejects(verifyGame(entry))
    slots[i]^=1
  }
  for(const fields of [{execution:18},{codeHash:'ff'.repeat(32)}])
    await assert.rejects(verifyGame({...entry,proof:{...proof,...fields}}))
  assert.equal(c.connections,0)
  assert.equal(c.calls.length,0)
})

test('Invalid plays fail before connection. Unrecognized bytecode and ABI fail before signing',async t=>{
  const c=offline(t)
  for(const choices of [[1,2,1],[1,2,1,0],[1,2,1,3],[true,2,1,2],null])
    await assert.rejects(settleGame(entry,choices))
  await assert.rejects(settleGame({...entry,proof:null},game.solution))
  assert.equal(c.connections,0)
  const method=c.code.functions[0]
  for(const bad of [{method_id:1},{num_inputs:1},{vm_type:2},{code:[0,1,255,8]},{code:[0,1,255,263]}]){
    c.code.functions=[{...method,...bad}]
    await assert.rejects(settleGame(entry,game.solution),/method/)
  }
  assert.equal(c.calls.length,0)
  assert.equal(hasPendingGame(entry),false)
})

test('Settle once with the current round and packed player moves, preserving a higher best',async t=>{
  const c=offline(t)
  const sending=settleGame(entry,losing)
  await assert.rejects(settleGame(entry,losing),/pending/)
  const result=await sending
  assert.deepEqual(c.calls,[['test',{contract_id:71n,method_name:'settle_game',inputs:[1n,85n]}]])
  assert.deepEqual(result,{cp:21,uid:42,round:2,moves:85,state:1,points:10,best:60,wins:1,checkpoint:20,win:0,hash:transaction})
  assert.equal(hasPendingGame(entry),false)
})

test('A conflicting round is never credited and an inconsistent best requires a read-only recheck',async t=>{
  const c=offline(t)
  c.submit=()=>{c.commit([2,153,0,60,60,2,20,1]);return {hash:transaction}}
  await assert.rejects(settleGame(entry,losing),/different result/)
  assert.equal(hasPendingGame(entry),false)
  c.submit=()=>{c.commit([3,85,1,10,10,2,21,0]);return {hash:transaction}}
  await assert.rejects(settleGame(entry,losing),/best or win count/)
  assert.equal(hasPendingGame(entry),true)
  c.history.get(c.head)[4]=60
  assert.equal((await checkGame(entry)).best,60)
  assert.equal(c.calls.length,2)
})

test('A declined request clears pending state and an uncertain submission recovers without a signer',async t=>{
  const c=offline(t)
  c.submit=()=>{throw Object.assign(Error('Declined'),{code:4001})}
  await assert.rejects(settleGame(entry,game.solution),/Cancelled/)
  assert.equal(hasPendingGame(entry),false)
  const original=setTimeout
  t.mock.method(globalThis,'setTimeout',(fn,ms,...rest)=>ms===2500?queueMicrotask(fn):original(fn,ms,...rest))
  c.submit=()=>({hash:transaction})
  await assert.rejects(settleGame(entry,game.solution),e=>e.pending&&e.hash===transaction)
  assert.equal(hasPendingGame(entry),true)
  await assert.rejects(settleGame(entry,losing),/pending/)
  delete window.psy
  await assert.rejects(checkGame(entry),/waiting/)
  c.commit([2,153,0,60,60,2,20,1])
  assert.equal((await checkGame(entry)).hash,transaction)
  assert.equal(hasPendingGame(entry),false)
  await assert.rejects(checkGame(entry),/No pending/)
  assert.equal(c.calls.length,2)
})
