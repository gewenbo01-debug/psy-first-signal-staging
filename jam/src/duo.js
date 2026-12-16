import { secp256k1 } from '@noble/curves/secp256k1.js';
import { bytesToHex, utf8ToBytes } from '@noble/curves/utils.js';
import { COURSES, tally } from './game.js';
import { twoToOne } from './poseidon.js';
import { decodeRouteKey } from './route-key.js';

const ECDSA = { prehash: false, lowS: true };
const CAPTAIN = 0;
const WING = 1;

function requireValid(ok, message = 'Malformed duo packet.') {
  if (!ok) throw new Error(message);
}

function fields(obj, ...names) {
  requireValid(obj && typeof obj === 'object' && !Array.isArray(obj) &&
    Object.keys(obj).length === names.length && names.every(name => Object.hasOwn(obj, name)));
}

function array(words, size) {
  requireValid(Array.isArray(words) && words.length === size && Object.keys(words).length === size);
  for (let i = 0; i < size; i++) requireValid(Object.hasOwn(words, i));
}

const uint32 = n => Number.isInteger(n) && n >= 0 && n < 2 ** 32;

function checkContext(context) {
  fields(context, 'cid', 'uid', 'round', 'course', 'nonce');
  const { cid, uid, round, course, nonce } = context;
  const practice = cid === 0 && uid === 0 && round === 1;
  const live = Number.isSafeInteger(cid) && cid > 0 && Number.isInteger(uid) && uid > 0 &&
    uid < 2 ** 24 && uint32(round) && round > 0;
  requireValid((practice || live) && COURSES.some(c => c.code === course), 'Invalid duo round.');
  array(nonce, 4);
  requireValid(nonce.every(uint32) && nonce.some(Boolean), 'Invalid duo nonce.');
}

function checkPilot(pilot) {
  fields(pilot, 'key', 'routeKey');
  requireValid(typeof pilot.key === 'string' && /^0[23][0-9a-f]{64}$/.test(pilot.key));
  array(pilot.routeKey, 4);
  requireValid(decodeRouteKey(pilot.routeKey).some(Boolean));
}

// Fixed-order arrays give one UTF-8 encoding regardless of JSON object key order.
// The two final ECDSA signatures cover the very same SHA-256 digest.
const roundFields = ({ cid, uid, round, course, nonce }) => [cid, uid, round, course, nonce];
const pilotFields = (role, { key, routeKey }) => [role, key, routeKey];
const handoffFields = ({ context, captain, firstMoves }) =>
  [roundFields(context), pilotFields(CAPTAIN, captain), firstMoves];
const hash = values => bytesToHex(secp256k1.hash(utf8ToBytes(JSON.stringify(values))));
const handoffHash = h => hash(['SkyRelay/duo/handoff/v1', ...handoffFields(h)]);

export function transcriptHash({ handoff, wing, moves }) {
  return hash(['SkyRelay/duo/finish/v1', ...handoffFields(handoff), handoff.signature,
    pilotFields(WING, wing), moves]);
}

// Each pilot has six independent Winternitz chains. The final two digits
// encode the checksum so that advancing any message chain cannot forge a route.
function digits(moves) {
  const d = [moves & 15, (moves >> 4) & 15, (moves >> 8) & 15, moves >> 12];
  const check = 60 - d[0] - d[1] - d[2] - d[3];
  return [...d, check & 15, check >> 4];
}

function domainOf({ cid, uid, round, course, nonce }) {
  return twoToOne([cid, uid, round, course].map(BigInt), nonce.map(BigInt));
}

function chain(node, domain, role, i, start, end) {
  for (let j = start; j < end; j++) {
    node = twoToOne(node, [BigInt(j + i * 16 + role * 128), domain[0], domain[1], domain[2]]);
  }
  return node;
}

function routeRoot(endAt) {
  let root = [0n, 0n, 0n, 0n];
  for (let i = 0; i < 6; i++) root = twoToOne(root, endAt(i));
  return root.map(String);
}

function checkSignature(key, digest, signature) {
  requireValid(typeof signature === 'string' && /^[0-9a-f]{128}$/.test(signature) &&
    secp256k1.verify(signature, digest, key, { ...ECDSA, format: 'compact' }), 'Invalid pilot signature.');
}

function checkHandoff(h) {
  fields(h, 'context', 'captain', 'firstMoves', 'signature');
  checkContext(h.context);
  checkPilot(h.captain);
  tally(h.context.course, h.firstMoves, 4);
  checkSignature(h.captain.key, handoffHash(h), h.signature);
}

