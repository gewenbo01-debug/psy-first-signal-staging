import test from 'node:test'
import assert from 'node:assert/strict'
import {colors,createProfile,unlockExplorer} from '../src/profile.js'
const make = () => {
  const map = new Map()
  return {getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)}
}
const games = ['pulse','dock','pairs'].map(id=>({id,max:500}))
test('Explorer paint requires a verified pilot unlock and preserves existing equipment',()=>{
  const storage = make(), profile = createProfile(storage)
  assert.equal(colors.filter(c=>c.id==='explorer').length,1)
  for (const game of games) profile.finish(game,500)
  profile.award('Gold')
  profile.equip('mint',games)
  for (const uid of [0,-1,null,'994800',1.5,NaN,2**21]) {
    assert.equal(unlockExplorer(uid,profile),false)
  }
  assert.throws(()=>profile.equip('explorer',games),/locked/)
  assert.equal(unlockExplorer(994800,profile),true)
  assert.equal(profile.current(games),'mint')
  assert.equal(profile.equip('explorer',games),true)
  assert.equal(unlockExplorer(994800,profile),true)
  const restored = createProfile(storage)
  assert.equal(restored.current(games),'explorer')
  assert.equal(restored.available('mint',games),true)
  assert.equal(restored.available('nova',games),true)
  assert.equal(createProfile(make()).available('explorer',games),false)
})
test('Explorer stays usable in a private tab with no persistent storage',()=>{
  const storage={}, current=createProfile(storage)
  assert.equal(unlockExplorer(1,current),false)
  const hangar=createProfile(storage)
  assert.equal(hangar.available('explorer',[]),true)
  assert.equal(hangar.equip('explorer',[]),false)
  assert.equal(current.current([]),'explorer')
  assert.deepEqual(current.completedIds(),[])
})
test('Arcade counts unique titles and shares paint across sessions',()=>{
  const storage = make()
  const p = createProfile(storage)
  assert.deepEqual(p.finish(games[0],300),{best:300,record:true,saved:true})
  assert.equal(p.finish(games[0],10).best,300)
  assert.throws(()=>p.finish(games[0],501))
  assert.equal(p.count(games),1)
  assert.throws(()=>p.equip('mint',games))
  for (const key of ['dock','pairs']) storage.setItem('psy-arcade:cleared:v1:'+key,'1')
  p.equip('mint',games)
  assert.equal(createProfile(storage).current(games),'mint')
})
test('paint unlocks persist in memory if storage is unavailable',()=>{
  const p=createProfile({})
  assert.equal(p.award('Gold'),false)
  p.award('Bronze')
  assert.equal(p.available('nova',games),true)
  assert.equal(p.available('solar',games),true)
  assert.equal(p.equip('solar',games),false)
  assert.equal(p.current(games),'solar')
  assert.equal(p.finish(games[0],154).saved,false)
  assert.equal(p.best(games[0]),154)
})

test('previous Community completions and Mint survive a cold start before discovery',()=>{
  // Old versions only saved these standalone flags. No catalog or new index.
  const raw = new Map([['psy-arcade:paint:v1','mint']])
  for (const cid of [1584,1583,1636]) raw.set('psy-arcade:cleared:v1:community-'+cid,'1')
  const storage = () => ({
    get length(){return raw.size},
    key:i=>[...raw.keys()][i],
    getItem:key=>raw.get(key),
    setItem:(key,value)=>raw.set(key,value)
  })
  const p = createProfile(storage())
  assert.equal(p.current([]),'mint')
  assert.deepEqual(p.completedIds().sort(),['community-1583','community-1584','community-1636'])
  assert.equal(p.count([{id:'community-1636'},{id:'community-1636'}]),3)
  p.finish({id:'star-circuit',max:162},113)
  p.finish({id:'star-circuit',max:162},71)
  const reloaded = createProfile(storage())
  assert.equal(reloaded.count([]),4)
  assert.equal(reloaded.best({id:'star-circuit',max:162}),113)
  assert.equal(reloaded.current([]),'mint')
})

test('a saved flag is checked before counting and malformed contract IDs are ignored',()=>{
  const p = createProfile(make())
  for (const id of ['community-0','community-01','community-4294967296','bad/link','<img>',''])
    p.write('psy-arcade:cleared:v1:'+id,'1')
  p.write('psy-arcade:cleared:v1:pulse','0')
  assert.deepEqual(p.completedIds(),[])
  p.finish(games[0],0)
  assert.deepEqual(p.completedIds(),['pulse'])
  p.write('psy-arcade:cleared:v1:pulse','')
  assert.deepEqual(p.completedIds(),[])
  // Only the numeric suffix is reserved for Community contract releases.
  p.finish({id:'community-garden',max:10},6)
  assert.deepEqual(p.completedIds(),['community-garden'])
})

