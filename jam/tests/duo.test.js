import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { secp256k1 } from '@noble/curves/secp256k1.js';
import { createPilot, transcriptHash, verifyDuo, verifyHandoff, verifyResponse } from '../src/duo.js';
import { twoToOne } from '../src/poseidon.js';

const live = { cid: 3141, uid: 1048579, round: 1, course: 18065, nonce: [1, 2, 3, 4] };
const practice = { ...live, cid: 0, uid: 0, nonce: [0, 0xffffffff, 0, 0] };
const wire = packet => JSON.parse(JSON.stringify(packet));

function play(context = live, moves = context.course) {
  const a = createPilot(context, 0);
  const b = createPilot(context, 1);
  const h = wire(a.handoff(moves & 255));
  const response = wire(b.finish(h, moves));
  return wire(a.approve(response));
}

test('the captain passes four signed gates, the wing adds four and both seal one transcript', () => {
  const input = structuredClone(live);
  const a = createPilot(input, 0);
  const b = createPilot(input, 1);
  input.nonce[0]++;
  assert.deepEqual(wire(a), { pilot: a.pilot });
  assert.deepEqual(wire(b), { pilot: b.pilot });
  assert.notEqual(a.pilot.key, b.pilot.key);
  assert.notDeepEqual(a.pilot.routeKey, b.pilot.routeKey);
  assert.throws(() => a.finish({}, 0));
  assert.throws(() => a.approve({}));
  assert.throws(() => b.handoff(0));
  assert.throws(() => b.approve({}));
  for (const bad of [3, 256, -1, 1.2, '1']) assert.throws(() => a.handoff(bad));

  const h = a.handoff(live.course & 255);
  assert.deepEqual(h.context, live);
  assert.equal(verifyHandoff(wire(h)), true);
  assert.throws(() => a.handoff(0));
  for (const bad of [0, 65536, h.firstMoves + 3 * 256, '18065']) assert.throws(() => b.finish(h, bad));
  const response = b.finish(h, live.course);
  h.context.nonce[0]++;
  assert.throws(() => b.finish(response.handoff, live.course));
  assert.equal(verifyResponse(wire(response)), true);
  assert.equal(verifyDuo(response), false);
  const replay = a.approve(response);
  assert.equal(transcriptHash(response), transcriptHash(replay));
  assert.equal(verifyDuo(wire(replay)), true);
  assert.equal(verifyResponse(replay), false);
  assert.throws(() => a.approve(response));
  assert.throws(() => a.handoff(1));
  a.close();
  b.close();

  // Canonical order is independent of object property order on the wire.
  const { handoff, moves, wing, captainSeal, wingSeal } = replay;
  const reordered = { wingSeal, captainSeal, wing, moves, handoff: { ...handoff,
    context: Object.fromEntries(Object.entries(handoff.context).reverse()) } };
  assert.equal(verifyDuo(reordered), true);
  const expected = createHash('sha256').update(JSON.stringify([
    'SkyRelay/duo/finish/v1', [3141, 1048579, 1, 18065, [1, 2, 3, 4]],
    [0, a.pilot.key, a.pilot.routeKey], live.course & 255, handoff.signature,
    [1, b.pilot.key, b.pilot.routeKey], moves,
  ])).digest('hex');
  assert.equal(transcriptHash(reordered), expected);
  for (const [pilot, seal] of [[a.pilot, captainSeal], [b.pilot, wingSeal]]) {
    assert.match(pilot.key, /^0[23][0-9a-f]{64}$/);
    assert.match(seal.signature, /^[0-9a-f]{128}$/);
    assert.equal(secp256k1.verify(seal.signature, expected, pilot.key, { prehash: false, lowS: true }), true);
  }
});

