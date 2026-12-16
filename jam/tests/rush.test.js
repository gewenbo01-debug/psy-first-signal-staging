import test from 'node:test';
import assert from 'node:assert/strict';
import { COUNT, dayKey, daily, custom, beat, inWindow, score, encode, decode, recordKey } from '../src/rush.js';

const bay = daily('2026-12-16');
const flight = (course, boost) => course.lanes.map(lane => ({ lane, boost }));

test('Rush v1 date, course and link fixtures stay stable across time zones', () => {
  const midnight = Date.UTC(2026, 11, 16);
  assert.equal(dayKey(midnight - 1), '2026-12-15');
  assert.equal(dayKey(midnight), '2026-12-16');
  assert.equal(dayKey(new Date('2026-12-17T07:59:59+08:00')), '2026-12-16');
  assert.equal(daily('2024-02-29').day, '2024-02-29');
  assert.deepEqual(bay.lanes, [1,0,1,2,0,2,0,1,1,0,2,0,0,1,2,2]);
  assert.equal(encode(bay), '#rush=1.d2026-12-16.38106c20');
  const moves = flight(bay, 72);
  const fixture = '#rush=1.d2026-12-16.4v214v7p217p214v4v217p21214v7p7p.17795fdb';
  assert.equal(encode(bay, moves), fixture);
  assert.deepEqual(decode(fixture), { course: bay, moves });
  for (const day of ['2026-02-29', '2026-13-01', '2026-01-32', '26-12-16', '2024-02-29Z', '', null, 99]) {
    assert.throws(() => daily(day));
  }
  for (const ms of [NaN, Infinity, new Date('invalid'), '2026-12-16', 1e18]) assert.throws(() => dayKey(ms));
});

test('the 16-ring course starts center, visits every lane in each split and changes each day', () => {
  assert.equal(COUNT, 16);
  assert.deepEqual(Array.from({ length: COUNT }, (_, i) => beat(i)), [
    2,2,2,2, 1.7,1.7,1.7,1.7, 1.45,1.45,1.45,1.45, 1.25,1.25,1.25,1.25,
  ]);
  for (const i of [-1, 16, '0', 1.1]) assert.throws(() => beat(i));
  let previous;
  for (let i = 0; i < 1461; i++) {
    const course = daily(dayKey(Date.UTC(2025, 0, i + 1)));
    assert.notDeepEqual(course.lanes, previous);
    previous = course.lanes;
    assert.equal(course.lanes[0], 1);
    assert.doesNotMatch(course.lanes.join(''), /(.)\1\1/);
    for (let k = 0; k < COUNT; k += 4) {
      assert.deepEqual(new Set(course.lanes.slice(k, k + 4)), new Set([0, 1, 2]));
    }
  }
});

test('partial scores account for each crossing, with pulses inclusive at 72% and 96%', () => {
  for (let i = 0; i <= 100; i++) assert.equal(inWindow(i), i >= 72 && i <= 96);
  for (const invalid of [72.5, null, '85', NaN]) assert.equal(inWindow(invalid), false);
  assert.deepEqual(score(bay, []),
    { points: 0, hits: 0, combo: 0, bestCombo: 0, perfect: 0, medal: null, splits: [] });
  const moves = [null, 72, 96, 71, 80, 97, null, 0, 100, 90]
    .map((boost, i) => ({ lane: bay.lanes[i], boost }));
  moves[4].lane = (moves[4].lane + 1) % 3;
  assert.deepEqual(score(bay, moves), {
    points: 1030, hits: 9, combo: 1, bestCombo: 3, perfect: 3, medal: null,
    splits: [100, 310, 530, 580, 580, 630, 730, 780, 830, 1030],
  });
  const timed = flight(bay, 84);
  assert.equal(score(bay, timed.slice(0, -1)).medal, null);
  assert.deepEqual(score(bay, timed), {
    points: 3740, hits: 16, combo: 16, bestCombo: 16, perfect: 16, medal: 'Gold',
    splits: [200,410,630,860,1100,1340,1580,1820,2060,2300,2540,2780,3020,3260,3500,3740],
  });
  assert.equal(score(bay, flight(bay, null)).points, 2140);
});

