import test from 'node:test'
import assert from 'node:assert/strict'
import {makeDuel, readDuel, duelResult, nextDuel} from '../src/duel.js'
import {pulsePoints} from '../src/pulse.js'
import {moonScore, packMoon} from '../src/moon-chain.js'

const pulse = values => values.reduce((total, tick) => total + pulsePoints(tick), 0)
const moon = sides => moonScore(packMoon(sides)).points
const full = [...'LRLLRLRRLLRR']
const mixed = [0, 9, null, 84, 99]

test('Only a shared maximum sends two players to a tiebreaker', () => {
  for (const maximum of [500, 1500]) {
    const match = {label:'Best of three', href:'#match'}
    assert.deepEqual(nextDuel(maximum, maximum, maximum), {label:'Play tiebreaker', href:'#tiebreaker'})
    assert.deepEqual(nextDuel(maximum, 0, maximum), match)
    assert.deepEqual(nextDuel(0, maximum, maximum), match)
    assert.deepEqual(nextDuel(0, 0, maximum), match)
    assert.deepEqual(nextDuel(maximum, undefined, maximum), match)
  }
})

test('Pulse challenges replay five painted ticks and preserve misses', () => {
  for (let n = 0; n < 100; n++) {
    const choices = [n, null, 2, 84, 9]
    const link = makeDuel('pulse', choices)
    assert.match(link, /^#duel\/pulse\/1\.\d{2}--028409\.[0-9a-f]{8}$/)
    assert.deepEqual(readDuel('pulse', link, pulse), {choices, points:100 + pulsePoints(n), previous:null})
  }
  assert.equal(readDuel('pulse', makeDuel('pulse', [81,82,84,85,87]), pulse).points, 500)
})

test('Moon replays retain one side or a timeout per wave and use the settlement score', () => {
  for (const [choices, points] of [[full, 1500], [Array(12).fill('L'), 620], [Array(12).fill(null), 0]]) {
    const link = makeDuel('moon-mirror', choices)
    assert.deepEqual(readDuel('moon-mirror', link, moon), {choices, points, previous:null})
  }
})

test('Replies compare the last two rounds only', () => {
  const allLeft = Array(12).fill('L')
  const latest = readDuel('moon-mirror', makeDuel('moon-mirror', full, allLeft), moon)
  assert.deepEqual(latest, {choices:full, points:1500, previous:620})
  const next = makeDuel('moon-mirror', Array(12).fill(null), latest.choices)
  assert.equal(readDuel('moon-mirror', next, moon).previous,1500)
  assert.ok(next.length < 64)
  assert.equal(readDuel('pulse', makeDuel('pulse', mixed, Array(5).fill(null)), pulse).previous, 0)
  assert.match(duelResult(500,500), /^Challenge tied/)
  assert.match(duelResult(620,0), /^Challenge won/)
  assert.match(duelResult(0,620), /^Challenge lost/)
})

test('No partial or impossible runs can be encoded', () => {
  for (const bad of [[], 1, {}, [0], Array(5), [0,0,0,0,null,null]]) assert.throws(() => makeDuel('pulse', bad))
  for (const value of [NaN, Infinity, undefined, false, -1, 100, 80.5, '84'])
    assert.throws(() => makeDuel('pulse', [0,0,0,0,value]))
  for (const value of ['',0,12,false,'R ','l',undefined])
    assert.throws(() => makeDuel('moon-mirror', Array(12).fill(value)))
  assert.throws(() => makeDuel('moon-mirror', full.slice(1)))
  assert.throws(() => makeDuel('moon-mirror', full, []))
  assert.throws(() => makeDuel('pulse', mixed, full))
  assert.throws(() => makeDuel('custom-game', mixed))
})

test('Malformed, truncated, cross-game, modified and unsupported links never reach scoring', () => {
  const hash = makeDuel('pulse', mixed, mixed)
  let scored = 0
  for (const bad of [null, 3, '', '#duel/pulse/1', '#duel/pulse/1.', hash.slice(0,-1), hash+'\n', hash+'.',
      hash+'?score=500', hash.replace('/1.', '/2.'), hash.replace('99','98'), hash.replace('09','l9'),
      hash.replace('pulse','moon-mirror'), '#duel/pulse/'+'x'.repeat(10000), makeDuel('moon-mirror',full)]) {
    assert.throws(() => readDuel('pulse', bad, () => ++scored))
  }
  assert.equal(scored, 0)
})
