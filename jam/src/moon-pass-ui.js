import { moonScore, packMoon } from './moon-chain.js'
import { readInvitation, refreshPass, authorizePass, revokePass, exportPass, passLink } from './moon-pass.js'
import { mountBrowserPass } from './moon-browser-ui.js'

// A local signing capability never appears in an HTTP request, page markup,
// storage, analytics, or a shared game URL. Consume it before Arcade routes.
function localSession() {
  if (globalThis.location?.hostname !== '127.0.0.1') return null
  const meta = document.querySelector('meta[name="moon-session"]')
  if (!meta) return null
  const [owner,delegate,nonce] = meta.content.split('.').map(Number)
  const hash = '#moon-mirror?pass=' + owner + '.' + delegate
  const match = /^&local=([0-9a-f]{64})$/.exec(location.hash.slice(hash.length))
  const ticket = location.hash.startsWith(hash) && match ? match[1] : null
  history.replaceState(null, '', location.pathname + hash)
  return {ticket, owner, delegate, nonce, hash, submitted:false}
}
const local = localSession()

// The cache contains public replay data only. A grant change starts a new pair.
// Neither cached wins nor saving the request are evidence that an NFT was issued.
function replayKey({cid, owner, delegate, nonce}) {
  return ['psy-arcade','moon-pass','v1',cid,owner,delegate,nonce].join(':')
}

function savedRuns(key) {
  try {
    const raw = localStorage.getItem(key)
    if (raw && raw.length <= 64) {
      const runs = JSON.parse(raw)
      if (Array.isArray(runs) && runs.length <= 2 && runs.every(n => moonScore(n).win)) return runs
    }
  } catch { /* Storage is optional. */ }
  return []
}

const heading = `
  <summary>
    <img src="assets/ghost.png" alt="" width="42" height="42">
    <span><strong>Moon Pass</strong><span id="mpProgress"></span></span>
    <span id="mpWins" aria-hidden="true"><i></i><i></i></span>
  </summary>
  <style>
    #moonPass {margin-top:12px; color:var(--mist); background:#0e15474d; border:1px solid #a8c3ff55;
      border-radius:14px; font:500 14px/1.4 Space,Arial,sans-serif; overflow-wrap:anywhere}
    #moonPass summary {display:flex; align-items:center; gap:10px; padding:9px 12px; cursor:pointer; list-style:none}
    #moonPass summary::-webkit-details-marker {display:none}
    #moonPass summary:after {content:""; display:block; min-width:7px; height:7px; margin:0 3px 3px 0;
      border:solid currentColor; border-width:0 2px 2px 0; transform:rotate(45deg)}
    #moonPass[open] summary:after {transform:rotate(225deg); margin-block:4px 0}
    #moonPass summary img {object-fit:contain; border-radius:10px; background:#4f519b55}
    #moonPass strong {font-weight:700; color:white}
    #moonPass summary strong {display:block; font-size:16px; color:var(--ivory)}
    #mpWins {display:flex; gap:5px; margin-left:auto}
    #mpWins i {border:1px solid #c2d8ff99; width:14px; height:14px; border-radius:50%}
    #mpWins i.on {background:var(--butter); border-color:var(--ivory); box-shadow:0 0 8px #ffcd6844}
    #moonPass .mpBody, #moonPass .mpFlow {display:grid; gap:8px}
    #moonPass .mpBody {padding:0 12px 10px}
    #moonPass .mpRow {display:flex; gap:6px 14px; align-items:center; flex-wrap:wrap}
    #moonPass .mpIds {display:grid; grid-template-columns:1fr 1fr; gap:8px}
    #moonPass label {margin:0; min-width:0; font:inherit}
    #moonPass input {font-size:16px; margin-top:4px; min-width:0}
    #moonPass button, #moonPass a {font:650 14px/1.3 Space,Arial,sans-serif;
      min-height:42px; color:var(--ice); text-underline-offset:3px; cursor:pointer}
    #moonPass button:hover:enabled {text-decoration:underline}
    #moonPass .mpAction {border:1px solid #87f4eb99; padding:6px 12px; flex:1 0 auto; max-width:100%}
    #moonPass .mpAction:hover:enabled {background:#87f4eb19; text-decoration:none}
    #moonPass #mpAuthorize:disabled {cursor:not-allowed}
    #moonPass #mpConfirm[aria-invalid=true] {border-color:var(--butter)}
    #moonPass #mpSave {color:#101445; background:var(--ice)}
    #moonPass .mpMeta {font:500 13px/1.45 var(--mono); white-space:pre-line}
    #moonPass #mpStatus {margin:0; font:inherit; color:var(--ice)}
    #moonPass #mpStatus:empty {display:none}
    #moonPass #mpStatus[data-error], #moonPass #mpRevoke, #mpTemp {color:var(--butter)}
    #moonPass #mpToken {width:auto; flex:1; margin:0; font-size:13px}
    #moonPass a {color:var(--mist); text-decoration:underline}
    @container (max-width:340px) {
      #moonPass summary {gap:7px; padding-inline:9px}
      #moonPass summary img {width:34px; height:34px}
      #moonPass .mpBody {padding-inline:9px}
      #mpWins i {width:11px; height:11px}
    }
  </style>`

