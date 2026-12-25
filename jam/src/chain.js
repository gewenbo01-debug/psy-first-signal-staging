import {stagingRead} from './staging-read.js'
import { COURSES, verifyReplay } from './session.js';
import { tally } from './game.js';
import { decodeRouteKey } from './route-key.js';

const coordinator = 'https://coordinator-stg.psy-protocol.xyz';
const realms = [0, 1].map(n => `https://realm${n}-stg.psy-protocol.xyz`);
const maxWord = 0xffffffff;
const validUid = uid => Number.isInteger(uid) && uid > 0 && uid < 2 ** 24;
const sameKey = (a, b) => a.every((word, i) => word === b[i]);
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function within(promise, ms, error) {
  let timer;
  try {
    return await Promise.race([promise, new Promise((_, reject) => {
      timer = setTimeout(() => reject(error), ms);
    })]);
  } finally {
    clearTimeout(timer);
  }
}

function getWallet() {
  const wallet = globalThis.window?.psy;
  if (!wallet?.request) throw Error('Install Psy Wallet and reload this page.');
  return wallet;
}

function onStaging(config) {
  try {
    const urls = config?.coordinator_configs?.flatMap(c => c.rpc_url);
    return urls?.length > 0 && urls.every(url => new URL(url).origin === coordinator) &&
      (config.realm_configs ?? []).every(c =>
        [c.rpc_url].flat().every(url => realms.includes(new URL(url).origin)));
  } catch {
    return false;
  }
}

async function checkWallet(wallet, address) {
  const config = await wallet.request({ method: 'psy_getNetworkConfig' });
  if (!onStaging(config)) throw Error('Switch Psy Wallet to Staging and reconnect.');
  const raw = await wallet.request({ method: 'psy_getUserId', params: [address] });
  const uid = Number(raw);
  if (!['number', 'bigint', 'string'].includes(typeof raw) || !/^\d+$/.test(String(raw)) || !validUid(uid)) {
    throw Error('Register a pilot on Psy Staging first.');
  }
  // Check the selected account last. An approved address may no longer be active.
  const selected = wallet.accounts ? await wallet.accounts() :
    await wallet.request({ method: 'psy_accounts', params: [] });
  if (wallet !== getWallet() || !Array.isArray(selected) || selected[0] !== address) {
    throw Error('Wallet account changed. Reconnect your pilot.');
  }
  return uid;
}

export async function activeUid(wallet, address) {
  let changed = false;
  const markChanged = () => { changed = true; };
  const accountChanged = accounts => { if (accounts?.[0] !== address) markChanged(); };
  const watch = wallet.on && wallet.removeListener;
  if (watch) {
    wallet.on('chainChanged', markChanged);
    wallet.on('accountsChanged', accountChanged);
    wallet.on('disconnect', markChanged);
  }
  try {
    const uid = await within(checkWallet(wallet, address), 12000, Error('Unlock Psy Wallet and reconnect.'));
    if (changed) throw Error('Wallet changed. Reconnect your pilot.');
    return uid;
  } finally {
    if (watch) {
      wallet.removeListener('chainChanged', markChanged);
      wallet.removeListener('accountsChanged', accountChanged);
      wallet.removeListener('disconnect', markChanged);
    }
  }
}

export async function connectPilot() {
  const wallet = getWallet();
  const accounts = await wallet.requestAccounts();
  const address = Array.isArray(accounts) && accounts[0];
  if (!address || typeof address !== 'string') throw Error('Wallet connection declined.');
  return { address, uid: await activeUid(wallet, address) };
}

async function rpc(host, method, params) {
  try {
    const res = await stagingRead(host, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'psy_' + method, params }),
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) throw Error();
    const { result, error } = await res.json();
    if (error || result == null) throw Error();
    return result;
  } catch {
    throw Error('Could not read Psy Staging. Try again.');
  }
}

