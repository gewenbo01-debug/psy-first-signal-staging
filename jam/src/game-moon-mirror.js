import { mountDuel } from './duel.js'
import { MOON_CONTRACT_ID, moonScore, packMoon, checkMoon, hasPendingMoon, settleMoon } from './moon-chain.js'
import { mountMoonPass } from './moon-pass-ui.js'

// Fixed intervals are half-open. An answer on a boundary belongs to the new wave.
const waves = [...'LRrLlrRlLrlR'].map((cue, index) => {
  const start = index < 4 ? index * 2500 : index < 8 ? 10000 + (index - 4) * 2000 : 18000 + (index - 8) * 1500
  const duration = index < 4 ? 2500 : index < 8 ? 2000 : 1500
  const side = cue.toUpperCase()
  const mirror = side !== cue
  const target = mirror ? (side === 'L' ? 'R' : 'L') : side
  return { start, duration, end: start + duration, side, mirror, target }
})

export function roundAt(elapsed, attempts = []) {
  const history = []
  let points = 0, catches = 0, streak = 0
  let index = 0, progress = 1
  for (const wave of waves) {
    const choice = attempts.find(({at, side}) =>
      at >= wave.start && at < wave.end && at <= elapsed && (side === 'L' || side === 'R'))
    if (choice || elapsed >= wave.end) {
      const hit = choice?.side === wave.target
      const gain = hit ? 100 + 10 * Math.min(streak, 3) : 0
      history.push({ choice, hit, gain })
      points += gain
      catches += Number(hit)
      streak = hit ? streak + 1 : 0
    }
    if (elapsed < wave.end) {
      progress = Math.max(0, (elapsed - wave.start) / wave.duration)
      break
    }
    index++
  }
  const done = index === waves.length
  return { index, progress, history, points, catches, streak, done, won: done && catches >= 9 }
}

// The mounted game owns its clock. Injecting now() keeps lifecycle tests deterministic.
export function runRound({now, onUpdate, finish}) {
  let phase = 'idle', origin, pausedAt, answers
  function update(side) {
    if (phase !== 'playing') return
    const elapsed = now() - origin
    let state = roundAt(elapsed, answers)
    if (side && !state.done && !state.history[state.index]) {
      answers.push({at: elapsed, side})
      state = roundAt(elapsed, answers)
    }
    if (state.done) {
      phase = 'done'
      onUpdate(state, finish(state.points))
    } else {
      onUpdate(state)
    }
  }
  return {
    start() {
      if (phase !== 'idle' && phase !== 'done') return
      answers = []
      phase = 'playing'
      origin = now()
      update()
    },
    tick() { update() },
    choose(side) {
      if (side === 'L' || side === 'R') update(side)
    },
    pause() {
      if (phase !== 'playing') return
      pausedAt = now()
      phase = 'paused'
    },
    resume() {
      if (phase !== 'paused') return
      origin += now() - pausedAt
      phase = 'playing'
      update()
    },
    quit() { phase = 'disposed' },
  }
}