const panel = heading + `
  <div class="mpBody">
    <div class="mpFlow" id="mpSetup">
      <div>Win twice for the Twin Moons NFT on Psy Staging. Use your session signer's public invitation. Never import a private key.</div>
      <div class="mpRow">
        <input id="mpFile" type="file" accept=".json,application/json" aria-label="Public Moon Pass invitation" hidden>
        <button type="button" class="mpAction" id="mpChoose">Choose invitation JSON</button>
        <button type="button" id="mpEnter" aria-controls="mpManual" aria-expanded="false">Enter IDs</button>
      </div>
      <div class="mpFlow" id="mpManual" hidden>
        <div class="mpIds">
          <label>Owner ID<input id="mpOwner" inputmode="numeric" maxlength="7" autocomplete="off"></label>
          <label>Session wallet ID<input id="mpDelegate" inputmode="numeric" maxlength="7" autocomplete="off"></label>
        </div>
        <button type="button" class="mpAction" id="mpLookup">Check on Psy Staging</button>
      </div>
    </div>
    <div class="mpFlow" id="mpInfo" hidden>
      <button type="button" class="mpAction" id="mpSettle" hidden>Settle &amp; mint on Psy Staging</button>
      <button type="button" class="mpAction" id="mpSave" hidden>Save settlement request (.json)</button>
      <div class="mpMeta" id="mpIdentity"></div>
      <div id="mpGrant"></div>
      <div id="mpHelp"></div>
      <div id="mpTemp" hidden>Wins are only in memory. Keep this game open.</div>
      <div class="mpFlow" id="mpFirst" hidden>
        <div>Using browser approval? Separately send 1.000064 test PSY once to your own verified session wallet for settlement. The CLI demo combines approval and funding.</div>
        <label>Confirm session wallet ID
          <input id="mpConfirm" inputmode="numeric" maxlength="7" autocomplete="off" spellcheck="false" aria-describedby="mpSource">
        </label>
        <div id="mpSource">Type the ID from your own local session CLI. Never rely on IDs in links or messages.</div>
      </div>
      <label id="mpPolicy" hidden>Policy fingerprint from your session CLI
        <input id="mpFingerprint" maxlength="64" autocomplete="off" spellcheck="false" placeholder="Paste the 64 hex digits from status">
      </label>
      <button type="button" class="mpAction" id="mpAuthorize" hidden>Authorize in Psy Wallet</button>
      <div class="mpFlow" id="mpNft" hidden>
        <strong>Moon Mirror · Twin Moons NFT</strong>
        <div id="mpReceipt"></div>
        <div class="mpRow">
          <input id="mpToken" type="text" aria-label="Token ID" readonly>
          <button type="button" id="mpCopy">Copy token ID</button>
        </div>
      </div>
      <div class="mpRow">
        <button type="button" id="mpCheck">Check on-chain status</button>
        <button type="button" id="mpRevoke" hidden>Revoke grant</button>
        <button type="button" id="mpChange">Change invitation</button>
      </div>
    </div>
    <div role="status" aria-live="polite" aria-atomic="true" id="mpStatus"></div>
    <a id="mpGuide" href="guide.html#moon-mirror-session" target="_blank" rel="noopener noreferrer">Set up a session signer ↗</a>
  </div>`

