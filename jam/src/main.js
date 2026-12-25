import { openShareCard } from './share-card.js';
import { createArcade } from './arcade.js';
import { createRelayUI } from './duo-ui.js';
import { COURSES, COUNT, laneName, laneAt, tally, crossing, clamp, practiceContext } from './game.js';
import { createSession, verifyReceipt, verifyReplay } from './session.js';
import { connectPilot, openRun, settleRun, inspectRun, inspectSession } from './chain.js';
import { CONTRACT_ID } from './config.js';

const $ = id => document.getElementById(id);
const say = (id, msg) => { $(id).textContent = msg; };
const click = (id, fn) => $(id).addEventListener('click', fn);
const saveKey = 'sky-relay:last:stg:' + CONTRACT_ID;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const platformViews = ['rushLobby','rushResult','badRush','studioPanel','gameShelf','hangarPanel','miniGame','circuitPanel','passportPanel'];
const flatViews=['gameShelf','passportPanel','circuitPanel'];
const offlineViews=[...flatViews,'miniGame','hangarPanel','failed'];
const sections = {...Object.fromEntries(platformViews.map(id=>[id,id])),team:'team', menu:'welcome', run:'hud', paused:'pauseMenu', wallet:'wallet', result:'result', failed:'failed'};
let flight, frameId, phase, draw, course = COURSES[0], pilot = null, session, replay, saved, pending = false;
let hits = 0, lane = 1, position = 1, travel = 0, countdown = 0, last, hit = false, settleInfo;
let audio, sound = false, needsCheck = false;
const live = () => Boolean(replay?.context.cid);
let unavailable=false;
let leg, racing=false, burst=0, flash=0;
const arcade=createArcade({show,home:()=>menu(),tone,canBoost:()=>phase==='run' && racing && !countdown,
  launch(){
    session?.close();
    pilot = replay = session = settleInfo = leg = null;
    racing=true;
    lane=position=1;
    burst=flash=travel=hits=0;
    hit=false;
    countdown=2.09;
    say('countdown','3');
    say('hit','');
    $('hit').className='';
    show('run');
    tone(480);
    if(document.hidden)pause();
  }
});
const rush=arcade.rush;
const count = () => racing ? rush.count : leg ? leg.count : replay?.receipts.length || 0;
const team = createRelayUI({
  course:() => course,
  selectCourse:code => { course = COURSES.find(item => item.code === code); },
  display:() => { show('team'); $('log').hidden = true; },
  flyLeg:(context,role,moves) => {
    leg = {role, moves, count:role*4};
    $('log').hidden = false;
    start(context);
  },
  home:() => menu(),
});
click('duo',team.lobby);
const pad = n => String(n).padStart(2, '0');
const lights = Array.from({length: COUNT}, () => $('lights').appendChild(document.createElement('span')));

