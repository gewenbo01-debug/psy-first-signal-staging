// A fresh Winternitz key signs only the final route, once per registered session.
import { twoToOne } from './poseidon.js';

function digits(moves) {
  if (!Number.isInteger(moves) || moves < 0 || moves > 65535) throw new RangeError('Expected 16-bit moves');
  const d = [moves & 15, (moves >> 4) & 15, (moves >> 8) & 15, moves >> 12];
  const check = 60 - d[0] - d[1] - d[2] - d[3];
  return [...d, check & 15, check >> 4];
}

function chain(element, position, start, end) {
  for (let step = start; step < end; step++) {
    element = twoToOne(element, [BigInt(position), BigInt(step), 1n, 7n]);
  }
  return element;
}

function compress(ends) {
  return ends.reduce((acc, end) => twoToOne(acc, end), [0n, 0n, 0n, 0n]).map(String);
}

export function createOnce() {
  let secret = crypto.getRandomValues(new Uint32Array(24));
  const element = i => Array.from(secret.subarray(i * 4, i * 4 + 4), BigInt);
  function close() {
    secret?.fill(0);
    secret = null;
  }
  function record(moves) {
    if (!secret) throw new Error('One-time key is closed');
    const d = digits(moves);
    try {
      return d.flatMap((digit, i) => chain(element(i), i, 0, digit).map(String));
    } finally {
      close();
    }
  }
  const pk = compress(Array.from({ length: 6 }, (_, i) => chain(element(i), i, 0, 15)));
  return Object.freeze({ pk: Object.freeze(pk), record, close });
}

function decode(words, n) {
  if (!Array.isArray(words) || words.length !== n) throw new TypeError('Invalid length');
  return Array.from(words, word => {
    if (typeof word !== 'string' || !/^(0|[1-9][0-9]{0,19})$/.test(word)) throw new TypeError('Invalid decimal');
    const value = BigInt(word);
    if (value >= 0xffffffff00000001n) throw new RangeError('Invalid Goldilocks felt');
    return value;
  });
}

export const decodeRouteKey = pk => decode(pk, 4);

export function verify(pk, moves, signature) {
  try {
    const d = digits(moves);
    decodeRouteKey(pk);
    const words = decode(signature, 24);
    const ends = d.map((digit, i) => chain(words.slice(i * 4, i * 4 + 4), i, digit, 15));
    return compress(ends).every((word, i) => word === pk[i]);
  } catch {
    return false;
  }
}
