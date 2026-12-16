import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {candidate, firstRound, bindingHash, communityGame} from '../src/community.js'
import {creatorId} from '../src/creator-catalog.js'
import {validateEntry} from '../src/creator-rules.js'

const example=f=>readFileSync(new URL('../examples/duskseed/'+f,import.meta.url),'utf8')
const meta={game:JSON.parse(example('game.json')),html:example('scene.html'),
  binding:'7f1c7d35c158b05d27b33bddf74d576fdbf48e7f71e8bdbfe7e7e28b5beefcb3',
  codeHash:'f970de5d76fd5f6fd379542523251a9fef1579b6dc4487eec31fc9e3389d103e'}
const row={contract_id:1583,deployer:994800,checkpoint_id:41,metadata:{psy_arcade_v2:meta}}
const verify=async()=>{}
const before=[0,0,0,0,0,0,0,0]
const first=[1,38294,10,19,19,1,53,1]
const later=[2,0,0,0,19,1,109,0]
function history({head=99,initial=before,result=first}={}){
  return {head,async leaf(cp,i){
    const values=cp<68?initial:cp<115?result:later
    return values.slice(i*4,i*4+4)
  }}
}

test('independent canonical digest and compiler match Duskseed',async()=>{
  const entry=await candidate(row)
  assert.equal(entry.proof.codeHash,meta.codeHash)
  assert.equal(entry.proof.moves,38294)
  assert.equal(await bindingHash(Object.fromEntries(Object.entries(meta.game).reverse()),meta.html),meta.binding)
  assert.equal(creatorId('community-1583'),false)
  assert.equal(creatorId('community'),false)
  for(const cid of [-1,0,0x100000000,1.5,'1583'])await assert.rejects(communityGame(cid))
})

test('changing only a title, a rule, a scene or a claimed hash cannot reuse the contract',async()=>{
  for(const change of [m=>{m.html+=' '},m=>{m.game.title='Imposter'},m=>{m.game.rules.target=1},
     m=>{m.codeHash='0'.repeat(64)},m=>{m.binding='0'.repeat(64)}]){
    const clone=structuredClone(row),m=clone.metadata.psy_arcade_v2
    change(m)
    await assert.rejects(candidate(clone))
  }
  const clone=structuredClone(row),m=clone.metadata.psy_arcade_v2
  m.html+='!'
  m.binding=await bindingHash(m.game,m.html)
  await assert.rejects(candidate(clone))
})

test('locate first confirmation even after the developer plays again',async()=>{
  for(const head of [68,99,1000000]){
    const calls=[]
    const entry=await firstRound(await candidate(row),history({head}),async(_,cp)=>calls.push(cp))
    assert.equal(entry.proof.cp,68)
    assert.equal(entry.proof.execution,53)
    for(const cp of [41,53,68,head])assert.ok(calls.includes(cp))
    assert.equal(validateEntry(entry),entry)
    assert.equal(entry.proof.txHash,undefined)
  }
})

test('reject pending, wrong first score, unexpected state, or changed runtime code',async()=>{
  const entry=await candidate(row)
  await assert.rejects(firstRound(entry,history({head:65}),verify))
  for(const field of ['initial','result'])for(let i=0;i<8;i++){
    const words=[...(field==='initial'?before:first)]
    words[i]=i===6?0xffffffff:words[i]+1
    await assert.rejects(firstRound(entry,history({[field]:words}),verify))
  }
  for(const fail of [41,53,68,99])await assert.rejects(firstRound(entry,history(),async(_,cp)=>{
    if(cp===fail)throw Error('wrong code')
  }))
})
