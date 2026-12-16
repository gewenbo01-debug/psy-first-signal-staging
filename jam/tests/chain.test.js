import test from 'node:test';
import assert from 'node:assert/strict';
import { connectPilot, readRun, openRun, settleRun, inspectRun, inspectSession } from '../src/chain.js';
import { createSession } from '../src/session.js';

const cid = 93, uid = 1048582, course = 18065;
const pilot = { address: 'test-pilot', uid };
const coordinator = 'https://coordinator-stg.psy-protocol.xyz';
const realm = n => 'https://realm' + n + '-stg.psy-protocol.xyz';
const hash = 'a3'.repeat(32);
const context = { cid, uid, round: 1, course, deadline: 190 };
const goldilocks = 0xffffffff00000001n;
const wideKey = ['0', '9007199254740993', '9223372036854775809', String(goldilocks - 1n)];
const nextFelt = word => String((BigInt(word) + 1n) % goldilocks);

function play(session = createSession()) {
  session.bind(context);
  const receipts = [1, 0, 1, 2, 2, 1, 0, 1].map(session.record);
  return { context, publicKey: session.publicKey, routeKey: session.routeKey, receipts };
}

const open = (keys, report) => openRun(cid, pilot, course, keys.publicKey, keys.routeKey, report);

// A completely local, checkpoint-addressed RPC and injected wallet. Any
// unknown call fails here, without delegating to a real browser or network.
function fixture(t) {
  const records = new Map();
  const localStorage = {
    getItem: key => records.get(key) ?? null,
    setItem: (key, value) => records.set(key, value),
    removeItem: key => records.delete(key),
  };
  const chain = {
    cp: 100, meta: [0, 0, 0, 0], score: [0, 0, 0, 0], pk: Array(16).fill(0),
    routeKey: Array(4).fill('0'), reads: [], calls: [], current: { ...pilot },
    config: { coordinator_configs: [{ rpc_url: [coordinator] }] },
    open({ publicKey, routeKey }) {
      this.pk = publicKey;
      this.routeKey = routeKey;
      this.meta = [this.meta[0] + 1, course, this.cp + 90, 1];
      this.cp++;
    },
    settle() {
      this.meta[3] = 2;
      this.score = [course, 8, 8, 1];
      this.cp++;
    },
  };
  const psy = {
    requestAccounts: async () => [pilot.address],
    accounts: async () => [chain.current.address],
    async request({ method, params }) {
      if (method === 'psy_getNetworkConfig') return chain.config;
      if (method === 'psy_getUserId') {
        assert.deepEqual(params, [pilot.address]);
        return BigInt(chain.current.uid);
      }
      throw Error('Unexpected wallet method ' + method);
    },
    async sendTransaction(address, call) {
      chain.calls.push({ address, ...call });
      return chain.submit();
    },
  };
  globalThis.window = { psy, localStorage };
  t.after(() => { delete globalThis.window; });
  const schedule = globalThis.setTimeout;
  t.mock.method(globalThis, 'setTimeout', (fn, ms, ...args) =>
    schedule(fn, ms === 2500 ? 0 : ms, ...args));
  t.mock.method(globalThis, 'fetch', async (host, { body }) => {
    const { method, params } = JSON.parse(body);
    const reply = result => ({ ok: true, json: async () => ({ result }) });
    if (method === 'psy_get_latest_checkpoint_id' && host === coordinator) {
      chain.onCheckpoint?.();
      return reply(chain.cp);
    }
    if (method === 'psy_check_user_id_in_realm' && [realm(0), realm(1)].includes(host)) {
      assert.deepEqual(params, [uid]);
      return reply(host === realm(1));
    }
    if (method !== 'psy_get_user_contract_state_tree_leaf_hash') throw Error('Unexpected RPC');
    const i = params[3];
    chain.reads.push([host, ...params]);
    const words = [...chain.meta, ...chain.score, ...chain.pk, ...chain.routeKey].slice(i * 4, i * 4 + 4);
    return reply(chain.badLeaf ?? words.reverse().map(n => BigInt(n).toString(16).padStart(16, '0')).join(''));
  });
  return chain;
}

