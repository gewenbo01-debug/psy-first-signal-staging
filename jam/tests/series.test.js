import test from 'node:test'
import assert from 'node:assert/strict'
import {board,makeMatch,readMatch} from '../src/circuit.js'
import {saveSeries,receiveSeries,seriesHistory} from '../src/series.js'
import {createProfile} from '../src/profile.js'

test('an async reply flips perspective only for the matching browser, and deduplicates after reload',()=>{
  const data=new Map()
  const open=()=>createProfile({setItem:(k,v)=>data.set(k,v),getItem:k=>data.get(k)})
  const me=open(), other=createProfile({})
  const hash='#match/1.0d1b3ac8.104892104562104.11b44a56'
  const original=readMatch(hash)
  const runs=[0,1,2].map(i=>board(original.seed,i).solution)
  const link=makeMatch({...original,runs,prior:original.runs})
  const reply=readMatch(link)
  assert.equal(receiveSeries(me,reply),null)
  saveSeries(me,hash)
  assert.equal(seriesHistory(me).items.length,0)
  saveSeries(other,link)
  assert.equal(receiveSeries(other,reply),null)
  assert.equal(receiveSeries(me,reply).losses,3)
  assert.equal(receiveSeries(open(),reply).losses,3)
  assert.deepEqual(seriesHistory(open()).summary,{win:0,tie:0,loss:1})
  assert.deepEqual(seriesHistory(other).summary,{win:1,tie:0,loss:0})
  assert.equal(seriesHistory(me).items[0].hash,link)
})
test('repeat tie links are safe and corruption never creates results',()=>{
  const p=createProfile({})
  const runs=[board(42).solution]
  const hash=makeMatch({mode:'tiebreaker',seed:42,runs,prior:runs})
  saveSeries(p,hash)
  assert.equal(receiveSeries(p,readMatch(hash)).outcome,'tie')
  saveSeries(p,'#match/not-a-replay')
  assert.equal(seriesHistory(p).summary.tie,1)
  p.write('psy-arcade:circuit:scorecards:v1','bad')
  assert.equal(seriesHistory(p).items.length,0)
})
