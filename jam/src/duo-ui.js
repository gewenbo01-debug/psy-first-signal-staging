import { laneAt, tally } from './game.js';
import { DUO_CONTRACT_ID } from './config.js';
import { createPilot, transcriptHash, verifyDuo, verifyHandoff, verifyResponse } from './duo.js';
import { connectPilot, prepareDuo, inspectDuo, openDuo, settleDuo } from './duo-chain.js';

const el = id => document.getElementById(id);
const text = (id,message) => { el(id).textContent = message; };
const saveKey = 'sky-relay:duo:v1:' + DUO_CONTRACT_ID;
const liveKey = saveKey + ':captain';
const urlTag = '#relay=';
const channelName = 'sky-relay:exchange:v1';
const show = id => { el(id).hidden = false; };
const codeFor = reply => transcriptHash(reply).slice(0,10).toUpperCase().replace(/^(.{5})/,'$1 ');
function packetUrl(packet) {
  // Signed packets contain ASCII numbers, hex and fixed schema field names only.
  const data = btoa(JSON.stringify(packet)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
  return location.origin + location.pathname + urlTag + data;
}
function decode(source) {
  const raw = source.trim();
  if (raw.length > 12000) throw Error('This relay is too large.');
  if (raw.startsWith('{')) return JSON.parse(raw);
  const pos = raw.indexOf(urlTag);
  if (pos < 0) throw Error('Missing relay link.');
  const body = raw.slice(pos + urlTag.length);
  if (!/^[A-Za-z0-9_-]+$/.test(body)) throw Error('Invalid relay link.');
  return JSON.parse(atob(body.replaceAll('-','+').replaceAll('_','/')));
}

export function createRelayUI({course, selectCourse, display, flyLeg, home}) {
  let phase = 'off', role = null, identity, wallet, handoff, response, final, context;
  let moves = 0, gameCount = 0, previous, pending = false, next = 'check', cached, liveFinal;
  let bus;
  try { bus = new BroadcastChannel(channelName); } catch {}
  const controls = [...el('team').querySelectorAll('.teamButtons button,.teamLinks a,.teamLinks button')];
  const message = (m, error = false) => {
    text('duoNotice', m);
    el('duoNotice').classList.toggle('error',error);
  };
  function click(id, fn) {
    el(id).addEventListener('click', async () => {
      if (pending) return;
      try { await fn(); } catch (error) { message(error.message, true); }
    });
  }
  function reset() {
    identity?.close();
    identity = wallet = handoff = response = final = context = undefined;
    role = null;
    moves = gameCount = 0;
    phase = 'off';
    next = 'check';
    el('packet').value = el('incoming').value = '';
    el('otherTab').removeAttribute('href');
  }
  function card(name,title,help,buttons) {
    phase = name;
    display();
    el('team').scrollTop = 0;
    text('duoLabel', 'Duo  /  ' + course().name + (context?.cid ? '  ·  Staging' : ''));
    text('duoTitle',title);
    text('duoHelp',help);
    for (const item of controls) item.hidden = !buttons.includes(item.id);
    for (const field of ['inbox','outbox','match']) el(field).hidden = true;
    el('teamStrip').hidden = name === 'invalid' || name === 'leave';
    el('incoming').value = '';
    text('copyPacket','Copy link');
    message('');
    text('duoScore',gameCount ? tally(course().code,moves,gameCount) + ' / ' + gameCount : '4 + 4');
    el('duoGates').replaceChildren(...Array.from({length:8},(_,i) => {
      const span = document.createElement('span');
      const passed = i < gameCount;
      const lane = laneAt(moves, i);
      const hit = passed && lane === laneAt(course().code,i);
      span.className = passed ? hit ? 'hit' : 'miss' : '';
      span.textContent = passed ? ['←','●','→'][lane] : i+1;
      if (passed) span.title = 'Ring ' + (i+1) + ' · ' + (hit ? 'Hit' : 'Miss');
      return span;
    }));
    el('duoTitle').focus({preventScroll:true});
  }
  function input(label) {
    show('inbox');
    text('receiveLabel',label);
  }
  function output(obj,label) {
    show('outbox');
    text('sendLabel',label);
    el('packet').value = packetUrl(obj);
  }
  function match(obj) {
    show('match');
    text('matchCode',codeFor(obj));
  }
  function lobby() {
    reset();
    el('lead').firstChild.textContent = 'Fly first ';
    card('lobby','Fly together','Take the first four rings. Send a link to your wing for the last four, then both sign the same flight.', ['lead','duoLive','importDuo','fileDuo','exampleDuo']);
    message('Practice needs no wallet. On Staging, only the captain pays test PSY.');
    if (cached) show('reviewDuo');
    if (liveFinal) show('reviewLiveDuo');
    el('duoLive').hidden = !DUO_CONTRACT_ID;
  }
  function busy(active) {
    pending = active;
    for (const c of el('team').querySelectorAll('button')) c.disabled = active;
  }
  function start(c,r) {
    context = c;
    role = r;
    identity = createPilot(c,r);
    moves = r ? handoff.firstMoves : 0;
    gameCount = r ? 4 : 0;
    phase = 'fly';
    flyLeg(c, r, moves);
  }
  click('lead',() => start(phase === 'ready' ? context : {cid:0,uid:0,round:1,course:course().code,nonce:[...crypto.getRandomValues(new Uint32Array(4))]},0));
  click('duoLive',async () => {
    busy(true);
    try {
      if (!window.psy?.request) {
        show('duoWallet');
        message('Install Psy Wallet for Staging and reload. You can still practice with Fly first.',true);
        return;
      }
      message('Connect the captain’s Staging wallet. No transaction yet.');
      wallet = await connectPilot();
      context = await prepareDuo(DUO_CONTRACT_ID,wallet,course().code);
      card('ready','Captain ready','Both pilots sign the flight first. Then you open the round and settle it in two wallet transactions. Opening replaces any unfinished Duo round.', ['lead','duoDone']);
      el('lead').firstChild.textContent = 'Fly rings 1–4 ';
      message('Pilot ' + context.uid + ' · Contract ' + context.cid + ' · Round ' + context.round);
    } finally { busy(false); }
  });
  function reviewFirst() {
    card('half','Pass the flight','Sign your four moves to create a link. Keep this tab open until your wing sends a reply.', ['pass']);
  }
  function waiting() {
    moves = handoff.firstMoves;
    gameCount = 4;
    card('wait','Over to your wing','Send your invite. Keep this tab open and paste the signed reply here. Two tabs in this browser can exchange it automatically.', ['otherTab']);
    output(handoff,'1 · Share this invite');
    input('2 · Paste the signed reply');
    el('otherTab').href = el('packet').value;
  }
  click('pass',() => {
    handoff = identity.handoff(moves);
    if (!verifyHandoff(handoff)) throw Error('The handoff signature failed.');
    waiting();
  });
  click('join',() => start(handoff.context,1));
  function reviewWing() {
    card('wingReview','Your four are in','Check the eight moves. Sign once to send the combined route back to the captain. A dot means center.', ['signWing']);
  }
  function wingDone() {
    card('reply','Signed by wing','Return this link to the captain. Compare your match codes before the captain co-signs.', ['duoDone']);
    output(response,'Share your signed reply');
    match(response);
    input('Optional · Paste the final link');
  }
  click('signWing',() => {
    response = identity.finish(handoff,moves);
    if (!verifyResponse(response)) throw Error('Could not verify your signature.');
    wingDone();
    bus?.postMessage(response);
  });
  function reviewTeam() {
    moves = response.moves;
    gameCount = 8;
    card('review','Confirm both legs','Your wing signed these eight moves. Compare the code with your partner before you co-sign. You can sign only once.', ['signCaptain','switchPartner']);
    match(response);
  }
  click('switchPartner',() => { response = null; waiting(); });
  function complete(packet, own = false) {
    if (!verifyDuo(packet)) throw Error('These two signatures do not match.');
    final = packet;
    context = packet.handoff.context;
    selectCourse(context.course);
    gameCount = 8;
    moves = packet.moves;
    const live = context.cid > 0;
    let saved = true;
    // A received link must never displace the captain’s own unsettled flight.
    if (own) {
      if (live) liveFinal = packet;
      else cached = packet;
      try { localStorage.setItem(live ? liveKey : saveKey, JSON.stringify(packet)); }
      catch { saved = false; }
    }
    card('signed','Flight co-signed',live
      ? 'Both signatures verified. Check Staging before the captain submits this round.'
      : 'Both signatures verified on this device. Share the final link or export the signed replay. This is a practice flight.',
      ['duoExport','another','duoDone']);
    match(packet);
    output(packet,'Final link · both signatures');
    if (live) {
      if (context.cid === DUO_CONTRACT_ID) {
        next = 'check';
        text('duoSubmit','Check Staging');
        show('duoSubmit');
        message('Contract ' + context.cid + ' · Captain ' + context.uid + ' · Round ' + context.round);
      } else message('Contract ID differs from this deployment. Export only.',true);
    }
    if (!saved) message('Browser storage is unavailable. Export before leaving.',true);
  }
  click('signCaptain',() => {
    const result = identity.approve(response);
    complete(result,true);
    bus?.postMessage(result);
  });
  click('duoExport',() => {
    const href = URL.createObjectURL(new Blob([JSON.stringify(final,null,2)+'\n'],{type:'application/json'}));
    const a = document.createElement('a');
    a.href = href;
    a.download = 'sky-relay-duo-' + transcriptHash(final).slice(0,10) + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(href),3000);
  });
  click('duoSubmit',async () => {
    if (!final || !verifyDuo(final) || !context.cid || context.cid !== DUO_CONTRACT_ID) throw Error('Check this flight’s signatures and contract first.');
    busy(true);
    try {
      let status;
      if (next === 'check') {
        message('Reading this round on Psy Staging…');
        status = await inspectDuo(final);
      } else {
        wallet ??= await connectPilot();
        if (wallet.uid !== context.uid) throw Error('Only captain ' + context.uid + ' can submit this result.');
        status = await (next === 'ready' ? openDuo : settleDuo)(wallet,final,m => message(m));
      }
      next = status.state;
      if (next === 'settled') {
        el('duoSubmit').hidden = true;
        text('duoTitle','Flight settled');
        text('duoHelp','Psy Staging verified both route signatures. Share the final link for a read-only check.');
        message('Verified at checkpoint ' + status.cp + ' · Best ' + status.best + '/8');
      } else if (next === 'open') {
        text('duoSubmit','Settle flight');
        message('Round open · Settle by checkpoint ' + status.deadline + ' · Wallet fee in test PSY.');
      } else {
        text('duoSubmit','Open round');
        message('Pilot ' + context.uid + ' · Opening replaces any unfinished round. Two approvals cost test PSY.');
      }
    } catch (error) {
      wallet = undefined;
      next = 'check';
      text('duoSubmit','Check Staging');
      throw error;
    } finally { busy(false); }
  });
  function read(packet) {
    if (phase === 'wait') {
      if (!verifyResponse(packet) || packet.handoff.signature !== handoff.signature ||
          packet.handoff.captain.key !== identity.pilot.key) throw Error('This reply is invalid or belongs to another relay.');
      response = packet;
      reviewTeam();
      return;
    }
    if (phase === 'reply') {
      if (!verifyDuo(packet) || transcriptHash(packet) !== transcriptHash(response)) throw Error('This final link does not match your flight.');
      complete(packet);
      return;
    }
    if (verifyHandoff(packet)) {
      if (packet.context.cid && packet.context.cid !== DUO_CONTRACT_ID) throw Error('Unknown contract.');
      reset();
      handoff = packet;
      context = handoff.context;
      selectCourse(context.course);
      moves = handoff.firstMoves;
      gameCount = 4;
      card('invite','You’re the wing','The captain signed the first four moves. Fly the last four and review the combined result. You won’t need a wallet.', ['join','duoDone']);
      message(context.cid ? 'Staging · Captain ' + context.uid + ' · Contract ' + context.cid : 'Practice · Captain signature verified');

    } else if (verifyDuo(packet)) {
      reset();
      complete(packet);
    } else if (verifyResponse(packet)) {
      reset();
      response = packet;
      context = packet.handoff.context;
      selectCourse(context.course);
      moves = packet.moves;
      gameCount = 8;
      card('forward','Return to captain','The captain must paste this reply into the original tab. Only that tab has the signing key.', ['duoDone']);
      output(packet,'Signed reply');
      match(packet);
      bus?.postMessage(packet);
    } else throw Error('Signature or route mismatch.');
  }
  function load(text,first=false) {
    try { read(decode(text)); }
    catch (error) {
      if (first) {
        reset();
        card('invalid','Invalid relay','Ask your partner for the complete link. No wallet action was requested.', ['duoDone','importDuo']);
      }
      message('Unable to verify this relay. Check the link and flight.',true);
    }
  }
  if (bus) bus.onmessage = ({data}) => {
    if (pending || !['wait','reply'].includes(phase)) return;
    if (data?.handoff?.signature !== handoff?.signature) return;
    try { read(data); } catch { /* Unrelated or unverified local message. */ }
  };
  click('copyPacket',async () => {
    try {
      await navigator.clipboard.writeText(el('packet').value);
      text('copyPacket','Copied');
    } catch {
      el('packet').select();
      message('Copy the selected link and send it to your partner.');
    }
  });
  el('packet').addEventListener('click',e=>e.target.select());
  click('readPacket',() => load(el('incoming').value));
  el('incoming').addEventListener('keydown',e => { if (e.key === 'Enter') el('readPacket').click(); });
  click('importDuo',() => {
    input('Paste an invite or a co-signed result');
    el('incoming').focus();
  });
  click('fileDuo',() => el('fileField').click());
  el('fileField').addEventListener('change', async () => {
    const file = el('fileField').files[0];
    el('fileField').value = '';
    if (!file || phase !== 'lobby') return;
    if (file.size > 12000) return message('Replay file is too large.',true);
    const body = await file.text();
    if (phase === 'lobby') load(body);
  });
  click('reviewLiveDuo',() => { if (liveFinal) complete(liveFinal); });
  click('reviewDuo',() => { if (cached) complete(cached); });
  click('another',lobby);
  click('duoDone',home);
  click('duoExit',() => {
    if (['wait','half','wingReview','review'].includes(phase)) {
      previous = phase;
      card('leave','Leave this relay?','Leaving discards your private signing key. You won’t be able to finish this flight.', ['stayPair','leavePair']);
    } else home();
  });
  click('stayPair',() => ({wait:waiting,half:reviewFirst,wingReview:reviewWing,review:reviewTeam})[previous]());
  click('leavePair',home);
  try {
    const packet = JSON.parse(localStorage.getItem(saveKey));
    if (verifyDuo(packet) && !packet.handoff.context.cid) cached = packet;
    const live = JSON.parse(localStorage.getItem(liveKey));
    if (verifyDuo(live) && live.handoff.context.cid === DUO_CONTRACT_ID) liveFinal = live;
  } catch {}
  return { reset, lobby, launch() {
    if (location.hash === '#two-pilots') {
      try { history.replaceState(null,'',location.href.split('#')[0]); } catch {}
      lobby();
    } else if (location.hash.startsWith(urlTag)) {
      const raw = location.hash;
      try { history.replaceState(null,'',location.href.split('#')[0]); } catch {}
      load(raw,true);
    }
  }, finishLeg(path) {
    moves = path;
    gameCount = role ? 8 : 4;
    if (role) reviewWing();
    else reviewFirst();
  }};
}
