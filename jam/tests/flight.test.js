import test from 'node:test'
import assert from 'node:assert/strict'
import {MISSIONS, candidates, saveCandidate, signal, packSignal, progress, verifiedRank} from '../src/flight.js'
import {readSnapshot} from '../src/fast-releases.js'
import {evaluate} from '../src/creator-rules.js'
import {createProfile} from '../src/profile.js'

function browser() {
  const values = new Map()
  return {values, open: () => createProfile({
    getItem:key => values.get(key) ?? null,
    setItem:(key,value) => values.set(key,value)
  })}
}

test('Every complete Season 1 path maps to the matching win or no candidate', async () => {
  assert.deepEqual(MISSIONS.map(m => m.cid),[1584,1636,1583])
  const expected = [[2393],[150],[38294,38297,39257]]
  for (const [i,{cid,title}] of MISSIONS.entries()) {
    const game = await readSnapshot(cid)
    assert.equal(game.game.title,title)
    const {rules} = game.game
    const wins = []
    for (let path=0; path < 2**rules.turns; path++) {
      const moves = Array.from({length:rules.turns},(_,j) => 1 + ((path >>> j) & 1))
      const score = evaluate(rules,moves)
      const {open} = browser()
      assert.equal(saveCandidate(game,moves,open()),score.win)
      const wanted = [0,0,0]
      if (score.win) {
        wins.push(score.moves)
        wanted[i] = score.moves
      }
      assert.deepEqual(candidates(open()),wanted)
    }
    assert.deepEqual(wins,expected[i])
  }
})

test('An example win, local XP, draft, clone or broken sequence grants no replay', async () => {
  const {values,open} = browser()
  const p = open()
  const entry = await readSnapshot(1584)
  p.finish({id:'community-1584',max:13},13)
  p.write('psy-arcade:passport:v1:release:1584',JSON.stringify({uid:994800,title:entry.game.title}))
  assert.deepEqual(candidates(p),[0,0,0])
  for (const proof of [null, ...[{cid:1583},{cid:9999},{cid:'1584'},{uid:12},{codeHash:'0'.repeat(64)},
    {binding:'f'.repeat(64)}].map(diff => ({...entry.proof,...diff}))])
    assert.equal(saveCandidate({...entry,proof},entry.game.solution,p),false)
  for (const moves of [null,entry.proof.moves,[],[1,2],new Array(6),[1,2,1,1,1,2,1],
    [1,2,1,1,1,0],[1,'2',1,1,1,2],[1,3,1,1,1,2]])
    assert.equal(saveCandidate(entry,moves,p),false)
  assert.deepEqual(candidates(open()),[0,0,0])
  saveCandidate(entry,[1,2,1,1,1,2],p)
  const key = [...values.keys()].find(k => values.get(k) === '2393')
  assert.ok(key)
  for (const raw of ['02393','2393 ','2393\n','2393.0','150',2393,'-1','1e5','{"xp":4900}',null]) {
    values.set(key,raw)
    assert.deepEqual(candidates(open()),[0,0,0])
  }
})

test('One public replay per game, including when only tab storage is available', async () => {
  const unavailable = {setItem(){throw Error()},getItem(){throw Error()}}
  for (const {cid} of MISSIONS) {
    const entry = await readSnapshot(cid)
    const p = createProfile(unavailable)
    assert.equal(saveCandidate(entry,entry.game.solution,p),true)
    assert.equal(saveCandidate(entry,entry.game.solution,p),true)
    assert.equal(saveCandidate(entry,[1,1,1,1],p),false)
  }
  assert.deepEqual(candidates(createProfile(unavailable)),[2393,150,38294])
  assert.deepEqual(candidates(browser().open()),[0,0,0])
})

test('Each six-tap signal round-trips, including the all-zero signal', () => {
  const codes = new Set()
  for (let round=0; round<4096; round++) {
    const taps = signal(994800,round)
    const code = packSignal(taps)
    assert.equal(code,(1081 + round*811) % 4096)
    codes.add(code)
  }
  assert.equal(codes.size,4096)
  assert.equal(packSignal([0,0,0,0,0,0]),0)
  assert.deepEqual(signal(994800,0),[1,2,3,0,0,1])
  assert.deepEqual(signal(994800,1),[0,1,2,1,3,1])
  assert.deepEqual(signal(2097151,0xffffffff),[1,2,3,0,1,3])
  for (const uid of [0,-1,'1',2**21,1.25,null]) assert.throws(() => signal(uid,0))
  for (const round of [-1,2**32,0.5,'0']) assert.throws(() => signal(1,round))
  for (const taps of [null,[],new Array(6),[0,0,0,0,0,0,0],[0,1,2,3,0,4],[0,1,2,3,0,'3']])
    assert.throws(() => packSignal(taps))
})

test('Mission bits and trials determine XP, level and rank within protocol bounds', () => {
  const awards = new Map([[1,'Cadet'],[2,'Explorer'],[3,'Pilot'],[5,'Commander'],[10,'Captain'],
    [20,'Pioneer'],[50,'Architect']])
  let rank
  for (let level=1; level<=50; level++) {
    rank = awards.get(level) ?? rank
    assert.equal(verifiedRank(level),rank)
  }
  for (const [mask,missions] of [0,1,1,2,1,2,2,3].entries()) {
    for (let trials=0; trials<=(mask===7?95:0); trials++) {
      const xp = 50*(missions+trials)
      const level = 1+Math.floor(xp/100)
      assert.deepEqual(progress(mask,trials),{xp,level,rank:verifiedRank(level)})
    }
  }
  assert.deepEqual(progress(7,1),{xp:200,level:3,rank:'Pilot'})
  assert.deepEqual(progress(7,95),{xp:4900,level:50,rank:'Architect'})
  for (const bad of [-1,0.1,'3',Infinity,NaN,null]) {
    assert.throws(() => progress(bad,0))
    assert.throws(() => progress(7,bad))
    assert.throws(() => verifiedRank(bad))
  }
  assert.throws(() => progress(8,0))
  assert.throws(() => progress(7,96))
  assert.throws(() => verifiedRank(0))
  assert.throws(() => verifiedRank(51))
})
