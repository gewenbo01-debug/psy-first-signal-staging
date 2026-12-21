import assert from 'node:assert/strict'
import test from 'node:test'
import {communityGame,communityPage,communitySnapshots,firstRound,bindingHash} from '../src/community.js'
import {releaseCode} from '../src/arcade-circuit.js'
import {savedGames} from '../src/fast-games.js'
import {readSnapshot,releaseKey} from '../src/fast-releases.js'
import {sha256} from '../src/creator-chain.js'

const star=await readSnapshot(1584)
const empty=Array(8).fill(0)
const slots=p=>[1,p.moves,p.state,p.points,p.points,1,p.execution,1]
const match=p=>[p.deployCp,p.execution,p.cp]

test('Only three exact, pinned game and receipt pairs can load without Staging',async t=>{
  let reads=0
  t.mock.method(globalThis,'fetch',async()=>{reads++;throw Error('Offline')})
  const cards=await communitySnapshots()
  assert.deepEqual(cards.map(c=>c.cid),[1636,1584,1583])
  for(const card of cards){
    const {game,html,proof:p}=await readSnapshot(card.cid)
    assert.equal(await bindingHash(game,html),p.binding)
    assert.equal(await sha256(releaseCode(game.rules,p.binding)),p.codeHash)
    assert.equal(card.snapshot,true)
    assert.equal(card.author,p.uid)
    assert.equal((await communityGame(card.cid)),card)
    assert.ok(Object.isFrozen(card))
  }
  assert.equal(cards[0].parent.cid,1584)
  assert.equal(reads,0)
  await assert.rejects(readSnapshot(1584,savedGames[1636]))
  await assert.rejects(readSnapshot(1600,savedGames[1584]))
  await assert.rejects(readSnapshot(1584,savedGames[1584].replace('Starweave','Othername')))
  await assert.rejects(readSnapshot(1584,savedGames[1584].replace('416642','416643')))
  await assert.rejects(communityGame(1584,{live:true}))
  await assert.rejects(communityGame(1600))
  assert.equal(reads,2)
})

function history(entry,{cp=entry.proof.cp,head=cp+70000,prior=empty,after=slots(entry.proof),later=after}={}){
  const reads=[]
  return {head,reads,async leaf(at,i){
    reads.push([at,i])
    const values=at<cp?prior:at===cp?after:later
    return values.slice(i*4,i*4+4)
  }}
}

test('Pinned checkpoints replace the search, never the before, after or code checks',async()=>{
  for(const cid of [1583,1584,1636]){
    const entry=await readSnapshot(cid)
    const {proof:p}=entry
    const h=history(entry,{later:[2,0,0,0,p.points,1,p.cp+10,0]})
    const code=[]
    const ready=await firstRound(entry,h,async(_,at)=>code.push(at))
    assert.deepEqual(ready.proof,p)
    assert.deepEqual(new Set(code),new Set([...match(p),h.head]))
    assert.equal(h.reads.length,6)
    for(const at of [p.cp-1,p.cp,h.head])for(const i of [0,1])
      assert.ok(h.reads.some(([n,k])=>n===at&&k===i))
    for(const at of code)await assert.rejects(firstRound(entry,h,async(_,n)=>{
      if(n===at)throw Error('Runtime mismatch')
    }),/Runtime mismatch/)
    const bad=slots(p)
    bad[3]++
    await assert.rejects(firstRound(entry,history(entry,{after:bad}),async()=>{}))
    await assert.rejects(firstRound(entry,history(entry,{prior:[0,0,0,0,1,0,0,0]}),async()=>{}))
    await assert.rejects(firstRound(entry,history(entry,{head:p.cp-1}),async()=>{}))
  }
})

test('If the indexed release has a different boundary, search history and verify the actual one',async()=>{
  const h=history(star,{cp:star.proof.cp+2})
  const codes=[]
  const ready=await firstRound(star,h,async(_,cp)=>codes.push(cp))
  assert.equal(ready.proof.cp,star.proof.cp+2)
  assert.ok(codes.includes(star.proof.cp+2))
  assert.ok(h.reads.length>6)
})

