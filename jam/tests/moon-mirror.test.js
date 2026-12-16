import test from 'node:test';
import assert from 'node:assert/strict';
import { game, roundAt, runRound } from '../src/game-moon-mirror.js';

// Independent fixtures from the cue sheet, including the two tempo changes.
const starts = [0, 2500, 5000, 7500, 10000, 12000, 14000, 16000, 18000, 19500, 21000, 22500];
const end = 24000;
const perfect = starts.map((at, i) => ({ at, side: 'LRLLRLRRLLRR'[i] }));

test('Moon Mirror awards each catch immediately and waits out every wave', () => {
  const totals = [100, 210, 330, 460, 590, 720, 850, 980, 1110, 1240, 1370, 1500];
  for (const [i, start] of starts.entries()) {
    const next = starts[i + 1] ?? end;
    const wave = roundAt(start, perfect);
    assert.equal(wave.index, i);
    assert.equal(wave.points, totals[i]);
    assert.equal(wave.catches, i + 1);
    assert.equal(wave.streak, i + 1);
    assert.equal(roundAt((start + next) / 2, perfect).progress, 0.5);
    const last = roundAt(next - 1, perfect);
    assert.equal(last.index, i);
    assert.equal(last.done, false);
  }
  const result = roundAt(end, perfect);
  assert.equal(result.done, true);
  assert.equal(result.won, true);
  assert.equal(result.index, 12);
  assert.equal(result.points, game.max);
  assert.equal(game.max, 1500);
});

test('Moon Mirror requires nine catches to win and gives no credit for timeouts', () => {
  for (const [catches, points] of [[0, 0], [8, 980], [9, 1110]]) {
    const result = roundAt(end, perfect.slice(0, catches));
    assert.equal(result.catches, catches);
    assert.equal(result.won, catches >= 9);
    assert.equal(result.streak, 0);
    assert.equal(result.points, points);
  }
  assert.equal(roundAt(end + 1, [{ at: end, side: 'R' }]).points, 0);
});

test('Moon Mirror always left gives six catches and 620 points', () => {
  const result = roundAt(end, starts.map(at => ({ at, side: 'L' })));
  assert.equal(result.catches, 6);
  assert.equal(result.points, 620);
  assert.equal(result.won, false);
});

test('Only the first choice counts, even on a miss, and a timeout breaks a streak', () => {
  const attempts = [
    { at: 100, side: 'L' }, { at: 101, side: 'L' }, { at: 2499, side: 'R' },
    { at: 2500, side: 'L' }, { at: 2501, side: 'R' },
    { at: 5000, side: 'L' }, { at: 10000, side: 'R' },
  ];
  assert.equal(roundAt(99, attempts).points, 0);
  assert.equal(roundAt(2499, attempts).points, 100);
  assert.equal(roundAt(2500, attempts).streak, 0);
  assert.equal(roundAt(9999, attempts).points, 200);
  const wave = roundAt(10000, attempts);
  assert.equal(wave.points, 300);
  assert.equal(wave.streak, 1);
});

function controlledRound() {
  let time = 750;
  const results = [], updates = [];
  const round = runRound({
    now: () => time,
    onUpdate: state => updates.push(state),
    finish(points) {
      results.push(points);
      return { best: Math.max(...results), record: results.length === 1, saved: true };
    },
  });
  function advance(ms) {
    time += ms;
    round.tick();
    return updates.at(-1);
  }
  return { round, advance, results, updates };
}

test('One completion per round, including a loss after replay', () => {
  const { round, advance, results } = controlledRound();
  round.start();
  let elapsed = 0;
  for (const { at, side } of perfect) {
    advance(at - elapsed);
    round.choose(side);
    round.choose(side === 'L' ? 'R' : 'L');
    elapsed = at;
  }
  advance(end - elapsed - 1);
  assert.deepEqual(results, []);
  advance(1);
  round.choose('R');
  advance(end);
  assert.deepEqual(results, [1500]);

  round.start();
  const fresh = advance(0);
  assert.equal(fresh.index, 0);
  assert.equal(fresh.points, 0);
  assert.equal(fresh.catches, 0);
  assert.equal(fresh.streak, 0);
  advance(end);
  advance(1000);
  assert.deepEqual(results, [1500, 0]);
});

test('Pausing freezes active time and ignores hidden choices', () => {
  const { round, advance, results } = controlledRound();
  round.start();
  advance(1000);
  round.pause();
  advance(60000);
  round.choose('R');
  round.resume();
  round.choose('L');
  assert.equal(advance(1499).index, 0);
  assert.equal(advance(1).index, 1);
  advance(end - 2501);
  assert.deepEqual(results, []);
  advance(1);
  assert.deepEqual(results, [100]);
});

test('Quitting mid-round is idempotent and blocks stale callbacks', () => {
  const { round, advance, results, updates } = controlledRound();
  round.start();
  round.choose('L');
  advance(3000);
  round.quit();
  round.quit();
  const count = updates.length;
  advance(end);
  round.choose('R');
  round.resume();
  round.start();
  advance(end);
  assert.equal(updates.length, count);
  assert.deepEqual(results, []);
});
