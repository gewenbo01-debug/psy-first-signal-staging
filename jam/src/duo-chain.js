import { connectPilot, readLeaves, transact } from './chain.js';
import { verifyDuo } from './duo.js';
import { COURSES, tally } from './game.js';

export { connectPilot };

const lifetime = 180;
const maxWord = 0xffffffff;
const same = (a, b) => a.every((word, i) => word === b[i]);
const emptyKey = key => key.every(word => word === '0');
const knownCourse = code => COURSES.some(course => course.code === code);

async function readDuo(cid, uid, checkpoint) {
  const { cp, leaves } = await readLeaves(cid, uid, 5, 3, checkpoint);
  const [[round, course, deadline, status], [moves, hits, best, finished], nonce, captain, wing] = leaves;
  const invalid = status === 0
    ? leaves.slice(0, 3).flat().some(Boolean) || !emptyKey(captain) || !emptyKey(wing)
    : status > 2 || !round || !knownCourse(course) || !deadline || deadline > cp + lifetime ||
      !nonce.some(Boolean) || emptyKey(captain) || emptyKey(wing) || same(captain, wing) ||
      moves > 65535 || (moves & (moves >> 1) & 0x5555) || hits > best || best > 8 ||
      finished > round || (status === 2 && !finished);
  if (invalid) throw Error('Unexpected Duo state on Psy Staging.');
  return { cp, round, course, deadline, status, moves, hits, best, finished, nonce, captain, wing };
}

function checkCapacity({ cp, round }) {
  if (round === maxWord || cp > maxWord - lifetime) throw Error('Staging round limit reached.');
}

// Preparing a handoff reads the captain's next round without opening it.
export async function prepareDuo(cid, pilot, course) {
  if (!knownCourse(course)) throw Error('Unknown Duo course.');
  const uid = pilot?.uid;
  const current = await readDuo(cid, uid);
  checkCapacity(current);
  const nonce = new Uint32Array(4);
  do { crypto.getRandomValues(nonce); } while (!nonce.some(Boolean));
  return { cid, uid, round: current.round + 1, course, nonce: [...nonce] };
}

// Verify both pilots and copy the public fields before yielding to any RPC.
function verified(replay) {
  if (!verifyDuo(replay)) throw Error('Could not verify both pilots’ signatures.');
  const { cid, uid, round, course, nonce } = replay.handoff.context;
  if (!cid || !uid) throw Error('Practice flights cannot be checked or settled on Staging.');
  return {
    cid, uid, round, course, nonce: [...nonce], moves: replay.moves,
    captain: [...replay.handoff.captain.routeKey], wing: [...replay.wing.routeKey],
    sigA: [...replay.captainSeal.routeSignature], sigB: [...replay.wingSeal.routeSignature],
  };
}

function compare(run, current) {
  const { cp, round, deadline, status, hits, best, finished } = current;
  if (round + 1 === run.round) {
    checkCapacity(current);
    return { state: 'ready', cp, deadline: 0, hits: 0, best, finished };
  }
  if (round !== run.round || current.course !== run.course || !same(current.nonce, run.nonce) ||
      !same(current.captain, run.captain) || !same(current.wing, run.wing)) {
    throw Error('This Duo replay does not match the current round.');
  }
  if (status === 2) {
    if (current.moves !== run.moves || hits !== tally(run.course, run.moves)) {
      throw Error('The settled Duo result differs from this replay.');
    }
    return { state: 'settled', cp, deadline, hits, best, finished };
  }
  if (cp > deadline) throw Error('Duo session expired. Start a new round.');
  return { state: 'open', cp, deadline, hits: 0, best, finished };
}

export async function inspectDuo(replay) {
  const run = verified(replay);
  return compare(run, await readDuo(run.cid, run.uid));
}

// Historical reads are for the published example only. Never offer a wallet
// write based on a stale checkpoint.
export async function verifySettledAt(replay, checkpoint) {
  const run = verified(replay);
  if (!Number.isSafeInteger(checkpoint) || checkpoint < 1) throw Error('Missing settlement checkpoint.');
  const result = compare(run, await readDuo(run.cid, run.uid, checkpoint));
  if (result.state !== 'settled') throw Error('No matching settlement at this checkpoint.');
  return result;
}

function submit(pilot, replay, method, report) {
  const run = verified(replay);
  if (pilot?.uid !== run.uid || !pilot.address) throw Error('Reconnect the captain’s Psy Wallet.');
  const opening = method === 'open_duo';
  const keys = [run.course, ...run.nonce, ...run.captain, ...run.wing];
  const id = [run.round, ...keys].join(',');
  const inputs = opening ? [run.round - 1, ...keys] : [run.round, run.moves, ...run.sigA, ...run.sigB];
  const confirmed = result => result.state === 'settled' || (opening && result.state === 'open');
  return transact(run.cid, pilot, method, id, before => {
    const current = compare(run, before);
    if (confirmed(current)) return { confirmed: current };
    if (!opening && current.state === 'ready') throw Error('Open the Duo session before settling.');
    return {
      inputs,
      check(state) {
        const result = compare(run, state);
        return confirmed(result) ? result : null;
      },
    };
  }, report, readDuo);
}

export async function openDuo(pilot, replay, report) {
  return submit(pilot, replay, 'open_duo', report);
}

export async function settleDuo(pilot, replay, report) {
  return submit(pilot, replay, 'settle_duo', report);
}
