// Offline, self-reported playtest observations. Pilot IDs represent browsers.
// Never use this report format to establish identity or authorize a reward.
const fields = ['v', 'pilot', 'revision', 'first', 'observed', 'finished', 'rematch', 'returned', 'sent', 'received'];
const utcToday = () => new Date().toISOString().slice(0, 10);

function check(valid, message) {
  if (!valid) throw Error(message);
}

function exact(obj, keys) {
  return obj !== null && typeof obj === 'object' && !Array.isArray(obj) &&
    Object.keys(obj).length === keys.length && keys.every(key => Object.hasOwn(obj, key));
}

function dayNumber(day) {
  check(typeof day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day), 'Expected a UTC day in YYYY-MM-DD format.');
  const ms = Date.parse(day + 'T00:00:00Z');
  check(Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === day, 'Invalid UTC calendar day.');
  return ms / 86400000;
}

const validId = value => typeof value === 'string' && /^[a-f0-9]{16}$/.test(value);
function checkLinks(list, receipts) {
  check(Array.isArray(list) && list.length <= 16 && Object.keys(list).length === list.length,
    'Expected up to 16 invitations in each list.');
  const seen = new Set();
  for (const entry of list) {
    if (receipts) {
      check(exact(entry, ['id', 'finished']) && typeof entry.finished === 'boolean', 'Invalid invitation receipt.');
    }
    const id = receipts ? entry.id : entry;
    check(validId(id) && !seen.has(id), 'Invalid or repeated invitation ID.');
    seen.add(id);
  }
}

export function validateReport(r, today = utcToday()) {
  check(exact(r, fields) && r.v === 1, 'Expected a version 1 playtest report.');
  check(validId(r.pilot), 'Invalid pilot ID.');
  check(Number.isSafeInteger(r.revision) && r.revision > 0, 'Invalid report revision.');
  const first = dayNumber(r.first), observed = dayNumber(r.observed);
  check(first <= observed && observed <= dayNumber(today), 'Report dates are out of order or in the future.');
  check([r.finished, r.rematch, r.returned].every(value => typeof value === 'boolean'), 'Expected yes/no playtest fields.');
  checkLinks(r.sent, false);
  checkLinks(r.received, true);
  check(!r.returned || observed > first, 'The next UTC day has not started in this report.');
  check(r.finished || (!r.rematch && !r.sent.length), 'A first-day rematch or challenge requires a finished run.');
  check(r.finished || observed > first || !r.received.some(link => link.finished),
    'A completed invitation on the first day requires a finished run.');
  return r;
}

export function summarize(reports, today = utcToday()) {
  check(Array.isArray(reports), 'Expected an array of playtest reports.');
  const now = dayNumber(today);
  const pilots = new Map();
  for (const r of reports) {
    validateReport(r, today);
    const previous = pilots.get(r.pilot);
    if (!previous || previous.observed < r.observed ||
        (previous.observed === r.observed && previous.revision < r.revision)) {
      pilots.set(r.pilot, r);
    }
  }

  const totals = {
    pilots: pilots.size, finished: 0, rematch: 0, senders: 0, links: 0,
    accepted: 0, completed: 0, eligible: 0, returned: 0, pending: 0, unknown: 0,
  };
  const owner = new Map();
  for (const r of pilots.values()) {
    if (r.finished) totals.finished++;
    if (r.rematch) totals.rematch++;
    if (r.sent.length) totals.senders++;
    // null marks an ambiguous ID even if a third sender claims it.
    for (const id of r.sent) owner.set(id, owner.has(id) ? null : r);

    // An export on day 1 is provisional even when a return was already seen.
    const closed = dayNumber(r.first) + 2;
    if (now < closed) totals.pending++;
    else if (dayNumber(r.observed) < closed) totals.unknown++;
    else {
      totals.eligible++;
      if (r.returned) totals.returned++;
    }
  }

  for (const sender of owner.values()) if (sender) totals.links++;
  const accepted = new Set(), completed = new Set();
  for (const receiver of pilots.values()) {
    for (const link of receiver.received) {
      const sender = owner.get(link.id);
      if (!sender || sender === receiver || receiver.observed < sender.first) continue;
      accepted.add(link.id);
      if (link.finished) completed.add(link.id);
    }
  }
  totals.accepted = accepted.size;
  totals.completed = completed.size;
  return totals;
}
