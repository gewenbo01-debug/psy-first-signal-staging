import test from 'node:test';
import assert from 'node:assert/strict';
import { summarize, validateReport } from '../src/cohorts.js';

const today = '2026-01-03';
const id = n => n.toString(16).padStart(16, '0');
const invite = (n, finished = false) => ({ id: id(n), finished });
const report = (n, changes = {}) => ({
  v: 1, pilot: id(n), revision: 1, first: '2026-01-01', observed: today,
  finished: false, rematch: false, returned: false, sent: [], received: [],
  ...changes,
});
const empty = { pilots: 0, finished: 0, rematch: 0, senders: 0, links: 0,
  accepted: 0, completed: 0, eligible: 0, returned: 0, pending: 0, unknown: 0 };

test('reports require the exact v1 schema, 16 lowercase hex IDs and a positive safe revision', () => {
  const valid = report(10);
  assert.equal(validateReport(valid, today), valid);
  assert.deepEqual(summarize([], today), empty);
  assert.throws(() => summarize(valid, today));
  for (const key of Object.keys(valid)) {
    const missing = { ...valid };
    delete missing[key];
    assert.throws(() => validateReport(missing, today));
  }
  const extras = JSON.parse(JSON.stringify(valid).replace('{', '{"__proto__":{},'));
  assert.throws(() => validateReport(extras, today));
  for (const malformed of [[], null, 'report', 5, Object.create(valid)]) {
    assert.throws(() => validateReport(malformed, today));
  }
  for (const diff of [
    { v: 2 }, { v: '1' }, { nickname: 'Pilot' }, { pilot: 123 }, { pilot: id(15).toUpperCase() },
    { pilot: id(15).slice(1) }, { pilot: 'x'.repeat(16) }, { revision: 0 }, { revision: 1.2 },
    { revision: -1 }, { revision: '1' }, { revision: Number.MAX_SAFE_INTEGER + 1 },
    { finished: 0 }, { rematch: 'false' }, { returned: 1 },
  ]) assert.throws(() => validateReport({ ...valid, ...diff }, today));
});

test('UTC calendar days round-trip and cannot be in the future or inverted', () => {
  const leapDay = report(1, { first:'2024-02-29', observed:'2024-03-01', returned:true });
  assert.equal(validateReport(leapDay, today), leapDay);
  for (const first of ['2025-02-29', '2026-02-31', '2024-01-00', '2024-13-01',
    '2024-1-01', '2023-02-28Z', '2024-01-01T00:00:00Z', new Date(), 0]) {
    assert.throws(() => validateReport(report(1, { first }), today));
  }
  assert.throws(() => validateReport(report(1, { observed:'2026-01-04' }), today));
  assert.throws(() => validateReport(report(1, { observed:'2025-12-31' }), today));
  assert.throws(() => summarize([], '2026-02-29'));
});

test('rematches, invite completions and returns must fit the observation window', () => {
  for (const diff of [
    { rematch:true }, { sent:[id(7)] }, { first:today, returned:true },
    { first:today, received:[invite(3, true)] },
  ]) assert.throws(() => validateReport(report(1, diff), today));
  // It is possible to finish an invitation on a later day after leaving day 0 early.
  const later = report(2, { returned:true, received:[invite(3, true)] });
  assert.equal(validateReport(later, today), later);
});

test('both invite lists are bounded, distinct, and strictly typed', () => {
  const list = Array.from({length:16}, (_, n) => id(100 + n));
  const r = report(1, { finished:true, sent:list, received:list.map(id => ({ id, finished:true })) });
  assert.equal(validateReport(r, today), r);
  for (const diff of [
    { sent:null }, { sent:{length:1} }, { sent:[...list, id(200)] }, { sent:[id(3), id(3)] },
    { sent:['BAD'] }, { sent:[invite(8)] }, { sent:new Array(1) },
    { received:'[]' }, { received:[...r.received, invite(200)] },
    { received:[invite(22), invite(22, true)] }, { received:[id(20)] }, { received:[null] },
    { received:[{ id:'abcdef', finished:true }] }, { received:[{ id:id(12) }] },
    { received:[{...invite(24), extra:'field'}] }, { received:[invite(23, 1)] },
  ]) assert.throws(() => validateReport({ ...r, ...diff }, today));
});

test('the newest observation wins, then revision, even with repeat imports in reverse order', () => {
  const early = report(1, { observed:'2026-01-02', revision:99 });
  const stale = report(1);
  const newer = Object.freeze(report(1, { revision:2, finished:true, rematch:true, sent:[id(8)], returned:true }));
  const recipient = report(2, { received:[invite(8)] });
  const final = report(2, { revision:2, received:[invite(8, true)] });
  const snapshots = [early, newer, newer, recipient, final, stale, early];
  const expected = { ...empty, pilots:2, eligible:2, finished:1, rematch:1, senders:1,
    links:1, accepted:1, completed:1, returned:1 };
  assert.deepEqual(summarize(snapshots, today), expected);
  assert.deepEqual(summarize(snapshots.reverse(), today), expected);
  // Even superseded snapshots are validated. Invalid rows must not disappear silently.
  assert.throws(() => summarize([newer, {...early, revision:-1}], today));
});

test('attribution counts unique links, ignores self-opens, orphan receipts and contested IDs', () => {
  const samples = [
    report(1, { finished:true, sent:[id(4), id(5), id(6), id(7)], received:[invite(4,true), invite(6,true)] }),
    report(2, { finished:true, sent:[id(7)], received:[invite(4), invite(5), invite(7,true)] }),
    report(3, { finished:true, sent:[id(7)], received:[invite(4), invite(5,true), invite(8,true)] }),
    report(4, { received:[invite(5,true)] }),
  ];
  assert.deepEqual(summarize(samples, today), {
    ...empty, pilots:4, eligible:4, finished:3, senders:3, links:3, accepted:2, completed:1,
  });
  const before = report(6, { first:'2025-12-20', observed:'2025-12-31', received:[invite(6,true)] });
  assert.equal(summarize([samples[0], before], today).accepted, 0);
});

test('day 1 must end before eligibility, while stale reports stay unknown', () => {
  const samples = [
    report(1, { first:'2025-12-31', returned:true }),
    report(2, { first:'2026-01-01' }),
    report(3, { first:'2026-01-01', observed:'2026-01-02', returned:true }),
    report(4, { first:'2026-01-02', returned:true }),
    report(5, { first:today }),
  ];
  assert.deepEqual(summarize(samples, today), {
    ...empty, pilots:5, eligible:2, returned:1, pending:2, unknown:1,
  });
  const leap = report(1, { first:'2024-02-28', observed:'2024-02-29', returned:true });
  assert.deepEqual(summarize([leap], '2024-02-29'), { ...empty, pilots:1, pending:1 });
  assert.deepEqual(summarize([leap], '2024-03-01'), { ...empty, pilots:1, unknown:1 });
  assert.deepEqual(summarize([{...leap, observed:'2024-03-01'}], '2024-03-01'),
    { ...empty, pilots:1, eligible:1, returned:1 });
});