export async function registeredKey(uid, cp, {allowUntouched=false}={}) {
  if (!validUid(uid) || uid >= 2**21 || !Number.isSafeInteger(cp) || cp <= 0)
    throw Error('Unknown Staging account.')
  const leaf = await rpc(realms[Math.floor(uid/2**20)], 'get_user_leaf_data', [cp, uid])
  // A newly registered wallet has no realm key until its first write.
  // Only callers that also verify the registration proof may accept this case.
  if (allowUntouched && leaf.user_id===uid && leaf.nonce===0 &&
      leaf.last_checkpoint_id===0 && leaf.public_key==='0'.repeat(64)) return null
  if (leaf.user_id !== uid || typeof leaf.public_key !== 'string' ||
      !/^[0-9a-f]{64}$/i.test(leaf.public_key) || /^0+$/.test(leaf.public_key))
    throw Error('Register both wallets on Psy Staging first.')
  return leaf.public_key
}

export function contractAt(cp, cid) {
  return rpc(coordinator, 'get_contract_code_definition', [cp, cid]);
}

// Each RPC leaf is a big-endian string of four felts, lowest slot last.
function decodeLeaf(hex, isRouteKey) {
  if (typeof hex !== 'string' || !/^[0-9a-f]{64}$/i.test(hex)) throw Error('Invalid Staging leaf.');
  return hex.match(/.{16}/g).reverse().map(word => {
    const value = BigInt('0x' + word);
    // Route keys use full Goldilocks field elements, never JS numbers.
    if (isRouteKey) {
      if (value >= 0xffffffff00000001n) throw Error('Invalid Staging route key.');
      return value.toString();
    }
    if (value > maxWord) throw Error('Invalid Staging word.');
    return Number(value);
  });
}

async function locatePilot(cid, uid, checkpoint) {
  if (!Number.isSafeInteger(cid) || cid <= 0 || !validUid(uid)) throw Error('Invalid contract or pilot ID.');
  const [latest, ...hosts] = await Promise.all([
    rpc(coordinator, 'get_latest_checkpoint_id', []),
    ...realms.map(host => rpc(host, 'check_user_id_in_realm', [uid])),
  ]);
  const cp = checkpoint ?? latest;
  if (!Number.isSafeInteger(latest) || !Number.isSafeInteger(cp) || cp <= 0 || cp > latest) throw Error('Invalid Staging checkpoint.');
  if (!hosts.includes(true) || !hosts.includes(false)) throw Error('Could not locate this Staging pilot.');
  return { cp, host: realms[hosts.indexOf(true)] };
}

function leafRange(host, cp, cid, uid, count, firstKeyLeaf, startLeaf) {
  return Promise.all(Array.from({ length: count }, async (_, i) =>
    decodeLeaf(await rpc(host, 'get_user_contract_state_tree_leaf_hash', [cp, uid, cid, startLeaf + i]), i >= firstKeyLeaf)));
}

export async function readLeaves(cid, uid, count, firstKeyLeaf, checkpoint, startLeaf = 0) {
  if (!Number.isSafeInteger(startLeaf) || startLeaf < 0 || startLeaf + count > 2**32) throw Error('Invalid leaf offset.');
  const { cp, host } = await locatePilot(cid, uid, checkpoint);
  return { cp, leaves: await leafRange(host, cp, cid, uid, count, firstKeyLeaf, startLeaf) };
}

// Keep this reader local to one Arcade receipt. The account key and its
// contract records must resolve to the same Staging realm (UID bit 20).
export async function arcadeSnapshot(cid, owner) {
  const { cp, host } = await locatePilot(cid, owner);
  if (host !== realms[owner >>> 20]) throw Error('Could not locate this Staging pilot.');
  return {
    cp,
    grant: () => leafRange(host, cp, cid, owner, 1, 1, 0),
    async records(uid) {
      const realm = realms[uid >>> 20];
      if (!validUid(uid) || !realm) throw Error('Unknown Staging account.');
      // Fetch only public leaves. Both realm answers and a fresh head check
      // must agree before any of those leaves can be accepted.
      const [pilot, leaves] = await Promise.all([
        locatePilot(cid, uid, cp), leafRange(realm, cp, cid, uid, 4, 2, 1),
      ]);
      if (pilot.host !== realm) throw Error('Could not locate this Staging pilot.');
      return leaves;
    },
  };
}

