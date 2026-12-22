import {activeUid, connectPilot, exclusive, txHash} from './chain.js'
import {moonScore, packMoon} from './moon-chain.js'
import {BROWSER_CID, refreshBrowser} from './moon-browser.js'

const panel = `
  <div class="mpBody">
    <div class="mpMeta" id="mpIdentity" hidden></div>
    <div id="mpGrant" hidden></div>
    <button class="mpAction" type="button" id="mpConnect">Connect Psy Wallet</button>
    <div id="mpHelp"></div>
    <button class="mpAction" type="button" id="mpAuthorize" aria-describedby="mpHelp mpGrant" hidden>Authorize in Psy Wallet</button>
    <div class="mpFlow" id="mpNft" aria-live="polite" hidden>
      <strong>Moon Mirror · Twin Moons NFT</strong>
      <div id="mpReceipt"></div>
      <div id="mpScores"></div>
      <div class="mpRow">
        <input id="mpToken" type="text" aria-label="Token ID" readonly>
        <button type="button" id="mpCopy">Copy token ID</button>
      </div>
      <button class="mpAction" type="button" id="mpCopyLink">Copy public receipt link</button>
      <input id="mpLink" type="text" readonly aria-label="Public receipt link" hidden>
    </div>
    <div role="status" aria-live="polite" aria-atomic="true" id="mpStatus"></div>
    <button type="button" id="mpCheck" hidden>Check on-chain status</button>
  </div>`

const APPROVE = 'psy_authorizeMoon'
const SETTLE = 'psy_settleMoon'
const lifetime = 15 * 60 * 1000
const pendingText = 'Check on-chain status or Psy Wallet activity. Do not resubmit.'

// Only an accepted approval in this document enables scoring. Storage is a
// duplicate-submission guard, never a source of permission or a mint receipt.
function markerKey(owner) {
  return 'psy-arcade:moon-browser:v1:' + BROWSER_CID + ':' + owner
}
function loadMarker(owner) {
  try {
    const raw = localStorage.getItem(markerKey(owner))
    if (raw === null) return null
    const item = raw.length < 256 && JSON.parse(raw)
    if (Number.isInteger(item?.nonce) && item.nonce >= 0 && item.nonce <= 0xffffffff &&
        (item.method === APPROVE || (item.method === SETTLE && item.nonce > 0 &&
         Array.isArray(item.runs) && item.runs.length === 2 && item.runs.every(n => moonScore(n).win)))) return item
  } catch { /* Missing or corrupted storage cannot safely protect a send. */ }
  throw Error('Cannot check previous submissions. Enable site storage and check Psy Wallet activity.')
}
function clearMarker(owner, marker) {
  const key = markerKey(owner)
  if (localStorage.getItem(key) === JSON.stringify(marker)) localStorage.removeItem(key)
}

function requestOnce(wallet, method, params) {
  let timer
  return Promise.race([
    wallet.request({method, params}),
    new Promise((_, reject) => { timer = setTimeout(() => reject(Error(pendingText)), lifetime) }),
  ]).finally(() => clearTimeout(timer))
}

