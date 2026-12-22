import assert from 'node:assert/strict'
import test from 'node:test'
import {shareCardData} from '../src/share-card.js'
import {FLIGHT_ID} from '../src/flight-config.js'
import {makeDuel} from '../src/duel.js'
import {makeMatch,board} from '../src/circuit.js'
import {tierLinks} from '../src/challenge.js'
import {COURSES} from '../src/game.js'
import {encode,custom,daily} from '../src/rush.js'

const base='https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/'
const pilot={cid:FLIGHT_ID,season:1,uid:994800,crew:1,cp:464834,lastCp:464674,mask:7,round:1,trialCount:1,xp:200,level:3}
const local={score:8,title:'Starweave',max:13,challenge:tierLinks[8],crew:'Ghost'}

test('Passport exports public fields only and uses the pinned profile route',()=>{
  const card=shareCardData({state:{...pilot,address:'PRIVATE',rank:'PRIVATE',tokenId:'PRIVATE'},challenge:'#launch',title:'PRIVATE'})
  assert.equal(card.verified,true)
  assert.equal(card.url,base+'#pilot/994800')
  assert.equal(card.title,'Pilot #994800')
  assert.equal(card.value,'Level 3')
  assert.equal(card.suffix,'Pilot')
  assert.match(card.details,/200 XP.*3\/3 stamps.*1 trial/)
  assert.equal(card.crew,'Psychonaut')
  assert.ok(!JSON.stringify(card).includes('PRIVATE'))
})

test('A practice result cannot override verified fields or promote itself to a pilot card',()=>{
  const card=shareCardData({...local,...pilot,verified:true})
  assert.equal(card.verified,false)
  assert.equal(card.url,base+tierLinks[8])
  assert.equal(card.value,'8')
  assert.equal(card.label,'Local result')
  assert.doesNotMatch(card.text,/verified|Staging|994800|Pilot/)
  for(const patch of [{uid:0},{uid:'994800'},{cid:FLIGHT_ID+1},{level:50},{xp:100000},{mask:3},{crew:0},
    {season:2},{trialCount:-1},{lastCp:pilot.cp+1},{round:0}]){
    assert.throws(()=>shareCardData({state:{...pilot,...patch}}))
  }
  assert.throws(()=>shareCardData({state:null,...local}))
})

test('Score cards reject instructions, arbitrary origins, credentials and private routes',()=>{
  for (const challenge of ['#passport','#pilot/42','#launch','javascript:void(0)','//remote.invalid/'+tierLinks[8],
      'https://remote.invalid/'+tierLinks[8],base+'?session=secret'+tierLinks[8],base+'foo'+tierLinks[8],
      base.replace('://','://guest:secret@')+tierLinks[8],base+tierLinks[8]+'?spoof=1','#duel/unknown/1.1111111111.deadbeef']){
    assert.throws(()=>shareCardData({...local,challenge}),challenge)
  }
  assert.equal(shareCardData({...local,challenge:base+tierLinks[8]}).url,base+tierLinks[8])
  for (const score of ['8',NaN,-1,8.5,14,Infinity]) assert.throws(()=>shareCardData({...local,score}))
  const polluted=shareCardData({...local,title:'<img src=x onerror=run()>',crew:'evil.svg'})
  assert.equal(polluted.title,'Arcade challenge')
  assert.equal(polluted.crew,'Psychonaut')
  assert.doesNotMatch(JSON.stringify(polluted),/evil|onerror/)
})

test('Daily and best-of-three cards replay the same boards and validate the total',()=>{
  const seed=3
  for(const mode of ['match','tiebreaker']){
    const grids=Array.from({length:mode==='match'?3:1},(_,i)=>board(seed,i))
    const runs=grids.map(g=>g.solution)
    const challenge=makeMatch({seed,mode,runs,prior:runs})
    const score=grids.reduce((sum,g)=>sum+g.max,0)
    const card=shareCardData({score,challenge,crew:2})
    assert.equal(card.title,'Star Circuit')
    assert.equal(card.value,String(score))
    assert.equal(card.url,base+challenge)
    assert.equal(card.crew,'Ghost')
    assert.match(card.details,/tied/i)
    assert.throws(()=>shareCardData({score:score-1,challenge}))
    assert.throws(()=>shareCardData({score,challenge:challenge.slice(0,-1)}))
  }
})

test('Pulse Lab and Moon Mirror cards keep duel moves and prior rounds intact',()=>{
  for(const [id,title,choices] of [['pulse','Pulse Lab',[84,84,84,null,84]],
      ['moon-mirror','Moon Mirror',Array(12).fill(null)]]){
    const challenge=makeDuel(id,choices,choices)
    const card=shareCardData({title,score:id==='pulse'?400:0,challenge,crew:'66'})
    assert.equal(card.url,base+challenge)
    assert.equal(card.verified,false)
    assert.equal(card.crew,'66')
    assert.throws(()=>shareCardData({title:'Other game',score:0,challenge}))
    assert.throws(()=>shareCardData({title,score:0,challenge:challenge.slice(0,-1)}))
  }
})

test('High ranks and perfect scores use real progression, never an NFT claim',()=>{
  const card=shareCardData({state:{...pilot,crew:3,round:95,trialCount:95,xp:4900,level:50}})
  assert.equal(card.suffix,'Architect')
  assert.equal(card.crew,'66')
  assert.doesNotMatch(JSON.stringify(card),/NFT|collect/i)
  const perfect=shareCardData({score:1500,max:1500,title:'Moon Mirror'})
  assert.equal(perfect.details,'Perfect score')
  assert.equal(perfect.url,base+'#games')
})

test('Classic cards reveal only the selected course and ring count, even for a settled result',()=>{
  for(const course of COURSES){
    const card=shareCardData({classic:course.code,score:8,address:'PRIVATE',context:{uid:994800},
      receipts:['PRIVATE'],routeKey:'PRIVATE',challenge:tierLinks[8],settled:true})
    assert.equal(card.verified,false)
    assert.equal(card.url,base)
    assert.equal(card.value,'8 / 8')
    assert.ok(card.details.includes(course.name))
    assert.doesNotMatch(JSON.stringify(card),/PRIVATE|994800|Staging|challenge|#pilot/)
  }
  for(const score of [-1,'8',8.5,9])assert.throws(()=>shareCardData({classic:COURSES[0].code,score}))
  assert.throws(()=>shareCardData({classic:0,score:8}))
})

test('Rush cards derive scores only from complete daily and custom ghosts and omit playtest tracking',()=>{
  for(const course of [daily('2026-12-22'),custom(Array(16).fill(2))]){
    const moves=course.lanes.map(lane=>({lane,boost:86}))
    const hash=encode(course,moves)
    const card=shareCardData({rush:hash,score:10,verified:true,invite:'PRIVATE',uid:994800})
    assert.equal(card.verified,false)
    assert.equal(card.url,base+hash)
    assert.equal(card.value,'3,740')
    assert.match(card.details,/16\/16 hits.*16 boosts.*Gold/)
    assert.doesNotMatch(JSON.stringify(card),/PRIVATE|994800|Staging|#pilot/)
    for(const wrong of [hash+'~PRIVATE',encode(course),hash.slice(0,-1),'#rush',base+hash]){
      assert.throws(()=>shareCardData({rush:wrong}))
    }
  }
})
