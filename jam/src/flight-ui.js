import {activityRail,saveTrial,savedTrial,pendingFlight,discordForm} from './flight-journey.js'
import {readFlightBalance,formatTestPsy,flightFeeFloor,faucetUrl} from './flight-fees.js'
import {recoverApproval} from './pilot-approval.js'
import {openShareCard} from './share-card.js'
import {MISSIONS, candidates, signal, packSignal, progress, verifiedRank} from './flight.js'
import {unlockExplorer} from './profile.js'
import {connectFlight, readFlight, syncFlight, claimFlight, flightConfig} from './flight-chain.js'

const companions = ['Psychonaut', 'Ghost', '66']
const compass = ['Left', 'Up', 'Down', 'Right']
const glyphs = ['←','↑','↓','→']
const tiers = [1, 2, 3, 5, 10, 20, 50]
// Preserve a guest's preview while they navigate to a game in this tab.
let previewCrew = 1
const count = mask => MISSIONS.filter((_,i)=>mask & (1<<i)).length
const icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#arrow"/></svg>'

function gallery(selected, locked, readOnly) {
  if (locked) {
    const name=companions[locked-1]
    return `<figure class="flPortrait">
      <img src="assets/${name.toLowerCase()}.png" alt="">
      <figcaption>${name}</figcaption>
    </figure>`
  }
  if (readOnly) return ''
  return `<div class="flCrew">
    <div class="flCards" role="group" aria-label="Choose your companion">
    ${companions.map((name,i)=>`<button type="button" data-crew="${i+1}" aria-pressed="${i+1===selected}">
      <img src="assets/${name.toLowerCase()}.png" alt=""><span>${name}</span></button>`).join('')}
    </div>
    <p>Choose a companion. Your first sync makes it permanent.</p>
  </div>`
}

function trialMarkup(pattern) {
  return `<section class="flTrial" id="flTrial" aria-labelledby="flTrialTitle">
    <div><small>+50 XP</small><h4 id="flTrialTitle">Signal trial</h4>
    <p>Match the six arrows in order. Tap the buttons or use your arrow keys.</p></div>
    <div class="flPad">
      <div class="flPattern">${pattern.map((d,i)=>`<span data-step="${d}" class="${i===0?'next':''}" aria-label="${compass[d]}">${glyphs[d]}</span>`).join('')}</div>
      <div class="flKeys">${compass.map((name,i)=>`<button type="button" data-tap="${i}" aria-label="${name}" aria-keyshortcuts="Arrow${name}">${glyphs[i]}</button>`).join('')}</div>
      <p id="flHint" role="status">0 / 6 · Start with ${compass[pattern[0]]}</p>
    </div>
  </section>`
}

function stamps(mask, nextMask, readOnly) {
  return MISSIONS.map(({cid,title},i)=>{
    const done=mask & (1<<i), ready=nextMask & (1<<i)
    const label=done?'Verified':ready?'Ready to sync':readOnly?'Locked':'Play to unlock'
    const content=`<b aria-hidden="true">${done?'✓':i+1}</b><span>${title}<em>${label}</em></span>`
    const cls=done?'confirmed':ready?'ready':''
    return readOnly||ready?`<div class="${cls}">${content}</div>`:
      `<a href="#community-${cid}">${content}${icon}</a>`
  }).join('')
}

function milestones(state,readOnly) {
  const {level,xp,mask,trialCount,days,minted}=state
  const complete = days.available && days.count>=3
  const progression = [
    [xp>=200,Math.min(xp,200)+' / 200 verified XP'],
    [mask===7,count(mask)+' / 3 game stamps'],
    [trialCount>0,trialCount?'Signal received':'Complete the signal trial'],
    [complete,days.available?Math.min(3,days.count)+' / 3 UTC days':'UTC dates unavailable'],
    ...readOnly?[]:[[minted||!!state.approval,minted||state.approval?'Discord linked':'Link Discord at claim']]
  ]
  return `<ul class="flChecks">${progression.map(([done,txt])=>
    `<li class="${done?'confirmed':''}"><b>${done?'✓':'○'}</b>${txt}</li>`).join('')}</ul>`
}