export function mountBrowserPass({root, start, signal, blocked, onBusy}, heading) {
  root.innerHTML = heading + panel
  const get = id => root.querySelector('#mp' + id)
  const hash = globalThis.location?.hash || ''
  const readOnly = hash.startsWith('#moon-mirror?browser=')
  const publicOwner = Number(/^#moon-mirror\?browser=([1-9]\d{0,6})$/.exec(hash)?.[1])
  let owner = readOnly && publicOwner < 2**21 ? publicOwner : null
  let pilot, provider, state, session, pending, round
  let playing = false, busy = false, poll, expiry, until = 0
  let practice = start.textContent === 'Start' ? 'Start practice' : start.textContent
  const ready = () => session && Date.now() < session.expires && state?.active && session.nonce === state.nonce &&
    !state.claimed && !pending && session.runs.length < 2
  const click = (id, action) => get(id).addEventListener('click', event => {
    if (!busy && !playing && !signal.aborted && event.detail <= 1) action()
  }, {signal})
  function status(text = '', error = false) {
    if (signal.aborted) return
    get('Status').textContent = text
    get('Status').toggleAttribute('data-error', error)
  }

  function draw() {
    const claimed = state?.claimed
    const count = claimed || pending?.method === SETTLE ? 2 : session?.runs.length || 0
    const settling = !claimed && count === 2
    const canPlay = ready()
    start.disabled = busy
    start.textContent = canPlay ? 'Play for win ' + (count + 1) + ' of 2' : practice
    get('Progress').textContent = claimed ? 'Twin Moons NFT · Confirmed' :
      settling ? '2/2 wins · Settlement pending' :
      pending ? 'Approval pending' :
      canPlay ? count + '/2 wins · ' + (count ? 'One more to go' : 'Authorized') :
      readOnly ? 'Public receipt' : 'Win twice for the Twin Moons NFT'
    get('Wins').querySelectorAll('i').forEach((dot,i) => dot.classList.toggle('on', i < count))
    get('Identity').hidden = !owner
    get('Identity').textContent = owner ? 'Psy Staging · Contract ' + BROWSER_CID + '\nOwner ' + owner : ''
    get('Grant').hidden = !state || claimed || !!pending || settling
    get('Grant').textContent = canPlay ? 'Active through checkpoint ' + state.deadline + ' · Checked at ' + state.cp :
      readOnly ? 'No NFT confirmed at checkpoint ' + state?.cp + '.' :
      state?.active ? 'A grant is active, but this page has no wallet approval.' :
      state?.deadline ? 'Your previous grant expired.' : state?.nonce ? 'Your previous grant was revoked.' : 'Ready for approval'
    get('Help').textContent = claimed ? '' :
      pending || settling ? 'Only a confirmed Staging record counts. You can safely recheck.' :
      readOnly ? 'This public view only checks ownership.' :
      canPlay ? 'Catch 9 of 12 per win. Losses keep your progress. Keep this tab open and your wallet unlocked.' :
      !pilot ? 'Approve once. After two wins, Psy Wallet settles both games and mints your NFT on Psy Staging.' :
      'Approval and automatic settlement both cost test PSY. Both winning replays go public. You have up to 15 minutes in this tab. Reloading requires fresh approval and two new wins.'
    get('Help').hidden = !get('Help').textContent
    get('Connect').hidden = readOnly || !!pilot || claimed || !!pending
    get('Authorize').hidden = readOnly || !pilot || !state || claimed || !!pending || !!canPlay || settling
    get('Authorize').textContent = state?.nonce ? 'Renew in Psy Wallet' : 'Authorize in Psy Wallet'
    get('Check').hidden = !owner
    get('Nft').hidden = !claimed
    for (const id of ['Connect','Authorize','Check']) get(id).disabled = busy
    if (claimed) {
      get('Receipt').textContent = 'Owner ' + owner + ' · ' + state.total + ' points · Non-transferable'
      get('Scores').textContent = state.scores.join(' + ') + ' · Verified at checkpoint ' + state.cp
      get('Token').value = state.tokenId
      get('Link').value = location.origin + location.pathname + '#moon-mirror?browser=' + owner
    }
  }

  function scheduleRead() {
    clearTimeout(poll)
    if (pending && !signal.aborted && Date.now() < until) {
      poll = setTimeout(() => {
        if (playing || busy || blocked()) scheduleRead()
        else check()
      }, 2500)
    }
  }
  signal.addEventListener('abort', () => {
    clearTimeout(poll)
    clearTimeout(expiry)
  }, {once:true})

  function acceptSession(nonce, expires) {
    clearTimeout(expiry)
    const approved = {nonce, expires, runs:[]}
    session = approved
    expiry = setTimeout(() => {
      if (session !== approved || pending?.method === SETTLE || signal.aborted) return
      session = null
      status('The 15-minute wallet session expired. Renew to start two new games.', true)
      if (!playing) draw()
    }, Math.max(0, expires - Date.now()))
  }

  async function run(action) {
    if (busy || playing || signal.aborted) return
    if (blocked()) return status('Wait for the previous settlement to finish.', true)
    busy = true
    onBusy(true)
    clearTimeout(poll)
    draw()
    try {
      await action()
    } catch (error) {
      if (!pending && session?.runs.length === 2) session = null
      status(error?.message || 'Could not verify Moon Pass. Check on-chain status.', true)
    } finally {
      if (!signal.aborted) {
        busy = false
        onBusy(false)
        draw()
        scheduleRead()
        if (root.open) {
          const focus = ready() ? start : state?.claimed ? get('Nft') :
            !get('Authorize').hidden && !get('Status').textContent ? get('Authorize') : get('Status')
          focus.scrollIntoView({block:'nearest', container:'nearest'})
        }
      }
    }
  }

  async function refresh() {
    const next = await refreshBrowser(owner)
    if (signal.aborted) throw Error('Game closed.')
    if (next.owner !== owner || next.cid !== BROWSER_CID || (state && next.cp < state.cp))
      throw Error('Stale Moon Pass status. Check again.')
    if (!readOnly && !pending) pending = loadMarker(owner)
    if (pending?.method === SETTLE && next.claimed &&
        (next.nonce !== pending.nonce || next.runs?.length !== 2 ||
         pending.runs.some((n,i) => n !== next.runs[i]))) {
      throw Error('A different result owns this receipt. Check Psy Wallet activity.')
    }
    if (pending && (next.claimed || (pending.method === APPROVE && next.nonce > pending.nonce))) {
      clearMarker(owner, pending)
      pending = null
    }
    // While the approval is being proved, reads can still show the previous
    // nonce. Keep this document's wallet acceptance until its grant appears.
    if (next.claimed || (!pending && (!next.active || session?.nonce !== next.nonce))) session = null
    state = next
    status(pending ? pendingText : '')
  }

  function check() {
    if (!owner) return
    return run(async () => {
      status('Checking Psy Staging…')
      await refresh()
    })
  }

  // No wallet prompt on mount, on status checks or on receipt links.
  click('Check', check)
  click('Connect', () => {
    if (readOnly || pilot || pending) return
    run(async () => {
      status('Connecting to Psy Wallet…')
      const wallet = window.psy
      const connected = await connectPilot()
      if (signal.aborted || wallet !== window.psy) throw Error('Wallet changed. Reconnect.')
      // A browser can keep a previous background worker alive after an upgrade.
      // Check the executing build before setting any durable signing marker.
      let build
      try { build = await wallet.request({method:'psy_getWalletBuildInfo'}) } catch {}
      if (build?.mode !== 'staging' || !['0.4.50.1','0.4.50.2'].includes(build.version))
        throw Error('Open the Psy Moon Mirror Staging extension (0.4.50.1 or 0.4.50.2). Reload the extension and this tab after updating.')
      if (signal.aborted || wallet !== window.psy) throw Error('Wallet changed. Reconnect.')
      provider = wallet
      pilot = connected
      owner = pilot.uid
      state = null
      status('Checking Psy Staging…')
      await refresh()
    })
  })

  async function send(method, nonce, runs) {
    if (!pilot || readOnly || pending || signal.aborted) return
    status('Checking your grant on Psy Staging…')
    await refresh()
    if (pending || state.claimed) return
    if (nonce !== state.nonce || (method === SETTLE && (!state.active || !session || Date.now() >= session.expires))) {
      throw Error('Grant changed or expired. Check your status and renew before playing again.')
    }
    try {
      if (provider !== window.psy || await activeUid(provider, pilot.address) !== owner)
        throw Error('Wallet account changed.')
    } catch {
      pilot = session = null
      throw Error('Unlock the original Psy Wallet on Staging and reconnect. A fresh approval will be required.')
    }
    const key = markerKey(owner)
    await exclusive(key, async () => {
      if (signal.aborted || blocked() || provider !== window.psy) throw Error('Game closed or wallet changed.')
      pending = loadMarker(owner)
      if (pending) throw Error(pendingText)
      const marker = {method, nonce, runs}
      try {
        localStorage.setItem(key, JSON.stringify(marker))
      } catch { throw Error('Enable site storage before submitting a Moon Pass request.') }
      pending = marker
      const approve = method === APPROVE
      const expires = Date.now() + lifetime
      const params = [pilot.address, BROWSER_CID, nonce, ...(runs || [])]
      status(approve ? 'Confirm Moon Pass in Psy Wallet…' : 'Two wins! Your wallet is settling both replays…')
      draw()
      const hint = setTimeout(() => {
        if (signal.aborted || pending !== marker) return
        status(approve
          ? 'Approve once in Psy Wallet. If you already approved, keep this tab open. Proof generation and confirmation can take a few minutes.'
          : 'Psy Wallet is processing your two wins. No more approvals needed. Keep this tab open until confirmation.')
      }, 9000)
      try {
        const result = await requestOnce(provider, method, params)
        if (result?.error || result?.success === false) throw result
        if (approve && !signal.aborted) acceptSession(nonce+1, expires)
      } catch (error) {
        const reason = String(error?.error?.message || error?.error || error?.message || error)
        const unsupported = reason === 'Unsupported method: ' + method || reason === 'Not Support'
        if (!txHash(error) && (unsupported || error?.code === 4001 || /^user rejected$/i.test(reason) || reason.startsWith('Moon Pass blocked:'))) {
          clearMarker(owner, marker)
          pending = session = null
          if (unsupported) throw Error('Update Psy Wallet to the Moon Pass build and reload this tab.')
          throw Error(reason.startsWith('Moon Pass blocked:') ? reason : 'Cancelled in Psy Wallet.')
        }
        throw Error(pendingText)
      } finally {
        clearTimeout(hint)
        until = Date.now() + 240000
      }
    })
    if (!signal.aborted) await refresh()
  }

  click('Authorize', () => {
    if (pilot && state && !state.claimed && !pending && !ready()) run(() => send(APPROVE, state.nonce))
  })
  for (const [button, field] of [['Copy','Token'], ['CopyLink','Link']]) {
    click(button, async () => {
      if (!state?.claimed) return
      try {
        await navigator.clipboard.writeText(get(field).value)
        if (!signal.aborted) get(button).textContent = 'Copied'
      } catch {
        if (signal.aborted) return
        get(field).hidden = false
        get(field).select()
        status('Copy the selected text.')
      }
    })
  }

  root.open = !hash.startsWith('#duel/')
  draw()
  if (readOnly) {
    if (owner) queueMicrotask(check)
    else status('Invalid public Moon Pass owner.', true)
  }
  return {
    get busy() { return busy },
    get paired() { return readOnly || !!pilot || !!pending },
    begin() {
      if (playing || busy || signal.aborted) return false
      playing = true
      round = ready() ? session : null
      root.hidden = true
      return true
    },
    finish(sides, result) {
      if (!playing || signal.aborted) return false
      playing = false
      root.hidden = false
      practice = 'Play again · Practice'
      const current = round
      round = null
      if (!current || current !== session || !ready()) {
        draw()
        return false
      }
      root.open = true
      const moves = packMoon(sides)
      const score = moonScore(moves)
      if (score.win && result.won && score.points === result.points && score.catches === result.catches) {
        current.runs.push(moves)
        if (current.runs.length === 2) run(() => send(SETTLE, current.nonce, current.runs.slice()))
        else status('First win saved in this tab. One more to go.')
      } else status('Try again. Your wins are safe.')
      draw()
      return true
    },
  }
}
