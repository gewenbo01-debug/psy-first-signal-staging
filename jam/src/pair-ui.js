import {activeUid, connectPilot, exclusive, txHash} from './chain.js'
import {mountCreator} from './creator-player.js'
import {replay, validateEntry} from './creator-rules.js'
import {readPair} from './pair-chain.js'

const AUTHORIZE = 'psy_authorizeArcade'
const SETTLE = 'psy_settleArcade'
const lifetime = 15 * 60 * 1000
const waiting = 'Check on-chain status or Psy Wallet activity. Do not resubmit.'
const extension = 'Use the Psy Wallet Staging test extension 0.4.50.2 for NFT play. Practice is free.'
const arcade = 'https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/'
const validOwner = id => Number.isInteger(id) && id > 0 && id < 2 ** 21

const panel = `
  <style>
    #creatorPlayer #pairPanel {color:var(--quiet);font:500 14px/1.35 Space,Arial,sans-serif;
      margin-top:12px;padding-top:11px;border-top:1px solid #a5c3ff40;overflow-wrap:anywhere}
    #creatorPlayer #pairProgress {display:block;font:700 17px/1.2 Space,Arial,sans-serif;color:var(--aqua)}
    #pairProgress::before {content:"";display:inline-block;margin:0 23px 2px 2px;transform:rotate(45deg);
      width:9px;height:9px;background:var(--first,#5871a1);box-shadow:10px -10px var(--second,#5871a1)}
    #pairProgress[data-wins="1"],#pairProgress[data-wins="2"] {--first:var(--aqua)}
    #pairProgress[data-wins="2"] {--second:var(--aqua)}
    #pairHelp,#pairReceipt {margin-top:5px;text-wrap:pretty}
    #pairReceipt input {width:100%;min-width:0;margin-top:6px}
    #creatorPlayer #pairStatus {margin:6px 0 0;font:600 14px/1.35 Space,Arial,sans-serif;color:white}
    #creatorPlayer #pairStatus[data-error] {color:var(--sun)}
    #creatorPlayer #pairStatus:empty {display:none}
    #pairActions {display:flex;align-items:center;flex-wrap:wrap;gap:0 12px}
    #creatorPlayer #pairActions :is(button,a) {min-height:36px;color:var(--aqua);text-decoration:underline;
      font:600 14px/1.2 Space,Arial,sans-serif;text-underline-offset:3px}
    #creatorPlayer #pairActions .pairPrimary {flex:1 0 100%;margin-top:9px;min-height:46px;background:var(--aqua);
      font-size:16px;text-decoration:none;color:var(--night)}
    #creatorPlayer:has(.pairPrimary:not([hidden])) #creatorStart {color:white;border:1px solid #9ee4fd80;background:#ffffff0a}
    #creatorPlayer #pairActions .pairPrimary:hover:enabled {background:#bdfff6}
  </style>
  <strong id="pairProgress" aria-live="polite"></strong>
  <div id="pairHelp"></div>
  <div id="pairReceipt" hidden>
    <div id="pairDetails"></div>
    <input id="pairToken" readonly aria-label="Token ID">
    <input id="pairLink" readonly aria-label="Public receipt link" hidden>
  </div>
  <div id="pairStatus" role="status" aria-live="polite" aria-atomic="true"></div>
  <div id="pairActions">
    <button id="pairConnect" class="pairPrimary" type="button">Connect Psy Wallet</button>
    <button id="pairAuthorize" class="pairPrimary" aria-describedby="pairHelp" type="button" hidden></button>
    <button id="pairCopyLink" type="button" hidden>Copy public receipt link</button>
    <a id="pairCommunity" hidden>View game →</a>
    <button id="pairCheck" type="button" hidden>Check on-chain status</button>
  </div>`

// Local markers prevent duplicate writes across tabs. They never grant a
// permission, recover a session, supply a score or prove ownership.
function markerFor(key, rules) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return null
    const m = raw.length < 256 && JSON.parse(raw)
    if (Number.isInteger(m?.nonce) && m.nonce >= 0 && m.nonce <= 0xffffffff &&
        (m.method === AUTHORIZE || (m.method === SETTLE && m.nonce > 0 &&
          Array.isArray(m.runs) && m.runs.length === 2 && m.runs.every(n => replay(rules,n).win)))) return m
  } catch {}
  throw Error('Cannot check previous submissions. Enable site storage and check Psy Wallet activity.')
}

