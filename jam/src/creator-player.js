import {openShareCard} from './share-card.js'
import {makeChallenge, compareScore, tierLinks, maxScore} from './challenge.js'
import {nextDuel} from './duel.js'
import {recordChallenge} from './passport.js'
import {saveCandidate} from './flight.js'
import { evaluate, pairMethodId } from './creator-rules.js'
import { verifyGame, checkGame, hasPendingGame, settleGame } from './creator-chain.js'

// This policy has to precede every byte of the scene, including a full document's head.
export function sceneDocument(html) {
  return `<!doctype html>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; font-src data:; media-src data:; connect-src 'none'; worker-src 'none'; frame-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'">
<meta name="referrer" content="no-referrer">
<meta http-equiv="x-dns-prefetch-control" content="off">
<style>html,body{margin:0;height:100%;overflow:hidden}</style>
` + html
}

// Only canonical ladder links progress to another tier. A friend replay
// can have the same score and should keep the normal rematch flow.
export function nextCreatorStep(invite, points) {
  if (invite && invite.hash === tierLinks[invite.points] && points > invite.points) {
    const next = {8:10, 10:11}[invite.points]
    if (next) return {label:'Beat ' + next + ' points', href:tierLinks[next]}
  }
  return nextDuel(points, invite?.points, invite?.maximum)
}