export async function readRun(cid, uid) {
  const { cp, leaves } = await readLeaves(cid, uid, 7, 6);
  const routeKey = leaves[6];
  const fields = leaves.slice(0, 6).flat();
  const [round, course, deadline, status, moves, hits, best, finished, ...publicKey] = fields;
  const hasRouteKey = routeKey.some(word => word !== '0');
  const invalid = status === 0 ? fields.some(Boolean) || hasRouteKey :
    status > 2 || !round || !COURSES.includes(course) || !deadline || deadline > cp + 90 ||
    !hasRouteKey || !publicKey.some(Boolean) || publicKey.includes(maxWord) ||
    moves > 65535 || (moves & (moves >> 1) & 0x5555) ||
    best > 8 || hits > best || finished > round || (status === 2 && !finished);
  if (invalid) throw Error('Unexpected Sky Relay state on Staging.');
  return { cp, round, course, deadline, status, moves, hits, best, finished, publicKey, routeKey };
}

export function txHash(value) {
  for (let i = 0; value && i < 6; i++) {
    if (typeof value === 'string') {
      const clean = value.trim().replace(/^0x/i, '');
      if (/^[a-f\d]{64}$/i.test(clean)) return clean.toLowerCase();
      try { value = JSON.parse(value); } catch { return null; }
    } else {
      value = value.content_hash ?? value.tx_hash ?? value.txHash ?? value.sendTxHash ??
        value.transaction_hash ?? value.hash ?? value.result;
    }
  }
  return null;
}

function pending(hash, message = 'Confirmation pending. Check Psy Wallet activity.') {
  return Object.assign(Error(message), { pending: true, hash });
}

// A marker survives a reload while the wallet is proving. Store only public
// identifiers and an optional transaction hash, never session secrets.
const attempts = new Map();
const pilotLock = (cid, uid) => `sky-relay:stg:${cid}:${uid}`;
function load(key) {
  if (attempts.has(key)) return attempts.get(key);
  try { return JSON.parse(window.localStorage.getItem(key)); }
  catch { return null; }
}

export function walletAttempt(cid, uid, method, id) {
  const record = load(pilotLock(cid, uid) + ':' + method);
  return record?.id === id ? { hash: txHash(record.hash) } : null;
}

function checkAttempt(cid, uid, method, id) {
  const attempt = load(pilotLock(cid, uid) + ':' + method);
  if (attempt?.id === id) throw pending(txHash(attempt.hash));
}

function save(key, record) {
  try {
    if (record) window.localStorage.setItem(key, JSON.stringify(record));
    else window.localStorage.removeItem(key);
    attempts.delete(key);
  } catch {
    // Quota errors can block writes even when reads still succeed.
    attempts.set(key, record);
  }
}

const busy = new Set();
export async function exclusive(key, action) {
  const conflict = () => pending(null, 'Another tab is handling this pilot. Check Psy Wallet activity.');
  if (busy.has(key)) throw conflict();
  busy.add(key);
  try {
    const locks = globalThis.navigator?.locks;
    if (!locks) return await action();
    return await locks.request(key, { ifAvailable: true }, lock => {
      if (!lock) throw conflict();
      return action();
    });
  } finally {
    busy.delete(key);
  }
}

async function send(wallet, address, call, key, id) {
  save(key, { id, hash: null });
  let result;
  let failed = false;
  try {
    result = await wallet.sendTransaction(address, call);
  } catch (error) {
    result = error;
    failed = true;
  }
  // Some extension versions return a failure object while others reject.
  // A lost response after submission must never release the retry guard.
  const hash = txHash(result);
  if (!hash && (failed || result?.success === false)) {
    const reason = String(result?.message || result);
    const rejected = Number(result?.code) === 4001 ||
      /^(?:(?:user|wallet|request|transaction) )?(?:reject(?:ed)?|declined|cancelled|canceled|denied)\b/i.test(reason);
    const unsent = /^failed to send request to wallet|^insufficient (?:funds|balance|gas)|^wallet not found/i.test(reason);
    if (rejected || unsent) {
      if (load(key)?.id === id) save(key, null);
      throw Error(rejected ? 'Cancelled in Psy Wallet.' : reason);
    }
  }
  if (hash && load(key)?.id === id) save(key, { id, hash });
  return hash;
}

