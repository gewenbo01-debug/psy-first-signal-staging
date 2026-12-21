// Star Circuit v1. Every client regenerates the board and scores both paths.
// Keep the generator stable for existing replay links.
const interior = [5, 6, 10, 9]
const steps = 5
const uint = n => Number.isInteger(n) && n >= 0 && n <= 0xffffffff
function check(ok) {
  if (!ok) throw Error('Invalid Star Circuit replay.')
}

// Cell IDs are row-major. Only the four interior cells can start a board.
const neighbors = Array.from({length:16}, (_, i) => {
  const cells = []
  if (i >= 4) cells.push(i - 4)
  if (i % 4 > 0) cells.push(i - 1)
  if (i % 4 < 3) cells.push(i + 1)
  if (i < 12) cells.push(i + 4)
  return cells
})

function routes(start) {
  const all = []
  function visit(moves) {
    if (moves.length === steps) return all.push(moves)
    for (const next of neighbors[moves.at(-1) ?? start]) {
      if (next !== start && !moves.includes(next)) visit([...moves, next])
    }
  }
  visit([])
  return all
}
const paths = new Map(interior.map(start => [start, routes(start)]))

export function dailySeed(day) {
  check(typeof day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day))
  const ms = Date.parse(day + 'T00:00:00Z')
  check(Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === day)
  return Math.imul(ms / 86400000, 0x9e3779b1) >>> 0
}

export function board(seed, round = 0) {
  check(uint(seed) && uint(round) && round < 3)
  const start = interior[(seed + round) % 4]
  let state = (seed ^ Math.imul(round + 1, 0x9e3779b1)) >>> 0
  const star = () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = Math.imul(state ^ (state >>> 15), state | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return 1 + ((t ^ (t >>> 14)) >>> 0) % 9
  }
  // Rank all 48 paths. Require a unique best line and a reachable par
  // that admits 10–12 paths, including ties. Cap work even for a bad seed.
  for (let i = 0; i <= 32; i++) {
    const cells = i === 32
      ? [5,8,8,3, 8,4,3,2, 6,1,7,7, 3,4,3,1] // valid for all four starts
      : Array.from({length:16}, star)
    const ranked = paths.get(start).map(moves => ({
      moves, total:moves.reduce((sum, id) => sum + cells[id], cells[start])
    })).sort((a, b) => b.total - a.total)
    const max = ranked[0].total
    const par = ranked[9].total
    if (max > ranked[1].total && par > ranked[12].total)
      return {cells, start, par, max, solution:[...ranked[0].moves]}
  }
  throw Error('Could not generate a Star Circuit board.')
}

export function score(grid, moves) {
  check(grid && interior.includes(grid.start) && Array.isArray(grid.cells) && grid.cells.length === 16)
  for (const value of grid.cells) check(Number.isInteger(value) && value > 0 && value <= 9)
  check(Array.isArray(moves) && moves.length <= steps)
  let current = grid.start, total = grid.cells[current]
  const seen = new Set([current])
  for (const next of moves) {
    check(neighbors[current].includes(next) && !seen.has(next))
    seen.add(next)
    current = next
    total += grid.cells[current]
  }
  return total
}

export function options(grid, moves) {
  score(grid, moves)
  if (moves.length === steps) return []
  return neighbors[moves.at(-1) ?? grid.start].filter(i => i !== grid.start && !moves.includes(i))
}

function scores(seed, runs, count) {
  check(Array.isArray(runs) && runs.length === count)
  return Array.from(runs, (moves, round) => {
    check(Array.isArray(moves) && moves.length === steps)
    return score(board(seed, round), moves)
  })
}

export function matchResult(seed, runs, other) {
  check(runs?.length === 1 || runs?.length === 3)
  const yours = scores(seed, runs, runs.length)
  const theirs = scores(seed, other, runs.length)
  let wins = 0, losses = 0, points = 0, otherPoints = 0
  for (const [i, value] of yours.entries()) {
    points += value
    otherPoints += theirs[i]
    if (value > theirs[i]) wins++
    if (value < theirs[i]) losses++
  }
  return {wins, losses, ties:runs.length - wins - losses, points, otherPoints,
    outcome:wins === losses ? 'tie' : wins > losses ? 'win' : 'loss'}
}

// Public moves only. This checksum detects copy errors, not who played.
const hex = n => n.toString(16).padStart(8, '0')
function checksum(text) {
  let h = 0x811c9dc5
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193)
  return hex(h >>> 0)
}

export function makeMatch({seed, runs, prior = null, mode}) {
  check(uint(seed) && (mode === 'match' || mode === 'tiebreaker'))
  function encode(value) {
    scores(seed, value, mode === 'match' ? 3 : 1)
    return value.flat().map(i => i.toString(16)).join('')
  }
  const body = '#' + mode + '/1.' + hex(seed) + '.' + encode(runs) +
    (prior === null ? '' : '.' + encode(prior))
  return body + '.' + checksum(body)
}

export function readMatch(hash) {
  if (typeof hash !== 'string' || hash.length > 64) return null
  const match = /^#(match|tiebreaker)\/1\.([0-9a-f]{8})\.([0-9a-f]{5,15})(?:\.([0-9a-f]{5,15}))?\.([0-9a-f]{8})$/.exec(hash)
  if (!match || checksum(hash.slice(0, -9)) !== match[5]) return null
  const [, mode, seedHex, path, previous] = match
  const seed = parseInt(seedHex, 16)
  const count = mode === 'match' ? 3 : 1
  function decode(value) {
    check(value.length === count * steps)
    const runs = value.match(/.{5}/g).map(row => Array.from(row, c => parseInt(c, 16)))
    scores(seed, runs, count)
    return runs
  }
  try {
    return {seed, runs:decode(path), prior:previous ? decode(previous) : null, mode}
  } catch {
    return null
  }
}