const styles = `
  #creatorPlayer {--aqua:#87f4eb; --sun:#ffda83; --quiet:#c5d8ff; --night:#101848;
    container-type:inline-size; text-align:left; color:white; font:500 16px/1.35 Space,Arial,sans-serif}
  #creatorPlayer button {min-height:46px; border-radius:12px; transition:none; touch-action:manipulation;
    -webkit-tap-highlight-color:transparent}
  #creatorPlayer :is(button,a):focus-visible {outline:3px solid white; outline-offset:3px}
  #creatorPlayer .cpHeader {display:flex; align-items:center; gap:10px; justify-content:space-between}
  #creatorOrigin {display:block; font:500 12px/1.25 var(--mono); color:var(--aqua); margin:0 0 7px;
    letter-spacing:0; text-transform:none; text-wrap:balance}
  #creatorTitle {margin:0; font:italic 900 clamp(25px,8.7cqw,41px)/1.04 Archivo,Arial,sans-serif;
    letter-spacing:-.04em; word-spacing:0; text-wrap:balance; overflow-wrap:anywhere}
  #creatorBack {flex:none; color:var(--quiet); font-size:14px; gap:4px}
  #creatorBack:hover {color:white; text-decoration:underline}
  #creatorBack svg {width:17px}
  #creatorPlayer #creatorPitch {font:500 clamp(14px,4cqw,16px)/1.4 Space,Arial,sans-serif;
    letter-spacing:-.01em; color:#e6efff; margin:5px 0 11px; overflow-wrap:anywhere; text-wrap:pretty}
  #creatorPlayer .cpStats {display:flex; align-items:baseline; justify-content:space-between; gap:10px;
    font:500 13px/1.3 var(--mono); color:var(--quiet); margin:9px 0}
  #creatorPlayer .cpStats strong {font:700 clamp(19px,5.6cqw,25px)/1.15 Space,Arial,sans-serif;
    color:white; font-variant-numeric:tabular-nums}
  #creatorPlayer .cpStats #creatorScore {color:var(--aqua)}
  #creatorPlayer .cpStats #creatorGoal {color:var(--sun)}
  #creatorScene {display:block; pointer-events:none; width:100%; height:clamp(172px,29vh,232px);
    border:1px solid #aacdff55; border-radius:14px; background:var(--night)}
  #creatorPlayer .cpProgress {display:flex; margin:12px 0; gap:4px}
  #creatorPlayer .cpProgress i {background:#415788; height:5px; border-radius:4px; flex:1}
  #creatorPlayer .cpProgress .cpFilled {background:var(--aqua)}
  #creatorControls {display:flex; gap:9px; align-items:stretch}
  #creatorPlayer .cpPad {padding:9px; min-width:0; min-height:54px; flex:1; gap:7px; font-weight:700;
    line-height:1.15; color:var(--night); background:#e4f4ff; font-size:clamp(15px,4.6cqw,18px)}
  #creatorPlayer .cpPad span {min-width:0; overflow-wrap:anywhere}
  #creatorPlayer .cpPad:hover {background:white}
  #creatorPlayer .cpPad:active {background:var(--aqua)}
  #creatorControls kbd {flex:none; min-width:23px; height:24px; font:500 13px/1 var(--mono); border-radius:5px}
  #creatorPlayer #creatorStart {background:var(--sun); color:var(--night); width:100%; min-height:52px;
    font-size:18px; font-weight:700}
  #creatorPlayer #creatorStart:hover {background:#fff2cb}
  #creatorPlayer .cpNext:has(#creatorNext:not([hidden])) {grid-template-columns:repeat(2,minmax(0,1fr))}
  #creatorPlayer #creatorNext, #creatorPlayer #creatorNext:not([hidden]) ~ #creatorChallenge {
    grid-row:1; grid-column:1; justify-content:center; min-height:46px; padding:7px 5px; text-align:center;
    text-wrap:balance; border-radius:12px; font:700 clamp(14px,4.3cqw,16px)/1.2 Space,Arial,sans-serif}
  #creatorPlayer #creatorNext:not([hidden]) ~ #creatorChallenge {grid-column:2}
  #creatorPlayer #creatorNext {color:#122957; background:var(--aqua)}
  #creatorPlayer #creatorNext:hover {background:#bdfff6; text-decoration:none}
  #creatorPlayer #creatorNext[data-secondary], #creatorPlayer #creatorNext:not([hidden],[data-secondary]) ~ #creatorChallenge {
    background:transparent; color:var(--aqua); border:1px solid #9ee4fd80}
  #creatorPlayer #creatorNext[data-secondary]:hover,
  #creatorPlayer #creatorNext:not([hidden],[data-secondary]) ~ #creatorChallenge:hover {background:#87f4eb20}
  #creatorPlayer[data-phase=done] #rivalLabel {font:700 17px/1.3 Space,Arial,sans-serif}
  #creatorPlayer[data-phase=done] #rivalStatus {font-size:15px}
  #creatorPlayer #creatorFeedback {margin:0 0 10px; text-align:center; text-wrap:balance; overflow-wrap:anywhere;
    font:600 15px/1.35 Space,Arial,sans-serif; color:var(--aqua)}
  #creatorPlayer #creatorResult {margin:0 0 14px; text-align:center; text-wrap:balance;
    font:500 clamp(14px,4cqw,17px)/1.4 Space,Arial,sans-serif}
  #creatorResult strong {display:block; color:var(--sun); font-size:1.25em}
  #creatorResult[data-win=true] strong {color:var(--aqua)}
  #creatorPlayer #creatorCard, #creatorPlayer #creatorPassport {min-height:32px; padding-inline:6px; color:var(--aqua);
    font-weight:700; text-decoration:underline; text-underline-offset:3px}
  #creatorPlayer .cpStaging {display:grid; gap:6px; margin-top:12px; font:500 14px/1.35 Space,Arial,sans-serif;
    color:var(--quiet); text-align:center; text-wrap:balance}
  #creatorPlayer .cpActions {display:flex; justify-content:center; align-items:center; flex-wrap:wrap; gap:4px 14px}
  #creatorPlayer #creatorSettle {flex:1 0 auto; border:1px solid #87f4eb99; color:var(--aqua); padding-inline:10px;
    min-height:44px; font-size:15px; font-weight:700}
  #creatorPlayer #creatorSettle:disabled {opacity:.55;cursor:wait}
  #creatorSettle:hover:enabled {background:#87f4eb20}
  #creatorPlayer #creatorPair {display:flex; align-items:center; justify-content:center; width:100%; min-height:46px;
    background:var(--aqua); color:var(--night); border-radius:12px; font-size:16px; font-weight:700}
  #creatorPlayer #creatorPair:hover {background:#bdfff6; text-decoration:none}
  #creatorPlayer #creatorVerify {min-height:32px; font:inherit; font-size:13px; color:var(--quiet); text-decoration:underline; text-underline-offset:3px}
  #creatorPlayer #creatorVerified {font-size:13px; color:var(--aqua)}
  #creatorPlayer #creatorVerified:empty {display:none}
  #creatorProof {gap:0; min-height:32px; font-size:13px; text-decoration:underline; text-underline-offset:3px}
  #creatorPlayer #creatorStatus {font:inherit; margin:0; color:var(--aqua); overflow-wrap:anywhere}
  #creatorPlayer #creatorStatus[data-error] {color:var(--sun)}
  #creatorPlayer #creatorStatus:empty {display:none}
  @container (max-width:395px) {
    #creatorControls kbd {display:none}
    #creatorPlayer .cpPad {padding-inline:5px}
    #creatorPlayer .cpStats {font-size:12px; gap:4px}
    #creatorPlayer .cpStats > span {display:grid; gap:2px}
    #creatorPlayer .cpStats > span:nth-child(2) {text-align:center}
    #creatorPlayer .cpStats > span:last-child {text-align:right}
    #creatorPlayer .cpStaging {font-size:13px}
  }
  @container (max-width:310px) {
    #creatorTitle {font-size:21px}
    #creatorBack svg {display:none}
    #creatorControls {gap:5px}
    #creatorPlayer .cpActions {gap:8px}
    #creatorPlayer #creatorSettle {padding-inline:6px; font-size:13px}
    #creatorProof {font-size:12px; text-transform:capitalize}
    #creatorProof span {display:none}
  }
  @media (pointer:coarse) {#creatorControls kbd {display:none}}
  @media (max-height:700px) {
    #creatorScene {height:clamp(135px,26vh,182px)}
    #creatorPlayer[data-phase=done] #creatorScene {height:clamp(96px,20vh,140px)}
    #creatorPlayer :is(.cpProgress,.cpStats) {margin:7px 0}
    #creatorPlayer #creatorResult {margin-bottom:9px}
    #creatorPlayer .cpStaging {margin-top:8px; gap:4px}
  }
  @media (prefers-reduced-motion:reduce) {#creatorPlayer button:active {transform:none}}
`

