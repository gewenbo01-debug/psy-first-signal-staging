import { mountDuel } from './duel.js';

// A self-contained arcade entry. The host owns persistence and navigation.
const durations = [2000, 1850, 1700, 1550, 1400];
const gold = tick => tick >= 72 && tick <= 96;

export function pulsePoints(tick) {
  if (tick === null) return 0; // A missed sweep.
  if (!Number.isInteger(tick) || tick < 0 || tick > 100) throw Error('Invalid pulse position.');
  return Math.max(0, 100 - 3 * Math.max(0, Math.abs(tick - 84) - 3));
}

export function mountPulse({root, finish, exit, duelHash, exitLabel = 'All games'}) {
  const lab = document.createElement('section');
  lab.id = 'pulseLab';
  lab.setAttribute('aria-labelledby', 'pulseTitle');
  // The template is static. Only textContent receives values from the host.
  lab.innerHTML = `
    <style>
      #pulseLab{--mint:#83ffea;--gold:#ffda76;color:#fff;font-family:Space,Arial,sans-serif;text-align:left;max-width:440px;margin:auto;container-type:inline-size}
      #pulseLab .plRow{display:flex;align-items:center;justify-content:space-between;gap:10px}
      #pulseLab h2{font:italic 900 clamp(32px,5vw,45px)/1 Archivo,Arial,sans-serif;letter-spacing:-.05em;margin:0}
      #pulseLab .plScore{font:500 13px var(--mono);white-space:nowrap;color:#c0d8ff}
      #pulseLab #pulseScore{font:italic 900 25px Archivo,Arial,sans-serif;color:var(--mint)}
      #pulseLab #pulseHelp{margin:12px 0 0;font-size:15px;line-height:1.4;color:#e5f1ff;letter-spacing:-.012em}
      #pulseLab #pulseAction{display:flex;flex-direction:column;gap:0;width:100%;background:none;padding:0;touch-action:manipulation;border:0;color:inherit;border-radius:14px;transform:none;cursor:pointer}
      #pulseLab svg{width:100%;height:clamp(130px,25vh,195px);max-width:100%;overflow:visible;fill:none;stroke:none}
      #pulseLab #plArc{stroke:var(--mint)}
      #pulseLab .plDot{fill:var(--mint);stroke:#0c2467;stroke-width:3}
      #pulseLab text{fill:white;text-anchor:middle;letter-spacing:-1px;font:italic 900 34px Archivo,Arial,sans-serif}
      #pulseLab #plIndex{font:500 13px var(--mono);letter-spacing:1px;fill:#cae1ff}
      #pulseLab .plPad{display:block;width:100%;padding:12px 0;border-radius:12px;background:var(--mint);font:700 18px Space,Arial,sans-serif;color:#08275e}
      #pulseLab[data-window=gold] .plPad{background:var(--gold)}
      #pulseLab[data-window=gold] #plCue{fill:var(--gold)}
      #pulseLab[data-window=gold] .plDot{fill:white}
      #pulseLab[data-phase=gap] .plPad{background:#254986;color:#e6f6ff}
      #pulseLab #pulseAction:hover .plPad{box-shadow:inset 0 0 0 2px #ffffff99}
      #pulseLab #pulseAction:focus-visible{outline:none}
      #pulseLab #pulseAction:focus-visible .plPad{outline:2px solid white;outline-offset:3px}
      #pulseLab .plHistory{display:flex;gap:5px;list-style:none;padding:0;margin:12px 0}
      #pulseLab .plHistory li{flex:1;min-width:0;text-align:center;padding:7px 0;background:#031b50a1;border-radius:6px;font:500 14px var(--mono);color:#cad9ff}
      #pulseLab .plHistory li[data-hit=gold]{background:var(--gold);color:#0a2458}
      #pulseLab .plHistory li[data-hit=other]{color:#fff;background:#2a5094}
      #pulseLab #pulseFeedback{font:500 13px/1.45 var(--mono);color:var(--mint)}
      #pulseLab #pulseExit{font:600 14px Space,Arial,sans-serif;color:white;text-decoration:underline;text-underline-offset:4px;white-space:nowrap;min-height:42px}
      @container (max-width:300px){
        #pulseLab h2{font-size:26px}
        #pulseLab .plScore,#pulseLab #pulseFeedback{font-size:11px}
        #pulseLab #pulseScore{font-size:20px}
        #pulseLab #pulseExit{font-size:13px}
      }
      @media(prefers-reduced-motion:reduce){#pulseLab #plNeedle,#pulseLab #plArc{display:none}}
    </style>
    <div class="plRow">
      <h2 id="pulseTitle">Pulse Lab</h2>
      <span class="plScore"><strong id="pulseScore">0</strong> / 500</span>
    </div>
    <p id="pulseHelp">Tap or press Space when the dial turns gold. Aim for the white tick to score 100.</p>
    <button id="pulseAction" type="button" aria-describedby="pulseHelp" aria-keyshortcuts="Space">
      <svg viewBox="0 0 300 200" aria-hidden="true">
        <path d="M83.53 176.47A94 94 0 1 1 216.47 176.47" stroke="#315590" stroke-width="15" stroke-linecap="round"/>
        <path id="plArc" d="M83.53 176.47A94 94 0 1 1 216.47 176.47" pathLength="100" stroke-width="4" stroke-linecap="round"/>
        <path d="M83.53 176.47A94 94 0 1 1 216.47 176.47" pathLength="100" stroke="#ffda76" stroke-width="15" stroke-dasharray="0 72 24 4" stroke-linecap="butt"/>
        <path d="M229 110H260" transform="rotate(1.8 150 110)" stroke="white" stroke-width="4"/>
        <g id="plNeedle"><circle class="plDot" cx="244" cy="110" r="10"/></g>
        <text id="plIndex" x="150" y="90"></text>
        <text id="plCue" x="150" y="133">Ready</text>
      </svg>
      <span class="plPad">Start pulses</span>
    </button>
    <ol class="plHistory" aria-label="Points per pulse"></ol>
    <div class="plRow">
      <div id="pulseFeedback" role="status" aria-atomic="true">Five pulses · One tap each</div>
      <button id="pulseExit" type="button"></button>
    </div>
    <div data-duel></div>`;
  root.append(lab);

  const get = selector => lab.querySelector(selector);
  const action = get('#pulseAction'), pad = get('.plPad'), cue = get('#plCue');
  const index = get('#plIndex'), arc = get('#plArc'), needle = get('#plNeedle');
  const feedback = get('#pulseFeedback'), total = get('#pulseScore');
  get('#pulseExit').textContent = exitLabel;
  const history = durations.map(() => get('.plHistory').appendChild(document.createElement('li')));
  const listeners = new AbortController();
  const options = {signal: listeners.signal};
  const choices = [];
  const challenge = mountDuel(get('[data-duel]'), {
    id: 'pulse', hash: duelHash, max: 500, signal: listeners.signal,
    score: taps => taps.reduce((sum, value) => sum + pulsePoints(value), 0),
  });
  let frame, previous, elapsed, tick, round, points;

  function position(now) {
    // Judge the last painted tick, so input always matches the visible dial.
    tick = now;
    arc.setAttribute('stroke-dasharray', now + ' 100');
    needle.setAttribute('transform', 'rotate(' + (135 + 2.7 * now) + ' 150 110)');
    const state = gold(now) ? 'gold' : now < 72 ? 'early' : 'late';
    if (lab.dataset.window === state) return;
    lab.dataset.window = state;
    cue.textContent = state === 'gold' ? 'Tap!' : state === 'late' ? 'Late' : 'Wait';
    pad.textContent = state === 'gold' ? 'Tap now' : 'Tap';
  }

  function begin() {
    elapsed = 0;
    lab.dataset.phase = 'play';
    lab.dataset.window = 'closed';
    index.textContent = 'PULSE ' + (round + 1) + '/5';
    position(0);
  }

  function advance(value) {
    const gained = pulsePoints(value);
    choices.push(value);
    const verdict = value === null ? 'Missed' : gained === 100 ? 'Perfect' :
      gold(value) ? 'Gold' : value < 72 ? 'Early' : 'Late';
    const stamp = history[round++];
    stamp.textContent = gained;
    stamp.dataset.hit = gold(value) ? 'gold' : 'other';
    stamp.setAttribute('aria-label', 'Pulse ' + round + ', ' + verdict + ', ' + gained + ' points');
    points += gained;
    total.textContent = points;
    lab.dataset.window = 'closed';
    feedback.textContent = verdict + ' · +' + gained;
    elapsed = 0;
    if (round < durations.length) {
      lab.dataset.phase = 'gap';
      cue.textContent = '+' + gained;
      pad.textContent = 'Next pulse…';
      return;
    }

    lab.dataset.phase = 'done';
    cancelAnimationFrame(frame);
    index.textContent = 'FINAL';
    cue.textContent = points;
    pad.textContent = challenge.hasRival ? 'Play again' : 'Try again';
    const {best, record, saved} = finish(points);
    challenge.finish(choices);
    const message = record ? 'New best' : 'Best ' + best;
    feedback.textContent = points + '/500 · ' + (saved ? message : 'Not saved');
  }

  function step(time) {
    if (listeners.signal.aborted) return;
    if (!document.hidden) {
      elapsed += previous === null ? 0 : Math.min(100, time - previous);
      previous = time;
      if (lab.dataset.phase === 'gap') {
        if (elapsed >= 600) begin();
      } else if (elapsed >= durations[round]) {
        advance(null);
      } else {
        position(Math.floor(100 * elapsed / durations[round]));
      }
    }
    if (lab.dataset.phase !== 'done') frame = requestAnimationFrame(step);
  }

  function play() {
    const phase = lab.dataset.phase;
    if (phase === 'play') return advance(tick);
    if (phase === 'gap') return;
    round = points = 0;
    choices.length = 0;
    challenge.reset();
    total.textContent = '0';
    previous = null;
    for (const stamp of history) {
      stamp.textContent = '–';
      stamp.removeAttribute('aria-label');
      delete stamp.dataset.hit;
    }
    feedback.textContent = 'Watch for gold';
    begin();
    frame = requestAnimationFrame(step);
  }

  function cleanup() {
    listeners.abort();
    cancelAnimationFrame(frame);
    lab.remove();
  }

  lab.dataset.phase = 'ready';
  index.textContent = 'PULSE 1/5';
  for (const stamp of history) stamp.textContent = '–';
  position(0);
  cue.textContent = 'Ready';
  pad.textContent = 'Start pulses';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    get('#pulseHelp').textContent = 'Tap or press Space when you see “Tap!” in gold. Aim for five perfect pulses.';
  }
  action.addEventListener('click', play, options);
  action.addEventListener('keydown', event => {
    if (event.code !== 'Space' && event.code !== 'Enter') return;
    event.preventDefault();
    event.stopPropagation();
    if (!event.repeat) play();
  }, options);
  document.addEventListener('visibilitychange', () => { previous = null; }, options);
  get('#pulseExit').addEventListener('click', () => { cleanup(); exit(); }, options);
  action.focus({preventScroll: true});
  return cleanup;
}