export function mountFlight(root, publicUid = null, renderSeason=()=>{}) {
  const readOnly = publicUid!==null
  const controller = new AbortController()
  const find = id => root.querySelector('#'+id)
  let state=null, pilot=null, selected=previewCrew, revision=0, busy=false, unsubscribe=null
  let pattern=null, taps=[], nextMask=0, waiting=null
  let linking=null
  const season='Season '+String(flightConfig.season).padStart(2,'0')+' · Psy Staging'
  root.classList.add('fl')
  root.setAttribute('aria-label',readOnly?'Public pilot profile':'Verified progress')
  root.innerHTML='<div id="flView"></div><p id="flStatus" class="flFeedback" role="status"></p>'
  const view=find('flView')
  const line=find('flStatus')
  function status(message, error=false) {
    line.textContent=message
    line.toggleAttribute('data-error',error)
  }
  function receipt(raw) {
    if(typeof raw!=='string'||!/^(?:0x)?[a-f\d]{64}$/i.test(raw))return
    const link=document.createElement('a')
    link.href='https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/'+raw.replace(/^0x/i,'')
    link.rel='noopener noreferrer'
    link.target='_blank'
    link.textContent='View transaction ↗'
    line.append(' ',link)
  }
  function lock(value) {
    busy=value
    view.setAttribute('aria-busy',String(value))
    for (const b of view.querySelectorAll('button')) b.disabled=value||b.hasAttribute('data-locked')
  }
  function checkFees(snapshot){
    const hint=find('flFees')
    if(!hint||readOnly||waiting)return
    readFlightBalance(snapshot.uid,snapshot.cp).then(amount=>{
      if(state!==snapshot||!hint.isConnected)return
      const low=amount<=flightFeeFloor
      hint.classList.toggle('low',low)
      hint.innerHTML='<span><strong>'+formatTestPsy(amount)+' test PSY</strong> in account'+
        (low?' · Top up before signing. The base fee is 1 test PSY plus network charges.':' · Review the final fee in Psy Wallet.')+'</span>'+
        (low?'<div class="flActions"><a target="_blank" rel="noopener noreferrer" href="'+faucetUrl+'">Wallet faucet instructions ↗</a>'+
          '<button class="flLink" type="button" id="flFunds">Check balance</button></div>':'')
    }).catch(()=>{
      if(state===snapshot&&hint.isConnected)hint.textContent='Balance unavailable. Check the fee in Psy Wallet.'
    })
  }
  function stopWallet() {
    linking?.abort()
    linking=null
    unsubscribe?.()
    unsubscribe=null
    pilot=null
  }
  function observeWallet() {
    const w=window.psy
    if (!w?.on||!w.removeListener) return
    const changed=()=>{
      revision++
      stopWallet()
      state=waiting=null
      selected=previewCrew=1
      draw()
      status('Wallet changed. Reconnect to load the active account.')
    }
    const accounts=ids=>{if(!ids?.[0]||ids[0]!==pilot?.address)changed()}
    const events=[['accountsChanged',accounts],['chainChanged',changed],['disconnect',changed]]
    events.forEach(([name,handler])=>w.on(name,handler))
    unsubscribe=()=>events.forEach(([name,handler])=>w.removeListener(name,handler))
  }
  function draw() {
    root.append(line)
    renderSeason({state,readOnly})
    pattern=null
    taps=[]
    if (!state) {
      const games=readOnly?[]:candidates()
      const local=games.filter(Boolean).length
      const next=MISSIONS[games.indexOf(0)]
      view.innerHTML=`<div class="flHero">
        <div><small>${season}</small>
          ${readOnly?`<h3>Public pilot profile</h3>
            <button id="flRefresh" class="flSoft">Check status</button>`:
          `<h3>${local?'Sync your wins':'Meet your companion'}</h3>
            <p>${local?`${local} / 3 winning replays saved here. Connect to check which stamps you can earn.`:
              'Connect to start your season or restore verified wins from Psy Staging. Practice XP stays in this browser.'}</p>
            ${!flightConfig.provider?'<p class="flMeta">Discord linking is not live yet. Keep playing to earn your stamps. <a href="handbook.html#verified-passport" rel="noopener" target="_blank">How rewards work ↗</a></p>':''}
            <div class="flActions"><button class="flAction" id="flConnect">Connect Psy Wallet ${icon}</button>
            ${next?`<a href="#community-${next.cid}">Play ${next.title} →</a>`:
              '<a href="handbook.html#verified-passport" rel="noopener" target="_blank">Season guide ↗</a>'}</div>`}
        </div>
        ${gallery(selected,0,readOnly)}
      </div>`
      lock(false)
      return
    }
    const {uid,round,mask,crew,level,xp,cp,trialCount,canTrial,minted,eligible,days}=state
    selected=crew||selected
    nextMask=readOnly?mask:candidates().reduce((m,v,i)=>v?m|(1<<i):m,mask)
    if (!readOnly && !waiting && nextMask===7 && canTrial) {
      pattern=signal(uid,round)
      if(savedTrial(state))taps=pattern.slice()
    }
    const trialNote=trialCount>=95?'All 95 trials completed.':
      nextMask!==7?'Win all three games to unlock the signal trial.':
      !canTrial?'Next trial at checkpoint '+state.readyAt+' · '+Math.max(0,state.readyAt-cp).toLocaleString('en-US')+' checkpoints left.':''
    const canClaim=!readOnly&&!waiting&&!minted&&eligible&&!!(flightConfig.provider||state.approval)
    const info=minted?'Your companion evolves as your verified rank grows.':
      state.approval?'Approval confirmed. Review the test PSY fee and sign in Psy Wallet before checkpoint '+state.approval.deadline+'.':
      !flightConfig.provider?'Discord linking is not live yet. Your verified progress stays on chain.':
      eligible?'Confirm a free wallet sign-in, link Discord once, then approve the mint fee in Psy Wallet.':'Finish your play requirements to unlock Discord linking.'
    view.innerHTML=`<div class="flHero" data-tier="${tiers.filter(t=>t<=level).length}">
      <div>
        <small>${season} · ${readOnly?'Public profile':'Connected'}</small>
        <h3 id="flPilot">Pilot #${uid}</h3>
        <p class="flStats"><strong id="flLevel">Level ${level} · ${verifiedRank(level)}</strong><span id="flXP">${xp} verified XP</span></p>
        <progress class="flProgress" aria-label="Verified XP toward the next level" max="${Math.min(level,49)*100}" value="${xp}"></progress>
        <p class="flMeta">Contract #${flightConfig.cid} · Checkpoint ${cp}</p>
        <div class="flActions">
          ${round?'<button class="flAction" id="flCard">Share card ↗</button>':''}
          <button class="flSoft" id="flRefresh">Check status</button>
          <button class="flLink" id="flShare">Copy profile</button>
          ${readOnly?'':'<button class="flLink" id="flDisconnect">Disconnect</button>'}
        </div>
      </div>
      ${gallery(selected,crew,readOnly)}
      </div>
      <section class="flSection">
        <h4>Game stamps · ${count(mask)} / 3</h4>
        <p>${readOnly||mask===7?trialCount+' signal '+(trialCount===1?'trial':'trials')+' completed.':'Earn 50 XP for each first win. Sync to save your stamps on Psy Staging.'}</p>
        <div class="flStamps">${stamps(mask,nextMask,readOnly)}</div>
        ${!readOnly?activityRail(state,{canPlay:!!pattern,readyToSync:nextMask!==mask||taps.length===6}):''}
        ${!readOnly&&trialNote?'<p>'+trialNote+'</p>':''}
        ${pattern?trialMarkup(pattern):''}
        ${readOnly?'':`<div id="flSubmit" class="flSubmit" hidden>
          <button class="flAction" id="flSync">Sync Passport ${icon}</button>
          <div><strong id="flPreview"></strong><p>Moves will be public. Review the test PSY fee in your wallet.</p>
          </div>
        </div>`}
        ${!readOnly&&!waiting&&(canClaim||pattern||nextMask!==mask)?'<div id="flFees" class="flFees" role="status">Checking test PSY balance…</div>':''}
      </section>
      <section class="flSection">
        <h4>${minted?'Pilot NFT · Collected':!flightConfig.provider&&!state.approval?'Pilot NFT · Claims paused':eligible?'Pilot NFT · Milestones complete':'Pilot NFT'}</h4>
        ${minted?'<p id="flToken"></p>':''}
        ${milestones(state,readOnly)}
        ${!minted?'<p class="flRule">One Pilot NFT per Discord account and per Psy wallet. Sharing on X is optional.</p>':''}
        <a class="flAudit" href="handbook.html#verified-passport" target="_blank" rel="noopener">Season rules · Collection #${flightConfig.nft} ↗</a>
        ${!readOnly?`<div class="flClaim">
          <p>${info}</p>
          ${canClaim?'<button id="flClaim" class="flAction">Claim Pilot NFT</button>':''}
          <div class="flActions">
            ${level>=2?'<a href="#hangar">Equip Explorer paint →</a>':''}

          </div>
        </div>`:''}
      </section>`
    if (minted) find('flToken').textContent='Token ID · '+state.tokenId
    view.querySelector('.flHero').after(line)
    if(pattern&&taps.length===6){
      for(const step of view.querySelectorAll('[data-step]'))step.className='hit'
      for(const btn of view.querySelectorAll('[data-tap]'))btn.setAttribute('data-locked','')
      find('flHint').textContent='Signal saved here. Sync to confirm it on chain.'
    }
    preview()
    lock(false)
    checkFees(state)
  }
  function preview() {
    if (!state||readOnly) return
    const extra=Number(taps.length===6)
    const gain=progress(nextMask,state.trialCount+extra).xp-state.xp
    find('flSubmit').hidden=!!waiting||gain<=0
    find('flPreview').textContent='+'+gain+' XP · '+companions[selected-1]+(state.crew?'':' · Permanent choice')
  }
  function tap(value) {
    if (busy||!pattern||taps.length===6) return
    const correct=value===pattern[taps.length]
    if (correct) taps.push(value)
    else taps=[]
    const n=taps.length
    view.querySelectorAll('[data-step]').forEach((step,i)=>{
      step.className=i<n?'hit':i===n?'next':''
    })
    find('flHint').textContent=n===6?'Signal matched. Sync to save your win.':
      (correct?n+' / 6 · Next is ':'Try again. Start with ')+compass[pattern[n]]
    if (n===6) {
      if(!saveTrial(state,taps))find('flHint').textContent='Signal matched. Sync before leaving this tab.'
      const rail=view.querySelector('.flDays')
      if(rail)rail.outerHTML=activityRail(state,{readyToSync:true})
      for(const btn of view.querySelectorAll('[data-tap]')){
        btn.disabled=true
        btn.setAttribute('data-locked','')
      }
      preview()
      find('flSync').focus({preventScroll:true})
    }
  }
  function share() {
    view.querySelector('.flHero').after(line)
    const url=new URL(location.pathname,location.origin)
    url.hash='pilot/'+state.uid
    const generation=revision
    const fallback=()=>{
      if(generation!==revision) return
      status('Copy this public profile link.')
      const input=document.createElement('input')
      input.readOnly=true
      input.setAttribute('aria-label','Public profile link')
      input.value=url.href
      find('flStatus').append(input)
      input.select()
    }
    if (!navigator.clipboard?.writeText) return fallback()
    Promise.resolve().then(()=>navigator.clipboard.writeText(url.href)).then(()=>{
      if(generation===revision)status('Public profile link copied.')
    },fallback)
  }
  async function run(action) {
    if (busy) return
    const id=++revision
    const report=message=>{ if(id===revision) status(message) }
    const writing=action==='flSync'||action==='flClaim'
    lock(true)
    try {
      if (action==='flConnect') {
        report('Connect your Staging account in Psy Wallet.')
        pilot=await connectFlight()
        if (id!==revision) return
        observeWallet()
      }
      let updated
      if (writing) {
        if (readOnly||!pilot||!state||waiting) throw Error('Check your Passport status first.')
        if (find('flFees')?.classList.contains('low')) {
          find('flFees').after(line)
          line.scrollIntoView({block:'nearest'})
          throw Error('Top up your account, then select Check balance. No transaction was sent.')
        }
        if (action==='flClaim') {
          if ((!flightConfig.provider&&!state.approval)||!state.eligible||state.minted) throw Error('Claim unavailable.')
          view.querySelector('.flClaim').append(line)
          const auth=new AbortController()
          linking=auth
          try {
            updated=await claimFlight(pilot,state,report,{signal:auth.signal,present:opts=>{
              report('Use your own Discord account. This will open a new tab.')
              return discordForm(view.querySelector('.flClaim'),opts)
            }})
          } finally {
            auth.abort()
            if(linking===auth)linking=null
          }
        } else {
          const packed=taps.length===6?packSignal(taps):null
          if (nextMask===state.mask&&packed===null) throw Error('Play a new game or signal trial first.')
          find('flSubmit').after(line)
          report('Reviewing your new stamps…')
          updated=await syncFlight(pilot,state,selected,packed,report)
        }
      } else {
        view.querySelector('.flHero').after(line)
        report('Reading Passport from Psy Staging…')
        updated=await readFlight(readOnly?publicUid:pilot.uid)
      }
      if(id!==revision)return
      if(!readOnly&&updated.eligible&&!updated.minted){
        report('Checking for a confirmed Pilot approval…')
        updated.approval=await recoverApproval(updated).catch(()=>null)
        if(id!==revision)return
      }
      if(updated.uid!==(readOnly?publicUid:pilot.uid)) throw Error('The pilot ID changed. Reconnect your wallet.')
      waiting=readOnly?null:pendingFlight(updated,waiting)
      state=updated
      if(!readOnly && pilot && state.level>=2)unlockExplorer(state.uid)
      draw()
      report(waiting?'Confirmation pending. Check wallet activity before trying again.':
        writing?'Confirmed on Psy Staging at checkpoint '+updated.cp+'.':!updated.round?'No verified progress yet.':'')
      if(waiting?.hash)receipt(waiting.hash)
      if (writing) {
        receipt(updated.hash)
        line.scrollIntoView({block:'nearest'})
      } else if (pattern) (taps.length===6?find('flSync'):view.querySelector('[data-tap]')).focus({preventScroll:true})
    } catch(error) {
      if(id!==revision)return
      if(!state && pilot)stopWallet()
      if(error?.pending&&state){
        waiting={round:state.round,claim:action==='flClaim',deadline:error.deadline,hash:error.hash}
        draw()
      }
      lock(false)
      status(error?.pending?'Confirmation pending. Use Check status to refresh without resending.':
        error?.message||'Unable to load your Passport. Please try again.',true)
      if (action==='flConnect'&&!window.psy?.request) {
        const install=document.createElement('a')
        install.href='https://wallet-stg.psy-protocol.xyz/'
        install.target='_blank'
        install.rel='noopener noreferrer'
        install.textContent='Get Psy Wallet ↗'
        line.append(' ',install)
      }
      if(action==='flClaim'&&!error?.pending&&state&&!state.approval){
        const retry=document.createElement('button')
        retry.type='button'
        retry.id='flRecover'
        retry.className='flLink'
        retry.textContent='Check status'
        line.append(' ',retry)
      }
      if(error?.pending) {
        receipt(error.hash)
        line.scrollIntoView({block:'nearest'})
      }
    }
  }
  root.addEventListener('click',event=>{
    const button=event.target.closest('button')
    if(!button||busy||button.disabled)return
    if (button.id==='flDisconnect') {
      revision++
      stopWallet()
      state=waiting=null
      selected=previewCrew=1
      draw()
      status('Disconnected from this Passport view.')
    } else if(button.id==='flFunds'||button.id==='flRecover')run('flRefresh')
    else if (button.id==='flCard' && state?.round) openShareCard({state})
    else if (button.id==='flShare') share()
    else if (button.dataset.crew && !readOnly && !state?.crew) {
      selected=previewCrew=Number(button.dataset.crew)
      for(const card of view.querySelectorAll('[data-crew]'))card.setAttribute('aria-pressed',String(card===button))
      preview()
    } else if (button.dataset.tap!==undefined)tap(Number(button.dataset.tap))
    else if(['flConnect','flRefresh','flSync','flClaim'].includes(button.id))run(button.id)
  },{signal:controller.signal})
  root.addEventListener('keydown',event=>{
    if (!pattern||event.repeat||event.altKey||event.ctrlKey||event.metaKey||event.target.tagName==='INPUT')return
    const index=compass.findIndex(name=>event.key==='Arrow'+name)
    if(index<0)return
    event.preventDefault()
    tap(index)
  },{signal:controller.signal})
  draw()
  if(readOnly)run('flRefresh')
  return ()=>{
    revision++
    controller.abort()
    stopWallet()
  }
}
