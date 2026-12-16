#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { isDeepStrictEqual, parseArgs } from 'node:util';
import { COUNT, COURSES, tally } from '../src/game.js';
import { verifyReplay } from '../src/session.js';

const usage = `node scripts/verify-replay.mjs [--staging] <replay.json>

Verify all eight signed moves and recalculate the score offline.
--staging  Also compare a wallet replay with the player's latest settled
           round on Psy staging. A newer round supersedes an older one.
-h, --help Show this help.`;

async function checkStaging({ context, publicKey, routeKey }, moves, hits) {
  const { cid, uid, round, course, deadline } = context;
  if (cid === 0) throw new Error('Practice replays have no staging settlement.');
  const { readRun } = await import('../src/chain.js');
  const state = await readRun(cid, uid);
  if (state.round > round) {
    throw new Error(`Round ${round} was superseded by round ${state.round}. Only the latest round can be checked.`);
  }
  if (state.round !== round) throw new Error('The replay round does not match the latest staging round.');
  if (state.status !== 2) throw new Error('The latest staging round is not settled.');
  if (!isDeepStrictEqual(state.routeKey, routeKey) || !isDeepStrictEqual(state.publicKey, publicKey)) throw new Error('The staging session key differs.');
  for (const [field, expected] of Object.entries({ course, deadline, moves, hits })) {
    if (state[field] !== expected) throw new Error(`The staging ${field} value differs from the replay.`);
  }
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { staging: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } },
  });
  if (values.help) return console.log(usage);
  if (positionals.length !== 1) throw new Error(usage);

  const raw = await readFile(positionals[0], 'utf8');
  let replay;
  try {
    replay = JSON.parse(raw);
  } catch {
    throw new Error('The replay file contains invalid JSON.');
  }
  if (!verifyReplay(replay)) throw new Error('Invalid replay. Check the round, signatures and move history.');

  const { cid, uid, round, course } = replay.context;
  const { moves } = replay.receipts.at(-1);
  const hits = tally(course, moves);
  if (values.staging) await checkStaging(replay, moves, hits);

  const name = COURSES.find(c => c.code === course).name;
  console.log(`Verified ${COUNT} signed moves on ${name}. Score ${hits}/${COUNT}.`);
  if (cid === 0) return console.log('Practice replay.');
  const status = values.staging ? 'Settlement matches staging.' : 'Settlement unchecked. Use --staging to verify.';
  console.log(`Contract ${cid}, player ${uid}, round ${round}. ${status}`);
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
