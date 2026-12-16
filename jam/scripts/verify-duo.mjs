#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { DUO_CONTRACT_ID } from '../src/config.js';
import { transcriptHash, verifyDuo } from '../src/duo.js';
import { COURSES, laneAt, laneName, tally } from '../src/game.js';

const usage = `node scripts/verify-duo.mjs [--staging] <duo-replay.json>
Use - to read a JSON replay from stdin.
Checks the handoff and both final signatures offline by default.
--staging  Require settlement in the latest round on Psy Staging contract ${DUO_CONTRACT_ID}.`;

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { staging: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } },
  });
  if (values.help) return console.log(usage);
  if (positionals.length !== 1) throw new Error(usage);
  const [file] = positionals;
  const raw = readFileSync(file === '-' ? 0 : file, 'utf8');
  let replay;
  try {
    replay = JSON.parse(raw);
  } catch {
    throw new Error('Invalid replay JSON.');
  }
  if (!verifyDuo(replay)) throw new Error('Invalid duo replay. Check the handoff, moves and both pilot signatures.');

  const { context, firstMoves } = replay.handoff;
  const name = COURSES.find(c => c.code === context.course).name;
  const captain = tally(context.course, firstMoves, 4);
  const total = tally(context.course, replay.moves);
  let status = context.cid === 0 ? 'Practice replay.' : 'Settlement unchecked.';
  if (values.staging) {
    if (context.cid !== DUO_CONTRACT_ID) throw new Error(`Expected Psy Staging Duo contract ${DUO_CONTRACT_ID}.`);
    const { inspectDuo } = await import('../src/duo-chain.js');
    const result = await inspectDuo(replay);
    if (result.state !== 'settled') throw new Error('The latest Duo round is not settled.');
    status = `Settlement confirmed on Psy Staging at latest checkpoint ${result.cp}.`;
  }

  console.log(`Verified duo replay on ${name}. Score ${total}/8 (captain ${captain}/4, wing ${total - captain}/4).`);
  const lanes = Array.from({ length: 8 }, (_, i) => laneName(laneAt(replay.moves, i)));
  console.log(`Course ${context.course}, route ${replay.moves}. ${lanes.join(' → ')}`);
  for (const [role, pilot] of [['Captain', replay.handoff.captain], ['Wing', replay.wing]]) {
    console.log(`${role} public signing key ${pilot.key}`);
    console.log(`${role} route key [${pilot.routeKey.join(', ')}]`);
  }
  console.log(`Transcript SHA-256 ${transcriptHash(replay)}`);
  if (context.cid) console.log(`Contract ${context.cid}, player ${context.uid}, round ${context.round}.`);
  console.log(status);
}

try {
  await main();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