test('Only validated hints persist. Reject corrupted results and recover from forged or broken local hints',async t=>{
  let raw, writes=0
  const localStorage={getItem:()=>raw,setItem:(_,s)=>{writes++;raw=s}}
  const previous=Object.getOwnPropertyDescriptor(globalThis,'window')
  Object.defineProperty(globalThis,'window',{configurable:true,value:{localStorage}})
  t.after(()=>{if(previous)Object.defineProperty(globalThis,'window',previous);else delete globalThis.window})
  const entry=structuredClone(star),p=entry.proof
  p.cid=784
  const h=history(entry)
  const verify=async()=>{}
  await assert.rejects(firstRound(entry,h,async()=>{throw Error('Wrong code')}))
  assert.equal(writes,0)
  await firstRound(entry,h,verify)
  assert.equal(writes,1)
  assert.deepEqual(JSON.parse(raw),[[releaseKey(p),p.cp]])
  const quick=history(entry)
  await firstRound(entry,quick,verify)
  assert.equal(quick.reads.length,6)
  assert.equal(writes,1)
  for(const fake of ['broken',JSON.stringify([[releaseKey(p),p.cp+7]]),JSON.stringify([[releaseKey(p),p.cp-1]])]){
    raw=fake
    assert.equal((await firstRound(entry,history(entry),verify)).proof.cp,p.cp)
  }
  const wrong=slots(p)
  wrong[2]++
  await assert.rejects(firstRound(entry,history(entry,{after:wrong}),verify))
  localStorage.getItem=()=>{throw Error('Storage denied')}
  localStorage.setItem=localStorage.getItem
  assert.equal((await firstRound(entry,history(entry),verify)).proof.cp,p.cp)
})

function mockReads(t,entries){
  const counters=new Map()
  const byId=new Map(entries.map(entry=>[entry.proof.cid,entry]))
  const row=({game,html,proof:p})=>({contract_id:p.cid,deployer:p.uid,checkpoint_id:p.deployCp,
    metadata:{psy_arcade_v2:{game,html,binding:p.binding,codeHash:p.codeHash}}})
  const count=k=>counters.get(k)??0
  t.mock.method(globalThis,'fetch',async(url,options)=>{
    if(!options.body){
      const search=url.includes('/search/contracts?')
      const key=search?'index':'info'
      counters.set(key,count(key)+1)
      const data=search?entries.map(row):row(byId.get(Number(new URL(url).searchParams.get('contract_id'))))
      return Response.json({success:true,data})
    }
    const {method,params}=JSON.parse(options.body)
    counters.set(method,count(method)+1)
    let result
    if(method==='psy_get_latest_checkpoint_id')result=999999
    else if(method==='psy_check_user_id_in_realm')result=true
    else if(method==='psy_get_user_contract_state_tree_leaf_hash'){
      const [cp,,cid,i]=params
      const p=byId.get(cid).proof
      result=(cp<p.cp?empty:slots(p)).slice(i*4,i*4+4).reverse().map(n=>n.toString(16).padStart(16,'0')).join('')
    }else if(method==='psy_get_contract_code_definition'){
      const {game,proof:p}=byId.get(params[1])
      const code=Array.from(releaseCode(game.rules,p.binding))
      result={state_tree_height:3,functions:[{method_id:397247112,num_inputs:2,num_outputs:0,vm_type:1,code}]}
    }else throw Error('Unexpected method')
    return Response.json({result})
  })
  return count
}

test('Live discovery shares headers and simultaneous loads, with refresh bypassing saved and cached releases',async t=>{
  const index=[star,await readSnapshot(1636),await readSnapshot(1583)]
  const count=mockReads(t,index)
  const cards=[]
  const result=await communityPage(0,card=>cards.push(card))
  assert.deepEqual(result,{more:false,rejected:0})
  assert.equal(cards.length,3)
  assert.ok(cards.every(card=>card.snapshot===false))
  assert.equal(count('psy_get_latest_checkpoint_id'),1)
  assert.equal(count('psy_check_user_id_in_realm'),1)
  assert.equal(count('psy_get_user_contract_state_tree_leaf_hash'),18)
  assert.equal(count('psy_get_contract_code_definition'),12)
  assert.equal((await communityGame(1584)).snapshot,false)
  assert.equal(count('info'),0)
  // A modified index row must never be promoted using a cached digest.
  index[0]={...star,html:star.html+'!'}
  const promoted=[]
  assert.equal((await communityPage(0,card=>promoted.push(card))).rejected,1)
  assert.ok(!promoted.some(card=>card.cid===star.proof.cid))
  index[0]=star
  const [a,b]=await Promise.all([communityGame(1584,{live:true}),communityGame(1584,{live:true})])
  assert.equal(a,b)
  assert.equal(count('info'),1)
  assert.equal(count('psy_get_latest_checkpoint_id'),2)
  assert.equal(count('psy_get_contract_code_definition'),16)
  const now=Date.now()
  t.mock.method(Date,'now',()=>now+120001)
  assert.equal((await communityGame(1584)).snapshot,true)
})
