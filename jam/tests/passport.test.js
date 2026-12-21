import test from 'node:test'
import assert from 'node:assert/strict'
import {createProfile} from '../src/profile.js'
import {readPassport,recordDaily,recordChallenge,recordRelease,recordRemix} from '../src/passport.js'
import {board,makeMatch} from '../src/circuit.js'
import {makeDuel} from '../src/duel.js'

// A fresh storage wrapper simulates a page reload without sharing tab memory.
function session(){
  const values = new Map()
  return () => createProfile({
    get length(){return values.size},
    key:i=>[...values.keys()][i],
    getItem:k=>values.get(k),
    setItem:(k,v)=>values.set(k,v)
  })
}
const sprint = {id:'community-1636',max:13}
const challenge = {gameId:'community-1584',hash:'#challenge/community-1584/1.1w5.b08c645183f3e8f4670d8a107a1c6014',points:9,rival:8}
const launch = {cid:1584,uid:994800,title:'Starweave'}
const remix = {parentCid:1584,parentUid:994800,cid:1640,uid:21}
const day = '2024-02-29', now = Date.parse(day)
const daily = {day,points:23,won:false}

test('Pilot and Challenger count each game and beaten replay once, even after a rematch',()=>{
  const open=session(), p=open()
  assert.equal(readPassport(now,p).level,1)
  p.finish(sprint,0)
  p.finish(sprint,13)
  const first=readPassport(now,open())
  assert.equal(first.xp,10)
  assert.equal(first.badges.pilot,true)
  assert.equal(first.games,1)
  assert.equal(recordChallenge({...challenge,points:8},p),false)
  assert.equal(recordChallenge({...challenge,points:1},p),false)
  assert.equal(readPassport(now,p).badges.challenger,false)
  recordChallenge(challenge,p)
  recordChallenge({...challenge,points:13},open())
  const pulse = {gameId:'pulse',points:100,rival:0}
  const target = [null,null,null,null,null]
  recordChallenge({...pulse,hash:makeDuel('pulse',target)},open())
  recordChallenge({...pulse,hash:makeDuel('pulse',target,[1,2,3,4,5])},p)
  const stats=readPassport(now,open())
  assert.equal(stats.wins,2)
  assert.equal(stats.badges.challenger,true)
  assert.equal(stats.xp,50)
})

test('winning a second Star Circuit replay with the same seed grants no extra XP',()=>{
  const p=session()()
  const game={id:'star-circuit',max:162}
  const result = {gameId:game.id,points:2,rival:1}
  for(const seed of [98219,98219,719]){
    const runs=[0,1,2].map(i=>board(seed,i).solution)
    p.finish(game,111)
    recordChallenge({...result,hash:makeMatch({mode:'match',seed,runs})},p)
    recordChallenge({...result,hash:makeMatch({mode:'match',seed,runs,prior:runs})},p)
    recordChallenge({...result,hash:makeMatch({mode:'tiebreaker',seed,runs:runs.slice(0,1)})},p)
  }
  assert.equal(readPassport(now,p).wins,2)
  assert.equal(readPassport(now,p).xp,50)
})

test('Daily UTC streak carries through yesterday and keeps Orbit after a missed day',()=>{
  const open=session(), p=open()
  const first=new Date('2024-02-29T07:59:59.999+08:00')
  assert.equal(recordDaily(daily,first,p),false)
  recordDaily({...daily,day:'2024-02-28'},first,p)
  assert.equal(readPassport(now,open()).streak,1)
  assert.equal(readPassport(now,p).today,false)
  recordDaily(daily,now,p)
  recordDaily({...daily,points:40,won:true},now,open())
  recordDaily({...daily,points:4},now,p)
  assert.deepEqual(p.circuitProgress(now),{today:true,todayWon:true,todayBest:40,
    dailyDays:2,streak:2,bestStreak:2})
  assert.equal(readPassport(now,p).xp,30)
  assert.throws(()=>p.equip('orbit',[]))
  recordDaily({...daily,day:'2024-03-01'},Date.parse('2024-03-01'),p)
  const stats = readPassport(Date.parse('2024-03-03'),open())
  assert.equal(stats.streak,0)
  assert.equal(stats.dailyDays,3)
  assert.equal(stats.badges.regular,true)
  assert.equal(stats.bestStreak,3)
  assert.equal(p.equip('orbit',[]),true)
  assert.equal(open().current([]),'orbit')
  assert.equal(p.available('coral',[]),false)
  recordDaily({...daily,day:'2024-03-03'},Date.parse('2024-03-03'),p)
  assert.equal(readPassport(Date.parse('2024-03-03'),p).streak,1)
  assert.equal(open().current([]),'orbit')
})

