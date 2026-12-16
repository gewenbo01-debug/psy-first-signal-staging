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
