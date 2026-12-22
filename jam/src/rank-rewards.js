// Rank rewards only consume snapshots returned by the pinned Staging reader.
// Squad links are unsigned practice rosters. They never enter sync or claim.
import {createProfile} from './profile.js'
import {MISSIONS, progress, verifiedRank} from './flight.js'
import {flightConfig, readFlight} from './flight-chain.js'

const tiers = [
  [1,'Choose a companion'],
  [2,'Explorer paint'],
  [3,'Pilot NFT progress target'],
  [5,'Winged companion frame'],
  [10,'Comet starship'],
  [20,'Create a squad'],
  [50,'Season 1 Architect title']
]
const validPilot = id => Number.isSafeInteger(id) && id>0 && id<2**21
const rosterKey = uid => 'psy-arcade:stg:flight:s1:squad:'+uid

export function rankRewards(state) {
  if (!validPilot(state?.uid) || state.cid!==flightConfig.cid || !flightConfig.cid ||
      state.season!==1 || !Number.isSafeInteger(state.cp) || state.cp<1 ||
      !Number.isInteger(state.mask) || state.mask<0 || state.mask>7 ||
      !Number.isInteger(state.trialCount) || state.trialCount<0 || state.trialCount>95 ||
      (state.trialCount && state.mask!==7) ||
      !(state.mask ? [1,2,3].includes(state.crew) : state.crew===0)) return null
  const {level,xp,rank} = progress(state.mask,state.trialCount)
  if (level!==state.level || xp!==state.xp || !rank) return null
  const next = tiers.find(([target])=>target>level)
  return {
    level,rank,winged:level>=5,comet:level>=10,squads:level>=20,
    title:level===50?'Season 1 Architect':null,
    next:next?{level:next[0],reward:next[1],remaining:(next[0]-1)*100-xp}:null
  }
}

// Retain the tab's connection unlock while navigating to the Hangar.
// Never derive ship ownership from practice XP, a link, or saved preferences.
export function applyCaptain(state,readOnly,profile) {
  if (readOnly===true) return
  profile.setCaptain(readOnly===false && rankRewards(state)?.comet ? state.uid : null)
}

export function parseSquad(hash) {
  if (typeof hash!=='string' || hash.length>48) return null
  const match = /^#squad\/1\/([1-9]\d{0,6})\/([0-9a-f]{12})((?:\/[1-9]\d{0,6}){0,2})$/.exec(hash)
  if (!match) return null
  const owner = Number(match[1])
  const members = [owner,...match[3].split('/').slice(1).map(Number)]
  if (!members.every(validPilot) || new Set(members).size!==members.length) return null
  return {hash,owner,nonce:match[2],members}
}

export function newSquad(state) {
  if (!rankRewards(state)?.squads) throw Error('A verified Level 20 pilot is required.')
  const nonce = Array.from(crypto.getRandomValues(new Uint8Array(6)),b=>b.toString(16).padStart(2,'0')).join('')
  return parseSquad('#squad/1/'+state.uid+'/'+nonce)
}

function savedSquad(profile,uid) {
  const data = parseSquad(profile.read(rosterKey(uid)))
  return data?.members.includes(uid) ? data : null
}

// Checking the owner's rank only verifies that a pilot qualifies to lead.
// No signature is attached to a link or any participant's name.
export async function joinSquad(hash,state,lookup=readFlight) {
  const data = parseSquad(hash)
  if (!data || !rankRewards(state)) throw Error('Connect a registered pilot and check the invitation.')
  const member = data.members.includes(state.uid)
  if (!member && data.members.length===3) throw Error('This squad is full.')
  const owner = data.owner===state.uid ? state : await lookup(data.owner)
  if (owner?.uid!==data.owner || !rankRewards(owner)?.squads) throw Error('The lead pilot needs verified Level 20.')
  return member ? data : parseSquad(data.hash+'/'+state.uid)
}

function squadMarkup(roster,incoming,canCreate) {
  const match = roster?.hash===incoming?.hash
  if (!roster && !incoming && !canCreate) return ''
  let html=''
  if (incoming && !match) {
    html += '<div class="rrInvite"><strong>Squad invitation · Pilot #'+incoming.owner+'</strong>'+
      '<p>Check the lead pilot’s rank and save this roster on your device.'+
      (roster?' Saving replaces your current squad.':'')+'</p>'+
      '<button class="flSoft" type="button" data-squad="join">Check and save roster</button></div>'
  }
  if (roster) {
    const mission = MISSIONS[parseInt(roster.nonce.slice(0,6),16)%MISSIONS.length]
    html += '<h4>Squad '+roster.nonce.slice(0,6).toUpperCase()+' · '+roster.members.length+' / 3</h4>'+
      '<div class="rrMembers">'+roster.members.map((uid,i)=>'<a href="#pilot/'+uid+'">'+(i===0?'Lead':'Pilot')+' #'+uid+' ↗</a>').join('')+'</div>'+
      '<p>Share the latest roster after each join. Each pilot can play the same mission and compare results.</p>'+
      '<div class="flActions"><button class="flSoft" type="button" data-squad="copy">Copy '+(roster.members.length<3?'invite':'roster')+'</button>'+
      '<a href="#community-'+mission.cid+'">Play '+mission.title+' →</a>'+
      '<button class="flLink" type="button" data-squad="leave">Leave squad</button></div>'
  } else if (canCreate && !incoming) {
    html += '<button class="flSoft" type="button" data-squad="create">Create a squad</button>'
  }
  return '<div class="rrSquad">'+html+'<p class="rrDisclaimer">Unsigned practice links contain up to three pilot IDs. No shared XP or NFT credit.</p></div>'
}

