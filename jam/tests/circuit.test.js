import test from 'node:test'
import assert from 'node:assert/strict'
import {board, score, options, dailySeed, makeMatch, readMatch, matchResult} from '../src/circuit.js'

const seed = 219888328
const runs = [[1,2,3,7,11], [7,3,2,1,0], [6,2,1,5,4]]
const prior = [[1,0,4,8,9], [2,1,0,4,5], [6,2,1,0,4]]
const fixture = '#match/1.0d1b3ac8.1237b7321062154.104892104562104.3bb3d738'

// Enumerate independently using Manhattan distance, without the generator's
// neighbor table, scoring function or knowledge of its chosen solution.
function enumerate(grid, verifyOptions = false) {
  const paths = []
  function walk(moves, cell, total) {
    if (verifyOptions) assert.equal(score(grid, moves), total)
    if (moves.length === 5) {
      if (verifyOptions) assert.deepEqual(options(grid, moves), [])
      paths.push({moves, total})
      return
    }
    const expected = []
    for (let next = 0; next < 16; next++) {
      if (next === grid.start || moves.includes(next)) continue
      const distance = Math.abs(next % 4 - cell % 4) + Math.abs((next >> 2) - (cell >> 2))
      if (distance !== 1) continue
      expected.push(next)
      walk([...moves, next], next, total + grid.cells[next])
    }
    assert.ok(expected.length, 'Move led to a dead end')
    if (verifyOptions) assert.deepEqual(options(grid, moves), expected)
  }
  walk([], grid.start, grid.cells[grid.start])
  return paths.sort((a, b) => b.total - a.total)
}

test('Star Circuit v1 daily boards and replays remain interoperable', () => {
  assert.equal(dailySeed('2026-12-21'), seed)
  assert.deepEqual(board(seed), {
    cells:[5,7,9,9, 3,6,3,9, 1,4,1,5, 1,6,4,7],
    start:5, par:33, max:45, solution:runs[0]
  })
  assert.deepEqual(makeMatch({seed, mode:'match', runs, prior}), fixture)
  assert.deepEqual(readMatch(fixture), {seed, mode:'match', runs, prior})
  const grid = board(seed)
  grid.solution.length = grid.cells.length = 0
  assert.deepEqual(board(seed).solution, runs[0])
  assert.equal(score(board(seed), runs[0]), 45)
})

test('Every path and prefix has correct scoring, boundaries and progress for each interior start', () => {
  const starts = new Set()
  for (let n = 0; n < 4; n++) {
    const grid = board(n)
    starts.add(grid.start)
    const paths = enumerate(grid, true)
    assert.equal(paths.length, 48)
    for (const {moves} of paths) {
      const hash = makeMatch({seed:n, mode:'tiebreaker', runs:[moves]})
      assert.deepEqual(readMatch(hash), {seed:n, mode:'tiebreaker', runs:[moves], prior:null})
    }
  }
  assert.deepEqual(starts, new Set([5,6,9,10]))
})

test('A year of daily boards, three rounds each, has one best path and a reachable top-quintile par', () => {
  const seen = new Set()
  for (let day = 1; day <= 366; day++) {
    const date = new Date(Date.UTC(2028, 0, day)).toISOString().slice(0, 10)
    const seed = dailySeed(date)
    for (let r = 0; r < 3; r++) {
      const grid = board(seed, r)
      assert.deepEqual(grid, board(seed, r))
      assert.equal(grid.cells.length, 16)
      assert.ok(grid.cells.every(n => Number.isInteger(n) && n >= 1 && n <= 9))
      seen.add(grid.cells.join(''))
      const paths = enumerate(grid)
      assert.equal(paths.length, 48)
      assert.deepEqual(paths[0], {moves:grid.solution, total:grid.max})
      assert.ok(paths[1].total < grid.max)
      assert.equal(grid.par, paths[9].total)
      assert.ok(grid.par > paths[12].total)
    }
  }
  assert.equal(seen.size, 366 * 3)
})