const styles = `
  #moonMirror { --ivory:#fff7cb; --butter:#ffcd68; --ice:#87f4eb; --mist:#c2d8ff;
    color:white; text-align:left; container-type:inline-size; font:500 16px/1.3 Space,Arial,sans-serif }
  #moonMirror .mmTop {display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:12px}
  #moonMirror h2 {font:italic 900 clamp(26px,10cqw,46px)/1 Archivo,Arial,sans-serif; margin:0; letter-spacing:-.05em; word-spacing:0}
  #moonMirror:focus {outline:none}
  #moonMirror button {border-radius:12px; min-height:48px; font-size:18px; transition:none; -webkit-tap-highlight-color:transparent}
  #moonMirror button:focus-visible {outline:3px solid white; outline-offset:3px}
  #moonMirror .mmBack {gap:4px; font-size:14px; min-height:44px; white-space:nowrap; color:var(--mist)}
  #moonMirror .mmBack:hover {color:white; text-decoration:underline}
  #moonMirror .mmBack svg {width:17px}
  #moonMirror .mmStage {position:relative; overflow:hidden; border-radius:16px; background:#101445; border:1px solid #a8c3ff44}
  #moonMirror .mmScene {width:100%; height:auto; display:block; stroke:none; fill:none}
  #moonMirror .mmBay {color:#c2d8ff}
  #moonMirror .mmBay[data-state=hit] {color:var(--ice)}
  #moonMirror .mmBay[data-state=miss] {color:#ffa597}
  #moonMirror .mmBay[data-state=target] {color:var(--butter)}
  #moonMirror .mmBay:not([data-state]) .mmBeam {display:none}
  #moonMirror .mmCue {display:flex; align-items:center; justify-content:center; gap:9px; position:absolute; inset:5% 0 auto; margin:0;
    color:var(--ice); font:700 clamp(17px,5.6cqw,24px)/1 Space,Arial,sans-serif}
  #moonMirror .mmCue strong {color:white; font:inherit}
  #moonMirror .mmCue[data-mirror=true], #moonMirror .mmRule:last-child {color:var(--butter)}
  #moonMirror .mmCue svg, #moonMirror .mmRule svg {width:1.22em; height:1.22em; stroke-width:2.5}
  #moonMirror .mmTime {height:5px; position:absolute; inset:auto 0 0; background:#435387}
  #moonMirror .mmTime span {background:var(--ivory); display:block; height:100%; transform-origin:left}
  #moonMirror .mmStats {display:grid; grid-template-columns:repeat(4,1fr); margin-bottom:10px}
  #moonMirror .mmStats div {display:grid; gap:2px; color:var(--mist); font:500 clamp(11px,3.2cqw,13px)/1.2 var(--mono)}
  #moonMirror .mmStats div:last-child {text-align:right}
  #moonMirror .mmStats strong {color:white; font:700 clamp(18px,5.7cqw,25px)/1 Space,Arial,sans-serif}
  #moonMirror .mmStats div:last-child strong {color:var(--butter)}
  #moonMirror .mmGoal {text-align:center; font:700 clamp(15px,5.2cqw,21px)/1.25 Space,Arial,sans-serif; margin:15px 0 13px}
  #moonMirror .mmRules, #moonMirror .mmPads {display:grid; grid-template-columns:1fr 1fr; text-align:center; gap:10px}
  #moonMirror .mmRules {margin-bottom:16px; gap:0}
  #moonMirror .mmRule {color:var(--ice); font-weight:700; font-size:clamp(16px,4.5cqw,19px)}
  #moonMirror .mmRule + .mmRule {border-left:1px solid #ffffff33}
  #moonMirror .mmRule div {display:flex; align-items:center; gap:6px; justify-content:center}
  #moonMirror .mmRule span {color:#fff; font:500 clamp(14px,4cqw,16px)/1.4 Space,Arial,sans-serif}
  #moonMirror .mmStart, #moonMirror .mmPads button {width:100%; min-height:54px; font-weight:700; color:#101445; background:var(--ivory); touch-action:manipulation}
  #moonMirror .mmStart {background:var(--butter)}
  #moonMirror .mmStart:hover, #moonMirror .mmPads button[aria-disabled=false]:hover {background:#fff}
  #moonMirror .mmPads button[aria-disabled=true] {cursor:default; background:#354678; color:white}
  #moonMirror .mmPads button[data-state=hit] {background:var(--ice); color:#101445}
  #moonMirror .mmPads button[data-state=miss] {background:#ffa597; color:#101445}
  #moonMirror .mmPads button[data-state=target] {box-shadow:inset 0 0 0 2px var(--butter); color:var(--butter)}
  #moonMirror kbd {font:500 14px/1 var(--mono); padding:4px 6px; border:1px solid #10144566; border-radius:5px}
  #moonMirror .mmFeedback {font:600 clamp(14px,4.5cqw,18px)/1.5 Space,Arial,sans-serif; margin:10px 0 5px; text-align:center; padding:12px 0; color:var(--ice)}
  #moonMirror .mmFeedback[data-miss=true] {color:var(--ivory)}
  #moonMirror .mmResult {text-align:center; margin:14px 0; font-size:clamp(14px,4cqw,17px)}
  #moonMirror .mmBest {font-weight:700; color:var(--ice); margin-bottom:6px}
  #moonMirror .mmStorage {margin-top:5px; color:var(--butter)}
  #moonMirror .mmHeadline {position:absolute; inset:0; display:flex; align-items:center; padding-left:9%;
    background:linear-gradient(90deg,#101445cc,transparent 74%);
    font:italic 900 clamp(24px,8cqw,36px)/1 Archivo,Arial,sans-serif; color:var(--ivory); letter-spacing:-.04em}
  #moonMirror .mmStaging {margin-top:12px; display:grid; gap:6px; text-align:center; text-wrap:balance;
    font:500 clamp(13px,3.8cqw,14px)/1.35 Space,Arial,sans-serif; color:var(--mist)}
  #moonMirror .mmStageActions {display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:2px 16px}
  #moonMirror #moonSettle {flex:1 0 auto; font:700 15px Space,Arial,sans-serif; padding-inline:12px;
    min-height:44px; color:var(--ice); border:1px solid #87f4eb99}
  #moonMirror #moonSettle:hover:enabled {background:#87f4eb19; border-color:var(--ice)}
  #moonMirror .mmStageActions a {min-height:32px; font-size:13px; text-decoration:underline; text-underline-offset:3px}
  #moonMirror .mmStageActions a:hover {color:white}
  #moonMirror #moonStatus {font:inherit; margin:0; color:var(--ice); font-weight:600; overflow-wrap:anywhere}
  #moonMirror #moonStatus:empty {display:none}
  #moonMirror #moonStatus[data-error] {color:var(--butter)}
  #moonMirror .mmHash {display:flex; align-items:center; gap:10px}
  #moonMirror #moonTx {font:500 12px var(--mono); color:var(--mist); flex:1; min-width:0; text-overflow:ellipsis;
    border:1px solid #a8c3ff44; border-radius:7px; background:#101445; padding:8px}
  #moonMirror #moonCopy {min-height:38px; font-size:14px; color:var(--ice); padding-inline:5px}
  @container (max-width:320px) {
    #moonMirror .mmBack {font-size:13px}
    #moonMirror .mmBack svg, #moonMirror kbd {display:none}
  }
  @media (pointer:coarse) { #moonMirror kbd {display:none} }
  @media (max-height:650px) {
    #moonMirror .mmStage {max-width:320px; margin:auto}
    #moonMirror .mmTop {margin-bottom:4px}
    #moonMirror .mmFeedback {padding:8px 0}
    #moonMirror .mmRules, #moonMirror .mmGoal, #moonMirror .mmResult {margin:8px 0}
    #moonMirror .mmStart, #moonMirror .mmPads button {min-height:48px}
    #moonMirror .mmStaging {margin-top:8px; gap:4px}
    #moonMirror .mmStage:has(.mmHeadline:not([hidden])) {height:70px}
    #moonMirror .mmStage:has(.mmHeadline:not([hidden])) .mmScene {position:absolute; top:61%; transform:translateY(-50%)}
    #moonMirror:has(.mmStaging:not([hidden])) .mmStage:has(.mmPreview:not([visibility])) {max-width:186px}
  }
  @media (max-height:590px) {
    #moonMirror .mmStaging {gap:2px; margin-top:6px}
    #moonMirror .mmStage:has(.mmHeadline:not([hidden])) {height:60px}
    #moonMirror .mmBest {margin-bottom:2px}
    #moonMirror .mmStorage {margin-top:2px}
    #moonMirror .mmStats {margin-bottom:6px}
    #moonMirror .mmStageActions a {min-height:28px}
  }
  @media (prefers-reduced-motion:reduce) {
    #moonMirror button {transition:none; transform:none}
  }
`

