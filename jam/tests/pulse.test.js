import test from 'node:test';
import assert from 'node:assert/strict';
import { pulsePoints } from '../src/pulse.js';

test('Pulse Lab scores a white tick, a full gold window and missed sweeps', () => {
  assert.equal(pulsePoints(84), 100);
  assert.equal(pulsePoints(72), 73);
  assert.equal(pulsePoints(96), 73);
  assert.equal(pulsePoints(0), 0);
  assert.equal(pulsePoints(null), 0);
  for (let tick = 0; tick <= 100; tick++) {
    const score = pulsePoints(tick);
    assert.ok(Number.isInteger(score) && 0 <= score && score <= 100);
    assert.equal(score >= 73, tick >= 72 && tick <= 96);
    assert.equal(score === 100, tick >= 81 && tick <= 87);
  }
});

test('Pulse Lab rejects invalid timing data', () => {
  for (const invalid of [-1, 101, 2.5, NaN, Infinity, undefined, '84']) {
    assert.throws(() => pulsePoints(invalid), /Invalid pulse/);
  }
});
