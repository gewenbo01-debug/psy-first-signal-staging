import test from 'node:test';
import assert from 'node:assert/strict';
import { createPilot } from '../src/duo.js';
import { verifySettledAt, connectPilot, prepareDuo, inspectDuo, openDuo, settleDuo } from '../src/duo-chain.js';

const cid = 711, uid = 42, course = 18065;
const pilot = { uid, address: 'demo-captain' };
const context = { cid, uid, round: 1, course, nonce: [0, 1, 2, 0xffffffff] };
const hash = 'a0'.repeat(32);
const ready = { state: 'ready', cp: 100, deadline: 0, hits: 0, best: 0, finished: 0 };
const opened = { ...ready, state: 'open', cp: 101, deadline: 280 };
const settled = { state: 'settled', cp: 102, deadline: 280, hits: 8, best: 8, finished: 1 };

function play(ctx = context) {
  const a = createPilot(ctx, 0);
  const b = createPilot(ctx, 1);
  return a.approve(b.finish(a.handoff(course & 255), course));
}

// Both RPC and the browser wallet are local fakes. The two signatures are real.
function fixture(t) {
  const db = new Map();
  const chain = {
    cp: 100, words: Array(20).fill(0), calls: [], reads: [], current: { ...pilot },
    coordinator: 'https://coordinator-stg.psy-protocol.xyz',
    open(replay) {
      const { round, nonce } = replay.handoff.context;
      this.words.splice(0, 4, round, course, this.cp + 180, 1);
      this.words.splice(8, 12, ...nonce, ...replay.handoff.captain.routeKey, ...replay.wing.routeKey);
      this.cp++;
    },
    settle() {
      this.words.splice(3, 5, 2, course, 8, 8, this.words[7] + 1);
      this.cp++;
    },
  };
  globalThis.window = {
    localStorage: {
      getItem: key => db.get(key) ?? null,
      setItem: (key, value) => db.set(key, value),
      removeItem: key => db.delete(key),
    },
    psy: {
      requestAccounts: async () => [pilot.address],
      accounts: async () => [chain.current.address],
      async request({ method }) {
        if (method === 'psy_getUserId') return chain.current.uid;
        if (method === 'psy_getNetworkConfig') return { coordinator_configs: [{ rpc_url: chain.coordinator }] };
        throw Error('Unexpected wallet request');
      },
      async sendTransaction(address, call) {
        chain.calls.push({ address, ...call });
        return chain.submit();
      },
    },
  };
  t.after(() => { delete globalThis.window; });
  const timer = globalThis.setTimeout;
  t.mock.method(globalThis, 'setTimeout', (fn, ms, ...args) => timer(fn, ms === 2500 ? 0 : ms, ...args));
  t.mock.method(globalThis, 'fetch', async (host, { body }) => {
    const { method, params } = JSON.parse(body);
    const reply = result => ({ ok: true, json: async () => ({ result }) });
    if (method === 'psy_get_latest_checkpoint_id') return reply(chain.cp);
    if (method === 'psy_check_user_id_in_realm') return reply(host.includes('realm0-'));
    if (method !== 'psy_get_user_contract_state_tree_leaf_hash') throw Error('Unexpected RPC');
    chain.reads.push([host, ...params]);
    const start = params[3] * 4;
    return reply(chain.words.slice(start, start + 4).reverse()
      .map(word => BigInt(word).toString(16).padStart(16, '0')).join(''));
  });
  return chain;
}

test('preparation reads five leaves at one checkpoint and creates a fresh nonce without a wallet prompt', async t => {
  const chain = fixture(t);
  delete window.psy;
  const first = await prepareDuo(cid, pilot, course);
  assert.deepEqual(first, { ...context, nonce: first.nonce });
  assert.equal(first.nonce.length, 4);
  assert.ok(first.nonce.some(Boolean) && first.nonce.every(n => Number.isInteger(n) && n >= 0 && n <= 0xffffffff));
  assert.deepEqual(chain.reads, [0, 1, 2, 3, 4].map(i => ['https://realm0-stg.psy-protocol.xyz', 100, uid, cid, i]));
  assert.notDeepEqual((await prepareDuo(cid, pilot, course)).nonce, first.nonce);
  const replay = play(first);
  assert.deepEqual(await inspectDuo(replay), ready);
  chain.open(replay);
  assert.deepEqual(await inspectDuo(replay), opened);
  assert.equal((await prepareDuo(cid, pilot, course)).round, 2);
  chain.settle();
  assert.deepEqual(await inspectDuo(replay), settled);
  assert.deepEqual(chain.calls, []);
});