const directIcon = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v16m-7-7 7 7 7-7"/></svg>'
const mirrorIcon = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 7h18l-4-4M21 17H3l4 4"/></svg>'

function bay(side, x) {
  return `<g class="mmBay" id="mmBay${side}" transform="translate(${x} 189)">
    <path class="mmBeam" d="M-40 0l-8-90H48L40 0" fill="url(#mmBeam)"/>
    <ellipse cy="21" rx="47" ry="4" fill="#111651" opacity=".6"/>
    <ellipse cy="22" rx="30" ry="1.6" fill="currentColor" opacity=".6"/>
    <path d="M-46-7Q-39 14 0 15T46-7Z" fill="#364297" stroke="#111651" stroke-width="3"/>
    <path d="M-46-9Q0 5 46-9Q41 8 0 9T-46-9Z" fill="currentColor"/>
    <ellipse cy="-9" rx="45" ry="6" fill="#2f377c" stroke="currentColor" stroke-width="3"/>
    <ellipse cy="-9" rx="33" ry="2.5" fill="currentColor"/>
    <path d="M-5 7 0 2 5 7 0 12Z" fill="#151853"/>
  </g>`
}

const scene = `
  <svg class="mmScene" aria-hidden="true" viewBox="0 0 420 232">
    <defs>
      <linearGradient id="mmSky" x2="0" y2="1">
        <stop stop-color="#100f3e"/><stop offset=".52" stop-color="#35318b"/><stop offset=".82" stop-color="#bb78be"/><stop offset="1" stop-color="#f9a482"/>
      </linearGradient>
      <linearGradient id="mmSea" x2="0" y2="1">
        <stop stop-color="#806eca"/><stop offset="1" stop-color="#131858"/>
      </linearGradient>
      <linearGradient id="mmBeam" x2="0" y2="1">
        <stop stop-color="currentColor" stop-opacity="0"/><stop offset="1" stop-color="currentColor" stop-opacity=".55"/>
      </linearGradient>
      <radialGradient id="mmHalo">
        <stop stop-color="#ffdf87" stop-opacity=".8"/><stop offset="1" stop-color="#ffcf94" stop-opacity="0"/>
      </radialGradient>
      <path id="mmStar" d="M0-6Q1-1 5 0Q1 1 0 6Q-1 1-5 0Q-1-1 0-6" fill="#fff7cb"/>
    </defs>
    <path fill="url(#mmSky)" d="M0 0h420v232H0z"/>
    <g fill="#fff7cb">
      ${Array.from({length:58}, (_, i) => {
        const x = (i*113 + 17) % 420, y = (i*i*31 + 51) % 143
        if (y < 60 && x > 70 && x < 350) return ''
        return `<circle cx="${x}" cy="${y}" r="${i % 3 === 0 ? 1.3 : 0.8}" opacity="${i % 4 === 0 ? .45 : .9}"/>`
      }).join('')}
      <use href="#mmStar" x="38" y="52"/><use href="#mmStar" x="75" y="24"/><use href="#mmStar" x="336" y="95"/>
      <use href="#mmStar" x="88" y="104"/><use href="#mmStar" x="248" y="68"/><use href="#mmStar" x="399" y="24"/>
    </g>
    <path d="M10 100l46-19m260-52 37-15" stroke="#ffedde" opacity=".5"/>
    <path fill="#7655ac" d="M0 130l44-17 43 39 37-16 46 24 17-5 24 11 51-29 33 9 42-29 37 20 46-30v75H0Z"/>
    <path fill="#45388b" d="M0 104l23 14 28 20 27 2 53 31 36-10 38 11 37-4 55-19 28 3 55-28 40 6v56H0Z"/>
    <path fill="#232061" d="M0 126l56 26 21 2 40 27H0ZM420 132l-39 10-19 17-31 5-38 18h127z"/>
    <path fill="url(#mmSea)" d="M0 175h420v57H0z"/>
    <path stroke="#b79dea" stroke-width="2" d="M175 178h67m-82 5h35m17 3h53m-65 3h26m-59 4h24m14 6h29m-27 7h10M10 195h24m353 2h33M16 216h44m70 5h20m139-7h23"/>
    <path class="mmPreview" d="M189 96Q105 66 105 153M231 96Q315 66 315 153" fill="none" stroke="#fff7cb" stroke-dasharray="4 7" stroke-width="2.8"/>
    ${bay('L',105)}${bay('R',315)}
    <g class="mmMoon" transform="translate(210 82) scale(1.9)">
      <circle r="45" fill="url(#mmHalo)"/>
      <circle r="24" fill="#ffbc5d"/>
      <circle r="22" cx="-1.3" cy="-1.8" fill="#fff7cb"/>
      <g fill="#ffde88"><circle cx="-12" cy="-10" r="4.7"/><circle cx="-5" cy="-15" r="2.3"/><circle cx="15" cy="-5" r="2.9"/><circle cx="9" cy="15" r="2.2"/></g>
      <g fill="#302968"><ellipse cx="-8" cy="1" rx="2" ry="3.4"/><ellipse cx="8" cy="1" rx="2" ry="3.4"/></g>
      <path stroke="#302968" stroke-width="2.2" d="M-4 6Q0 12 4 6"/>
      <path stroke="#ffa185" stroke-width="4" d="M-14 6h3M11 6h3"/>
    </g>
  </svg>`

