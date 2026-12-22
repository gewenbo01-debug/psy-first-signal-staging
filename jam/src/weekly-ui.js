import {loadWeekly,seasonAchievements} from './weekly.js'

const crew=['psychonaut','ghost','66']
const icons=[
  'M12 3v18M3 12h18M6 6l12 12M18 6 6 18',
  'M17 6a7.6 7.6 0 1 0 1.3 10.8M4.6 12C-6 24 26 9 21 6c-1-.4-4.6.1-6.6 1',
  'M12 3 3 18l9-4 9 4ZM12 17v4',
  'M7 16 12 4l5 12M5 20h14M6 9l-3 4M18 9l3 4',
  'M3 8 9 3l11 6v8l-8 5-9-5ZM3 8l9 6 8-5M12 14v8',
  'M3 7l5 5 4-9 4 9 5-5-2 11H5ZM6 21h12'
]

function trophies(state){
  const awards=seasonAchievements(state)
  if(!awards.length)return ''
  const total=awards.filter(a=>a.earned).length
  return `<div class="wkTrophies">
    <div class="wkTitle"><h4>Season 1 trophies</h4><span>${total} / ${awards.length} earned</span></div>
    <p>On-chain achievements stay with this Passport.</p>
    <ul>${awards.map(({name,goal,earned},i)=>`<li class="${earned?'wkEarned':''}">
      <i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${icons[i]}"/></svg></i>
      <span><strong>${name}</strong>${goal}<em>${earned?'Earned':'Locked'}</em></span>
    </li>`).join('')}</ul>
  </div>`
}
function dates(start){
  const fmt=new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',timeZone:'UTC'})
  const a=Date.parse(start+'T00:00:00Z')
  return fmt.format(a)+' – '+fmt.format(a+6*86400000)+' UTC'
}
function renderResults({start,cp,rows,partial,found,pilotLimit,eventLimit},state,readOnly){
  const item=row=>{
    const current=state?.uid===row.uid
    const name=current&&!readOnly?'You · #'+row.uid:'Pilot #'+row.uid
    return `<li class="${current?'wkCurrent':''}">
      <span class="wkPlace">${row.place}</span><img src="assets/${crew[row.crew-1]}.png" alt="">
      <a class="wkPilot" href="#pilot/${row.uid}">${name}<span>Level ${row.level} · ${row.rank}</span></a>
      <strong>${row.xp} XP</strong>
      ${row.receipt?`<a class="wkReceipt" href="${row.receipt}" target="_blank" rel="noopener noreferrer" aria-label="View the latest receipt for pilot ${row.uid}">Receipt ↗</a>`:''}
    </li>`
  }
  return `<div class="wkRange">${dates(start)} · Checkpoint ${cp}</div>
    ${partial?`<p class="wkAlert">Partial standings · ${rows.length} of ${found} active indexed pilots verified. Results cover up to ${pilotLimit} recent pilots and ${eventLimit} events. Missing records can change the order.</p>`:''}
    ${rows.length?`<ol class="wkRows" aria-label="Weekly verified XP">${rows.map(item).join('')}</ol>`:
    `<p class="wkEmpty">${partial?'Scores could not be verified. Try refreshing.':'No verified wins or trials have been indexed this week yet.'}</p>`}
    <p class="wkFoot">Psy Staging · Ties share a place. New syncs may take time to appear.</p>`
}

// Mounted outside the signing controls. No wallet access, storage or network
// request occurs on mount. The public pilot profile uses the same view.
export function mountWeekly(root,{state=null,readOnly=false}={}){
  const controller=new AbortController()
  const {signal}=controller
  root.innerHTML=`<section aria-label="Weekly leaderboard and season records" class="wkPanel">
    ${trophies(state)}
    <div class="wkBoard">
      <div class="wkTitle"><div><h4>Weekly leaderboard</h4>
        <p>Verified XP gained this week. Resets Monday at 00:00 UTC.</p>
      </div><button type="button" class="wkLoad">Show standings</button></div>
      <div class="wkResults" aria-live="polite"></div>
    </div>
  </section>`
  const control=root.querySelector('.wkLoad')
  const out=root.querySelector('.wkResults')
  let loading=false
  control.addEventListener('click',async()=>{
    if(loading||signal.aborted)return
    loading=true
    control.disabled=true
    control.textContent='Checking…'
    out.textContent='Reading Passport activity from Psy Staging…'
    try{
      const data=await loadWeekly({signal})
      if(signal.aborted)return
      out.innerHTML=renderResults(data,state,readOnly)
      control.textContent='Refresh standings'
    }catch{
      if(signal.aborted)return
      out.textContent='The Staging leaderboard is unavailable. Saved XP is safe.'
      control.textContent='Try again'
    }finally{
      loading=false
      control.disabled=false
    }
  },{signal})
  return ()=>controller.abort()
}
