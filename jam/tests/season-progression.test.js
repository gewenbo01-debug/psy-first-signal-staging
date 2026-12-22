import test from 'node:test'
import assert from 'node:assert/strict'
import {createProfile} from '../src/profile.js'
import {readPassport} from '../src/passport.js'
import {dailyMissions,recordMission,readSeason} from '../src/season.js'
import {mountSeason} from '../src/season-ui.js'
import {board,dailySeed,score} from '../src/circuit.js'
import {dayKey} from '../src/rush.js'
import {savedGames} from '../src/fast-games.js'
import {evaluate} from '../src/creator-rules.js'
import {extensions} from '../src/extensions.js'

const monday=Date.parse('2026-12-21T00:00:00Z'), day=86400000
function storage(){
  const entries=new Map()
  return {
    open:()=>createProfile({
      get length(){return entries.size},
      key:i=>[...entries.keys()][i],
      getItem:key=>entries.get(key)??null,
      setItem:(key,value)=>entries.set(key,value)
    }),
    entries
  }
}
function complete(p,now){
  for(const m of dailyMissions(now))assert.equal(recordMission(m.id,m.max,p,now),true)
}

test('three daily practice missions rotate at midnight UTC and have attainable goals',()=>{
  const ids=new Set()
  const moon=extensions.some(g=>g.id==='moon-mirror')
  for(let i=0;i<42;i++){
    const now=monday+i*day
    const missions=dailyMissions(now)
    assert.deepEqual(missions,dailyMissions(new Date(now+day-1)))
    assert.equal(missions.length,3)
    assert.equal(new Set(missions.map(m=>m.id)).size,3)
    const [c,t,g]=missions
    const tomorrow=dailyMissions(now+day)
    if(moon)assert.notEqual(t.id,tomorrow[1].id)
    else assert.equal(t.id,'pulse')
    assert.notEqual(g.id,tomorrow[2].id)
    for(const m of missions)ids.add(m.id)
    assert.equal(c.href,'#daily')
    const grid=board(dailySeed(dayKey(now)))
    assert.ok(score(grid,grid.solution)>=c.target)
    assert.ok(t.target>0&&t.target<=t.max)
    const {game}=JSON.parse(savedGames[g.id.slice(10)])
    const result=evaluate(game.rules,game.solution)
    assert.equal(g.title,game.title)
    assert.ok(result.points>=g.target&&result.points<=g.max)
  }
  assert.deepEqual([...ids].sort(),['community-1583','community-1584','community-1636',...(moon?['moon-mirror']:[]),'pulse','star-circuit'])
})

test('retries, reloading and multiple tabs cannot inflate a patch or award XP',()=>{
  const {open,entries}=storage()
  const a=open(), b=open()
  const missions=dailyMissions(monday)
  for(let i=0;i<missions.length;i++){
    const m=missions[i]
    assert.equal(recordMission(m.id,m.target,i%2?a:b,monday),true)
    assert.equal(recordMission(m.id,m.max,i%2?b:a,monday+1),false)
    assert.equal(readSeason(open(),monday).count,i+1)
  }
  assert.equal(entries.size,3)
  const s=readSeason(open(),monday)
  assert.equal(s.completeDays,1)
  assert.equal(s.collected,1)
  assert.equal(s.patches[0].count,1)
  assert.equal(s.weekTotal,3)
  assert.equal(s.seasonTotal,3)
  assert.equal(readPassport(monday,open()).xp,0)
  assert.equal(open().available('explorer',[]),false)
  assert.equal(readSeason(open(),monday+day).count,0)
  assert.equal(readSeason(open(),monday+day).completeDays,1)
})

test('the weekly counter resets on Monday while patches and season activity survive',()=>{
  const {open}=storage(), p=open()
  for(let i=0;i<7;i++)complete(p,monday+day*i)
  const sunday=readSeason(open(),monday+7*day-1)
  assert.equal(sunday.collected,7)
  assert.equal(sunday.weekTotal,21)
  assert.ok(sunday.patches.every(p=>p.count===1))
  const next=monday+7*day
  assert.equal(readSeason(p,next).weekTotal,0)
  complete(open(),next)
  const s=readSeason(open(),next)
  assert.equal(s.collected,7)
  assert.equal(s.weekTotal,3)
  assert.equal(s.patches[0].count,2)
  assert.equal(s.seasonTotal,24)
  assert.equal(s.history.length,8)
  assert.equal(s.history[0].date,dayKey(next))
  assert.equal(s.history[7].date,dayKey(monday))
  assert.deepEqual(readSeason(p,monday+day-1).history,[s.history[7]])
})

test('unlisted games, invalid scores, fake key suffixes and invalid dates yield no mission',()=>{
  const {open,entries}=storage(), p=open()
  for(const m of dailyMissions(monday)){
    for(const n of [-1,0,m.target-1,m.max+1,m.target+0.1,String(m.target),Infinity,{},null]){
      assert.equal(recordMission(m.id,n,p,monday),false)
    }
    assert.equal(recordMission(m.id+'-copy',m.target,p,monday),false)
  }
  assert.equal(entries.size,0)
  complete(p,monday)
  for(const [key,value] of [...entries]){
    entries.delete(key)
    entries.set(key+'-copy',value)
    entries.set(key.replace('2026-12-21','2026-02-31'),value)
    entries.set(key,'99999')
  }
  assert.equal(readSeason(p,monday).seasonTotal,0)
  assert.equal(readSeason(p,monday).history.length,0)
  assert.equal(recordMission('star-circuit',34,{read(){throw Error()}},monday),false)
  assert.equal(recordMission('star-circuit',34,p,NaN),false)
})

test('private browsing still collects local patches in memory and flags the limit',()=>{
  const store={}
  complete(createProfile(store),monday)
  const result=readSeason(createProfile(store),monday)
  assert.equal(result.saved,false)
  assert.equal(result.count,3)
  assert.equal(result.collected,1)
  assert.equal(readSeason(createProfile({}),monday).count,0)
})

test('finishing games in the Arcade tracks qualifying rounds and preserves normal XP',t=>{
  t.mock.method(Date,'now',()=>monday)
  const {open}=storage()
  const p=open()
  for(const m of dailyMissions(monday)){
    p.finish(m,m.target)
    p.finish(m,m.target)
  }
  assert.equal(readSeason(open(),monday).count,3)
  assert.equal(readPassport(monday,p).xp,30)
  assert.equal(readSeason(open(),monday+day).count,0)
})

test('public pilot profiles never show or read local daily mission data',()=>{
  let hidden=false,cleared=false
  const root={set hidden(v){hidden=v},replaceChildren(){cleared=true}}
  const cleanup=mountSeason(root,{readOnly:true,state:{uid:42}})
  assert.equal(hidden&&cleared,true)
  cleanup()
})