// The plan checks the current round, then either returns its confirmed result
// or describes one wallet call and the exact state change to wait for.
export function transact(cid, { uid, address }, method, id, plan, report = () => {}, read = readRun, beforeSend = () => {}) {
  const lock = pilotLock(cid, uid);
  const key = lock + ':' + method;
  return exclusive(lock, async () => {
    report('Checking the round on Psy Staging…');
    const previous = load(key);
    const known = previous?.id === id;
    let hash = known ? txHash(previous.hash) : null;
    const before = await read(cid, uid).catch(error => {
      if (known) throw pending(hash);
      throw error;
    });
    const { confirmed, inputs, check } = plan(before);
    if (confirmed) return { ...confirmed, hash };
    if (known) throw pending(hash);

    const wallet = getWallet();
    if (!wallet.sendTransaction) throw Error('Update Psy Wallet to sign transactions.');
    if (await activeUid(wallet, address) !== uid) throw Error('Pilot ID changed. Reconnect your wallet.');
    // Also check here for browsers without Web Locks. A second tab may have
    // submitted while this tab was checking the wallet.
    checkAttempt(cid, uid, method, id);
    const call = { contract_id: BigInt(cid), method_name: method, inputs: inputs.map(BigInt) };
    report((method==='revoke_moon'?'Revoke Moon Pass access':
      method==='sync_pilot'?'Confirm your Passport sync':
      method==='claim_pilot'?'Confirm your Pilot NFT claim':
      method.startsWith('settle') ? 'Confirm your score' : 'Approve the session') +
      ' in Psy Wallet. Proof generation can take several minutes.');
    beforeSend();
    hash = await within(send(wallet, address, call, key, id), 240000, pending(null));

    report('Waiting for Staging confirmation. This can take several minutes.');
    const until = Date.now() + 180000;
    for (let i = 0; i < 72 && Date.now() < until; i++) {
      if (i) await sleep(2500);
      // Only repeat reads. The wallet may have sent the transaction even if
      // no hash came back or the RPC was temporarily unavailable.
      const state = await read(cid, uid).catch(() => null);
      if (!state || state.cp < before.cp) continue;
      const result = check(state);
      if (result) return { ...result, hash };
    }
    throw pending(hash);
  });
}

function sessionPlan(cid, uid, course, publicKey, routeKey) {
  const pk = Array.isArray(publicKey) ? [...publicKey] : [];
  const route = decodeRouteKey(routeKey).map(String);
  if (route.every(word => word === '0')) throw Error('Empty route key.');
  if (!COURSES.includes(course) || pk.length !== 16 || !pk.some(Boolean) ||
      pk.some(word => !Number.isInteger(word) || word < 0 || word >= maxWord)) {
    throw Error('Invalid course or session key.');
  }
  function opened(state) {
    const { cp, round, deadline } = state;
    if (state.status !== 1 || state.course !== course || !sameKey(pk, state.publicKey) ||
        !sameKey(route, state.routeKey)) {
      throw Error('Another round is active. Start with a fresh session key.');
    }
    if (cp > deadline) throw Error('Session expired. Start a new round.');
    return { cp, context: { cid, uid, round, course, deadline } };
  }
  const id = [...pk, ...route].join(',');
  function plan(before) {
    // A one-time key must never be paired with a different session.
    if (sameKey(pk, before.publicKey) || sameKey(route, before.routeKey)) {
      return { confirmed: opened(before) };
    }
    if (before.round === maxWord || before.cp > maxWord - 90) throw Error('Staging round limit reached.');
    return {
      inputs: [before.round, course, ...pk, ...route],
      check(state) {
        if (state.round <= before.round) return null;
        if (state.round !== before.round + 1) throw Error('A later round replaced this session.');
        return opened(state);
      },
    };
  }
  return { id, plan };
}

// A lock conflict can leave no saved attempt. In that case a check must
// still be read-only, even when the other tab has just opened a round.
export async function inspectSession(cid, uid, course, publicKey, routeKey) {
  const { id, plan } = sessionPlan(cid, uid, course, publicKey, routeKey);
  const { confirmed } = plan(await readRun(cid, uid));
  if (confirmed) return confirmed;
  checkAttempt(cid, uid, 'open_session', id);
  return null;
}