export function mountCreator(entry, { root, finish, exit, exitLabel = 'All games',
  invite,sourceId,remix,parent,resolveParent,snapshot, beforeStart, onRound }) {
  const {game, proof} = entry
  const pair = proof?.methodId === pairMethodId
  const {buttons, rules} = game
  const {turns, target} = rules
  const events = new AbortController()
  const {signal} = events
  const panel = document.createElement('section')
  panel.id = 'creatorPlayer'
  panel.setAttribute('aria-labelledby','creatorTitle')
  // All creator-provided strings go through textContent or the sandboxed srcdoc.
  panel.innerHTML = `
    <style>${styles}</style>
    <div class="creditLine"><small id="creatorOrigin" hidden></small><a id="creatorSource" hidden></a></div>
    <div class="cpHeader">
      <h2 id="creatorTitle"></h2>
      <button id="creatorBack" type="button"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M21 12H3m7-7-7 7 7 7"/></svg><span></span></button>
    </div>
    <div id="rival" hidden>
      <div><small id="rivalLabel">Friend challenge</small><strong id="rivalStatus" role="status"></strong></div>
      <span class="vsMark" aria-hidden="true">VS</span>
    </div>
    <p id="creatorPitch"></p>
    <div class="cpStats">
      <span>Turn <strong><span id="creatorTurn"></span>/<span id="creatorTurns"></span></strong></span>
      <span>Score <strong id="creatorScore"></strong></span>
      <span>Goal <strong id="creatorGoal"></strong></span>
    </div>
    <iframe id="creatorScene" title="Game scene" sandbox="allow-scripts" referrerpolicy="no-referrer"
      inert tabindex="-1" allow="camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'; clipboard-read 'none'; clipboard-write 'none'"></iframe>
    <div class="cpProgress" aria-hidden="true"></div>
    <div id="creatorFeedback" role="status" hidden></div>
    <div id="creatorControls" hidden></div>
    <div id="creatorResult" role="status" hidden>
      <strong></strong><span id="creatorRecord"></span> <span id="creatorBest"></span><span id="creatorStorage"></span>
      <button type="button" id="creatorCard" hidden>Share card ↗</button> <a id="creatorPassport" href="#passport" hidden>View Passport →</a>
    </div>
    <div class="cpNext">
      <button id="creatorStart" type="button">Start</button>
      <a id="creatorNext" hidden></a>
      <button id="creatorChallenge" type="button" hidden>Challenge a friend</button>
      <a id="creatorRemix" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3c2 0 3-1 4-3m4-6c1-2 2-3 4-3h3m-3-3 3 3-3 3"/></svg>Remix</a>
    </div>
    <div id="cpShare" hidden>
      <div id="shareNote" role="status"></div>
      <div class="cpCopy"><input id="creatorChallengeLink" aria-label="Challenge link" readonly><button id="cpCopy" type="button">Copy</button><button id="cpNative" hidden type="button">Share</button></div>
      <span>Public replay · No wallet required</span>
    </div>
    <details id="cpReplay" hidden><summary>Compare moves</summary><ol></ol></details>
    <div class="cpStaging" hidden>
      <div id="creatorNotice">Optional · Public choices · Test PSY fee</div>
      <div id="creatorStatus" role="status" aria-live="polite"></div>
      <div class="cpActions">
        <button type="button" id="creatorSettle" aria-describedby="creatorNotice creatorStatus"></button>
      </div>
      <div class="cpActions">
        <button type="button" id="creatorVerify">Verify first round</button>
        <a id="creatorProof" target="_blank" rel="noopener noreferrer" aria-label="Game proof"><span>Game&nbsp;</span>proof ↗</a>
      </div>
      <div id="creatorVerified" role="status"></div>
    </div>`
  const get = selector => panel.querySelector(selector)
  const scene = get('#creatorScene'), start = get('#creatorStart')
  const controls = get('#creatorControls'), feedback = get('#creatorFeedback'), result = get('#creatorResult')
  const stage = get('.cpStaging'), settle = get('#creatorSettle'), status = get('#creatorStatus')
  const progress = get('.cpProgress')
  const marks = Array.from({length:turns}, () => progress.appendChild(document.createElement('i')))
  get('#creatorTitle').textContent = game.title
  get('#creatorPitch').textContent = game.pitch
  get('#creatorBack span').textContent = exitLabel
  get('#creatorTurns').textContent = turns
  get('#creatorGoal').textContent = target
  if (proof) panel.dataset.cid = String(proof.cid)
  const credit = proof?.binding ? 'Pilot ' + proof.uid + ' · #' + proof.cid : ''
  if (proof?.binding) {
    const origin = get('#creatorOrigin')
    origin.hidden = false
    origin.textContent = (snapshot ? 'Saved release · ' : 'Community · ') + credit
    const link = get('#creatorProof')
    link.href = 'https://services-stg.psy-protocol.xyz/api/v1/get/contract/info?contract_id='+proof.cid
    link.textContent = 'Contract record ↗'
    link.setAttribute('aria-label','Public contract record')
    get('#creatorNotice').textContent = 'Optional · Contract '+proof.cid+' · Public choices · Test PSY fee'
  } else if (proof) get('#creatorProof').href = './games/' + encodeURIComponent(game.id) + '.json'
  if (pair) {
    // Guest rounds stay local. Only the dedicated pair route can start a
    // wallet session, and it reads the contract again before authorization.
    start.textContent = 'Practice'
    get('#creatorNotice').textContent = 'Win twice in a Psy Wallet session · Test PSY fees'
    const link = document.createElement('a')
    link.id = 'creatorPair'
    link.href = '#pair-' + proof.cid
    link.textContent = 'Play for NFT'
    link.setAttribute('aria-describedby','creatorNotice')
    settle.hidden = get('#creatorVerify').hidden = true
    settle.after(link)
  }

  const challenge=get('#creatorChallenge'),share=get('#cpShare'),url=get('#creatorChallengeLink')
  const next = get('#creatorNext')
  const note=get('#shareNote'),compare=get('#cpReplay')
  const source=get('#creatorSource')
  if(remix){
    get('#creatorRemix').hidden=false
    get('#creatorRemix').href='#remix/'+sourceId
    get('#creatorRemix').setAttribute('aria-label','Remix this game')
  }
  if(proof&&parent&&parent.cid<proof.cid&&resolveParent){
    resolveParent(parent).then(original=>{
      if(signal.aborted)return
      source.textContent='Remix of '+original.title+' ↗'
      source.href='#'+original.id
      source.hidden=false
    }).catch(()=>{}) // Unverified parent claims never get credit badges.
  }
  if(invite){
    get('#rival').hidden=false
    start.textContent='Start challenge'
    challenge.textContent='Challenge back'
  }
  function rival(){
    if(!invite)return
    const scoreAtTurn=evaluate(rules,invite.choices.slice(0,choices.length)).points
    const label=get('#rivalLabel'),status=get('#rivalStatus')
    if(phase==='intro'){
      label.textContent=invite.previous?'Rematch · Prior score '+invite.previous.points:'Friend challenge'
      status.textContent=invite.goal+' '+invite.points+' points in '+turns+' moves'
    }else if(phase==='playing'){
      label.textContent='You '+score.points+' · Rival '+scoreAtTurn
      status.textContent=invite.goal+' '+invite.points+' points'
    }else{
      const outcome=compareScore(score.points,invite.points)
      label.textContent={win:'Challenge won',loss:'Challenge lost',tie:'Challenge tied'}[outcome]
      status.textContent=(outcome==='tie'?'Tied · ':'')+'You '+score.points+' · Rival '+invite.points
      compare.querySelector('ol').replaceChildren(...choices.map((move,i)=>{
        const turn=document.createElement('li')
        turn.textContent=buttons[move-1]+' / '+buttons[invite.choices[i]-1]
        turn.dataset.same=String(move===invite.choices[i])
        return turn
      }))
    }
  }
  let generation=0
  function prepareLink(){
    if(!proof||!sourceId)return
    const current=++generation
    challenge.disabled=true
    makeChallenge(sourceId,entry,choices,invite).then(hash=>{
      if(signal.aborted||generation!==current)return
      url.value=location.origin+location.pathname+hash
      challenge.disabled=false
      get('#creatorCard').hidden=false
    }).catch(()=>{
      if(signal.aborted||generation!==current)return
      challenge.hidden=true
      status.textContent='This round could not be shared. Try another round.'
    })
  }
  get('#creatorCard').addEventListener('click',()=>{
    if(phase==='done' && url.value)openShareCard({title:game.title,score:score.points,max:maxScore(rules),crew:game.crew,rival:invite?.points,challenge:url.value})
  },{signal})
  async function copyChallenge(){
    const link=url.value
    if(!link)return
    share.hidden=false
    note.textContent='Send this replay to a friend.'
    try{
      await navigator.clipboard.writeText(link)
      if(signal.aborted||url.value!==link)return
      note.textContent='Link copied. Send it to a friend.'
    }catch{
      if(signal.aborted||url.value!==link)return
      note.textContent='Copy this link to share your challenge.'
      url.focus()
      url.select()
    }
    share.scrollIntoView({block:'nearest'})
  }
  challenge.addEventListener('click',copyChallenge,{signal})
  get('#cpCopy').addEventListener('click',copyChallenge,{signal})
  url.addEventListener('click',()=>url.select(),{signal})
  if(navigator.share){
    get('#cpNative').hidden=false
    get('#cpNative').addEventListener('click',async()=>{
      try{await navigator.share({title:game.title,text:'I scored '+score.points+' in '+game.title+'. Your turn!',url:url.value})}
      catch(error){if(error?.name!=='AbortError')note.textContent='Use Copy to share your link.'}
    },{signal})
  }
  let choices = [], phase = 'intro', score = evaluate(rules, choices)
  let best = 0, busy = false, checking = false, submitted = false
  // A phone may count the last move and the next control as a double tap.
  // Keep the newly exposed wallet button visibly disabled through that gesture.
  let guardTimer
  function guardTap() {
    clearTimeout(guardTimer)
    guardTimer = setTimeout(() => {
      guardTimer = undefined
      if (!signal.aborted) offer()
    }, 380)
  }

  // Opaque origins require '*'. Only public display data goes to this exact
  // frame. The parent never installs an inbound message handler.
  function notify() {
    if (signal.aborted) return
    scene.contentWindow?.postMessage({
      type:'psy:state', phase, turn:choices.length, state:score.state, points:score.points,
      target, turns, last:choices.at(-1) ?? null, won:phase === 'done' && !!score.win,
    }, '*')
  }

  function offer() {
    if (!proof || phase === 'playing') {
      stage.hidden = true
      return
    }
    if (pair) {
      stage.hidden = false
      return
    }
    checking = hasPendingGame(entry)
    stage.hidden = phase === 'intro' && !checking && !status.textContent
    settle.hidden = !checking && (phase !== 'done' || submitted)
    settle.disabled = busy || guardTimer !== undefined
    settle.textContent = checking ? 'Recheck settlement' : 'Settle on Psy Staging'
    get('#creatorNotice').hidden = checking || busy || settle.hidden
    if (checking && !status.textContent) status.textContent = 'Psy Staging pending · Free to recheck'
  }

  async function submit() {
    if (!proof || pair || signal.aborted || busy || stage.hidden || settle.hidden || settle.disabled) return
    // Once offered, a recheck stays read-only even if another tab clears the marker.
    const readOnly = checking || hasPendingGame(entry)
    if (!readOnly && (phase !== 'done' || submitted)) return
    guardTap()
    const round = choices
    const current = () => !signal.aborted && choices === round
    busy = true
    status.removeAttribute('data-error')
    const report = message => { if (current() && busy) status.textContent = message }
    report(readOnly ? 'Checking Psy Staging…' : 'Waiting for Psy Wallet…')
    offer()
    try {
      const receipt = readOnly ? await checkGame(entry) : await settleGame(entry, [...round], report)
      if (!current()) return
      if (!readOnly) submitted = true
      const previous = readOnly && !submitted && phase === 'done'
      status.textContent = (previous ? 'Previous settlement confirmed' : 'Confirmed on Psy Staging') +
        ' · ' + receipt.points + ' points · Checkpoint ' + receipt.checkpoint
    } catch (error) {
      if (!current()) return
      if (!readOnly && hasPendingGame(entry)) submitted = true
      status.setAttribute('data-error','')
      status.textContent = error?.message || 'Could not confirm this score. You can still play.'
    } finally {
      busy = false
      if (!signal.aborted) offer()
    }
  }

  function draw() {
    panel.dataset.phase = phase
    rival()
    compare.hidden=!invite||phase!=='done'
    challenge.hidden=!proof||!sourceId||phase!=='done'
    next.hidden = challenge.hidden
    get('#creatorRemix').hidden=!remix||phase==='playing'
    start.hidden = phase === 'playing'
    controls.hidden = feedback.hidden = phase !== 'playing'
    result.hidden = phase !== 'done'
    get('#creatorPitch').hidden = phase === 'done'
    get('#creatorTurn').textContent = choices.length
    get('#creatorScore').textContent = score.points
    marks.forEach((mark, i) => mark.classList.toggle('cpFilled', i < choices.length))
    notify()
  }

  function begin() {
    if (signal.aborted || phase === 'playing' || beforeStart?.() === false) return
    phase = 'playing'
    generation++
    compare.open=false
    share.hidden=true
    get('#creatorCard').hidden=true
    get('#creatorPassport').hidden=true
    url.value=''
    choices = []
    score = evaluate(rules, choices)
    submitted = false
    status.textContent = ''
    status.removeAttribute('data-error')
    for (const key of ['moves','points','state','win']) delete result.dataset[key]
    feedback.textContent = 'Choose one action per turn'
    offer()
    draw()
    controls.firstElementChild.focus({preventScroll:true})
  }

  function choose(action) {
    if (signal.aborted || phase !== 'playing' || document.hidden) return
    const before = score.points
    choices.push(action)
    score = evaluate(rules, choices)
    const delta = score.points - before
    feedback.textContent = buttons[action - 1] + ' · ' + (delta ? '+' + delta + (delta === 1 ? ' point' : ' points') : 'No points')
    if (choices.length === turns) {
      phase = 'done'
      const record = finish?.(score.points)
      if (signal.aborted) return
      best = Math.max(best, score.points, record?.best ?? 0)
      Object.assign(result.dataset, {
        moves:String(score.moves), points:String(score.points), state:String(score.state), win:String(!!score.win),
      })
      const summary = get('#creatorResult strong')
      if (invite) {
        // The replay score decides the challenge. The game goal is separate.
        summary.textContent = score.win ? 'Game goal reached' :
          'Game goal · ' + score.points + ' of ' + target + ' points'
      } else {
        summary.textContent = (score.win ? 'You won!' : 'You lost') + ' · ' + score.points + ' points'
      }
      get('#creatorRecord').textContent = record?.record ? 'New personal best' : 'Personal best'
      get('#creatorBest').textContent = best
      get('#creatorStorage').textContent = record?.saved ? '' : ' · This tab only'
      if (proof && sourceId) {
        if (!pair && score.win && sourceId === 'community-'+proof.cid && saveCandidate(entry,choices))
          get('#creatorPassport').hidden=false
        const step = nextCreatorStep(invite, score.points)
        next.textContent = step.label
        next.href = step.href
        next.toggleAttribute('data-secondary', step.href === '#match' && (!invite || score.points <= invite.points))
        if (invite) recordChallenge({gameId:sourceId, hash:invite.hash, points:score.points, rival:invite.points})
      }
      start.textContent = pair && !invite ? 'Practice again' : 'Play again'
      prepareLink()
      if (proof && !pair) guardTap()
      offer()
    }
    draw()
    if (phase === 'done') {
      // Only the host's completed replay is eligible for optional session play.
      onRound?.({...score})
      if (!signal.aborted) start.focus({preventScroll:true})
    }
  }

  buttons.forEach((label, index) => {
    const action = index + 1
    const pad = document.createElement('button')
    pad.type = 'button'
    pad.className = 'cpPad'
    pad.dataset.choice = action
    const arrow = index === 0 ? 'ArrowLeft' : action === buttons.length ? 'ArrowRight' : 'ArrowUp'
    pad.setAttribute('aria-keyshortcuts', action + ' ' + arrow)
    const key = document.createElement('kbd')
    key.setAttribute('aria-hidden', 'true')
    key.textContent = action
    const caption = document.createElement('span')
    caption.textContent = label
    pad.append(key,caption)
    pad.addEventListener('click', () => choose(action), {signal})
    controls.append(pad)
  })
  panel.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return
    if (event.repeat && ['Enter','Space'].includes(event.code)) event.preventDefault()
    if (phase !== 'playing') return
    const action = event.key === 'ArrowLeft' ? 1 : event.key === 'ArrowRight' ? buttons.length :
      event.key === 'ArrowUp' && buttons.length === 3 ? 2 : Number(event.key)
    if (!Number.isInteger(action) || action < 1 || action > buttons.length) return
    event.preventDefault()
    if (!event.repeat) choose(action)
  }, {signal})

  function cleanup() {
    if (signal.aborted) return
    clearTimeout(guardTimer)
    events.abort()
    panel.remove()
  }
  get('#creatorBack').addEventListener('click', () => { cleanup(); exit() }, {signal})
  start.addEventListener('click', begin, {signal})
  settle.addEventListener('click', submit, {signal})
  scene.addEventListener('load', notify, {signal})
  const verify=get('#creatorVerify'), verified=get('#creatorVerified')
  verify.addEventListener('click',async()=>{
    if (!proof||pair||verify.disabled) return
    verify.disabled=true
    verified.textContent='Reading the deployed code and both checkpoints…'
    try {
      const first=await verifyGame(entry)
      if (snapshot && proof.binding) get('#creatorOrigin').textContent = 'Community · ' + credit
      verified.textContent='Contract '+proof.cid+' verified · First round '+first.points+' pts · Checkpoint '+first.cp
    } catch {
      verified.textContent='Unable to verify the first round. Try again.'
      verify.disabled=false
    }
  },{signal})
  draw()
  offer()
  root.append(panel)
  // Size the embedded canvas before its first snapshot.
  scene.getBoundingClientRect()
  scene.srcdoc = sceneDocument(entry.html)
  start.focus({preventScroll:true})
  return cleanup
}