test('Daily Rush counts the current UTC day once across reloads and tabs', () => {
  const storage = make()
  const first = createProfile(storage), other = createProfile(storage)
  const now = new Date('2026-12-17T07:59:59.999+08:00')
  assert.deepEqual(first.dailyProgress(now), {days:0,today:false})
  for (const track of [null, '2026-12-15', '2026-12-17', '2026-02-29', '2026-12-16T00:00:00Z']) {
    assert.deepEqual(first.completeDay(track, now), {days:0,today:false,unlocked:false,saved:true})
  }
  const result = {days:1,today:true,unlocked:false,saved:true}
  assert.deepEqual(first.completeDay('2026-12-16', now), result)
  assert.deepEqual(other.completeDay('2026-12-16', now), result)
  const midnight = now.getTime() + 1
  assert.deepEqual(other.dailyProgress(midnight), {days:1,today:false})
  assert.equal(other.completeDay('2026-12-16', midnight).days, 1)
  assert.equal(other.completeDay('2026-12-17', midnight).days, 2)
  assert.deepEqual(first.dailyProgress(midnight), {days:2,today:true})
  assert.deepEqual(createProfile(storage).dailyProgress(midnight), {days:2,today:true})
})

test('Coral takes three different days with no streak requirement and stays earned', () => {
  const storage = make(), p = createProfile(storage)
  for (const day of ['2026-01-01','2026-02-14']) {
    assert.equal(p.completeDay(day, Date.parse(day)).unlocked, false)
    assert.throws(() => p.equip('coral', games))
  }
  const third = Date.parse('2028-02-29')
  assert.deepEqual(p.completeDay('2028-02-29',third), {days:3,today:true,unlocked:true,saved:true})
  assert.equal(p.completeDay('2028-02-29',third).unlocked, false)
  assert.equal(p.available('coral', games), true)
  assert.equal(p.available('solar', games), false)
  assert.equal(p.equip('coral', games), true)
  const next = createProfile(storage)
  assert.equal(next.current(games), 'coral')
  assert.deepEqual(next.dailyProgress(Date.parse('2028-03-01')), {days:3,today:false})
  assert.deepEqual(next.completeDay('2028-03-01', Date.parse('2028-03-01')),
    {days:3,today:true,unlocked:false,saved:true})
  assert.equal(JSON.parse(storage.getItem('psy-arcade:rush-days:v1')).length, 3)
  assert.equal(next.current(games), 'coral')
})

test('malformed dates and duplicate entries cannot earn Coral', () => {
  const storage = make(), p = createProfile(storage)
  const key = 'psy-arcade:rush-days:v1'
  const now = Date.parse('2026-12-16')
  for (const raw of ['{', 'null','"2026-12-16"', '[]', '{"length":3}', '["2026-02-29",0,null]', 'x'.repeat(1024)]) {
    storage.setItem(key,raw)
    assert.deepEqual(p.dailyProgress(now), {days:0,today:false})
  }
  storage.setItem(key,'["2026-12-15","2026-12-15","2026-02-31"]')
  assert.deepEqual(p.dailyProgress(now),{days:1,today:false})
  assert.equal(p.completeDay('2026-12-16',now).days, 2)
  assert.equal(p.available('coral', games),false)
})

test('daily progress works in memory and retries failed storage on the next finish', () => {
  const storage = make()
  const put = storage.setItem
  storage.setItem = () => { throw Error('No space') }
  const p = createProfile(storage)
  for (const day of ['2026-12-13','2026-12-14','2026-12-16']) {
    const now = Date.parse(day)
    assert.equal(p.completeDay(day,now).saved,false)
    assert.equal(p.dailyProgress(now).today,true)
  }
  assert.equal(p.available('coral',games),true)
  storage.setItem = put
  assert.deepEqual(p.completeDay('2026-12-16', Date.parse('2026-12-16')),
    {days:3,today:true,unlocked:false,saved:true})
  assert.equal(createProfile(storage).available('coral',games),true)
  const privateMode = createProfile({})
  assert.equal(privateMode.completeDay('2026-12-16', Date.parse('2026-12-16')).saved, false)
})
