import assert from 'node:assert/strict';
import test from 'node:test';
import { secp256k1 } from '@noble/curves/secp256k1.js';
import { twoToOne } from '../src/poseidon.js';
import { COURSES, createSession, verifyReceipt, verifyReplay } from '../src/session.js';

const live = { cid: 3141, uid: 1048579, round: 1, course: 18065, deadline: 400000 };
const practice = { cid: 0, uid: 0, round: 1, course: 18065, deadline: 0 };
const lanes = [1, 0, 1, 2, 2, 1, 0, 1];

function play(context, choices = lanes) {
  const session = createSession();
  session.bind(context);
  return { context, publicKey: session.publicKey, receipts: choices.map(session.record) };
}

test('each gate signs the low-order lane prefix and the eighth destroys signing access', () => {
  const session = createSession();
  const context = { ...live };
  assert.throws(() => session.record(1));
  session.bind(context);
  context.round++;
  assert.throws(() => session.bind(context));
  for (const bad of [-1, 3, 0.5, '2', false, null, NaN]) assert.throws(() => session.record(bad));
  const receipts = lanes.map(session.record);
  assert.deepEqual(receipts.map(r => r.moves), [1, 1, 17, 145, 657, 1681, 1681, 18065]);
  for (const [i, receipt] of receipts.entries()) {
    assert.equal(receipt.count, i + 1);
    assert.equal(receipt.signature.length, 16);
    assert.equal(verifyReceipt(live, session.publicKey, receipt), true);
  }
  assert.throws(() => session.record(0));
  assert.throws(() => session.bind(live));
  session.close();
  assert.deepEqual(JSON.parse(JSON.stringify(session)), { publicKey: session.publicKey });
});

test('closing early is final, and the next session has a different public key', () => {
  const first = createSession();
  const second = createSession();
  assert.equal(first.publicKey.length, 16);
  assert.notDeepEqual(first.publicKey, second.publicKey);
  first.bind(practice);
  const receipt = first.record(0);
  first.close();
  first.close();
  second.close();
  assert.throws(() => first.record(1));
  assert.throws(() => second.bind(practice));
  assert.equal(verifyReceipt(practice, first.publicKey, receipt), true);
  assert.equal(verifyReceipt(practice, second.publicKey, receipt), false);
});

test('contexts distinguish practice from live rounds and match contract integer limits', () => {
  const session = createSession();
  for (const invalid of [
    { cid: 0 }, { cid: 2 ** 53 }, { uid: 0 }, { uid: 2 ** 24 }, { uid: '3' },
    { round: 0 }, { round: 2 ** 32 }, { round: 1.5 }, { course: 0 },
    { deadline: 0 }, { deadline: 2 ** 32 }, { ...practice, round: 2 },
  ]) {
    assert.throws(() => session.bind({ ...live, ...invalid }), RangeError);
  }
  session.bind({
    cid: Number.MAX_SAFE_INTEGER, uid: 2 ** 24 - 1, round: 2 ** 32 - 1,
    deadline: 2 ** 32 - 1, course: 33929,
  });
  session.close();
  assert.deepEqual(COURSES, [18065, 25625, 25185, 33929]);
  assert.ok(Object.isFrozen(COURSES));
  for (const course of COURSES) {
    const replay = play({ ...practice, course }, Array(8).fill(0));
    assert.equal(verifyReplay(JSON.parse(JSON.stringify(replay))), true);
  }
});

test('matches the public Psy VM vector and binds all context fields', () => {
  const publicKey = [
    2824675509, 1769920582, 2174917162, 2836670676, 2183350845, 225649724, 4205016332, 4082147456,
    2639146889, 595147270, 2033781448, 564634950, 809458587, 4022434316, 2773077606, 222860963,
  ];
  const receipt = {
    count: 8, moves: 18065,
    signature: [
      1591715837, 3585002823, 1233447091, 4257328635, 2968459291, 3881430798, 3370202113, 2910979952,
      3227092278, 2279766835, 1820779138, 1928904277, 4195897078, 3263542179, 1206761724, 1599529862,
    ],
  };
  assert.equal(verifyReceipt(live, publicKey, receipt), true);
  for (const change of [{ cid: 3 }, { uid: 1 }, { round: 2 }, { course: 25185 }, { deadline: 42 }]) {
    assert.equal(verifyReceipt({ ...live, ...change }, publicKey, receipt), false);
  }
});

test('rejects missing, reordered, modified, or malformed data after JSON export', () => {
  const replay = JSON.parse(JSON.stringify(play(live)));
  assert.equal(verifyReplay(replay), true);
  assert.equal(verifyReplay(null), false);
  assert.equal(verifyReplay({ ...replay, receipts: new Array(8) }), false);
  for (const mutate of [
    r => r.receipts.pop(),
    r => r.receipts.push(r.receipts[7]),
    r => r.receipts.reverse(),
    r => r.receipts[4] = r.receipts[3],
    r => r.receipts[0].moves = 2,
    r => r.receipts[2].signature[7]++,
    r => r.receipts[2].signature[0] += 2 ** 32,
    r => r.receipts[2].signature[0] = 0xffffffff,
    r => r.receipts[0].signature = Array(16).fill(0),
    r => r.publicKey.pop(),
    r => r.publicKey[0] = String(r.publicKey[0]),
    r => r.publicKey[1] = -1,
  ]) {
    const copy = structuredClone(replay);
    mutate(copy);
    assert.equal(verifyReplay(copy), false);
  }
});

test('even properly signed receipts must encode legal lanes and extend the same run', () => {
  // Independent signer simulates a client that can sign conflicting histories.
  function limbs(bytes) {
    const data = Buffer.from(bytes);
    return [0, 32].flatMap(base =>
      Array.from({ length: 8 }, (_, i) => data.readUInt32BE(base + 28 - i * 4)));
  }
  const key = secp256k1.utils.randomSecretKey();
  const publicKey = limbs(secp256k1.getPublicKey(key, false).subarray(1));
  function sign(count, moves) {
    const hash = twoToOne([0n, 0n, 1n, 18065n], [0n, BigInt(count), BigInt(moves), 1n]);
    const bytes = Buffer.alloc(32);
    hash.forEach((word, i) => bytes.writeBigUInt64BE(word, 24 - i * 8));
    const signature = limbs(secp256k1.sign(bytes, key, { prehash: false }).toBytes('compact'));
    return { count, moves, signature };
  }
  try {
    const receipts = Array.from({ length: 8 }, (_, i) => sign(i + 1, 0));
    const replay = { context: practice, publicKey, receipts };
    assert.equal(verifyReplay(replay), true);
    receipts[7] = sign(8, 1);
    assert.equal(verifyReceipt(practice, publicKey, receipts[7]), true);
    assert.equal(verifyReplay(replay), false);
    for (const invalid of [sign(0, 0), sign(9, 0), sign(1, 4), sign(8, 65536), sign(8, 3)]) {
      assert.equal(verifyReceipt(practice, publicKey, invalid), false);
    }
  } finally {
    key.fill(0);
  }
});
