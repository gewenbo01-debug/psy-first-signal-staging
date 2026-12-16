#!/usr/bin/env node
// A practice pilot has no wallet, RPC dependencies or permissions.
import { COURSES, COUNT, laneAt, practiceContext } from '../src/game.js';
import { createSession } from '../src/session.js';

const course = COURSES.find(c => c.code === Number(process.argv[2] ?? 18065));
const manual = process.argv[3]?.toUpperCase();
if (!course || (manual !== undefined && !/^[LCR]{8}$/.test(manual))) {
  console.error('Usage: node scripts/pilot.mjs [course code] [eight L/C/R moves]');
  process.exit(1);
}

// Replace this decision function with your own strategy. A real game should
// decide which inputs are public before exposing them to a bot.
function decide({ gate, target }) {
  return manual ? 'LCR'.indexOf(manual[gate]) : target;
}

const session = createSession();
const context = practiceContext(course.code);
const replay = { context, publicKey: session.publicKey, routeKey: session.routeKey, receipts: [] };
session.bind(context);
try {
  for (let gate = 0; gate < COUNT; gate++) {
    const action = decide({ gate, target: laneAt(course.code, gate) });
    replay.receipts.push(session.record(action));
  }
  console.log(JSON.stringify(replay, null, 2));
} finally {
  session.close();
}
