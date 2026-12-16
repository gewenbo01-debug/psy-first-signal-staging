import { secp256k1 } from '@noble/curves/secp256k1.js';
import { hexToBytes } from '@noble/curves/utils.js';
import { hashOutToHex, twoToOne } from './poseidon.js';
import { createOnce, decodeRouteKey, verify as verifyRoute } from './route-key.js';

export const COURSES = Object.freeze([18065, 25625, 25185, 33929]);
const GATES = 8;
const INVALID_LIMB = 0xffffffff; // The Psy VM requires each word to be strictly smaller.
const ECDSA = { prehash: false, lowS: true };

function inRange(value, min, limit) {
  return Number.isInteger(value) && value >= min && value < limit;
}

function readContext({ cid, uid, round, course, deadline }) {
  const practice = cid === 0 && uid === 0 && round === 1 && deadline === 0;
  const live = inRange(cid, 1, 2 ** 53) && inRange(uid, 1, 2 ** 24) &&
    inRange(round, 1, 2 ** 32) && inRange(deadline, 1, 2 ** 32);
  if ((!practice && !live) || !COURSES.includes(course)) {
    throw new RangeError('Invalid Sky Relay round');
  }
  return { cid, uid, round, course, deadline };
}

function digest({ cid, uid, round, course, deadline }, count, moves, routeKey) {
  const prefix = twoToOne(
    [BigInt(cid), BigInt(uid), BigInt(round), BigInt(course)],
    [BigInt(deadline), BigInt(count), BigInt(moves), 1n],
  );
  const hash = twoToOne(prefix, decodeRouteKey(routeKey));
  // The VM treats felt 0 as least significant. Sign h3 || h2 || h1 || h0 directly.
  return hexToBytes(hashOutToHex(hash).slice(2));
}

// Reverse the eight 32-bit words within each coordinate (x/y) or scalar (r/s).
const wordOffset = i => (i ^ 7) * 4;

function toLimbs(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  return Array.from({ length: 16 }, (_, i) => view.getUint32(wordOffset(i)));
}

function fromLimbs(limbs) {
  if (!Array.isArray(limbs) || limbs.length !== 16) throw new TypeError('Expected 16 limbs');
  const bytes = new Uint8Array(64);
  const view = new DataView(bytes.buffer);
  for (let i = 0; i < 16; i++) {
    const word = limbs[i];
    if (!inRange(word, 0, INVALID_LIMB)) throw new RangeError('Invalid Psy limb');
    view.setUint32(wordOffset(i), word);
  }
  return bytes;
}

export function createSession() {
  let secret, publicKey, context;
  let count = 0;
  let moves = 0;

  do {
    secret?.fill(0);
    secret = secp256k1.utils.randomSecretKey();
    publicKey = toLimbs(secp256k1.getPublicKey(secret, false).subarray(1));
  } while (publicKey.includes(INVALID_LIMB));
  const route = createOnce();

  function close() {
    secret?.fill(0);
    secret = null;
    route.close();
  }

  function bind(round) {
    if (!secret) throw new Error('Session closed');
    if (context) throw new Error('Session already bound');
    context = readContext(round);
  }

  function record(lane) {
    if (!secret) throw new Error('Session closed');
    if (!context) throw new Error('Bind the session before recording a move');
    if (!inRange(lane, 0, 3)) throw new RangeError('Invalid lane');

    const nextMoves = moves + lane * 4 ** count;
    const message = digest(context, count + 1, nextMoves, route.pk);
    let signature;
    do {
      const sig = secp256k1.sign(message, secret, { ...ECDSA, extraEntropy: true });
      signature = toLimbs(sig.toBytes('compact'));
    } while (signature.includes(INVALID_LIMB));

    moves = nextMoves;
    count++;
    const receipt = { count, moves, signature };
    if (count === GATES) {
      try {
        receipt.routeSignature = route.record(moves);
      } finally {
        close();
      }
    }
    return receipt;
  }

  return Object.freeze({ publicKey: Object.freeze(publicKey), routeKey: route.pk, bind, record, close });
}

export function verifyReceipt(context, publicKey, receipt, routeKey) {
  try {
    const { count, moves, signature } = receipt;
    if (!inRange(count, 1, GATES + 1) || !inRange(moves, 0, 4 ** count)) return false;
    for (let packed = moves; packed; packed >>= 2) {
      if ((packed & 3) === 3) return false;
    }
    const key = Uint8Array.of(4, ...fromLimbs(publicKey)); // Uncompressed SEC1.
    const message = digest(readContext(context), count, moves, routeKey);
    if (!secp256k1.verify(fromLimbs(signature), message, key, { ...ECDSA, format: 'compact' })) return false;
    if (count === GATES) return verifyRoute(routeKey, moves, receipt.routeSignature);
    return !Object.hasOwn(receipt, 'routeSignature');
  } catch {
    // Invalid wire data and malformed curve points can make the decoder throw.
    return false;
  }
}

// Verify the signed moves only. Wallet authorization and settlement require chain state.
export function verifyReplay(replay) {
  const { context, publicKey, routeKey, receipts } = replay ?? {};
  if (!Array.isArray(receipts) || receipts.length !== GATES) return false;
  let previous = 0;
  for (let i = 0; i < GATES; i++) {
    const receipt = receipts[i];
    if (receipt?.count !== i + 1 || !verifyReceipt(context, publicKey, receipt, routeKey)) return false;
    if (receipt.moves % 4 ** i !== previous) return false;
    previous = receipt.moves;
  }
  return true;
}