test('medals trigger exactly at the bronze, silver and gold thresholds', () => {
  // H plain hit, X miss, P timed pulse, B badly timed pulse.
  for (const [sequence, points, medal] of [
    ['BHHHHHHXHXHXHXHX',1190,null], ['HHBHHHXXXXHBHHHH',1200,'Bronze'],
    ['PPPPBPPXXHHXHHHH',1990,'Bronze'], ['PPBPPBPPXHHXHHHH',2000,'Silver'],
    ['PPPPPPPPBPPBHHHH',2790,'Silver'], ['PPPPPPPPPHHXHHHH',2800,'Gold'],
  ]) {
    const moves = [...sequence].map((v, i) => ({
      lane: (bay.lanes[i] + Number(v === 'X')) % 3, boost: v === 'P' ? 85 : v === 'B' ? 1 : null,
    }));
    const result = score(bay, moves);
    assert.equal(result.points, points);
    assert.equal(result.medal, medal);
  }
});

test('daily and custom records stay separate, even for the same lanes', () => {
  const lanes = [...bay.lanes];
  const made = custom(lanes);
  lanes[0] = 0;
  assert.deepEqual(made.lanes, bay.lanes);
  assert.notEqual(recordKey(made), recordKey(bay));
  assert.notEqual(recordKey(made), recordKey(custom(lanes)));
  for (const course of [bay, made]) {
    assert.deepEqual(decode(encode(course)), { course, moves: null });
    for (let lane = 0; lane < 3; lane++) {
      for (let boost = -1; boost <= 100; boost++) {
        const moves = Array.from({ length: COUNT }, () => ({ lane, boost: boost < 0 ? null : boost }));
        const link = encode(course, moves);
        assert.ok(link.length <= 67);
        assert.deepEqual(decode(link), { course, moves });
      }
    }
  }
});

test('invalid scores, fake daily routes and incomplete challenge runs are rejected', () => {
  for (const lanes of [[], Array(16), Array(16).fill(3), Array(16).fill('1'), [...bay.lanes, 1]]) {
    assert.throws(() => custom(lanes));
  }
  const fake = { day: bay.day, lanes: Array(COUNT).fill(1) };
  assert.throws(() => score(fake, []));
  assert.throws(() => encode(fake));
  assert.throws(() => recordKey(fake));
  for (const invalid of [null, [], { lane: 0 }, { lane: 3, boost: null }, { lane: 1.1, boost: null },
    ...[-1,101,'84',0.5,NaN].map(boost => ({ lane: 1, boost }))]) {
    assert.throws(() => score(bay, [invalid]));
  }
  assert.throws(() => score(bay, Array(1)));
  assert.throws(() => score(bay, [...flight(bay, 72), { lane: 1, boost: 72 }]));
  assert.throws(() => encode(bay, flight(bay, 72).slice(0, -1)));
});

test('reject malformed links even with a freshly recalculated checksum', () => {
  const link = encode(bay, flight(bay, 77));
  for (let i = 0; i < link.length; i++) {
    assert.throws(() => decode(link.slice(0, i) + (link[i] === '0' ? '1' : '0') + link.slice(i + 1)));
  }
  for (const fragment of [null, 42, '', link + '.', link + '\n', '#rush=' + 'A'.repeat(5000)]) {
    assert.throws(() => decode(fragment));
  }
  for (const body of ['2.d2026-12-16', '1.x2026-12-16', '1.c012', '1.c0000000000000003',
    '1.d2026-02-29', '1.d2026-12-16.', '1.d2026-12-16.00', '1.d2026-12-16.' + '8i'.repeat(16),
    '1.d2026-12-16.' + '0A'.repeat(16), '1.d2026-12-16.' + '00'.repeat(16) + '.9999']) {
    let hash = 0x811c9dc5;
    for (const c of body) hash = Math.imul(hash ^ c.charCodeAt(0), 0x01000193);
    assert.throws(() => decode('#rush=' + body + '.' + (hash >>> 0).toString(16).padStart(8, '0')));
  }
});

test('the first daily rival flies the same course with a reproducible bronze score',async()=>{
  const {bronzePilot,daily,score}=await import('../src/rush.js')
  for(const date of ['2025-03-01','2026-12-16','2028-02-29']) {
    const track=daily(date)
    const run=score(track,bronzePilot(track))
    assert.equal(run.points,1200)
    assert.equal(run.medal,'Bronze')
  }
})