test('connect requires the selected account, a registered ID and Staging endpoints', async t => {
  const chain = fixture(t);
  assert.deepEqual(await connectPilot(), pilot);
  chain.current.address = 'other';
  await assert.rejects(connectPilot(), /changed/);
  chain.current = { ...pilot, uid: 0 };
  await assert.rejects(connectPilot(), /Register/);
  chain.config.coordinator_configs[0].rpc_url.push(coordinator + '.invalid');
  await assert.rejects(connectPilot(), /Staging/);
  delete window.psy;
  await assert.rejects(connectPilot(), /Install/);
});

test('seven leaves share a checkpoint and the route key keeps all 64 bits', async t => {
  const chain = fixture(t);
  const pk = Array.from({ length: 16 }, (_, i) => 0xfffffffe - i);
  chain.open({ publicKey: pk, routeKey: wideKey });
  assert.deepEqual(await readRun(cid, uid), {
    cp: 101, round: 1, course, deadline: 190, status: 1,
    moves: 0, hits: 0, best: 0, finished: 0, publicKey: pk, routeKey: wideKey,
  });
  assert.deepEqual(chain.reads, [0, 1, 2, 3, 4, 5, 6].map(i => [realm(1), 101, uid, cid, i]));
  chain.routeKey = [String(goldilocks), '0', '0', '0'];
  await assert.rejects(readRun(cid, uid), /Invalid Staging route key/);
  for (const malformed of ['0'.repeat(63), 'zz'.repeat(32), 'f'.repeat(64)]) {
    chain.badLeaf = malformed;
    await assert.rejects(readRun(cid, uid), /Invalid Staging/);
  }
  await assert.rejects(readRun(cid, 2 ** 24), /Invalid/);
  await assert.rejects(readRun(0, uid), /Invalid/);
});

test('wallet calls use the exact flat ABI, retry only reads and trust the confirmed session', async t => {
  const chain = fixture(t);
  const session = createSession();
  const progress = [];
  chain.submit = () => {
    let polls = 0;
    chain.onCheckpoint = () => {
      if (++polls === 1) throw Error('Temporary network failure');
      if (polls === 3) chain.open(session);
    };
    return JSON.stringify({ result: { content_hash: '0x' + hash.toUpperCase() } });
  };
  const start = await open(session, msg => progress.push(msg));
  assert.deepEqual(start, { context, cp: 101, hash });
  assert.ok(progress.some(msg => msg.includes('Wallet')));
  assert.deepEqual(await open(session), start);

  const replay = play(session);
  chain.cp = context.deadline;
  chain.submit = () => {
    chain.settle();
    return { tx_hash: hash };
  };
  const result = { cp: 191, hash, hits: 8, best: 8, finished: 1 };
  assert.deepEqual(await settleRun(pilot, replay), result);
  assert.deepEqual(await settleRun(pilot, replay), result);
  assert.deepEqual(chain.calls, [
    { address: pilot.address, contract_id: BigInt(cid), method_name: 'open_session',
      inputs: [0, course, ...session.publicKey, ...session.routeKey].map(BigInt) },
    { address: pilot.address, contract_id: BigInt(cid), method_name: 'settle',
      inputs: [1, course, ...replay.receipts[7].routeSignature].map(BigInt) },
  ]);
});

test('opening keeps canonical Goldilocks values as BigInts and rejects malformed or empty keys', async t => {
  const chain = fixture(t);
  const { publicKey } = play();
  const start = routeKey => open({ publicKey, routeKey });
  assert.deepEqual((await readRun(cid, uid)).routeKey, ['0', '0', '0', '0']);
  for (const invalid of [null, undefined, [], Array(4), Array(4).fill('0'),
      ...['01', '-1', '0x01', '1e3', '2 ', 1, 1n, String(goldilocks)].map(n => ['1', '2', '3', n])]) {
    await assert.rejects(start(invalid));
  }
  assert.equal(chain.calls.length, 0);
  chain.submit = () => chain.open({ publicKey, routeKey: wideKey });
  assert.deepEqual((await start(wideKey)).context, context);
  assert.deepEqual(chain.calls[0].inputs.slice(-4), [0n, 9007199254740993n, 9223372036854775809n, goldilocks-1n]);
});