test('only valid round contexts and role assignments create pilots', () => {
  for (const invalid of [
    { cid: 0 }, { cid: 2 ** 53 }, { uid: 0 }, { uid: 2 ** 24 }, { round: 0 },
    { round: 2 ** 32 }, { course: 99 }, { nonce: [0, 0, 0, 0] }, { nonce: [1, 2, 3] },
    { nonce: [1, 2, 3, 2 ** 32] }, { nonce: [1, 2, '3', 4] }, { extra: true },
    { ...practice, round: 2 },
  ]) assert.throws(() => createPilot({ ...live, ...invalid }, 0));
  for (const role of [null, '0', 2, false]) assert.throws(() => createPilot(live, role));
  const a = createPilot(live, 0);
  a.close();
  a.close();
  assert.throws(() => a.handoff(1));
  const b = createPilot(live, 1);
  b.close();
  assert.throws(() => b.finish({}, 0));
  assert.equal(verifyDuo(play(practice, 0)), true);
});

test('a valid but unrelated handoff or response cannot replace an existing round', () => {
  const a = createPilot(live, 0);
  const h = a.handoff(0);
  const b = createPilot(live, 1);
  const other = createPilot(live, 0);
  const different = createPilot({ ...live, nonce: [4, 3, 2, 1] }, 1);
  assert.throws(() => different.finish(h, 0));
  different.close();
  const otherHandoff = other.handoff(0);
  const response = b.finish(otherHandoff, 0);
  assert.equal(verifyResponse(response), true);
  assert.throws(() => a.approve(response));
  const c = createPilot(live, 1);
  const correct = c.finish(h, 0);
  const invalid = wire(correct);
  invalid.wingSeal.routeSignature[0] += '0';
  assert.throws(() => a.approve(invalid));
  assert.equal(verifyDuo(a.approve(correct)), true);
  other.close();
});

test('both route signatures match the contract domain, role and checksum encoding', () => {
  const replay = play();
  const hash = twoToOne([3141n, 1048579n, 1n, 18065n], [1n, 2n, 3n, 4n]);
  for (const [offset, pilot, seal] of [
    [0, replay.handoff.captain, replay.captainSeal], [128, replay.wing, replay.wingSeal],
  ]) {
    assert.equal(seal.routeSignature.length, 24);
    let root = [0n, 0n, 0n, 0n];
    // 0x4691 has checksum 0x28.
    for (const [i, digit] of [1, 9, 6, 4, 8, 2].entries()) {
      let node = seal.routeSignature.slice(i * 4, i * 4 + 4).map(BigInt);
      for (let j = digit; j < 15; j++) {
        node = twoToOne(node, [BigInt(offset + i * 16 + j), hash[0], hash[1], hash[2]]);
      }
      root = twoToOne(root, node);
    }
    assert.deepEqual(root.map(String), pilot.routeKey);
  }
});

test('rejects malformed packets, tampered context, duplicated identities and spliced seals', () => {
  const replay = play();
  const other = play();
  for (const bad of [null, [], {}, '']) {
    assert.equal(verifyHandoff(bad), false);
    assert.equal(verifyResponse(bad), false);
    assert.equal(verifyDuo(bad), false);
  }
  for (const mutate of [
    r => r.extra = true,
    r => r.handoff.captain.extra = 1,
    r => r.handoff.context.uid++,
    r => r.handoff.context.cid++,
    r => r.handoff.context.course = 25185,
    r => r.handoff.context.round++,
    r => r.handoff.context.nonce[0]++,
    r => r.handoff.firstMoves--,
    r => r.handoff.signature = other.handoff.signature,
    r => r.moves--,
    r => r.moves -= 16384,
    r => r.wing.key = r.handoff.captain.key,
    r => r.wing.routeKey = r.handoff.captain.routeKey,
    r => r.wing.key = r.wing.key.toUpperCase(),
    r => r.wing.routeKey[0] = '0' + r.wing.routeKey[0],
    r => r.wingSeal.signature = r.captainSeal.signature,
    r => r.captainSeal.signature = other.captainSeal.signature,
    r => r.captainSeal.routeSignature = r.wingSeal.routeSignature,
    r => r.wingSeal.routeSignature = other.wingSeal.routeSignature,
    r => r.captainSeal.routeSignature[0] = '18446744069414584321',
    r => r.wingSeal.routeSignature[0] = Number(r.wingSeal.routeSignature[0]),
    r => r.wingSeal.routeSignature[23] = String(BigInt(r.wingSeal.routeSignature[23]) ^ 1n),
    r => delete r.captainSeal.routeSignature[0],
    r => r.captainSeal.routeSignature.push('0'),
    r => delete r.wingSeal,
  ]) {
    const copy = wire(replay);
    mutate(copy);
    assert.equal(verifyDuo(copy), false, mutate.toString());
  }
});

