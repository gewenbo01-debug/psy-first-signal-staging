import { inspectRun } from './chain.js';
import { verifyReplay } from './session.js';
import { tally } from './game.js';

const button = document.getElementById('verify-sample');
const message = document.getElementById('verification');
button?.addEventListener('click', async () => {
  button.disabled = true;
  message.textContent = 'Checking all eight local signatures…';
  let prefix = '';
  try {
    const res = await fetch('./receipts/replay.json', {mode:'same-origin', signal:AbortSignal.timeout(10000)});
    if (!res.ok) throw Error('The sample replay is unavailable.');
    const replay = await res.json();
    if (!verifyReplay(replay)) throw Error('The sample failed local verification.');
    const points = tally(replay.context.course, replay.receipts[7].moves);
    prefix = 'Eight valid signatures · ' + points + '/8. ';
    message.textContent = prefix + 'Reading Psy Staging…';
    const result = await inspectRun(replay);
    message.textContent = prefix + (result ?
      'Contract ' + replay.context.cid + ' matches at checkpoint ' + result.cp + '.' :
      'The round is still open on Staging.');
  } catch (error) {
    message.textContent = prefix + error.message;
  } finally {
    button.disabled = false;
  }
});