const label = side => side === 'L' ? 'Left' : 'Right'
const mode = wave => wave.mirror ? 'Mirror' : 'Direct'

export const game = {
  id: 'moon-mirror', title: 'Moon Mirror', crew: 'Ghost', genre: 'Timing', max: 1500,
  pitch: 'Read the reflection. Catch nine falling moons.',
  mount({ root, finish, exit, duelHash, exitLabel = 'All games' }) {
    const panel = document.createElement('section')
    panel.id = 'moonMirror'
    panel.tabIndex = -1
    panel.setAttribute('aria-labelledby','mmTitle')
    panel.innerHTML = `
      <style>${styles}</style>
      <div class="mmTop">
        <h2 id="mmTitle">Moon Mirror</h2>
        <button class="mmBack" type="button">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M21 12H3m7-7-7 7 7 7"/></svg><span></span>
        </button>
      </div>
      <div class="mmStats" hidden>
        <div>Wave<strong id="mmWave"></strong></div>
        <div>Catches<strong id="mmCatches"></strong></div>
        <div>Streak<strong id="mmStreak"></strong></div>
        <div>Score<strong id="mmScore"></strong></div>
      </div>
      <div class="mmStage">
        ${scene}
        <div class="mmCue" role="status" aria-atomic="true" hidden></div>
        <div class="mmTime" hidden><span></span></div>
        <div class="mmHeadline" hidden></div>
      </div>
      <div class="mmIntro">
        <p class="mmGoal">Catch 9 of 12 moons in 24 seconds.</p>
        <div class="mmRules">
          <div class="mmRule"><div>${directIcon}Direct</div><span>Same side</span></div>
          <div class="mmRule"><div>${mirrorIcon}Mirror</div><span>Opposite side</span></div>
        </div>
      </div>
      <div class="mmPlay" hidden>
        <div class="mmFeedback" role="status" aria-atomic="true"></div>
        <div class="mmPads">
          <button type="button" aria-label="Left" aria-keyshortcuts="ArrowLeft A" id="mmL">← Left <kbd aria-hidden="true">A</kbd></button>
          <button type="button" aria-label="Right" aria-keyshortcuts="ArrowRight D" id="mmR">Right → <kbd aria-hidden="true">D</kbd></button>
        </div>
      </div>
      <div class="mmResult" hidden>
        <div class="mmBest"></div>
        <div class="mmRecap"></div>
        <div class="mmStorage"></div>
      </div>
      <button class="mmStart" type="button">Start</button>
      <details id="moonPass"></details>
      <div data-duel></div>
      <div class="mmStaging" hidden>
        <div id="moonNotice">Optional · All 12 choices go public. Fee in test PSY.</div>
        <div id="moonStatus" role="status" aria-live="polite" aria-atomic="true"></div>
        <div class="mmStageActions">
          <button type="button" id="moonSettle" aria-describedby="moonNotice moonStatus"></button>
          <a id="moonProof" href="handbook.html#moon-mirror-on-staging" target="_blank" rel="noopener noreferrer">Contract &amp; receipt ↗</a>
        </div>
        <div class="mmHash" hidden>
          <input type="text" id="moonTx" readonly aria-label="Transaction hash">
          <button type="button" id="moonCopy" aria-live="polite">Copy hash</button>
        </div>
      </div>`
    root.append(panel)

    const get = selector => panel.querySelector(selector)
    get('.mmBack span').textContent = exitLabel
    const start = get('.mmStart'), moon = get('.mmMoon'), timer = get('.mmTime span')
    const cue = get('.mmCue'), feedback = get('.mmFeedback'), headline = get('.mmHeadline')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const listeners = new AbortController()
    const options = {signal: listeners.signal}
    const challenge = mountDuel(get('[data-duel]'), {
      id: game.id, hash: duelHash?.startsWith('#duel/') ? duelHash : null, max: game.max, signal: listeners.signal,
      score: sides => moonScore(packMoon(sides)).points,
    })
    if (challenge.hasRival) {
      get('.mmGoal').textContent = 'Catch moons in 24 seconds. Keep a streak for bonus points.'
      start.textContent = 'Start challenge'
    }
    let frame, lastIndex, lastCount, active = false

    const staging = get('.mmStaging'), settle = get('#moonSettle'), status = get('#moonStatus')
    const notice = get('#moonNotice'), tx = get('#moonTx'), copy = get('#moonCopy')
    get('#moonProof').textContent = 'Contract ' + MOON_CONTRACT_ID + ' & receipt ↗'
    let ticket, busy = false
    const pass = mountMoonPass({
      root:get('#moonPass'), start, signal:listeners.signal, blocked:() => busy,
      onBusy: pending => { settle.disabled = busy || pending },
    })

    function transaction(hash) {
      const clean = typeof hash === 'string' ? hash.replace(/^0x/i, '') : ''
      tx.value = /^[0-9a-f]{64}$/i.test(clean) ? clean.toLowerCase() : ''
      get('.mmHash').hidden = !tx.value
      copy.textContent = 'Copy hash'
    }

    tx.addEventListener('click', () => tx.select(), options)
    copy.addEventListener('click', async () => {
      const hash = tx.value
      if (!hash || active) return
      const current = () => !listeners.signal.aborted && !active && hash === tx.value
      try {
        await navigator.clipboard.writeText(hash)
        if (current()) copy.textContent = 'Copied'
      } catch {
        if (!current()) return
        tx.focus()
        tx.select()
        copy.textContent = 'Copy selection'
      }
    }, options)

    function offerSettlement(choices = null) {
      const pending = hasPendingMoon()
      ticket = {choices, checking: pending, submitted: false}
      staging.hidden = !choices && !pending
      transaction(null)
      status.removeAttribute('data-error')
      status.textContent = busy ? 'Waiting for the previous settlement…' :
        pending ? 'Psy Staging pending · Free to recheck' : ''
      showAction()
    }

    function showAction() {
      const {checking, submitted, choices} = ticket
      settle.disabled = busy || pass.busy
      settle.hidden = !checking && (!choices || submitted)
      notice.hidden = checking || settle.hidden || busy
      settle.textContent = checking ? 'Recheck settlement' : 'Settle on Psy Staging'
    }

    async function submit(event) {
      if (busy || active || pass.busy || staging.hidden || settle.hidden || event.detail > 1) return
      const request = ticket
      // A recheck stays read-only even if another tab already cleared the marker.
      const checking = request.checking || hasPendingMoon()
      if (!checking && (!request.choices || request.submitted)) return
      busy = true
      request.checking = checking
      showAction()
      status.removeAttribute('data-error')
      const current = () => !listeners.signal.aborted && request === ticket
      function progress(message) {
        if (current() && busy) status.textContent = message
      }
      progress(checking ? 'Checking Psy Staging…' : 'Waiting for Psy Wallet…')
      try {
        const result = checking ? await checkMoon() : await settleMoon(request.choices, progress)
        if (!current()) return
        if (!checking) request.submitted = true
        request.checking = false
        const previous = checking && !request.submitted && !!request.choices
        status.textContent = (previous ? 'Previous settlement confirmed' : 'Confirmed on Psy Staging') +
          ' · ' + result.points + ' points · ' + result.catches + '/12 catches · Execution checkpoint ' + result.checkpoint
        transaction(result.hash)
      } catch (error) {
        if (!current()) return
        request.checking = hasPendingMoon()
        if (!checking && request.checking) request.submitted = true
        status.setAttribute('data-error', '')
        status.textContent = error?.message || 'Could not confirm this settlement. You can keep playing.'
        if (error?.hash) transaction(error.hash)
      } finally {
        busy = false
        if (!listeners.signal.aborted && !active) {
          if (current()) showAction()
          else offerSettlement(ticket.choices)
        }
      }
    }

    function render(state, result) {
      const {index, progress, history, done} = state
      const wave = waves[index], answer = history[index]
      if (index !== lastIndex || lastCount !== history.length) {
        lastIndex = index
        lastCount = history.length
        get('#mmWave').textContent = Math.min(index + 1, 12) + '/12'
        get('#mmCatches').textContent = state.catches + '/12'
        get('#mmStreak').textContent = state.streak
        get('#mmScore').textContent = state.points
        for (const side of ['L','R']) {
          const pad = get('#mm' + side), bay = get('#mmBay' + side)
          pad.setAttribute('aria-disabled', String(!!answer))
          delete pad.dataset.state
          delete bay.dataset.state
          if (answer && side === wave.target) {
            pad.dataset.state = bay.dataset.state = answer.hit ? 'hit' : 'target'
          } else if (answer && side === answer.choice.side) {
            pad.dataset.state = bay.dataset.state = 'miss'
          }
        }
        if (done) {
          active = false
          cancelAnimationFrame(frame)
          get('.mmPlay').hidden = cue.hidden = get('.mmTime').hidden = true
          get('.mmResult').hidden = headline.hidden = start.hidden = false
          const sides = history.map(item => item.choice?.side ?? null)
          const verdict = challenge.finish(sides) ?? (state.won ? 'won' : 'lost')
          headline.textContent = {won:'You won!', tied:'You tied!', lost:'You lost'}[verdict]
          get('.mmScene').setAttribute('viewBox', '0 52 420 166')
          moon.setAttribute('transform','translate(315 117) scale(1.55)')
          get('.mmBest').textContent = (result.record ? 'New personal best' : 'Personal best') + ' · ' + result.best + ' points'
          const missed = history.findLastIndex(item => !item.hit)
          const missedWave = waves[missed]
          get('.mmRecap').textContent = missed < 0 ? 'Perfect round! All 12 moons caught.' :
            'Wave ' + (missed + 1) + ' · ' + (missedWave.mirror ?
              'Mirror sent it from ' + label(missedWave.side).toLowerCase() + ' to ' :
              'Direct kept it on the ') + label(missedWave.target).toLowerCase() + '.'
          get('.mmStorage').textContent = result.saved ? '' : 'This result lasts only in this tab.'
          start.textContent = 'Play again'
          start.setAttribute('aria-describedby', 'mmSummary')
          // A pass run goes into the two-win request, never a second wallet call.
          // A previous, pending single-round settlement can still be checked.
          offerSettlement(pass.finish(sides, state) || pass.paired ? null : sides)
          start.focus({preventScroll:true})
          return
        }
        cue.dataset.mirror = wave.mirror
        cue.innerHTML = (wave.mirror ? mirrorIcon : directIcon) + mode(wave) + ' <strong>· ' + label(wave.side) + '</strong>'
        const target = label(wave.target)
        const timeout = index > 0 && !history[index - 1].choice
        feedback.dataset.miss = answer ? !answer.hit : timeout
        feedback.textContent = answer ? (answer.hit ? 'Caught ' + target.toLowerCase() + ' · +' + answer.gain :
          'Miss · ' + target + ' was correct') :
          timeout ? 'Time up · Wave ' + index + ' needed ' + label(waves[index-1].target).toLowerCase() :
          'Choose once per wave'
      }

      timer.style.transform = 'scaleX(' + (1 - progress) + ')'
      // Reveal the bounce after committing. Keep the indicated side clear until then.
      const x = wave.side === 'L' ? 105 : 315
      const chosenAt = answer ? (answer.choice.at - wave.start) / wave.duration : 0
      const bounce = answer && wave.mirror ? Math.min(1, (progress - chosenAt) / Math.min(.32, 1 - chosenAt)) : 0
      const px = reduced.matches ? (answer && wave.mirror ? 420 - x : x) : x + (420 - 2*x) * bounce
      const py = reduced.matches ? 109 : 72 + 84 * progress - 24 * Math.sin(Math.PI * bounce)
      moon.setAttribute('transform', 'translate(' + px + ' ' + py + ')')
    }

    const round = runRound({now: () => performance.now(), onUpdate: render, finish})
    function animate() {
      if (listeners.signal.aborted || !active || document.hidden) return
      round.tick()
      if (active) frame = requestAnimationFrame(animate)
    }
    function begin() {
      if (active || document.hidden || !pass.begin()) return
      root.scrollTop = 0
      lastIndex = lastCount = -1
      active = true
      challenge.reset()
      ticket = null
      staging.hidden = true
      get('.mmScene').setAttribute('viewBox', '0 0 420 232')
      get('.mmIntro').hidden = headline.hidden = get('.mmResult').hidden = start.hidden = true
      get('.mmPreview').setAttribute('visibility','hidden')
      cue.hidden = get('.mmStats').hidden = get('.mmTime').hidden = get('.mmPlay').hidden = false
      round.start()
      panel.focus({preventScroll:true})
      frame = requestAnimationFrame(animate)
    }
    function cleanup() {
      if (listeners.signal.aborted) return
      listeners.abort()
      active = false
      cancelAnimationFrame(frame)
      round.quit()
      panel.remove()
    }
    headline.id = 'mmSummary'
    offerSettlement()
    settle.addEventListener('click', submit, options)
    start.addEventListener('click', begin, options)
    for (const side of ['L','R']) {
      get('#mm' + side).addEventListener('click', () => round.choose(side), options)
    }
    panel.addEventListener('keydown', event => {
      if (event.metaKey || event.altKey || event.ctrlKey) return
      if (event.repeat && ['Enter','Space'].includes(event.code)) event.preventDefault()
      if (!active) return
      const side = {ArrowLeft:'L', ArrowRight:'R', KeyA:'L', KeyD:'R'}[event.code]
      if (!side) return
      event.preventDefault()
      if (!event.repeat) round.choose(side)
    }, options)
    document.addEventListener('visibilitychange', () => {
      if (!active) return
      cancelAnimationFrame(frame)
      if (document.hidden) round.pause()
      else {
        round.resume()
        if (active) frame = requestAnimationFrame(animate)
      }
    }, options)
    get('.mmBack').addEventListener('click', () => { cleanup(); exit() }, options)
    start.focus({preventScroll:true})
    return cleanup
  },
}
