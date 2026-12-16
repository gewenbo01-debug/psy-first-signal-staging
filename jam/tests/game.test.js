import test from 'node:test';
import assert from 'node:assert/strict';
import { COURSES, COUNT, laneAt, tally, crossing } from '../src/game.js';
import { COURSES as allowed } from '../src/session.js';

test('all four courses allow exactly one perfect eight-gate path each', () => {
  assert.deepEqual(COURSES.map(c => c.code), [...allowed]);
  for (const {code} of COURSES) {
    const histogram = Array(COUNT + 1).fill(0);
    for (let path = 0; path < 3 ** COUNT; path++) {
      let moves = 0;
      for (let i = 0; i < COUNT; i++) {
        const lane = Math.floor(path / 3 ** i) % 3;
        moves += lane * 4 ** i;
        assert.equal(laneAt(moves,i), lane);
      }
      histogram[tally(code,moves)]++;
    }
    assert.deepEqual(histogram, [256,1024,1792,1792,1120,448,112,16,1]);
    assert.equal(tally(code,code), 8);
  }
});

test('ambiguous crossings cannot turn a miss into a hit in the signed route', () => {
  for (let target = 0; target < 3; target++) {
    for (let j = 0; j <= 200; j++) {
      const position = j / 100;
      const actual = crossing(position, target);
      assert.ok(actual >= 0 && actual <= 2);
      assert.equal(actual === target, Math.abs(position - target) <= .36);
    }
  }
});

test('only full-range route data in the selected prefix is valid', () => {
  assert.throws(() => tally(18065,65536));
  assert.throws(() => tally(18065,-1));
  assert.throws(() => tally(18065,4,1));
  for (let i = 0; i < COUNT; i++) assert.throws(() => tally(18065,3 * 4 ** i));
  assert.throws(() => tally(42,0));
});