test('a single mismatched route felt blocks opening confirmation, inspection and settlement', async t => {
  const chain = fixture(t);
  const replay = play();
  const changed = [...replay.routeKey];
  changed[1] = nextFelt(changed[1]);
  chain.submit = () => chain.open({ ...replay, routeKey: changed });
  await assert.rejects(open(replay), /Another round/);
  await assert.rejects(inspectRun(replay), /current round/);
  await assert.rejects(settleRun(pilot, replay), /current round/);
  chain.settle();
  await assert.rejects(inspectRun(replay), /current round/);
  await assert.rejects(settleRun(pilot, replay), /current round/);
  assert.equal(chain.calls.length, 1);
});

test('a malformed or modified final route signature cannot trigger any RPC or wallet prompt', async t => {
  const chain = fixture(t);
  const replay = play();
  for (const value of ['01', String(goldilocks), nextFelt(replay.receipts[7].routeSignature[0]), 4]) {
    const copy = structuredClone(replay);
    copy.receipts[7].routeSignature[0] = value;
    await assert.rejects(settleRun(pilot, copy), /verify/);
  }
  assert.deepEqual(chain.reads, []);
  assert.deepEqual(chain.calls, []);
});

test('both writes recheck network, active address and UID just before signing', async t => {
  const chain = fixture(t);
  const replay = play();
  chain.open(replay);
  const fresh = play();
  for (const sign of [() => open(fresh), () => settleRun(pilot, replay)]) {
    Object.assign(chain.current, pilot);
    await connectPilot();
    chain.config.coordinator_configs[0].rpc_url = 'https://wrong.example';
    await assert.rejects(sign(), /Staging/);
    chain.config.coordinator_configs[0].rpc_url = coordinator;
    chain.current.address = 'other';
    await assert.rejects(sign(), /account changed/);
    chain.current = { ...pilot, uid: uid + 1 };
    await assert.rejects(sign(), /ID changed/);
  }
  assert.equal(chain.calls.length, 0);
});

test('invalid or stale replays never reach the wallet', async t => {
  const chain = fixture(t);
  const replay = play();
  chain.open(replay);
  const tampered = structuredClone(replay);
  tampered.receipts[1].signature[0]++;
  await assert.rejects(settleRun(pilot, tampered), /verify/);
  await assert.rejects(settleRun({ ...pilot, uid: uid + 1 }, replay), /pilot/);
  for (const [i, replacement] of [[0, 2], [1, 25625], [2, 189]]) {
    const old = chain.meta[i];
    chain.meta[i] = replacement;
    await assert.rejects(settleRun(pilot, replay), /does not match/);
    chain.meta[i] = old;
  }
  await assert.rejects(settleRun(pilot, play()), /does not match/);
  chain.cp = context.deadline + 1;
  await assert.rejects(settleRun(pilot, replay), /expired/);
  chain.settle();
  chain.score[1] = 7;
  await assert.rejects(settleRun(pilot, replay), /score differs/);
  chain.score = [0, 0, 0, 1];
  await assert.rejects(settleRun(pilot, replay), /Different moves/);
  assert.equal(chain.calls.length, 0);
});

test('a pending score survives a reload and late confirmation needs no new prompt', async t => {
  const chain = fixture(t);
  const replay = play();
  chain.open(replay);
  chain.submit = () => ({ sendTxHash: hash });
  await assert.rejects(settleRun(pilot, replay), { pending: true, hash });
  const reloaded = await import('../src/chain.js?reload');
  await assert.rejects(reloaded.settleRun(pilot, replay), { pending: true, hash });
  delete window.psy;
  await assert.rejects(reloaded.inspectRun(replay), { pending: true, hash });
  chain.settle();
  assert.deepEqual(await reloaded.inspectRun(replay), { cp: 102, hits: 8, best: 8, finished: 1 });
  assert.deepEqual(await reloaded.settleRun(pilot, replay), { cp: 102, hash, hits: 8, best: 8, finished: 1 });
  assert.equal(chain.calls.length, 1);
});

test('declines allow an explicit retry, uncertain sends do not, and fresh keys can replace old rounds', async t => {
  const chain = fixture(t);
  const first = play();
  const start = () => open(first);
  chain.submit = () => { throw Error('User rejected'); };
  await assert.rejects(start(), /Cancelled/);
  chain.submit = () => { throw Error('Request timed out'); };
  await assert.rejects(start(), { pending: true, hash: null });
  await assert.rejects(start(), { pending: true, hash: null });
  assert.equal(chain.calls.length, 2);
  chain.open(first);
  assert.deepEqual(await start(), { context, cp: 101, hash: null });
  const second = play();
  chain.submit = () => chain.open(second);
  const fresh = await open(second);
  assert.equal(fresh.context.round, 2);
  assert.equal(chain.calls.at(-1).inputs[0], 1n);
  assert.equal(chain.calls.length, 3);
});

