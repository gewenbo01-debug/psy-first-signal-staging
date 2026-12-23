import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {compileDelegated} from '../aster-sd/compiler.js'
import {evaluate, replay, validateEntry} from '../src/creator-rules.js'
import {moonScore} from '../src/moon-chain.js'

const read = file => readFileSync(new URL('../examples/moon-mirror/' + file, import.meta.url), 'utf8')
const game = JSON.parse(read('game.json'))
const html = read('scene.html')

test('Moon Mirror table preserves all 4,096 original left/right outcomes', () => {
  validateEntry({game, html, proof:null}, true)
  assert.equal(game.rules.turns, 12)
  assert.equal(game.rules.actions, 2)
  let wins = 0
  for (let mask = 0; mask < 4096; mask++) {
    const choices = Array.from({length:12}, (_,i) => 1 + ((mask >>> i) & 1))
    const result = evaluate(game.rules, choices)
    // The untimed version counts catches, without a timing or streak bonus.
    const original = moonScore(result.moves)
    assert.equal(result.points, original.catches)
    assert.equal(result.win, Boolean(original.win))
    assert.deepEqual(replay(game.rules,result.moves), result)
    if (result.win) wins++
  }
  assert.equal(wins, 299)
  assert.deepEqual(evaluate(game.rules,game.solution), {state:0, points:12, win:true, moves:10856025})
  assert.equal(replay(game.rules,10856038).points, 9)
  assert.equal(replay(game.rules,10856102).win, false)
  assert.throws(() => replay(game.rules,10856025 + 2**24))
})

test('Moon Mirror compiles as an independent delegated release with 24-bit replays', async () => {
  const {methods, collection, binding} = await compileDelegated(game, html)
  const metadata = JSON.parse(collection)
  assert.equal(metadata.game, game.id)
  assert.equal(metadata.binding, binding)
  assert.equal(metadata.target, 9)
  assert.equal(metadata.turns, 12)
  assert.equal(metadata.wins, 2)
  assert.equal(metadata.maxPerOwner, 1)
  assert.equal(metadata.transferable, false)
  assert.deepEqual(methods.map(m => [m.name,m.inputs]), [
    ['authorize_moon',2], ['revoke_moon',1], ['settle_moon_pass',4]
  ])
})
