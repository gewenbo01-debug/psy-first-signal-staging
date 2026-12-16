// Rush v1. Local arcade rules. Replays carry decisions, never a claimed score.
// Keep the course generator and scoring stable for every link of this version.
export const COUNT = 16;
const beats = [2, 1.7, 1.45, 1.25];
const prefix = '#rush=';
const version = '1';

function check(ok, reason = 'Invalid Rush challenge link.') {
  if (!ok) throw Error(reason);
}
const integer = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;

export function beat(i) {
  check(integer(i, COUNT - 1), 'Invalid Rush ring.');
  return beats[Math.floor(i / 4)];
}

export function inWindow(percent) {
  return Number.isInteger(percent) && percent >= 72 && percent <= 96;
}

export function dayKey(now = Date.now()) {
  const ms = now instanceof Date ? now.getTime() : now;
  check(Number.isFinite(ms), 'Invalid UTC date.');
  const date = new Date(ms);
  check(integer(date.getUTCFullYear(), 9999), 'Invalid UTC date.');
  return date.toISOString().slice(0, 10);
}

// FNV-1a over the ASCII wire format. Detects copy errors only. Anyone can
// generate a link, so never use it as proof of eligibility for rewards.
function hash(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  return h >>> 0;
}

function xorshift(state) {
  state ^= state << 13;
  state ^= state >>> 17;
  state ^= state << 5;
  return state >>> 0;
}

export function daily(day = dayKey()) {
  check(typeof day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day), 'Invalid UTC date.');
  const midnight = Date.parse(day + 'T00:00:00Z');
  check(dayKey(midnight) === day, 'Invalid UTC date.');
  let state = xorshift(hash(day) || 1);
  const pick = n => (state = xorshift(state)) % n;

  // Ease in with one-lane moves. Every speed segment visits all three
  // lanes. Interleave one extra target with each shuffled group of three.
  // Alternate the opening side so adjacent dates never repeat a course.
  const side = (midnight / 86400000) & 1 ? 0 : 2;
  const lanes = [1, side, 1, 2 - side];
  while (lanes.length < COUNT) {
    const group = [0, 1, 2];
    for (let i = 2; i > 0; i--) {
      const j = pick(i + 1);
      [group[i], group[j]] = [group[j], group[i]];
    }
    group.splice(pick(4), 0, pick(3));
    if (group[0] === lanes.at(-1) && (group[0] === group[1] || group[0] === lanes.at(-2))) {
      // Avoid three consecutive identical lanes at the segment boundary.
      const j = group.findIndex(lane => lane !== group[0]);
      [group[0], group[j]] = [group[j], group[0]];
    }
    lanes.push(...group);
  }
  return { day, lanes };
}

function checkLanes(lanes) {
  check(Array.isArray(lanes) && lanes.length === COUNT, 'A Rush course needs 16 rings.');
  for (const lane of lanes) check(integer(lane, 2), 'Invalid Rush lane.');
}

export function custom(lanes) {
  checkLanes(lanes);
  return { day: null, lanes: [...lanes] };
}

function route(course) {
  checkLanes(course?.lanes);
  if (course.day === null) return 'c' + course.lanes.join('');
  check(typeof course.day === 'string' &&
    daily(course.day).lanes.every((lane, i) => lane === course.lanes[i]), 'Daily course has changed.');
  return 'd' + course.day;
}

export function recordKey(course) {
  return 'sky-relay:rush:v' + version + ':' + route(course);
}

export function score(course, moves) {
  route(course);
  check(Array.isArray(moves) && moves.length <= COUNT, 'Invalid Rush moves.');
  let points = 0, hits = 0, combo = 0, bestCombo = 0, perfect = 0;
  const splits = [];
  for (const [i, move] of moves.entries()) {
    check(move && integer(move.lane, 2) && (move.boost === null || integer(move.boost, 100)),
      'Invalid Rush move.');
    const { lane, boost } = move;
    if (lane !== course.lanes[i]) {
      combo = 0;
    } else {
      hits++;
      if (boost !== null && !inWindow(boost)) {
        points += 50;
        combo = 0;
      } else {
        points += 100 + Math.min(combo, 4) * 10;
        if (boost !== null) {
          perfect++;
          points += 100;
        }
        combo++;
        bestCombo = Math.max(bestCombo, combo);
      }
    }
    splits.push(points);
  }
  let medal = null;
  if (moves.length === COUNT) {
    if (points >= 2800) medal = 'Gold';
    else if (points >= 2000) medal = 'Silver';
    else if (points >= 1200) medal = 'Bronze';
  }
  return { points, hits, combo, bestCombo, perfect, medal, splits };
}

// #rush=1.<daily date or custom lanes>[.<16 moves>].<checksum>
// Two base-36 characters encode one lane and one of 102 pulse options.
// Zero means no pulse, while a value of 1 means a pulse at 0%.
const checksum = body => hash(body).toString(16).padStart(8, '0');

export function encode(course, moves = null) {
  let body = version + '.' + route(course);
  if (moves !== null) {
    check(Array.isArray(moves) && moves.length === COUNT, 'Finish all 16 rings before sharing a score.');
    score(course, moves);
    body += '.' + moves.map(({ lane, boost }) =>
      (lane * 102 + (boost === null ? 0 : boost + 1)).toString(36).padStart(2, '0')).join('');
  }
  return prefix + body + '.' + checksum(body);
}

export function decode(fragment) {
  check(typeof fragment === 'string' && fragment.startsWith(prefix) && fragment.length <= 67);
  const parts = fragment.slice(prefix.length).split('.');
  check(parts.length === 3 || parts.length === 4);
  const sum = parts.pop();
  const [v, id, data] = parts;
  check(v === version && checksum(parts.join('.')) === sum);
  let course;
  if (/^c[012]{16}$/.test(id)) course = custom([...id.slice(1)].map(Number));
  else {
    check(id.startsWith('d'));
    course = daily(id.slice(1));
  }
  let moves = null;
  if (data !== undefined) {
    check(/^[a-z0-9]{32}$/.test(data));
    moves = data.match(/../g).map(pair => {
      const value = parseInt(pair, 36);
      check(value < 3 * 102);
      const pulse = value % 102;
      return { lane: Math.floor(value / 102), boost: pulse ? pulse - 1 : null };
    });
  }
  check(encode(course, moves) === fragment);
  return { course, moves };
}

// A transparent practice target for pilots who have no saved run or invitation.
// Three streaks of three hits and one of two score exactly bronze on any track.
export function bronzePilot(course) {
  route(course);
  const mask='1110111011001110';
  return course.lanes.map((target,i)=>({
    lane:mask[i]==='1'?target:(target+1)%3,boost:null
  }));
}