function show(next) {
  if (unavailable && !offlineViews.includes(next)) next='failed';
  phase = next;
  if (next === 'failed' || flatViews.includes(next)) {
    cancelAnimationFrame(frameId);
    frameId = undefined;
  } else if (frameId === undefined && !unavailable) requestAnimationFrame(startWorld);
  const inFlight=next==='run'||next==='paused';
  if (!inFlight) racing=false;
  const custom=platformViews.includes(next);
  $('platformNav').hidden=!(next==='menu'||(custom&&next!=='miniGame'));
  $('rushHUD').hidden=$('rushFoot').hidden=$('boostKey').hidden=!racing;
  $('log').hidden=custom||racing||next==='team'||next==='failed';
  document.body.dataset.view=next;
  document.body.classList.toggle('racing',racing);
  document.querySelectorAll('#platformNav button').forEach(button=>{
    button.classList.toggle('current',({games:'gameShelf',dailyTab:location.hash==='#daily'?'circuitPanel':null,passportTab:'passportPanel',studio:'studioPanel',hangar:'hangarPanel'})[button.id]===next);
  });
  $('stage').dataset.phase = next;
  for (const [name, id] of Object.entries(sections)) $(id).hidden = name !== next;
  if (next === 'run') document.activeElement?.blur();
}
function fail(message) {
  session?.close();
  team.reset();
  say('reason', message);
  show('failed');
}
function tone(hz, duration=.12, delay=0) {
  if (!audio || !sound) return;
  const t = audio.currentTime + delay, oscillator = audio.createOscillator(), level = audio.createGain();
  level.gain.setValueAtTime(.0001, t);
  level.gain.exponentialRampToValueAtTime(.08, t+.01);
  level.gain.exponentialRampToValueAtTime(.0001, t+duration);
  oscillator.frequency.value = hz;
  oscillator.connect(level).connect(audio.destination);
  oscillator.start(t);
  oscillator.stop(t+duration);
}
click('audio', async () => {
  try {
    audio ??= new AudioContext();
    await audio.resume();
    sound = !sound;
    $('audio').querySelector('use').setAttribute('href', sound ? '#sound' : '#silent');
    $('audio').setAttribute('aria-pressed', String(sound));
    $('audio').setAttribute('aria-label', sound ? 'Mute sound' : 'Enable sound');
    tone(660);
  } catch { $('audio').hidden = true; }
});
$('fullscreen').hidden = !document.fullscreenEnabled;
click('fullscreen', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch { $('fullscreen').hidden = true; }
});
function choose(offset) {
  const i = (COURSES.indexOf(course) + offset + COURSES.length) % COURSES.length;
  course = COURSES[i];
  say('routeName', pad(i+1) + ' / ' + course.name);
  tone(400 + i*70);
}
function matches(i) {
  return laneAt(leg ? leg.moves : replay.receipts[i].moves, i) === laneAt(course.code, i);
}
function indicators() {
  lights.forEach((el, i) => { el.className = i < count() ? (matches(i) ? 'hit' : 'miss') : ''; });
  say('logLabel', leg ? (leg.role ? 'Wing' : 'Captain') : settleInfo ? 'Settled' : live() ? 'Psy Staging' : count() ? 'Signed locally' : 'Local session');
}
function menu(clearHash=true) {
  if (clearHash && location.hash) {
    try { history.replaceState(null,'',location.pathname+location.search) } catch {}
  }
  arcade.reset();
  racing=false;
  burst=flash=0;
  team.reset();
  leg = null;
  $('log').hidden = false;
  session?.close();
  session = replay = settleInfo = null;
  pending = false;
  travel = 0;
  lane = position = 1;
  choose(0);
  indicators();
  $('recover').hidden = !saved;
  show('menu');
}
function guide() {
  say('score', hits + ' / ' + COUNT);
  say('nextRing', 'Ring ' + pad(count()+1));
  say('direction', laneName(laneAt(course.code, count())));
}
function start(context) {
  racing=false;
  burst=flash=0;
  if (!leg) {
    session.bind(context);
    replay = {context, publicKey:session.publicKey, routeKey:session.routeKey, receipts:[]};
  }
  settleInfo = null;
  lane = position = 1;
  travel = leg?.count || 0;
  hits = leg ? Array.from({length:leg.count},(_,i) => Number(matches(i))).reduce((a,b) => a+b,0) : 0;
  hit = false;
  countdown = 2.09;
  say('hudCourse', leg ? (leg.role ? 'Wing · 5–8' : 'Captain · 1–4') : course.name);
  say('countdown', '3');
  say('hit', '');
  $('hit').className = '';
  guide();
  indicators();
  show('run');
  tone(440);
  if (document.hidden) pause();
}
function practice() {
  try {
    session?.close();
    session = createSession();
    start(practiceContext(course.code));
  } catch (error) { fail(error.message); }
}
function wallet() {
  session?.close();
  pilot = replay = settleInfo = null;
  pending = false;
  indicators();
  say('progress', CONTRACT_ID ? 'Contract ' + CONTRACT_ID + ' · Two wallet transactions' : 'Deployment in progress. Practice is available.');
  $('open').disabled = !CONTRACT_ID;
  say('open', 'Connect wallet');
  $('getWallet').hidden = Boolean(window.psy);
  show('wallet');
}
click('open', async () => {
  if ($('open').disabled) return;
  $('open').disabled = $('back').disabled = true;
  const report = msg => say('progress', msg);
  try {
    if (!pilot) {
      report('Connect your Staging account in Psy Wallet…');
      pilot = await connectPilot();
      session = createSession();
      report('Pilot ' + pilot.uid + ' · ' + course.name + ' · Contract ' + CONTRACT_ID);
      say('open', 'Open session');
    } else if (pending) {
      report('Checking the session on Staging…');
      const found = await inspectSession(CONTRACT_ID, pilot.uid, course.code, session.publicKey, session.routeKey);
      pending = false;
      if (!found) {
        report('No matching session yet. Check Psy Wallet activity before opening a new one.');
        say('open', 'Open session');
        return;
      }
      start(found.context);
    } else {
      const {context} = await openRun(CONTRACT_ID, pilot, course.code, session.publicKey, session.routeKey, report);
      pending = false;
      start(context);
    }
  } catch (error) {
    pending ||= Boolean(error.pending);
    report(error.message);
    if (!pending) { pilot = null; session?.close(); }
    say('open', pending ? 'Check session' : 'Connect wallet');
  } finally { $('open').disabled = $('back').disabled = false; }
});
function result(recovered = false) {
  if (!verifyReplay(replay)) return fail('Could not verify all eight signatures. This run cannot settle.');
  needsCheck = recovered;
  hits = tally(course.code, replay.receipts.at(-1).moves);
  let stored = false;
  if (live() && !recovered) {
    saved = replay;
    try { localStorage.setItem(saveKey, JSON.stringify(replay)); stored = true; }
    catch { try { localStorage.removeItem(saveKey); } catch {} }
  }
  indicators();
  $('goRush').hidden=live();
  say('finishLabel', course.name + (live() ? ' · Staging · Round ' + replay.context.round : ' · Practice'));
  say('finishTitle', hits === COUNT ? 'Perfect flight' : hits + ' of 8 rings');
  $('breakdown').replaceChildren(...replay.receipts.map((r,i) => {
    const el = document.createElement('span');
    el.textContent = matches(i) ? '✓' : '×';
    el.className = matches(i) ? 'hit' : '';
    el.title = 'Ring ' + (i+1) + ' · ' + laneName(laneAt(r.moves,i)) + ' · ' + (matches(i) ? 'Hit' : 'Miss');
    el.setAttribute('aria-label', el.title);
    return el;
  }));
  say('report', live() ? 'Eight signatures verified. Settle before checkpoint ' + (replay.context.deadline+1) + ' with pilot ' + replay.context.uid + '.' :
    'Eight moves signed and verified on this device. Start a new Staging flight to record a score on Psy.');
  say('outcome', !live() ? '' : recovered ? 'Check the saved round on Staging. No wallet needed for this check.' :
    stored ? 'Replay saved in this browser.' : 'Storage unavailable. Export your replay before leaving.');
  $('settle').hidden = false;
  say('settle', live() ? (recovered ? 'Check run' : 'Settle run') : 'Psy Staging');
  say('again', 'Fly again');
  $('again').className = 'outline';
  show('result');
}
click('settle', async () => {
  if (!live()) return wallet();
  if ($('settle').disabled) return;
  $('settle').disabled = $('again').disabled = $('home').disabled = true;
  const report = msg => say('outcome', msg);
  try {
    if (needsCheck) {
      report('Reading the saved round on Staging…');
      settleInfo = await inspectRun(replay);
      needsCheck = false;
      if (!settleInfo) {
        report('Round open. Check wallet activity before signing.');
        say('settle', 'Settle run');
        return;
      }
    } else {
      if (!pilot) {
        report('Connect the wallet that opened this round…');
        pilot = await connectPilot();
        if (pilot.uid !== replay.context.uid) throw Error('Reconnect pilot ' + replay.context.uid + '.');
      }
      settleInfo = await settleRun(pilot, replay, report);
    }
    say('report', 'Settled on Psy Staging · ' + hits + '/8 rings · Best ' + settleInfo.best + '/8');
    report('Confirmed state at checkpoint ' + settleInfo.cp + ' · ' + settleInfo.finished + ' settled');
    $('settle').hidden = true;
    $('again').className = 'primary';
    indicators();
    tone(880,.22);
  } catch (error) {
    report(error.message);
    needsCheck ||= Boolean(error.pending);
    say('settle', needsCheck ? 'Check status' : 'Retry settlement');
    if (!error.pending) pilot = null;
  } finally { $('settle').disabled = $('again').disabled = $('home').disabled = false; }
});
// A Classic card discloses only the public course and number of rings.
click('classicCard', () => {
  if (phase === 'result' && !$('settle').disabled) openShareCard({classic:course.code,score:hits});
});
click('download', () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(replay,null,2)+'\n'], {type:'application/json'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'sky-relay-' + (live() ? replay.context.uid+'-'+replay.context.round : 'practice') + '.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
});
click('recover', () => {
  if (!saved) return;
  replay = saved;
  course = COURSES.find(c => c.code === replay.context.course);
  pilot = null;
  result(true);
});
click('prev', () => choose(-1));
click('next', () => choose(1));
click('fly', practice);
click('online', wallet);
click('back', menu);
click('home', menu);
click('again', () => live() ? wallet() : practice());
click('retry', () => location.reload());

