import {readSeason} from './season.js'
import {createProfile} from './profile.js'
import {icon} from './game-art.js'

// Patch illustrations are static Arcade artwork. No player-controlled text
// or URL is inserted into this markup.
const emblems={
  Lyra:    '47,12 37,29 52,41 41,63 25,51 37,29',
  Orion:   '19,16 29,38 22,62 54,56 48,35 58,16 40,24 19,16 29,38 39,37 48,35',
  Draco:   '18,60 33,53 25,39 45,34 53,21 41,15 34,25 45,34',
  Cygnus:  '49,13 39,32 23,59 39,32 14,23 39,32 62,45',
  Phoenix: '17,24 25,44 38,58 55,42 60,20 39,34 17,24 39,34 38,58',
  Aquila:  '12,37 31,26 40,13 48,31 66,39 48,31 39,59 31,26',
  Vela:    '18,19 27,39 18,55 42,60 56,47 60,22 40,34 18,19'
}
const labels=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
const patchArt=name=>{
  const points=emblems[name]
  const stars=[...new Set(points.split(' '))].map((coords,i)=>{
    const [x,y]=coords.split(',')
    return '<circle cx="'+x+'" cy="'+y+'" r="'+(i===0?4:2.8)+'"/>'
  }).join('')
  return `<svg class="s1Patch" viewBox="0 0 78 78" aria-hidden="true">
    <circle class="s1Base" cx="39" cy="39" r="37"/>
    <circle class="s1Stitch" cx="39" cy="39" r="32.5"/>
    <polyline points="${points}"/>${stars}</svg>`
}

function missionLink(mission){
  const a=document.createElement('a')
  a.href=mission.href
  a.dataset.game=mission.id
  if(mission.done)a.classList.add('s1Done')
  a.innerHTML=`<span><strong>${mission.title}</strong><span>${mission.goal}</span></span>
    <b>${mission.done?'✓ Complete':'Play →'}</b>`
  a.prepend(icon('daily-'+mission.id,null,mission.art))
  return a
}

function album(s){
  const recent=s.history.slice(0,7)
  return `<details class="s1Album">
    <summary>Season 1 album · ${s.collected} / 7 patches</summary>
    <p>Each day of the week has its own patch. Missed one? Try again on the same day next week.</p>
    <ul>${s.patches.map((p,i)=>`<li class="${p.count?'s1Earned':''}">
      <span>${p.today?'Today':labels[i]}</span>${patchArt(p.name)}<strong>${p.name}</strong>
      <span>${p.count?'× '+p.count:'Locked'}</span></li>`).join('')}</ul>
    <p>${s.seasonTotal} ${s.seasonTotal===1?'mission':'missions'} completed · ${s.completeDays} full ${s.completeDays===1?'day':'days'} · ${s.weekTotal} / 21 missions since Monday</p>
    ${recent.length?`<h4>Recent activity</h4><ol>${recent.map(row=>
      `<li><time datetime="${row.date}">${row.date}</time><span>${row.patch?row.patch+' patch':row.done+' / 3 missions'}</span></li>`
    ).join('')}</ol>`:''}
    <p>Practice records stay in this browser. Clearing site data erases them.</p>
  </details>`
}

// The profile page owns the placeholder and calls cleanup on route changes.
// Local missions must never appear in another pilot's public profile.
export function mountSeason(root,{readOnly=false}={}){
  if(readOnly){
    root.replaceChildren()
    root.hidden=true
    return ()=>{}
  }
  root.hidden=false
  const profile=createProfile()
  const controller=new AbortController()
  const options={signal:controller.signal}
  let timer
  function draw(){
    const open=root.querySelector('.s1Album')?.open
    const focused=root.contains(document.activeElement)?document.activeElement:null
    const now=Date.now()
    const s=readSeason(profile,now)
    const done=s.count===3
    root.innerHTML=`<section class="s1Daily" aria-label="Daily practice missions">
      <div class="s1Head">
        <div>
          <small>Season 1 · Practice</small>
          <h3>Daily missions</h3>
          <p>${done?'You earned the '+s.patch+' patch!':'Finish all three to earn the '+s.patch+' patch.'}</p>
        </div>
        <div class="s1Badge${done?' s1Earned':''}">${patchArt(s.patch)}<b>${s.count} / 3</b></div>
      </div>
      <div class="s1Cards"></div>
      <div class="s1Foot">
        <p>${s.saved?'Local patches':'Storage unavailable · This tab only'} · No verified XP · <span>New missions at 00:00 UTC</span></p>
        ${album(s)}
      </div>
    </section>`
    const cards=root.querySelector('.s1Cards')
    cards.append(...s.missions.map(missionLink))
    const details=root.querySelector('.s1Album')
    details.open=!!open
    if(focused){
      const target=[...cards.children].find(a=>a.dataset.game===focused.dataset.game)
      const control=target??details.querySelector('summary')
      control.focus({preventScroll:true})
    }
    clearTimeout(timer)
    timer=setTimeout(draw,86400000-(now%86400000)+50)
  }
  draw()
  window.addEventListener('storage',event=>{
    if(!event.key||event.key.startsWith('psy-arcade:season:'))draw()
  },options)
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden)draw()
  },options)
  return ()=>{
    controller.abort()
    clearTimeout(timer)
  }
}