test('CLI verifies a public replay offline and rejects modified input', () => {
  const file = fileURLToPath(new URL('../scripts/verify-duo.mjs', import.meta.url));
  const run = replay => spawnSync(process.execPath, [file, '-'], { input: JSON.stringify(replay), encoding: 'utf8' });
  const replay = play(live, live.course - 16384);
  const ok = run(replay);
  assert.equal(ok.status, 0, ok.stderr);
  assert.match(ok.stdout, /Score 7\/8 \(captain 4\/4, wing 3\/4\)/);
  assert.ok(ok.stdout.includes(transcriptHash(replay)));
  replay.moves = live.course;
  assert.equal(run(replay).status, 1);
});

test('CLI staging checks the latest settled round on contract 1580 and fails closed', () => {
  const file = fileURLToPath(new URL('../scripts/verify-duo.mjs', import.meta.url));
  const replay = play({ ...live, cid: 1580 });
  const { captain } = replay.handoff;
  const { wing } = replay;
  const slots = [1, 18065, 280, 2, 18065, 8, 8, 1, ...live.nonce, ...captain.routeKey, ...wing.routeKey];
  function run(input, state) {
    // Preload a local RPC fixture in the child process, leaving the CLI untouched.
    const mock = `
      const slots = ${JSON.stringify(state)};
      globalThis.fetch = async (url, { body }) => {
        if (!slots) throw Error('RPC unavailable');
        const { method, params } = JSON.parse(body);
        const reply = result => ({ ok: true, json: async () => ({ result }) });
        if (method === 'psy_get_latest_checkpoint_id') return reply(200);
        if (method === 'psy_check_user_id_in_realm') return reply(url.includes('realm0-'));
        if (method !== 'psy_get_user_contract_state_tree_leaf_hash' ||
            params.slice(0, 3).join(',') !== '200,1048579,1580') throw Error('Unexpected RPC');
        const i = params[3] * 4;
        return reply(slots.slice(i, i + 4).reverse()
          .map(word => BigInt(word).toString(16).padStart(16, '0')).join(''));
      };`;
    return spawnSync(process.execPath, [
      '--import', 'data:text/javascript,' + encodeURIComponent(mock), file, '--staging', '-',
    ], { input: JSON.stringify(input), encoding: 'utf8' });
  }

  const ok = run(replay, slots);
  assert.equal(ok.status, 0, ok.stderr);
  assert.match(ok.stdout, /Settlement confirmed.*latest checkpoint 200/);
  assert.match(ok.stdout, /Score 8\/8/);
  assert.match(ok.stdout, /Course 18065, route 18065/);
  for (const pilot of [captain, wing]) {
    assert.ok(ok.stdout.includes(pilot.key));
    assert.ok(ok.stdout.includes(pilot.routeKey.join(', ')));
  }
  for (const [input, state, message] of [
    [play(practice), null, /contract 1580/],
    [play(live), null, /contract 1580/],
    [replay, null, /Could not read/],
    [replay, Array(20).fill(0), /not settled/],
    [replay, Object.assign([...slots], { 3: 1 }), /not settled/],
    [replay, Object.assign([...slots], { 0: 2 }), /does not match/],
    [replay, Object.assign([...slots], { 5: 7 }), /differs/],
    [replay, Object.assign([...slots], { 16: String(BigInt(slots[16]) ^ 1n) }), /does not match/],
  ]) {
    const bad = run(input, state);
    assert.equal(bad.status, 1);
    assert.equal(bad.stdout, '');
    assert.match(bad.stderr, message);
  }
});
