import { verifyReplay } from './session.js';
import { tally } from './game.js';

const button = document.getElementById('verify-sample');
const message = document.getElementById('verification');
async function sample(file) {
  const res = await fetch('./receipts/' + file, {mode:'same-origin', signal:AbortSignal.timeout(10000)});
  if (!res.ok) throw Error('The reference files are unavailable.');
  return res.json();
}
async function rpc(method, params) {
  const res = await fetch('https://coordinator-stg.psy-protocol.xyz', {
    method: 'POST', headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({jsonrpc:'2.0', id:1, method:'psy_' + method, params}),
    signal: AbortSignal.timeout(15000)
  });
  const {result} = await res.json();
  if (!res.ok || result == null) throw Error('The Staging coordinator is unavailable.');
  return result;
}
async function hash(bytes) {
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), word => word.toString(16).padStart(2,'0')).join('');
}
async function check() {
  const [replay, proof] = await Promise.all([sample('replay.json'),sample('proof.json')]);
  if (replay.context?.cid !== 0 || !verifyReplay(replay)) throw Error('The practice replay failed local verification.');
  const score = tally(replay.context.course,replay.receipts[7].moves);
  const summary = 'Practice verified · ' + score + '/8. ';
  message.textContent = summary + 'Checking both methods on Psy Staging…';
  const cp = await rpc('get_latest_checkpoint_id', []);
  const cid = proof.contract_id;
  if (cid !== 1579 || !Number.isSafeInteger(cp) || cp < proof.deployment.checkpoint) throw Error('Unexpected reference contract or checkpoint.');
  const code = await rpc('get_contract_code_definition', [cp,cid]);
  if (code.state_tree_height !== 5 || code.functions?.length !== 2 || proof.methods.length !== 2) throw Error('Unexpected live contract layout.');
  for (const {method_id,num_inputs,num_outputs,vm_type,code_sha256} of proof.methods) {
    const live = code.functions.find(m => m.method_id === method_id);
    if (!live || live.num_inputs !== num_inputs || live.num_outputs !== num_outputs || live.vm_type !== vm_type ||
        !Array.isArray(live.code) || !live.code.every(n => Number.isInteger(n) && n >= 0 && n <= 255) ||
        await hash(Uint8Array.from(live.code)) !== code_sha256) throw Error('Deployed method code differs from the reference.');
  }
  return summary + 'Both methods on contract ' + cid + ' match at checkpoint ' + cp + '. No score submitted.';
}
button?.addEventListener('click', async () => {
  button.disabled = true;
  message.textContent = 'Verifying the eight signed moves and final route…';
  try { message.textContent = await check(); }
  catch (error) { message.textContent = error.message; }
  finally { button.disabled = false; }
});

import { verifyDuo, transcriptHash } from './duo.js';
import { verifySettledAt } from './duo-chain.js';

const duoButton = document.getElementById('verify-duo');
const duoMessage = document.getElementById('duo-check');
duoButton?.addEventListener('click', async () => {
  duoButton.disabled = true;
  duoMessage.textContent = 'Checking the handoff and both pilots’ signatures…';
  try {
    const [flight, proof] = await Promise.all([sample('duo.json'), sample('duo-proof.json')]);
    if (!verifyDuo(flight) || transcriptHash(flight) !== proof.transcript_sha256) {
      throw Error('The two-pilot replay failed local verification.');
    }
    const {cid, uid, round} = flight.handoff.context;
    if (cid !== 1580 || uid !== 994800 || round !== 1 || proof.contract_id !== cid ||
        proof.owner !== uid || proof.settlement.status !== 'confirmed') throw Error('Unexpected reference flight.');
    duoMessage.textContent = 'Both signatures verified locally. Reading five contract leaves on Staging…';
    const result = await verifySettledAt(flight, proof.settlement.checkpoint);
    const code = transcriptHash(flight).slice(0,10).toUpperCase().replace(/^(.{5})/,'$1 ');
    duoMessage.textContent = 'Both pilots verified · ' + result.hits + '/8 · ' + code +
      ' · Contract ' + cid + ', round ' + round + ' settled at checkpoint ' + result.cp + '.';
  } catch (error) {
    duoMessage.textContent = error.message;
  } finally {
    duoButton.disabled = false;
  }
});

import {confirmMoonReference} from './moon-reference.js'
const moonButton=document.getElementById('verify-moon')
const moonMessage=document.getElementById('moon-check')
moonButton?.addEventListener('click',async()=>{
  moonButton.disabled=true
  moonMessage.textContent='Checking contract 1581 and the player’s state before and after settlement…'
  try {
    const response=await fetch('./receipts/moon-proof.json',{mode:'same-origin',signal:AbortSignal.timeout(12000)})
    if(!response.ok) throw Error('Could not load the Moon Mirror receipt.')
    const result=await confirmMoonReference(await response.text())
    moonMessage.textContent='Verified · Contract 1581 · Round '+result.round+' · '+result.catches+'/12 catches · '+
      result.points+' points · Execution '+result.checkpoint+' · Included at '+result.cp+'.'
  } catch(error) {moonMessage.textContent=error.message}
  finally {moonButton.disabled=false}
})