export async function openRun(cid, pilot, course, publicKey, routeKey, onStatus) {
  const { id, plan } = sessionPlan(cid, pilot.uid, course, publicKey, routeKey);
  return transact(cid, pilot, 'open_session', id, plan, onStatus);
}

// Keep the verified data stable while waiting for RPC and wallet responses.
function verifiedRun(replay) {
  if (!verifyReplay(replay) || !replay.context.cid) throw Error('Could not verify the signed Staging replay.');
  const { cid, uid, round, course, deadline } = replay.context;
  const { moves, routeSignature } = replay.receipts[7];
  return { cid, uid, round, course, deadline, moves, publicKey: [...replay.publicKey],
    routeKey: [...replay.routeKey], routeSignature: [...routeSignature] };
}

function checkResult(run, state) {
  const { round, course, deadline, publicKey, routeKey, moves } = run;
  if (state.round !== round || state.course !== course || state.deadline !== deadline ||
      !sameKey(publicKey, state.publicKey) || !sameKey(routeKey, state.routeKey)) {
    throw Error('This replay does not match the current round.');
  }
  if (state.status === 2) {
    if (state.moves !== moves) throw Error('Different moves already settled this round.');
    const { cp, hits, best, finished } = state;
    if (hits !== tally(course, moves)) throw Error('The confirmed score differs from the replay.');
    return { cp, hits, best, finished };
  }
  if (state.cp > deadline) throw Error('Session expired. Start a new round.');
  return null;
}

const settlementId = run => [run.round, run.course, run.deadline, ...run.publicKey, ...run.routeKey].join(',');

// A recovery check never needs a wallet permission or a signature.
export async function inspectRun(replay) {
  const run = verifiedRun(replay);
  const result = checkResult(run, await readRun(run.cid, run.uid));
  if (!result) checkAttempt(run.cid, run.uid, 'settle', settlementId(run));
  return result;
}

export async function settleRun(pilot, replay, onStatus) {
  const run = verifiedRun(replay);
  const { cid, uid, round, moves, routeSignature } = run;
  if (uid !== pilot.uid) throw Error('Reconnect the pilot who opened this round.');
  const inputs = [round, moves, ...routeSignature];
  const settled = state => checkResult(run, state);
  return transact(cid, pilot, 'settle', settlementId(run), before => ({
    confirmed: settled(before), inputs, check: settled,
  }), onStatus);
}

// A signed first round may be followed by more games. Find the first
// inclusion checkpoint without relying on the optional user-call index.
// A discovery page can share one consistent checkpoint and one registration
// lookup per author. The release wizard and watcher each get fresh reads.
export async function authorHistory(cid,uid,headers=new Map()){
  if(!Number.isSafeInteger(cid)||cid<=0||!Number.isSafeInteger(uid)||uid<=0||uid>=2**21)
    throw Error('Invalid Staging author.')
  const host=realms[Math.floor(uid/2**20)]
  function header(key,request){
    if(!headers.has(key))headers.set(key,request().catch(error=>{headers.delete(key);throw error}))
    return headers.get(key)
  }
  const [head,registered]=await Promise.all([
    header('head',()=>rpc(coordinator,'get_latest_checkpoint_id',[])),
    header(uid,()=>rpc(host,'check_user_id_in_realm',[uid]))
  ])
  if(registered!==true||!Number.isSafeInteger(head)||head<1||head>maxWord)throw Error('Unknown Staging author.')
  // A history object never changes head. Reuse immutable leaf reads only
  // inside this object, including a caller's preliminary round check.
  const leaves=new Map()
  async function leaf(cp,i){
    if(!Number.isSafeInteger(cp)||cp<1||cp>head)throw Error('Invalid history checkpoint.')
    const key=cp+':'+i
    if(!leaves.has(key))leaves.set(key,rpc(host,'get_user_contract_state_tree_leaf_hash',[cp,uid,cid,i])
      .then(hex=>decodeLeaf(hex,false)).catch(error=>{leaves.delete(key);throw error}))
    return leaves.get(key)
  }
  return {head,leaf}
}