export function mountMoonPass(controls) {
  const {root, start, signal, blocked, onBusy} = controls
  if (!local && !globalThis.location?.hash?.startsWith('#moon-mirror?pass=')) {
    return mountBrowserPass(controls, heading)
  }
  root.innerHTML = panel
  const get = id => root.querySelector('#mp' + id)
  const options = {signal}
  const ticket = local?.ticket
  const localSigner = Boolean(ticket)
  let submitted = Boolean(local?.submitted)
  const click = (id, fn) => get(id).addEventListener('click', event => {
    if (event.detail <= 1) fn()
  }, options)
  let label = start.textContent
  let invite, state, busy = false, playing = false, roundKey
  let key, runs = [], temporary = false

  function report(message, error = false) {
    if (signal.aborted) return
    get('Status').textContent = message
    get('Status').toggleAttribute('data-error', error)
  }

  const eligible = () => state?.active && !state.claimed && runs.length < 2 && !submitted
  const scoped = next => !local || (next.nonce === local.nonce && next.owner === local.owner && next.delegate === local.delegate)
  const firstGrant = () => state && !state.claimed && !state.active && !state.nonce
  const needsScope = () => state && !state.active && !state.claimed && invite.owner!==994800
  function canAuthorize() {
    return !local && state && !state.active && !state.claimed && state.delegate === invite.delegate &&
      state.owner === invite.owner && state.cid === invite.cid &&
      (!needsScope() || /^[0-9a-f]{64}$/i.test(get('Fingerprint').value)) &&
      (!firstGrant() || get('Confirm').value === String(invite.delegate))
  }
  function draw() {
    const claimed = state?.claimed
    const active = state?.active && !claimed
    const count = claimed ? 2 : active ? runs.length : 0
    get('Progress').textContent = claimed ? 'Twin Moons NFT · Confirmed' :
      active ? count + '/2 wins · ' + (count === 2 ? 'Ready to settle' : count ? 'Local progress' : 'Authorized') :
      'Optional · 2 wins for an NFT'
    get('Wins').querySelectorAll('i').forEach((dot,i) => dot.classList.toggle('on', i < count))
    start.textContent = eligible() ? 'Play for win ' + (runs.length + 1) + ' of 2' :
      invite ? 'Play for practice' : label
    get('Change').hidden = !!local
    if (local) start.disabled = busy || !eligible()
    get('Setup').hidden = !!invite
    get('Info').hidden = !invite
    get('Guide').hidden = !!claimed
    if (!invite) return
    get('Identity').textContent = 'Psy Staging · Contract ' + invite.cid + '\nOwner ' + invite.owner + ' · Session wallet ' + invite.delegate
    get('Grant').hidden = !!claimed
    get('Grant').textContent = !state ? 'Check the owner and session wallet before continuing.' :
      active ? 'Authorized through checkpoint ' + state.deadline + ' · Checked at ' + state.cp :
      state.nonce ? 'Grant inactive · Checked at ' + state.cp : 'Verify your session wallet'
    get('Help').textContent = !state || claimed ? '' :
      !active ? 'Pairing is permanent, even after revocation. The session wallet can submit two wins for 360 checkpoints. It cannot spend your funds. Approval costs test PSY.' :
      count < 2 ? 'Catch 9 of 12 in each round. Losses keep your wins. Reopen this invitation to resume on this device.' :
      'Give the JSON file to your session signer. It pays the fee, publishes both replays and mints your NFT in one transaction. Check here after submission.'
    get('Help').hidden = !get('Help').textContent
    get('Temp').hidden = !active || !temporary
    get('First').hidden = !firstGrant()
    get('Policy').hidden = !needsScope()
    get('Fingerprint').value = ''
    get('Confirm').value = ''
    get('Confirm').removeAttribute('aria-invalid')
    get('Authorize').hidden = !!local || !state || active || claimed
    get('Authorize').disabled = !canAuthorize()
    get('Check').classList.toggle('mpAction', !state)
    get('Revoke').hidden = !!local || !active
    get('Settle').hidden = !localSigner || !active || count < 2 || submitted
    if (!get('Settle').hidden) get('Help').textContent =
      'Your local session signer will publish both winning replays and mint Twin Moons for this owner. The fee is capped at 1.000064 test PSY.'
    get('Save').hidden = !!local || submitted || !active || count < 2
    if (submitted && !claimed) {
      get('Help').hidden = false
      get('Help').textContent = 'Submission attempted. Use Check on-chain status or confirm in your terminal. Do not resubmit.'
      get('Progress').textContent = 'Settlement pending'
    }
    get('Nft').hidden = !claimed
    if (claimed) {
      get('Receipt').textContent = 'Owner ' + state.owner + ' · ' + state.total + ' points · Non-transferable'
      get('Token').value = state.tokenId
      get('Copy').textContent = 'Copy token ID'
    }
  }

  function canAct() {
    if (signal.aborted || playing || busy) return false
    if (!blocked()) return true
    report('Wait for your previous settlement to finish.', true)
    return false
  }
  function setBusy(value) {
    busy = value
    onBusy(value)
    start.disabled = value
    for (const item of root.querySelectorAll('button, input')) item.disabled = value
  }
  async function check(action = refreshPass) {
    if (!canAct() || !invite) return
    const pending = invite
    setBusy(true)
    report(action === refreshPass ? 'Checking Psy Staging…' : 'Waiting for Psy Wallet…')
    try {
      const fingerprint = get('Fingerprint').value.trim().toLowerCase()
      const next = await action(pending, report, () => {
        if (signal.aborted || pending !== invite || playing || blocked()) throw Error('Session closed before signing.')
      }, fingerprint)
      if (signal.aborted) return
      if (!scoped(next)) throw Error('The grant changed. Restart from the session terminal.')
      if (local && !next.claimed && (!localSigner || !next.active))
        throw Error('Reopen your private terminal URL and verify the grant before playing.')
      state = next
      const scope = replayKey(state)
      if (scope !== key) {
        key = scope
        runs = savedRuns(key)
        temporary = false
      } else {
        const stored = savedRuns(key)
        if (stored.length > runs.length) runs = stored
      }
      report(action === revokePass && !state.deadline ? 'Grant revoked. The wallet pairing stays in place.' : '')
    } catch (error) {
      state = null
      report(error?.message || 'Could not check Moon Pass. Check again before signing.', true)
    } finally {
      if (!signal.aborted) {
        setBusy(false)
        draw()
        if (root.open) {
          const focus = eligible() ? start : state ? root : get('Status')
          focus.scrollIntoView({block:firstGrant() ? 'start' : 'nearest', container:'nearest'})
        }
      }
    }
  }

  function accept(value) {
    if (!value) throw Error('Enter two different Psy wallet IDs.')
    invite = value
    state = null
    draw()
    return check()
  }
  click('Choose', () => { if (canAct()) get('File').click() })
  get('File').addEventListener('change', async event => {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file || !canAct()) return
    setBusy(true)
    try {
      if (!/\.json$/i.test(file.name) || file.size > 4096) throw Error()
      const value = readInvitation(await file.text())
      if (signal.aborted) return
      setBusy(false)
      await accept(value)
    } catch {
      if (signal.aborted) return
      setBusy(false)
      report('Choose a public Moon Pass invitation JSON file from your session signer.', true)
    }
  }, options)
  click('Enter', () => {
    const manual = get('Manual')
    manual.hidden = !manual.hidden
    get('Enter').setAttribute('aria-expanded', String(!manual.hidden))
    if (!manual.hidden) get('Owner').focus()
  })
  click('Lookup', () => {
    if (!canAct()) return
    try {
      accept(passLink('#moon-mirror?pass=' + get('Owner').value.trim() + '.' + get('Delegate').value.trim()))
    } catch { report('Enter two different valid Psy wallet IDs.', true) }
  })
  click('Change', () => {
    if (!canAct()) return
    invite = state = null
    report('')
    draw()
  })
  click('Check', () => check())
  get('Fingerprint').addEventListener('input', () => {
    if (!busy) get('Authorize').disabled = !canAuthorize()
  }, options)
  get('Confirm').addEventListener('input', () => {
    if (busy || !firstGrant()) return
    const input = get('Confirm')
    const valid = canAuthorize()
    get('Authorize').disabled = !valid
    const mismatch = input.value && !String(invite.delegate).startsWith(input.value)
    input.setAttribute('aria-invalid', String(!!mismatch))
    report(mismatch ? 'The IDs differ. Check your own session signer before continuing.' : '', !!mismatch)
  }, options)
  click('Authorize', () => {
    if (canAuthorize()) check(authorizePass)
  })
  click('Revoke', () => {
    if (state?.active && !state.claimed) check(revokePass)
  })
  click('Settle', () => {
    if (!localSigner || submitted || !canAct() || !state?.active || state.claimed || key !== replayKey(state) || runs.length !== 2) return
    check(async (pending, notify, beforeSend) => {
      const body = exportPass(state, runs)
      beforeSend()
      submitted = local.submitted = true
      notify('Proving both wins and checking the mint. Keep your local signer open…')
      try {
        const result = await fetch('/settle', {method:'POST', credentials:'omit', redirect:'error',
          signal:AbortSignal.timeout(360000), headers:{'Content-Type':'application/json','X-Moon-Session':ticket}, body})
        if (!result.ok || (await result.json()).confirmed !== true) throw Error()
        const verified = await refreshPass(pending)
        if (verified.claimed) return verified
      } catch { /* A timeout may still mean the signer submitted the transaction. */ }
      throw Error('Check on-chain status and run confirm in the session terminal. Do not resubmit.')
    })
  })
  click('Save', () => {
    if (local || !canAct() || !state?.active || state.claimed || runs.length !== 2 || replayKey(state) !== key) return
    try {
      const data = exportPass(state, runs.slice())
      const link = document.createElement('a')
      link.href = URL.createObjectURL(new Blob([data], {type:'application/json'}))
      link.download = 'moon-pass-' + state.owner + '-' + state.nonce + '.json'
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 10000)
      report('Request prepared. Submit the downloaded JSON using your session signer, then check on-chain status.')
    } catch (error) { report(error?.message || 'Could not save your request.', true) }
  })
  click('Copy', async () => {
    if (!canAct() || !state?.claimed) return
    const receipt = state
    try {
      await navigator.clipboard.writeText(receipt.tokenId)
      if (canAct() && receipt === state) get('Copy').textContent = 'Copied'
    } catch {
      if (canAct() && receipt === state) {
        get('Token').select()
        report('Copy the selected token ID.')
      }
    }
  })

  // A link is just a pair of public IDs. Loading the game never contacts a wallet.
  root.addEventListener('toggle', () => {
    if (root.open && !root.hidden && !state) root.scrollIntoView({block:'nearest', container:'nearest'})
  }, options)
  try { invite = passLink(local?.hash) } catch { report('Invalid Moon Pass link. Choose the invitation file instead.', true) }
  if (invite) root.open = true
  draw()
  if (local) queueMicrotask(() => { if (!signal.aborted) check() })
  return {
    get paired() { return Boolean(local || invite) },
    get busy() { return busy },
    begin() {
      if (busy || playing || signal.aborted || (local && !eligible())) return false
      playing = true
      roundKey = eligible() ? key : null
      root.hidden = true
      return true
    },
    finish(sides, result) {
      if (!playing || signal.aborted) return false
      playing = false
      root.hidden = false
      label = start.textContent
      if (!roundKey || roundKey !== key || !eligible()) {
        if (state?.active && !state.claimed) draw()
        return false
      }
      roundKey = null
      const moves = packMoon(sides)
      const score = moonScore(moves)
      if (score.win && result.won && score.points === result.points && score.catches === result.catches) {
        // A second tab may already have saved a win for this grant.
        const saved = savedRuns(key)
        if (saved.length > runs.length) runs = saved
        if (runs.length < 2) runs.push(moves)
        try {
          localStorage.setItem(key, JSON.stringify(runs))
          temporary = false
        } catch { temporary = true }
        report(runs.length === 2 ? 'Two wins ready · ' + runs.reduce((n,m) => n + moonScore(m).points, 0) + ' points' :
          'One win down. Catch nine moons again.')
      } else report('Your progress is safe. Try again for nine catches.')
      root.open = true
      draw()
      return true
    },
  }
}
