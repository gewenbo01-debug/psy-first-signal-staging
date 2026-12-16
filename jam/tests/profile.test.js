import test from 'node:test'
import assert from 'node:assert/strict'
import {createProfile} from '../src/profile.js'
const make = () => {
  const map = new Map()
  return {getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)}
}
const games = ['pulse','dock','pairs'].map(id=>({id,max:500}))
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