test('overlapping calls share a lock and mismatched readback is never success', async t => {
  const chain = fixture(t);
  const key = play();
  const other = play();
  chain.submit = () => chain.open(other);
  const first = open(key);
  await assert.rejects(open(key), { pending: true });
  await assert.rejects(first, /Another round/);
  assert.equal(chain.calls.length, 1);
});

test('a chain switch during wallet verification cancels the write and removes listeners', async t => {
  const chain = fixture(t);
  const handlers = new Map();
  window.psy.on = (event, callback) => handlers.set(event, callback);
  window.psy.removeListener = (event, callback) => {
    assert.equal(handlers.get(event), callback);
    handlers.delete(event);
  };
  window.psy.accounts = async () => {
    handlers.get('chainChanged')();
    return [pilot.address];
  };
  await assert.rejects(open(play()), /Wallet changed/);
  assert.equal(handlers.size, 0);
  assert.equal(chain.calls.length, 0);
});

test('Web Locks reject a second tab before either wallet or RPC requests start', async t => {
  const chain = fixture(t);
  const prior = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  t.after(() => {
    if (prior) Object.defineProperty(globalThis, 'navigator', prior);
    else delete globalThis.navigator;
  });
  const locks = {
    request(name, options, action) {
      assert.ok(name.includes(String(uid)));
      assert.equal(options.ifAvailable, true);
      return action(null);
    },
  };
  Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { locks } });
  const other = play();
  await assert.rejects(open(other), { pending: true });
  assert.equal(chain.calls.length, 0);
  assert.equal(chain.reads.length, 0);
  // The first tab opens a different key and releases the lock. Checking
  // the losing tab must not prompt for a replacement transaction.
  delete globalThis.navigator.locks;
  chain.open(play());
  delete window.psy;
  assert.equal(await inspectSession(cid, uid, course, other.publicKey, other.routeKey), null);
  assert.equal(chain.calls.length, 0);
});

test('a pending session can be checked without a wallet and resumes only when both keys match', async t => {
  const chain = fixture(t);
  const keys = play();
  const check = () => inspectSession(cid, uid, course, keys.publicKey, keys.routeKey);
  chain.submit = () => hash;
  await assert.rejects(open(keys), { pending: true, hash });
  delete window.psy;
  await assert.rejects(check(), { pending: true, hash });
  chain.open(keys);
  assert.deepEqual(await check(), { context, cp: 101 });
  chain.routeKey = wideKey;
  await assert.rejects(check(), /Another round/);
  assert.equal(chain.calls.length, 1);
});

test('late Staging confirmation after 160 seconds of polling never repeats the wallet call', async t => {
  const chain = fixture(t);
  const keys = play();
  let reads = 0;
  chain.submit = () => {
    chain.onCheckpoint = () => { if (++reads === 65) chain.open(keys); };
    return hash;
  };
  const updates = [];
  assert.deepEqual(await open(keys, msg => updates.push(msg)), { context, cp: 101, hash });
  assert.ok(updates.at(-1).includes('several minutes'));
  assert.equal(chain.calls.length, 1);
});

test('when storage fills up, identical pending calls remain read-only in the current tab', async t => {
  const chain = fixture(t);
  const replay = play();
  chain.open(replay);
  window.localStorage.setItem = () => { throw Error('Quota exceeded'); };
  chain.submit = () => hash;
  await assert.rejects(settleRun(pilot, replay), { pending: true, hash });
  await assert.rejects(settleRun(pilot, replay), { pending: true, hash });
  assert.equal(chain.calls.length, 1);
});

test('recovery inspects a saved round without an injected wallet or any write', async t => {
  const chain = fixture(t);
  const replay = play();
  chain.open(replay);
  delete window.psy;
  assert.equal(await inspectRun(replay), null);
  chain.settle();
  assert.deepEqual(await inspectRun(replay), { cp: 102, hits: 8, best: 8, finished: 1 });
  chain.open(replay);
  await assert.rejects(inspectRun(replay), /current round/);
  assert.deepEqual(chain.calls, []);
});