function clearMarker(key, marker) {
  if (localStorage.getItem(key) === JSON.stringify(marker)) localStorage.removeItem(key)
}

async function requestOnce(wallet, method, params) {
  let timer
  try {
    const result = await Promise.race([
      wallet.request({method, params}),
      new Promise((_, reject) => { timer = setTimeout(() => reject(Error(waiting)), lifetime) }),
    ])
    if (result?.error || result?.success === false) throw result
  } finally {
    clearTimeout(timer)
  }
}

export function mountPair({root, game, html, cid, exit, signal: parent, owner, onMint}) {
  if (parent?.aborted) return () => {}
  if (!Number.isInteger(cid) || cid < 1 || cid > 0xffffffff) throw Error('Invalid Arcade contract.')
  const readOnly = owner != null
  if (readOnly && !validOwner(owner)) throw Error('Invalid receipt owner.')
  // Pin the same public game for the sandbox, both wallet requests and every read.
  game = structuredClone(game)
  const entry = validateEntry({game, html, proof:null}, true)
  const release = {game, html, cid}
  const events = new AbortController()
  const {signal} = events
  let state, pilot, wallet, pending, session, round, poll, expiry, until = 0
  let busy = false, playing = false
  const key = () => 'psy-arcade:pair:v3:' + cid + ':' + owner
  const ready = () => session && Date.now() < session.expires && !pending &&
    state?.active && !state.claimed && state.nonce === session.nonce && session.runs.length < 2

  // No proof is passed to the V2 score player. Its scene receives only public
  // display data and has no input channel into these wallet controls.
  const removePlayer = mountCreator(entry, {
    root, exit:() => { cleanup(); exit() }, beforeStart, onRound,
  })
  const player = root.querySelector('#creatorPlayer')
  const start = player.querySelector('#creatorStart')
  const origin = player.querySelector('#creatorOrigin')
  const footer = document.createElement('div')
  footer.id = 'pairPanel'
  footer.innerHTML = panel
  player.append(footer)
  const get = name => footer.querySelector('#pair' + name)
  origin.hidden = false
  get('Community').href = '#community-' + cid
  parent?.addEventListener('abort', cleanup, {once:true})

  function cleanup() {
    if (signal.aborted) return
    events.abort()
    parent?.removeEventListener('abort', cleanup)
    clearTimeout(poll)
    clearTimeout(expiry)
    removePlayer()
  }
  function status(text = '', error = false) {
    if (signal.aborted) return
    get('Status').textContent = text
    get('Status').toggleAttribute('data-error', error)
  }
  function draw() {
    if (signal.aborted) return
    const claimed = !!state?.claimed
    const wins = claimed || pending?.method === SETTLE ? 2 : session?.runs.length || 0
    const active = ready()
    origin.textContent = 'Psy Staging · #' + cid + (owner ? ' · Owner ' + owner : '') +
      (playing ? (round ? ' · Win ' + (wins + 1) + '/2' : ' · Practice') : '')
    footer.hidden = playing
    start.disabled = busy
    start.textContent = active ? 'Play for win ' + (wins + 1) + ' of 2' : 'Free practice'
    get('Progress').dataset.wins = wins
    get('Progress').textContent = claimed ? 'NFT confirmed' :
      wins === 2 ? '2/2 wins · Settling both rounds' :
      pending ? 'Waiting for approval confirmation' :
      active ? wins + '/2 wins · ' + (wins ? 'One more to go' : 'Authorized') :
      readOnly ? 'Public NFT receipt' : 'Win twice to earn an NFT'
    get('Connect').hidden = readOnly || !!pilot || claimed || !!pending
    get('Authorize').hidden = readOnly || !pilot || !state || claimed || !!pending || !!active || wins === 2
    get('Authorize').textContent = state?.nonce ? 'Renew in Psy Wallet' : 'Authorize in Psy Wallet'
    get('Check').hidden = !owner || claimed
    for (const name of ['Connect','Authorize','Check']) get(name).disabled = busy
    for (const name of ['Receipt','CopyLink','Community']) get(name).hidden = !claimed
    get('Help').textContent = claimed ? 'Owner ' + owner + ' · ' + state.total + ' points · Non-transferable' :
      readOnly ? state ? 'No NFT confirmed at checkpoint ' + state.cp + '.' : 'Read-only verification on Psy Staging.' :
      pending || wins === 2 ? 'Keep this tab open. You can safely recheck the result.' :
      active ? 'Score ' + game.rules.target + ' or more each round. Losses keep your wins in this tab. Grant through checkpoint ' + state.deadline + '.' :
      !pilot ? 'Approve once before playing. Psy Wallet settles both wins automatically. Practice scores are separate.' :
      !state ? 'Check this contract and your account before authorizing.' :
      (state.nonce ? 'Renewal starts two new rounds. ' : '') +
      'One approval covers two calls, up to 2.000128 test PSY. Both replays go public. Stay in this tab for up to 15 minutes or 360 checkpoints.'
    if (claimed) {
      get('Details').textContent = state.scores.join(' + ') + ' · Verified at checkpoint ' + state.cp
      get('Token').value = state.tokenId
      get('Link').value = arcade + '#pair-' + cid + '?owner=' + owner
    }
  }

  function scheduleRead() {
    clearTimeout(poll)
    if (!signal.aborted && pending && !playing && Date.now() < until) poll = setTimeout(check, 2500)
  }
  async function run(action) {
    if (signal.aborted || busy || playing) return
    busy = true
    clearTimeout(poll)
    draw()
    try {
      await action()
    } catch (error) {
      if (!pending && session?.runs.length === 2) session = null
      status(error?.message || 'Unable to verify the game. Check on-chain status.', true)
    } finally {
      busy = false
      if (!signal.aborted) {
        draw()
        scheduleRead()
      }
    }
  }

  async function refresh() {
    const next = await readPair(release, owner)
    if (signal.aborted) return
    if (next.owner !== owner || next.cid !== cid || (state && (next.cp < state.cp || next.binding !== state.binding)))
      throw Error('Game or account changed. Check on-chain status.')
    if (!readOnly && !pending) pending = markerFor(key(), game.rules)
    const settled = pending?.method === SETTLE && next.claimed
    if (settled && (next.nonce !== pending.nonce || next.runs?.length !== 2 ||
        pending.runs.some((n,i) => n !== next.runs[i])))
      throw Error('Another result owns this receipt. Check Psy Wallet activity.')
    if (pending && (next.claimed || (pending.method === AUTHORIZE && next.nonce > pending.nonce))) {
      clearMarker(key(), pending)
      pending = null
    }
    if (next.claimed || (!pending && (!next.active || session?.nonce !== next.nonce))) session = null
    state = next
    status(pending ? waiting : '')
    if (settled) {
      draw()
      onMint?.(next)
    }
  }
  function check() {
    if (owner) run(async () => {
      status('Checking Psy Staging…')
      await refresh()
    })
  }
  async function connect() {
    status('Connecting to Psy Wallet…')
    const provider = window.psy
    if (!provider?.request) throw Error(extension)
    const connected = await connectPilot()
    let build
    try { build = await provider.request({method:'psy_getWalletBuildInfo'}) } catch {}
    if (signal.aborted) return
    if (build?.mode !== 'staging' || build.version !== '0.4.50.2') throw Error(extension)
    if (provider !== window.psy || !validOwner(connected.uid)) throw Error('Reconnect a registered Psy Staging account.')
    wallet = provider
    pilot = connected
    owner = pilot.uid
    state = null
    status('Verifying the game and your account…')
    await refresh()
    if (pending) until = Date.now() + 240000
  }

  function approved(nonce, expires) {
    clearTimeout(expiry)
    const current = {nonce, expires, runs:[]}
    session = current
    expiry = setTimeout(() => {
      if (signal.aborted || session !== current || pending?.method === SETTLE) return
      session = null
      status('Your session expired. Renew to start two new rounds.', true)
      draw()
    }, Math.max(0, expires - Date.now()))
  }

  async function send(method, nonce, runs) {
    if (readOnly || !pilot || pending || signal.aborted) return
    const approve = method === AUTHORIZE
    status(approve ? 'Checking your grant…' : 'Two wins! Checking your session…')
    await refresh()
    if (signal.aborted || pending || state.claimed) return
    if (nonce !== state.nonce || (!approve && (!state.active || !session || Date.now() >= session.expires)))
      throw Error('Your grant changed or expired. Renew before playing again.')
    try {
      if (wallet !== window.psy || await activeUid(wallet, pilot.address) !== owner) throw Error()
    } catch {
      pilot = session = null
      throw Error('Unlock Psy Wallet on Staging and reconnect. A fresh approval is required.')
    }
    const lock = key()
    await exclusive(lock, async () => {
      if (signal.aborted || wallet !== window.psy) throw Error('Game closed or wallet changed.')
      if (!approve && (!session || Date.now() >= session.expires)) throw Error('Session expired. Renew to play again.')
      pending = markerFor(lock, game.rules)
      if (pending) throw Error(waiting)
      const marker = {method, nonce, runs}
      try { localStorage.setItem(lock, JSON.stringify(marker)) }
      catch { throw Error('Enable site storage before submitting a wallet request.') }
      pending = marker
      const expires = Date.now() + lifetime
      const params = [pilot.address, cid, nonce, ...(approve ? [game, html] : runs)]
      status(approve ? 'Approve once in Psy Wallet. Confirmation can take a few minutes.' :
        'Your wallet is settling both wins. No further approval is needed.')
      draw()
      const began=Date.now()
      const timer=setInterval(()=>{
        if(signal.aborted||pending!==marker)return
        const elapsed=Math.floor((Date.now()-began)/1000)
        const time=Math.floor(elapsed/60)+':'+String(elapsed%60).padStart(2,'0')
        status((approve
          ? 'Confirm once in Psy Wallet. If approved, wait for the proof and Staging confirmation.'
          : 'Both wins submitted to Psy Wallet. No more approvals needed.')+' · '+time)
      },10000)
      try {
        await requestOnce(wallet, method, params)
        if (!signal.aborted && approve) approved(nonce + 1, expires)
      } catch (error) {
        const reason = String(error?.error?.message || error?.error || error?.message || error)
        const unsupported = reason === 'Unsupported method: ' + method || reason === 'Not Support'
        const blocked = /^Arcade (?:session )?blocked:/i.test(reason)
        if (!txHash(error) && (unsupported || blocked || error?.code === 4001 || /^user rejected$/i.test(reason))) {
          clearMarker(lock, marker)
          pending = session = null
          throw Error(unsupported ? extension : blocked ? reason : 'Cancelled in Psy Wallet.')
        }
        throw Error(waiting)
      } finally {
        clearInterval(timer)
        until = Date.now() + 240000
      }
    })
    if (!signal.aborted) await refresh()
  }

  function beforeStart() {
    if (signal.aborted || busy || playing) return false
    playing = true
    round = ready() ? session : null
    clearTimeout(poll)
    draw()
  }
  function onRound(result) {
    if (signal.aborted || !playing) return
    playing = false
    const current = round
    round = null
    if (current && current === session && ready()) {
      const score = replay(game.rules, result.moves)
      if (score.win && result.win && score.points === result.points && score.state === result.state) {
        current.runs.push(score.moves)
        if (current.runs.length === 2) return void run(() => send(SETTLE, current.nonce, current.runs.slice()))
        status('First win saved in this tab. Keep your wallet unlocked.')
      } else status(current.runs.length ? 'Your first win is safe. Try again.' : 'Try again in this session.')
    }
    draw()
    scheduleRead()
  }

  function click(name, action) {
    get(name).addEventListener('click', event => {
      if (!busy && !playing && event.detail <= 1 && !get(name).hidden) action()
    }, {signal})
  }
  click('Check', check)
  click('Connect', () => { if (!readOnly && !pilot && !pending) run(connect) })
  click('Authorize', () => {
    if (!readOnly && pilot && state && !pending && !state.claimed && !ready()) run(() => send(AUTHORIZE, state.nonce))
  })
  click('CopyLink', async () => {
    if (!state?.claimed) return
    try {
      await navigator.clipboard.writeText(get('Link').value)
      status('Public receipt link copied.')
    } catch {
      if (signal.aborted) return
      get('Link').hidden = false
      get('Link').select()
      status('Copy the selected link.')
    }
  })
  draw()
  if (readOnly) queueMicrotask(check)
  return cleanup
}