function checkPair({ handoff, wing, moves }) {
  const { captain, context, firstMoves } = handoff;
  checkPilot(wing);
  requireValid(captain.key !== wing.key && captain.routeKey.some((word, i) => word !== wing.routeKey[i]),
    'Captain and wing need separate keys.');
  tally(context.course, moves);
  requireValid((moves & 255) === firstMoves, 'The first four gates changed.');
}

function checkSeal(pilot, seal, role, domain, moves, digest) {
  fields(seal, 'signature', 'routeSignature');
  checkSignature(pilot.key, digest, seal.signature);
  array(seal.routeSignature, 24);
  const d = digits(moves);
  const root = routeRoot(i => {
    const word = decodeRouteKey(seal.routeSignature.slice(i * 4, i * 4 + 4));
    return chain(word, domain, role, i, d[i], 15);
  });
  requireValid(root.every((word, i) => word === pilot.routeKey[i]), 'Invalid route signature.');
}

function checkPacket(packet, final) {
  fields(packet, 'handoff', 'wing', 'moves', 'wingSeal', ...(final ? ['captainSeal'] : []));
  checkHandoff(packet.handoff);
  checkPair(packet);
  const digest = transcriptHash(packet);
  const domain = domainOf(packet.handoff.context);
  checkSeal(packet.wing, packet.wingSeal, WING, domain, packet.moves, digest);
  if (final) checkSeal(packet.handoff.captain, packet.captainSeal, CAPTAIN, domain, packet.moves, digest);
}

function valid(check) {
  try {
    check();
    return true;
  } catch {
    return false;
  }
}

export const verifyHandoff = handoff => valid(() => checkHandoff(handoff));
export const verifyResponse = response => valid(() => checkPacket(response, false));
export const verifyDuo = replay => valid(() => checkPacket(replay, true));

export function createPilot(input, role) {
  requireValid(role === CAPTAIN || role === WING, 'Unknown pilot role.');
  const context = structuredClone(input);
  checkContext(context);
  const domain = domainOf(context);
  let key = secp256k1.utils.randomSecretKey();
  let seeds = crypto.getRandomValues(new Uint32Array(24));
  const element = i => Array.from(seeds.subarray(4 * i, 4 * i + 4), BigInt);
  const routeKey = routeRoot(i => chain(element(i), domain, role, i, 0, 15));
  const pilot = Object.freeze({
    key: bytesToHex(secp256k1.getPublicKey(key, true)),
    routeKey: Object.freeze(routeKey),
  });
  let issued;

  function close() {
    key?.fill(0);
    seeds?.fill(0);
    key = seeds = null;
  }

  function ready(expected) {
    requireValid(key, 'Pilot closed.');
    requireValid(role === expected, 'Wrong pilot role.');
  }

  function sign(digest) {
    return secp256k1.sign(digest, key, ECDSA).toHex('compact');
  }

  function seal(packet) {
    try {
      const signature = sign(transcriptHash(packet));
      const routeSignature = digits(packet.moves).flatMap((digit, i) =>
        chain(element(i), domain, role, i, 0, digit).map(String));
      return { signature, routeSignature };
    } finally {
      close();
    }
  }

  function handoff(firstMoves) {
    ready(CAPTAIN);
    requireValid(!issued, 'Handoff already issued.');
    tally(context.course, firstMoves, 4);
    const packet = { context, captain: pilot, firstMoves };
    issued = sign(handoffHash(packet));
    return structuredClone({ ...packet, signature: issued });
  }

  function finish(input, moves) {
    ready(WING);
    const handoff = structuredClone(input);
    checkHandoff(handoff);
    requireValid(JSON.stringify(roundFields(context)) === JSON.stringify(roundFields(handoff.context)),
      'Handoff belongs to a different round.');
    const packet = { handoff, wing: pilot, moves };
    checkPair(packet);
    return { ...packet, wingSeal: seal(packet) };
  }

  function approve(input) {
    ready(CAPTAIN);
    requireValid(issued, 'Issue a handoff first.');
    const packet = structuredClone(input);
    checkPacket(packet, false);
    requireValid(packet.handoff.signature === issued && packet.handoff.captain.key === pilot.key,
      'The response belongs to another handoff.');
    return { ...packet, captainSeal: seal(packet) };
  }

  return Object.freeze({ pilot, handoff, finish, approve, close });
}