test('Creator XP and credit require a recorded parent and distinct authors',()=>{
  const open=session(),p=open()
  assert.equal(recordRemix(remix,p),false)
  recordRelease(launch,p)
  recordRelease(launch,open())
  assert.equal(recordRemix({...remix,uid:launch.uid},p),false)
  assert.equal(recordRemix({...remix,parentUid:2},p),false)
  assert.equal(recordRemix({...remix,cid:launch.cid},p),false)
  assert.equal(readPassport(now,p).badges.remixed,false)
  recordRemix(remix,p)
  recordRemix(remix,open())
  const other = {...launch,cid:1800,title:'Lunar Relay'}
  recordRelease(other,p)
  const stats=readPassport(now,open())
  assert.deepEqual(stats.releases,[other,launch])
  assert.equal(stats.remixes,1)
  assert.equal(stats.badges.remixed,true)
  assert.equal(stats.badges.creator,true)
  assert.equal(stats.badges.pilot,false)
  assert.equal(stats.xp,125)
  assert.equal(stats.level,2)
  assert.equal(stats.levelXP,25)
  assert.equal(stats.nextLevelXP,100)
})

test('invalid dates, results, foreign game IDs and malformed local data are ignored',()=>{
  const p=session()()
  for(const bad of [null,{points:Infinity},{points:-1},{points:2.1},{day:'2024-02-31'},{won:'yes'}]){
    assert.equal(recordDaily(bad?{...daily,...bad}:null,now,p),false)
  }
  for(const bad of [null,{uid:0},{cid:3.5},{title:'<tag>'},{title:'New\nTitle'},{title:'X'.repeat(29)}])
    assert.equal(recordRelease(bad?{...launch,...bad}:null,p),false)
  for(const bad of [null,{hash:'invalid'},{gameId:'star-circuit'},{rival:-1},{points:Infinity},{points:1.5}])
    assert.equal(recordChallenge(bad?{...challenge,...bad}:null,p),false)
  for(const [key,value] of [
    ['psy-arcade:passport:v1:win:invalid','1'],
    ['psy-arcade:passport:v1:remix:2682','{'],
    ['psy-arcade:passport:v1:release:1584','{"title":"<style>","uid":1}'],
    ['psy-arcade:circuit-day:v1:2024-02-31','{"points":5,"won":true}'],
    ['psy-arcade:circuit-day:v1:2024-02-28','null'],
    ['psy-arcade:circuit-day:v1:2024-02-29','{"points":99999,"won":true}']
  ]) p.write(key,value)
  const stats=readPassport(now,p)
  assert.equal(stats.xp,0)
  assert.deepEqual(stats.releases,[])
  assert.ok(!Object.values(stats.badges).includes(true))
})

test('a blocked storage getter falls back to one tab for the UI and game host',()=>{
  const initial=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
  try{
    Object.defineProperty(globalThis,'localStorage',{configurable:true,get(){throw Error('Blocked')}})
    const p=createProfile()
    assert.equal(p.finish(sprint,9).saved,false)
    recordChallenge(challenge)
    recordRelease(launch)
    recordRemix(remix)
    recordDaily(daily,now)
    const stats=readPassport(now)
    assert.equal(stats.saved,false)
    assert.equal(stats.games,1)
    assert.equal(stats.xp,120)
    assert.equal(createProfile().best(sprint),9)
    assert.equal(readPassport(now,session()()).xp,0)
  }finally{
    if(initial)Object.defineProperty(globalThis,'localStorage',initial)
    else delete globalThis.localStorage
  }
})