function move(d) {
  if (phase !== 'run') return;
  const dest = clamp(lane+d, 0, 2);
  if (dest !== lane) tone(240+dest*50,.075);
  lane = dest;
}
function pause() {
  if (phase !== 'run') return;
  say('pauseMode', racing?'Rush · '+count()+' / 16':course.name + ' · ' + count() + ' / 8');
  say('pauseHelp', racing ? 'Steer with arrows or tap either side. Press Space or tap Boost once when the ring turns gold.' : leg ? 'Your partner needs this leg. Ending the run discards your key.' : live() ? 'The Staging deadline still applies. Ending now discards your signing key.' :
    'Use the arrow keys or tap either side to switch lanes. Aim for the center of each ring.');
  show('paused');
}
function resume() {
  if (phase !== 'paused') return;
  last = performance.now();
  show('run');
}
click('pauseBtn', pause);
click('resume', resume);
click('quit', () => racing ? rush.leave() : menu());
click('left', () => move(-1));
click('right', () => move(1));
$('sea').addEventListener('pointerdown', e => {
  if (e.button === 0) move(e.clientX < innerWidth/2 ? -1 : 1);
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause();
  last = performance.now();
});
document.addEventListener('keydown', e => {
  if ($('inspector').open || e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
  if (e.target.matches?.('input, textarea, select') || e.target.isContentEditable) return;
  const code = e.code;
  if(phase==='miniGame') return;
  if(code==='Escape' && platformViews.includes(phase)) {menu();return}
  if(racing && phase==='run' && code==='Space'){ e.preventDefault(); rush.boost(); return }
  if(phase!=='run'&&phase!=='menu'&&phase!=='paused') return;
  const d = ['KeyA','ArrowLeft'].includes(code) ? -1 : ['KeyD','ArrowRight'].includes(code) ? 1 : 0;
  if (d) {
    if (phase === 'menu') choose(d);
    if (phase === 'run') move(d);
  } else if (code === 'KeyP' || code === 'Escape' || (code === 'Space' && e.target.tagName !== 'BUTTON')) {
    if (phase === 'run') pause();
    else if (phase === 'paused') resume();
    else return;
  } else return;
  e.preventDefault();
});
click('log', () => {
  pause();
  if (leg) {
    say('sessionInfo', 'Duo relay · ' + (leg.role ? 'Wing' : 'Captain') + ' · ' + course.name);
    $('records').replaceChildren(...Array.from({length:leg.count},(_,i) => {
      const el = document.createElement('li');
      el.textContent = laneName(laneAt(leg.moves,i)) + ' · ' + (matches(i) ? 'Hit' : 'Miss');
      return el;
    }));
    say('chainInfo','Each pilot reviews the result before signing. Both signatures are required.');
    $('inspector').showModal();
    return;
  }
  say('sessionInfo', live() ? 'Contract ' + CONTRACT_ID + ' · Pilot ' + replay.context.uid + ' · Round ' + replay.context.round + ' · Deadline ' + replay.context.deadline :
    'Each ring signs the lane history so far with a temporary key. Practice stays on this device.');
  $('records').replaceChildren(...(replay?.receipts || []).map((r,i) => {
    const el = document.createElement('li');
    el.textContent = laneName(laneAt(r.moves,i)) + ' · ' + (matches(i) ? 'Hit' : 'Miss') +
      ' · Signed ' + r.signature[7].toString(16).padStart(8,'0') + '…';
    return el;
  }));
  say('chainInfo', settleInfo ? 'Confirmed on Psy Staging at checkpoint ' + settleInfo.cp + '.' :
    live() ? 'Local signatures only. Settlement has not been verified here.' :
    'On Staging, approve the session once and confirm the completed flight in your wallet.');
  $('inspector').showModal();
});
click('exitLog', () => $('inspector').close());

function announceHit(msg) {
  say('hit',msg);
  $('hit').className = '';
  void $('hit').offsetWidth;
  $('hit').className = 'flash';
}
function gate() {
  if(racing){
    const outcome=rush.gate(position);
    hit=outcome.hit;
    if(hit) burst=1;
    if(outcome.charged) flash=1;
    if(racing){
      announceHit(outcome.msg);
      tone(hit ? (outcome.charged?850:450)+outcome.combo*14 : 150,.14);
    }
    return;
  }
  const i = count(), target = laneAt(course.code,i);
  const chosen = crossing(position,target);
  if (leg) {
    leg.moves += chosen * 4 ** i;
    leg.count++;
  } else {
    const record = session.record(chosen);
    if (!verifyReceipt(replay.context,replay.publicKey,record,replay.routeKey)) throw Error('Invalid move signature.');
    replay.receipts.push(record);
  }
  hit = target === chosen;
  if (hit) { hits++; burst=1; }
  indicators();
  tone(hit ? 440 * (2**(hits/12)) : 155, .19);
  if (leg && count() === (leg.role+1)*4) {
    tone(880,.2,.15);
    team.finishLeg(leg.moves);
    leg = null;
    return;
  }
  if (count() === COUNT) {
    if (hits === COUNT) { tone(880,.2,.15); tone(1320,.3,.3); }
    result();
    return;
  }
  guide();
  announceHit(hit ? '+1' : 'Miss');
}
function frame(now) {
  frameId = requestAnimationFrame(frame);
  if (unavailable || phase === 'failed' || flatViews.includes(phase) || document.hidden) return;
  if (phase !== 'run' && now-last < (reduced.matches ? 160 : 40)) return;
  const dt = clamp((now-last)/1000,0,.13);
  last = now;
  if (phase === 'run') {
    flash=Math.max(0,flash-dt/.65);
    burst=Math.max(0,burst-dt/.45);
    position += clamp(lane-position,-4*dt,4*dt);
    if (countdown > 0) {
      const old = Math.ceil(countdown/.7);
      countdown = Math.max(0,countdown-dt);
      const next = Math.ceil(countdown/.7);
      if (next !== old) { say('countdown',next || ''); tone(next ? 440 : 880); }
    } else {
      travel += dt/(racing?rush.beat:course.beat);
      if (travel >= count()+1) {
        try { gate(); } catch (error) { return fail(error.message); }
      }
    }
  }
  if (racing && phase==='run') rush.tick(travel,countdown>0);
  const active = phase === 'run' || phase === 'paused';
  const preview=['rushLobby','studioPanel','rushResult'].includes(phase);
  draw({route:racing||preview?rush.lanes:null,ghostLane:racing?rush.ghostAt(travel):null,
    combo:racing?rush.combo:0,skin:arcade.skin,burst:active?burst:0,boost:racing?flash:0,
    dt:phase === 'paused' ? 0 : dt, travel, position:active ? position : 1,
    turn:active ? clamp(lane-position,-1,1) : 0, course:course.code, active, hit,
    gateIndex:active ? count() : 0, firstGate:active && leg?.role ? 4 : 0, speed:active && !countdown ? 1 : 0, reduced:reduced.matches});
}
try {
  const record = JSON.parse(localStorage.getItem(saveKey));
  if (record?.context?.cid === CONTRACT_ID && verifyReplay(record)) saved = record;
} catch {}
menu(false);
// Initial routing already mounted the view. A slow image can finish loading
// while a wallet request is open. Remount only on a back/forward cache restore.
window.addEventListener('pageshow',event=>{
  if(event.persisted) arcade.refresh(phase);
});
window.addEventListener('storage',event=>{
  // Changes in another tab must never detach a wallet dialog, pending receipt
  // or connected account. Check status reads the latest stamps on demand.
  if(phase==='passportPanel' && document.querySelector('#flView[aria-busy="true"], #flPilot')) return;
  if(!event.key || event.key.startsWith('psy-arcade:') || event.key.startsWith('sky-relay:rush:')) arcade.refresh(phase);
});
window.addEventListener('hashchange',()=>{
  if(unavailable){
    if(!arcade.route(location.hash)) arcade.route('#games');
    return;
  }
  if(phase!=='menu'&&!platformViews.includes(phase))return;
  if(!arcade.route(location.hash)){menu(false);team.launch()}
});
// The catalog and DOM games remain available on devices without WebGL.
function graphicsUnavailable() {
  unavailable=true;
  document.body.classList.add('noGraphics');
  say('reason','Sky Relay needs WebGL 2. Enable graphics acceleration and reload, or choose a 2D game.');
  if(!offlineViews.includes(phase)) fail($('reason').textContent);
}
// Let direct puzzle links paint before allocating the flight renderer.
const initialRoute=arcade.route(location.hash)
function startWorld() {
  if (frameId !== undefined || unavailable || phase === 'failed' || flatViews.includes(phase)) return;
  if (!flight) {
    // A single classic script also works in an unpacked offline preview.
    flight = document.createElement('script');
    flight.src = './assets/flight.js?v=' + FLIGHT_VERSION;
    flight.onload = startWorld;
    flight.onerror = graphicsUnavailable;
    document.head.append(flight);
    return;
  }
  if (!flight.createWorld) return;
  try {
    if (!draw) {
      draw = flight.createWorld($('sea'));
      $('sea').addEventListener('webglcontextlost', graphicsUnavailable);
    }
  } catch { graphicsUnavailable(); return; }
  last = performance.now();
  frameId = requestAnimationFrame(frame);
}
if (!initialRoute) {
  startWorld()
  if (!unavailable) team.launch()
} else requestAnimationFrame(()=>requestAnimationFrame(startWorld))
