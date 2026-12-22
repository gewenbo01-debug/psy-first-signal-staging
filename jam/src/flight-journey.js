import {createProfile} from './profile.js'
import {packSignal,signal} from './flight.js'
import {walletAttempt} from './chain.js'
import {FLIGHT_ID,NFT_ID} from './flight-config.js'

// A saved input can only populate the current pilot's current practice round.
// The actual transaction still needs confirmation and contract verification.
const key=uid=>'psy-arcade:stg:flight:s1:signal:'+uid
export function saveTrial(state,taps,profile=createProfile()){
  const {uid,round}=state
  if(!state.canTrial||packSignal(taps)!==packSignal(signal(uid,round)))return false
  return profile.write(key(uid),round+'/'+packSignal(taps))
}
export function savedTrial(state,profile=createProfile()){
  if(!state.canTrial)return false
  return profile.read(key(state.uid))===state.round+'/'+packSignal(signal(state.uid,state.round))
}

export function pendingFlight(state,previous=null){
  if(previous?.claim && !state.minted && previous.deadline && state.cp<=previous.deadline)return previous
  const sync=walletAttempt(FLIGHT_ID,state.uid,'sync_pilot',String(state.round))
  if(sync)return {claim:false,round:state.round,...sync}
  if(!state.minted && state.approval && state.cp<=state.approval.deadline){
    const deadline=state.approval.deadline
    const mint=walletAttempt(NFT_ID,state.uid,'claim_pilot','season1-'+deadline)
    if(mint)return {claim:true,deadline,...mint}
  }
  return null
}

const month=new Intl.DateTimeFormat('en-US',{timeZone:'UTC',day:'numeric',month:'short'})
const shortDate=s=>month.format(new Date(s))
export function activityRail(state,{canPlay=false,readyToSync=false}={}){
  const {days,mask,eligible}=state
  if(state.minted)return ''
  if(!days?.available)return '<p class="flDayNote">Staging dates are unavailable. Check status to verify your visits.</p>'
  const dates=days.days
  let tip
  if(eligible)tip='All play requirements complete.'
  else if(dates.length>=3)tip='Finish the game stamps and Signal trial to reach Level 3.'
  else if(days.todayPlayed)tip='Today counts. Your next date starts '+shortDate(days.nextUTC)+' at 00:00 UTC.'
  else if(readyToSync)tip='Sync your win to record today.'
  else if(canPlay)tip='Complete the Signal trial and sync to record today.'
  else if(mask!==7)tip='Win a new game and sync to record today.'
  else tip='Return when your next Signal trial opens. Sync on a new UTC date to advance.'
  return '<div class="flDays"><ol aria-label="Verified activity dates">'+[0,1,2].map(i=>{
    const done=!!dates[i],now=i===dates.length&&!days.todayPlayed
    return '<li class="'+(done?'flDone':now?'flToday':'')+'"><span>'+(done?'✓ ': '')+'Day '+(i+1)+
      '</span><strong>'+(done?shortDate(dates[i]):now?'Today':'Upcoming')+'</strong></li>'
  }).join('')+'</ol><p>'+tip+'</p></div>'
}

// Start a top-level POST from a deliberate user gesture. No Discord token,
// public wallet ID, verifier or receipt is sent in a URL. No opener access.
export function discordForm(root,{url,login,signal,expiresAt}){
  return new Promise((resolve,reject)=>{
    const form=document.createElement('form')
    form.method='post'
    form.action=url
    form.target='_blank'
    form.rel='noopener'
    form.className='flDiscordForm'
    form.innerHTML='<p>Allow Arcade to read your Discord account ID. This link is permanent for Season 1. No email, messages or posting permissions.</p>'+
      '<input type="hidden" name="login"><button class="flAction" type="submit">Continue to Discord ↗</button>'+
      '<button type="button" class="flLink">Cancel</button>'
    form.elements.namedItem('login').value=login
    const finish=error=>{
      clearTimeout(timer)
      signal.removeEventListener('abort',cancel)
      if(error){form.remove();reject(error)}
      else{setTimeout(()=>form.remove(),0);resolve()}
    }
    const cancel=()=>finish(Error('Linking cancelled. Your progress is saved.'))
    const timer=setTimeout(()=>finish(Error('This link expired. Start again.')),Math.max(0,expiresAt*1000-Date.now()))
    if(signal.aborted)return cancel()
    signal.addEventListener('abort',cancel,{once:true})
    form.addEventListener('submit',e=>{
      if(signal.aborted||expiresAt*1000<=Date.now()){e.preventDefault();return cancel()}
      form.querySelector('button').disabled=true
      finish()
    },{once:true})
    form.querySelector('[type=button]').addEventListener('click',cancel,{once:true})
    root.append(form)
    form.querySelector('button').focus()
  })
}