test('Match outcome counts boards won even when the losing player scored more points', () => {
  const [a, b, c] = [0,1,2].map(i => enumerate(board(seed, i)))
  const you = [a[0].moves, b[0].moves, c.at(-1).moves]
  const them = [a[1].moves, b[1].moves, c[0].moves]
  const result = matchResult(seed, you, them)
  assert.ok(result.points < result.otherPoints)
  assert.deepEqual(result, {wins:2, losses:1, ties:0, outcome:'win',
    points:a[0].total + b[0].total + c.at(-1).total,
    otherPoints:a[1].total + b[1].total + c[0].total})
  assert.equal(matchResult(seed, them, you).outcome, 'loss')
  assert.equal(matchResult(seed, runs, runs).ties, 3)
  const tie = matchResult(seed, [runs[0], prior[1], prior[2]], [prior[0], runs[1], prior[2]])
  assert.deepEqual([tie.wins, tie.losses, tie.ties, tie.outcome], [1,1,1,'tie'])
  assert.equal(matchResult(seed, [runs[0]], [prior[0]]).outcome, 'win')
  assert.equal(matchResult(seed, [runs[0]], [runs[0]]).outcome, 'tie')
})

test('Replay links stay compact, reversible and limited to the most recent two players', () => {
  for (const n of [0, 1, 255, 256, 0xfffffffe, 0xffffffff]) {
    for (const mode of ['match','tiebreaker']) {
      const rounds = mode === 'match' ? [0,1,2] : [0]
      const runs = rounds.map(i => board(n, i).solution)
      let prior = null
      for (let reply = 0; reply < 4; reply++) {
        const hash = makeMatch({mode, seed:n, runs, prior})
        assert.ok(hash.length <= 64)
        const received = readMatch(hash)
        assert.deepEqual(received, {mode, seed:n, runs, prior})
        prior = received.runs
      }
    }
  }
})

test('Invalid grid moves, seeds, dates, modes or incomplete series cannot be scored or shared', () => {
  for (const bad of [-1, 0x100000000, 1.5, NaN, '42', Infinity, null, false]) {
    assert.throws(() => board(bad))
    assert.throws(() => makeMatch({mode:'match', seed:bad, runs}))
  }
  for (const bad of [-1, 3, null, '1', 0.1]) assert.throws(() => board(seed, bad))
  for (const day of [null, false, '2028-02-30', '2027-02-29', '2027-7-02', '2026-01-01T00:00:00Z'])
    assert.throws(() => dailySeed(day))
  for (const bad of [[5], [4,3], [1,5], [1,0,1], [0], [1.2], [16], ['1'], [...runs[0], 10], Array(3), null]) {
    assert.throws(() => score(board(seed), bad))
    assert.throws(() => options(board(seed), bad))
  }
  assert.throws(() => makeMatch({seed, mode:'daily', runs}))
  assert.throws(() => makeMatch({seed, mode:'tiebreaker', runs}))
  for (const bad of [[], [runs[0]], runs.slice(1), Array(3), [...runs, runs[0]], [[], ...runs.slice(1)]]) {
    assert.throws(() => makeMatch({seed, mode:'match', runs:bad}))
    assert.throws(() => makeMatch({seed, mode:'match', runs, prior:bad}))
    assert.throws(() => matchResult(seed, runs, bad))
    assert.throws(() => matchResult(seed, bad, runs))
  }
})

test('Reject malformed links, altered checksums and impossible paths even with the correct checksum', () => {
  for (const bad of [null, 1, '', fixture + '\n', fixture + '?points=500', fixture.slice(0,-1),
    fixture.replace('/1.', '/2.'), fixture.replace('c8.', 'c9.'), fixture.replace('1237b','1237a'),
    fixture.replace('match', 'tiebreaker'), fixture + 'a'.repeat(10000),
    '#match/1.0d1b3ac8.000007321062154.01fc5704',
    '#match/1.0d1b3ac8.1237b7321062154.000000000000000.f49eb5bb',
    '#match/1.0d1b3ac8.1237b.80849a00',
    '#tiebreaker/1.0d1b3ac8.1237b7321062154.bb0cb06c',
    '#tiebreaker/1.0d1b3ac8.1237b.1237b0.d8a66aea'])
    assert.equal(readMatch(bad), null)
})
