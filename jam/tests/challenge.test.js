import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {bindingHash} from '../src/browser-compiler.js'
import {evaluate} from '../src/creator-rules.js'
import {compareScore, makeChallenge, maxScore, parseChallenge, verifyChallenge} from '../src/challenge.js'

// Recreate the public entry shape from kit examples. Neither network reads nor
// QA directories are needed to run these tests from a downloaded SDK.
const sourceId = 'community-1584'
const lost = [2, 1, 1, 2, 1, 2]
const invite = '#challenge/community-1584/1.1w6.7ffe5a3ab50bfb31580255e3b9ddbe74'
const reply = '#challenge/community-1584/1.1uh.1w6.4b4c826fb366edff68e012d495cd0893'
async function example(id = 'starweave') {
  const source = name => readFileSync(new URL('../examples/' + id + '/' + name, import.meta.url), 'utf8')
  const game = JSON.parse(source('game.json')), html = source('scene.html')
  const proof = {
    cid:1584, uid:49, deployCp:51, cp:57, execution:52, methodId:397247112,
    ...evaluate(game.rules, game.solution), codeHash:'a'.repeat(64),
    binding:await bindingHash(game, html)
  }
  return {game, html, proof}
}

test('Starweave links reproduce the played score from a complete public replay', async () => {
  const entry = await example()
  assert.equal(await makeChallenge(sourceId, entry, lost), invite)
  assert.deepEqual(parseChallenge(invite), {sourceId, moves:2454, previousMoves:null})
  const equivalent = structuredClone(entry)
  equivalent.game = Object.fromEntries(Object.entries(entry.game).reverse())
  assert.deepEqual(await verifyChallenge(invite, equivalent), {
    hash:invite, sourceId, choices:lost, state:2, points:11, win:false, moves:2454,
    maximum:13, goal:'Beat', previous:null, outcome:null
  })
})

test('reply links compare the two latest rounds and ignore claimed scores', async () => {
  const entry = await example()
  const received = await verifyChallenge(invite, entry)
  received.points = 9999
  received.moves = 0
  const hash = await makeChallenge(sourceId, entry, entry.game.solution, received)
  assert.equal(hash, reply)
  const result = await verifyChallenge(hash, entry)
  assert.equal(result.outcome, 'win')
  assert.equal(result.previous.points, 11)
  assert.equal(result.points, 13)
  assert.equal(result.goal, 'Match')
  assert.equal(result.maximum, 13)
  const rematch = await makeChallenge(sourceId, entry, lost, hash)
  assert.deepEqual(parseChallenge(rematch), {sourceId, moves:2454, previousMoves:2393})
  assert.equal((await verifyChallenge(rematch, entry)).outcome, 'loss')
  const equal = await makeChallenge(sourceId, entry, lost, rematch)
  assert.equal((await verifyChallenge(equal, entry)).outcome, 'tie')
  assert.equal(await makeChallenge(sourceId, entry, lost, equal), equal)
  assert.equal(compareScore(5, 4), 'win')
  assert.equal(compareScore(7, 8), 'loss')
  assert.equal(compareScore(0, 0), 'tie')
})

test('invalid source paths, malformed encodings and out-of-range choices never route', async () => {
  const entry = await example()
  for (const value of [null, undefined, {}, 5, '', invite.slice(1), invite.toUpperCase(), invite + '\n',
    invite + '?points=13', invite + '#more', invite + 'a'.repeat(4096), invite.replace('/1.', '/2.'),
    ...['../test', 'community', 'community-0', 'community-01', 'community-4294967296',
        'a'.repeat(31), '%2f', 'a--b', 'a-', 'foo.bar', 'münchen'].map(id => invite.replace(sourceId, id)),
    ...['0', '1', '01w6', '1W6', '-22', '1w6.1w6.1w6', '1w6.5', '1w6.0',
        (4 ** 15).toString(36), (4 ** 16 - 1).toString(36), 'zzzzzz', '1234567',
        (2454 - 2).toString(36)].map(m => invite.replace('1w6', m))]) {
    assert.equal(parseChallenge(value), null)
    await assert.rejects(verifyChallenge(value, entry))
  }
})

test('drafts, omitted turns, timeouts and foreign games cannot create or accept challenges', async () => {
  const entry = await example()
  for (const bad of [undefined, null, [], lost.slice(0,-1), [...lost, 1], new Array(6),
    ...[0, 3, -1, 1.5, '2', NaN].map(first => [first, ...lost.slice(1)])]) {
    await assert.rejects(makeChallenge(sourceId, entry, bad))
  }
  for (const bad of ['community-1585', 'starweave', '#community-1584', '../community-1584']) {
    await assert.rejects(makeChallenge(bad, entry, lost))
  }
  for (const patch of [{proof:null}, {html:entry.html + ' '}, {game:{...entry.game,title:'Copy'}}]) {
    const changed = {...entry, ...patch}
    await assert.rejects(makeChallenge(sourceId, changed, lost))
    await assert.rejects(verifyChallenge(invite, changed))
  }
  for (const modified of [invite.slice(0, -1) + '0', invite.replace('1w6', '1uh'),
    invite.replace('1w6', '5'), invite.replace('1w6', '1w7'), reply.replace('1w6', '1uh'),
    reply.replace('1uh.1w6', '1w6.1uh'), reply.replace(sourceId, 'community-1585')]) {
    await assert.rejects(verifyChallenge(modified, entry))
    await assert.rejects(makeChallenge(sourceId, entry, lost, modified))
  }
})

test('curated three-button games bind the full scene even without an on-chain package digest', async () => {
  const entry = await example('tango-tow')
  delete entry.proof.binding
  Object.assign(entry.proof,{deployHash:'b'.repeat(64), txHash:'c'.repeat(64), artifactHash:'d'.repeat(64)})
  const hash = await makeChallenge(entry.game.id, entry, entry.game.solution)
  const round = await verifyChallenge(hash, entry)
  assert.equal(round.points, 200)
  assert.equal(round.goal, 'Match')
  assert.deepEqual(round.choices, entry.game.solution)
  await assert.rejects(verifyChallenge(hash, {...entry, html:entry.html + ' '}))
  await assert.rejects(makeChallenge(sourceId, entry, entry.game.solution))
})

test('maximum excludes illegal timeouts and unreachable states, even at fifteen turns', async () => {
  const entry = await example()
  entry.game.rules = {
    actions:3, turns:15, start:0, target:1,
    table:[[[1,0],[0,1],[0,2],[0,3]], [[1,0],[1,999],[1,999],[1,999]]]
  }
  entry.game.buttons.push('Rise')
  entry.game.solution = Array(15).fill(3)
  Object.assign(entry.proof, evaluate(entry.game.rules, entry.game.solution),
    {binding:await bindingHash(entry.game, entry.html)})
  assert.equal(maxScore(entry.game.rules), 45)
  const winning = await makeChallenge(sourceId, entry, Array(15).fill(2))
  const beaten = await verifyChallenge(winning, entry)
  assert.equal(beaten.win, true)
  assert.equal(beaten.goal, 'Beat')
  const max = await makeChallenge(sourceId, entry, entry.game.solution, winning)
  assert.equal((await verifyChallenge(max, entry)).moves, 4 ** 15 - 1)
})