test('one open and one settlement preserve both full-width keys and all 48 signature fields in order', async t => {
  const chain = fixture(t);
  const replay = play();
  const progress = [];
  assert.deepEqual(await connectPilot(), pilot);
  await assert.rejects(settleDuo(pilot, replay), /Open the Duo/);
  chain.submit = () => {
    if (chain.calls.length === 1) chain.open(replay);
    else chain.settle();
    return { txHash: hash };
  };
  assert.deepEqual(await openDuo(pilot, replay, msg => progress.push(msg)), { ...opened, hash });
  assert.deepEqual(await openDuo(pilot, replay), { ...opened, hash });
  chain.cp = opened.deadline;
  const result = { ...settled, cp: opened.deadline + 1, hash };
  assert.deepEqual(await settleDuo(pilot, replay, msg => progress.push(msg)), result);
  assert.deepEqual(await settleDuo(pilot, replay), result);
  assert.deepEqual(await openDuo(pilot, replay), result);
  assert.equal(progress.filter(msg => msg.includes('Wallet')).length, 2);
  const base = { address: pilot.address, contract_id: BigInt(cid) };
  assert.deepEqual(chain.calls, [
    { ...base, method_name: 'open_duo', inputs: [0, course, ...context.nonce,
      ...replay.handoff.captain.routeKey, ...replay.wing.routeKey].map(BigInt) },
    { ...base, method_name: 'settle_duo', inputs: [1, course,
      ...replay.captainSeal.routeSignature, ...replay.wingSeal.routeSignature].map(BigInt) },
  ]);
});

test('partial signatures, a practice transcript and an unrelated wallet cannot submit either call', async t => {
  const chain = fixture(t);
  const replay = play();
  const practice = play({ ...context, cid: 0, uid: 0 });
  for (const write of [openDuo, settleDuo]) {
    for (const seal of ['captainSeal', 'wingSeal']) {
      const invalid = structuredClone(replay);
      invalid[seal].routeSignature[0] = '01';
      await assert.rejects(write(pilot, invalid), /verify/);
    }
    await assert.rejects(write(pilot, practice), /Practice/);
    await assert.rejects(write({ ...pilot, uid: uid + 1 }, replay), /captain/);
  }
  assert.deepEqual(chain.reads, []);
  assert.deepEqual(chain.calls, []);
});

test('preflight rejects a changed address, pilot ID or network', async t => {
  const chain = fixture(t);
  const replay = play();
  chain.current.address = 'other';
  await assert.rejects(openDuo(pilot, replay), /account changed/);
  chain.current = { ...pilot, uid: uid + 1 };
  await assert.rejects(openDuo(pilot, replay), /ID changed/);
  chain.open(replay);
  chain.current = { ...pilot };
  chain.coordinator = 'https://wrong.example';
  await assert.rejects(settleDuo(pilot, replay), /Switch/);
  assert.deepEqual(chain.calls, []);
});

test('nonce, role order, both keys, course, round and deadline are checked before settlement', async t => {
  const chain = fixture(t);
  const replay = play();
  chain.open(replay);
  for (const slot of [0, 1, 8, 12, 16]) {
    const original = chain.words[slot];
    chain.words[slot] = slot === 1 ? 25625 : (BigInt(original) + 1n) % 0xffffffff00000001n;
    await assert.rejects(settleDuo(pilot, replay), /current round/);
    chain.words[slot] = original;
  }
  chain.words.splice(12, 8, ...replay.wing.routeKey, ...replay.handoff.captain.routeKey);
  await assert.rejects(inspectDuo(replay), /current round/);
  chain.words.splice(12, 8, ...replay.handoff.captain.routeKey, ...replay.wing.routeKey);
  chain.cp = opened.deadline + 1;
  await assert.rejects(settleDuo(pilot, replay), /expired/);
  chain.settle();
  chain.words[5] = 7;
  await assert.rejects(inspectDuo(replay), /differs/);
  assert.deepEqual(chain.calls, []);
});

test('mismatched readback and noncanonical fields cannot confirm a Duo opening', async t => {
  const chain = fixture(t);
  const replay = play();
  chain.submit = () => {
    chain.open(replay);
    chain.words[8] = 1;
    return hash;
  };
  await assert.rejects(openDuo(pilot, replay), /current round/);
  chain.words[12] = 0xffffffff00000001n;
  await assert.rejects(inspectDuo(replay), /Invalid Staging route key/);
  assert.equal(chain.calls.length, 1);
});

test('pending and late reads never resubmit either signed request', async t => {
  const chain = fixture(t);
  const replay = play();
  chain.submit = () => hash;
  const pending = { pending: true, hash };
  await assert.rejects(openDuo(pilot, replay), pending);
  await assert.rejects(openDuo(pilot, replay), pending);
  chain.open(replay);
  assert.deepEqual(await openDuo(pilot, replay), { ...opened, hash });
  await assert.rejects(settleDuo(pilot, replay), pending);
  await assert.rejects(settleDuo(pilot, replay), pending);
  chain.settle();
  assert.deepEqual(await settleDuo(pilot, replay), { ...settled, hash });
  assert.deepEqual(chain.calls.map(call => call.method_name), ['open_duo', 'settle_duo']);
});

test('historical verification reads the recorded checkpoint without enabling writes', async t => {
  const chain = fixture(t);
  const replay = play();
  chain.open(replay);
  await assert.rejects(verifySettledAt(replay, 101), /No matching settlement/);
  chain.settle();
  chain.cp = 120;
  chain.reads.length = 0;
  assert.deepEqual(await verifySettledAt(replay, 102), settled);
  assert.deepEqual(chain.reads.map(read => read[1]), [102,102,102,102,102]);
  await assert.rejects(verifySettledAt(replay, 121), /checkpoint/);
  await assert.rejects(verifySettledAt(replay, undefined), /checkpoint/);
  chain.words[12] = '3';
  await assert.rejects(verifySettledAt(replay, 102), /does not match/);
  assert.deepEqual(chain.calls, []);
});