function watchCaptain(profile,rank,readOnly) {
  if (!rank?.comet || readOnly!==false) return
  const wallet=window.psy
  if (!wallet?.on || !wallet.removeListener) return
  // Clearing a connected bonus later in the Hangar should not require
  // remounting Passport. Keep one listener set for this document.
  const remove=()=>{
    for (const event of ['accountsChanged','chainChanged','disconnect']) wallet.removeListener(event,reset)
    stopWatching=null
  }
  const reset=()=>{profile.setCaptain(null);remove()}
  for (const event of ['accountsChanged','chainChanged','disconnect']) wallet.on(event,reset)
  stopWatching=remove
}
let stopWatching=null

function rankMarkup(rank) {
  const next=rank?.next
  const caption=!rank?'Explore all seven ranks':next?next.reward+' in '+next.remaining.toLocaleString('en-US')+' XP':'All seven ranks earned'
  const tier=rank?.level??0
  return '<details class="rrRanks"><summary><strong>Ranks and evolution</strong><span>'+caption+'</span></summary>'+
    '<ol>'+tiers.map(([level,reward])=>{
      const earned=tier>=level
      const attr=earned?' data-earned':next?.level===level?' data-next':''
      return '<li'+attr+'><b>'+(earned?'✓':'')+'<span>Lv. '+level+'</span></b>'+
        '<strong>'+verifiedRank(level)+'</strong><span>'+reward+'</span>'+
        '<small>'+((level-1)*100).toLocaleString('en-US')+' XP</small></li>'
    }).join('')+'</ol>'+
    '<p>Each 100 verified XP adds one level. NFT claims also require three UTC dates and verification.</p></details>'
}

export function mountRankRewards(root,{state,readOnly=true}={}) {
  const profile=createProfile()
  const rank=rankRewards(state)
  if (!readOnly) stopWatching?.()
  applyCaptain(state,readOnly,profile)
  watchCaptain(profile,rank,readOnly)
  const invitePage=!readOnly && location.hash.startsWith('#squad/')
  let incoming=invitePage?parseSquad(location.hash):null
  const connected=!readOnly && !!rank
  let roster=connected?savedSquad(profile,state.uid):null
  if (roster && roster.owner===state.uid && !rank.squads) roster=null
  // A link to a smaller, earlier copy of the same roster cannot silently
  // replace a newer one. Joining or replacing a roster always takes a click.
  if (roster && incoming && (roster.hash===incoming.hash || roster.hash.startsWith(incoming.hash+'/'))) incoming=null
  const controller=new AbortController()
  const active=()=>!controller.signal.aborted && root.isConnected
  root.classList.add('rrRoot')
  const body=(rank?.title?'<p class="rrTitle">✦ '+rank.title+'</p>':'')+rankMarkup(rank)+
    (connected && rank.comet?'<a class="rrComet" href="#hangar">Equip Comet in the Hangar →</a>':'')
  const team='<div class="rrTeam"></div><p class="rrNotice" role="status"></p>'
  root.innerHTML=invitePage?team+body:body+team
  const slot=root.querySelector('.rrTeam')
  const notice=root.querySelector('.rrNotice')
  const announce=msg=>{if(active()) notice.textContent=msg}
  const redraw=()=>{slot.innerHTML=connected?squadMarkup(roster,incoming,rank.squads):''}
  redraw()
  if (invitePage && !parseSquad(location.hash)) announce('Invalid squad link. Ask for a fresh invite.')
  else if (incoming && !connected) announce('Squad invitation · Pilot #'+incoming.owner+'. Connect to check eligibility.')
  function save(item) {
    const persistent = profile.write(rosterKey(state.uid),item?.hash??'')
    roster=item
    incoming=null
    if (invitePage) {
      try { history.replaceState(null,'',location.pathname+location.search+'#passport') } catch {}
    }
    redraw()
    announce((item?'Squad saved.':'Squad removed.')+(persistent?'':' Storage unavailable. Changes last for this tab.'))
  }
  let pending=false
  slot.addEventListener('click',async event=>{
    const button=event.target.closest('button[data-squad]')
    if (!button || pending || !connected || button.disabled) return
    pending=true
    button.disabled=true
    try {
      const action=button.dataset.squad
      if (action==='create') save(newSquad(state))
      if (action==='join') {
        announce('Checking the lead pilot on Psy Staging…')
        const joined=await joinSquad(incoming.hash,state)
        if (active()) save(joined)
      }
      if (action==='leave') save(null)
      if (action==='copy') {
        const url=new URL(location.pathname,location.origin)
        url.hash=roster.hash
        try {
          await navigator.clipboard.writeText(url.href)
          announce('Squad link copied. Share the latest link with your crew.')
        } catch {
          if (!active()) return
          announce('Copy your squad link.')
          const input=document.createElement('input')
          input.readOnly=true
          input.setAttribute('aria-label','Squad invite link')
          input.value=url.href
          notice.append(input)
          input.select()
        }
      }
    } catch(error) {
      announce(error.message || 'Could not check the squad. Try again.')
    } finally {
      pending=false
      if (active() && !button.closest('[aria-busy="true"]')) button.disabled=false
    }
  },{signal:controller.signal})
  return ()=>controller.abort()
}
