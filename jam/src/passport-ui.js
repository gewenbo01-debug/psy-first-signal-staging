import {mountSeason} from './season-ui.js'
import {mountRankRewards} from './rank-rewards.js'
import {mountWeekly} from './weekly-ui.js'
import {mountFlight} from './flight-ui.js'
import {seriesHistory} from './series.js'
import {readPassport} from './passport.js'

// All artwork and links below are authored by Arcade. Release names and
// local progress are inserted as text, never parsed as markup.
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#arrow"/></svg>'
const nightSky = `
<svg class="ppSky" viewBox="0 0 320 200" aria-hidden="true">
  <defs>
    <radialGradient id="ppSun" cx=".69" cy=".05" r=".95">
      <stop stop-color="#defcff"/><stop offset=".21" stop-color="#66d5ff"/>
      <stop offset=".6" stop-color="#3371ed"/><stop offset="1" stop-color="#1e329d"/>
    </radialGradient>
    <linearGradient id="ppRing"><stop stop-color="#81fff5"/><stop offset=".63" stop-color="#c7ebff"/><stop offset="1" stop-color="#af98ff"/></linearGradient>
    <path id="ppStar" d="M0 -10 Q1 -1 9 0 Q1 1 0 10 Q-1 1 -9 0 Q-1 -1 0 -10"/>
  </defs>
  <g fill="#c7e3ff" stroke="none">
    <circle cx="61" cy="22" r="1.4"/><circle cx="87" cy="133" r="1.8"/>
    <circle cx="140" cy="49" r="1.4"/><circle cx="273" cy="127" r="1.6"/>
    <circle cx="255" cy="18" r="2"/><circle cx="105" cy="182" r="1.8"/>
    <circle cx="159" cy="12" r="1.1"/><circle cx="39" cy="70" r="1.4"/>
  </g>
  <g transform="translate(200 89) rotate(-21)">
    <ellipse rx="121" ry="34" stroke="#b1ecff" opacity=".45" stroke-width="1"/>
    <ellipse rx="100" ry="23" stroke="url(#ppRing)" stroke-width="5"/>
    <circle r="65" fill="url(#ppSun)" stroke="none"/>
    <path d="M-64-9 Q0 14 64-9M-63-16 Q0 2 63-16M-62-21 Q0-4 62-21" opacity=".22" stroke="#ddfbff" stroke-width="3"/>
    <path d="M-100 0A100 23 0 0 0 100 0" stroke="url(#ppRing)" stroke-width="5"/>
    <path d="M-121 0A121 34 0 0 0 121 0" stroke="#b1ecff" opacity=".65" stroke-width="1"/>
    <circle cx="73" cy="15" r="4.5" stroke="none" fill="#fff4b7"/>
  </g>
  <g fill="#ffe698" stroke="none"><use href="#ppStar" x="97" y="49"/><use href="#ppStar" x="256" y="158"/></g>
  <path d="M-31 176 Q35 175 98 119 T204 39" stroke="#a7d6ff" opacity=".72" stroke-dasharray="3 6"/>
  <g transform="translate(83 130) rotate(49)" stroke="none">
    <path fill="#a9fff6" d="M-5 14 0 49 5 14Z"/><path fill="#ffec8d" d="M-3 14 0 34 3 14Z"/>
    <path fill="#addcff" d="M0-32 27 16 9 13 0 21-9 13-27 16Z"/>
    <path fill="#fff" d="M0-32 25 11 8 5 0 18-8 5-25 11Z"/>
    <path fill="#39caef" d="M0-28 7 5 0 18-7 5Z"/><path fill="#143477" d="M0-16 4 1 0 5-4 1Z"/>
  </g>
</svg>`

const stamps = [
  ['pilot','Pilot','Finish your first game.','#games',
    '<path d="M18 3 33 28 21 24 18 31 15 24 3 28Z" fill="currentColor"/><path d="M18 12v8" stroke="white"/>'],
  ['challenger','Challenger','Win a challenge.','#community',
    '<path d="M10 6h16v8c0 12-16 12-16 0ZM18 23v6m-6 2h12M10 9H4q0 9 7 9m15-9h6q0 9-7 9"/><path d="m18 10 1.2 3.1 3.3.2-2.6 2 1 3.1-2.9-1.8-2.9 1.8 1-3.1-2.6-2 3.3-.2Z" fill="currentColor" stroke="none"/>'],
  ['regular','Regular','Finish the daily puzzle 3 days in a row for Orbit paint.','#daily',
    '<path d="M12 4v7m12-7v7M5 14h26"/><rect x="5" y="7" width="26" height="24" rx="4"/><path d="m13 22 3 3 7-7"/>'],
  ['creator','Creator','Publish a game.','#community',
    '<path d="m5 11 13-7 13 7v14l-13 7-13-7Zm0 0 13 7 13-7M18 18v14m-6-25 13 7v5"/>'],
  ['remixed','Remixed','Have another pilot remix your game.','#community',
    '<path d="M4 10h5c8 0 9 16 17 16h6m-5-5 5 5-5 5M4 26h5q3 0 6-4M21 14q2-4 5-4h6m-5-5 5 5-5 5"/>']
]

function badge([id,name,description,href,icon], earned) {
  const link=document.createElement('a')
  link.href=href
  link.dataset.badge=id
  link.className=earned?'ppStamp earned':'ppStamp'
  link.innerHTML=`<span class="ppMark">
    <svg viewBox="0 0 36 36" aria-hidden="true">${icon}</svg>
    <svg class="ppSeal" viewBox="0 0 18 18" aria-hidden="true">${earned?
      '<path d="m4 9 3 3 7-7"/>':'<rect x="4.5" y="8" width="9" height="7" rx="1.5"/><path d="M6 8V6a3 3 0 0 1 6 0v2"/>'}</svg>
    </span><span><strong>${name}</strong><span></span></span>`
  const hint=earned||description
  link.querySelector('strong + span').textContent=hint
  link.setAttribute('aria-label',name+' · '+(earned?'Earned':'Locked')+'. '+hint)
  return link
}

function connectPanels(root,publicUid=null) {
  const top=root.querySelector('#flightPanel')
  const sections=[['seasonMissions',mountSeason],['rankRewards',mountRankRewards],['weeklyStandings',mountWeekly]]
  if(location.hash.startsWith('#squad/'))sections.unshift(...sections.splice(1,1))
  const panels=sections.map(([id,mount])=>({el:Object.assign(document.createElement('section'),{id}),mount}))
  top.after(...panels.map(p=>p.el))
  const disconnect=mountFlight(top,publicUid,context=>{
    for(const panel of panels) {
      panel.close?.()
      panel.el.replaceChildren()
      panel.el.hidden=false
      panel.close=panel.mount(panel.el,context)
    }
  })
  return ()=>{ disconnect(); for(const panel of panels)panel.close?.() }
}

export function mountPassport({root,profile,catalog,publicUid=null}) {
  if(publicUid!==null){
    root.setAttribute('aria-labelledby','passportTitle')
    root.innerHTML='<div class="ppPage"><div class="ppHeading"><h2 id="passportTitle">Pilot profile</h2><a href="#passport">My Passport →</a></div><section id="flightPanel"></section></div>'
    return connectPanels(root,publicUid)
  }
  const s=readPassport(Date.now(),profile)
  const mint=profile.available('mint',catalog)
  const count=stamps.filter(([key])=>s.badges[key]).length
  root.setAttribute('aria-labelledby','passportTitle')
  root.innerHTML=`
    <div class="ppPage">
      <div class="ppHeading">
        <h2 id="passportTitle">Psy Passport</h2>
        <a href="#games">All games ${arrow}</a>
      </div>
      <section id="flightPanel"></section>
      <h3 class="ppPractice">Practice <span>Saved in this browser · No NFT credit</span></h3>
      <div class="ppTicket">
        <div class="ppFlight">
          ${nightSky}
          <div class="ppLevel">
            <small id="ppXP"></small>
            <strong id="ppLevel"></strong>
            <progress id="ppProgress" aria-label="Level progress"></progress>
            <p id="ppNext"></p>
          </div>
          <dl>
            <div><dt>Games finished</dt><dd id="ppGames"></dd></div>
            <div><dt>Challenge wins</dt><dd id="ppWins"></dd></div>
            <div><dt>Day streak</dt><dd id="ppStreak"></dd></div>
          </dl>
        </div>
        <aside class="ppStub">
          <small id="ppDay"></small>
          <h3>Daily challenge</h3>
          <p id="ppDailyText"></p>
          <a id="ppDaily" href="#daily"><span></span>${arrow}</a>
        </aside>
      </div>
      <div class="ppBadgeTitle"><h3>Badges</h3><small id="ppBadgeCount"></small></div>
      <div id="ppBadges"></div>
      <section id="ppMatches" hidden><h3>Star Circuit results</h3><p></p><div></div></section>
      <div id="ppReleases" hidden><h3>My releases</h3></div>
      <div class="ppBottom">
        <a href="#hangar" id="ppPaint"></a>
        <details>
          <summary>How to earn practice XP</summary>
          <p>Finish a new game for 10 XP. Win a new challenge for 20 XP. Complete the daily puzzle for 15 XP once per UTC day.</p>
          <p>Publish a game for 50 XP. Earn 25 XP when Arcade finds a remix of your game by another pilot.</p>
        </details>
      </div>
      <p id="ppStorage"></p>
    </div>`
  const el=id=>root.querySelector('#'+id)
  const put=(id,value)=>{el(id).textContent=value}
  put('ppXP',s.xp+' XP earned')
  put('ppLevel','Level '+s.level)
  el('ppProgress').max=s.nextLevelXP
  el('ppProgress').value=s.levelXP
  put('ppNext',(s.nextLevelXP-s.levelXP)+' XP to level '+(s.level+1))
  put('ppGames',s.games)
  put('ppWins',s.wins)
  put('ppStreak',s.streak)
  put('ppDay',s.today?'Completed today':'+15 XP today')
  put('ppDailyText',s.today?
    'Best score today · '+s.todayBest+' points. A new puzzle arrives at 00:00 UTC.':
    s.streak?'Finish today’s puzzle to keep your streak. New puzzle at 00:00 UTC.':
    'Trace a path through the stars. Finish today’s puzzle to start a streak.')
  el('ppDaily').querySelector('span').textContent=s.today?'Play again':'Play puzzle'
  put('ppBadgeCount',count+' / '+stamps.length+' earned')
  const tally=(n,singular,plural)=>n+' '+(n===1?singular:plural)
  const {items,summary}=seriesHistory(profile)
  if(items.length){
    const area=el('ppMatches')
    area.hidden=false
    area.querySelector('p').textContent='Recent challenges · '+tally(summary.win,'win','wins')+' · '+
      tally(summary.loss,'loss','losses')+' · '+tally(summary.tie,'tie','ties')
    for(const item of items.slice(0,3)){
      const a=document.createElement('a')
      a.href=item.hash
      const score=item.mode==='match'?'Best of three · '+item.wins+'–'+item.losses:'Single board · '+item.points+'–'+item.otherPoints
      a.textContent=({tie:'Tied',win:'Won',loss:'Lost'})[item.outcome]+' · '+score+' ↗'
      area.querySelector('div').append(a)
    }
  }
  const achievement={
    pilot:tally(s.games,'game','games')+' finished',
    challenger:tally(s.wins,'challenge win','challenge wins'),
    regular:'Best streak · '+tally(s.bestStreak,'day','days'),
    creator:tally(s.releases.length,'game','games')+' published',
    remixed:tally(s.remixes,'remix','remixes')+' by other pilots'
  }
  el('ppBadges').append(...stamps.map(stamp=>badge(stamp,s.badges[stamp[0]]&&achievement[stamp[0]])))
  for(const {cid,title} of s.releases.slice(0,3)){
    if(!Number.isSafeInteger(cid)||cid<1)continue
    const link=document.createElement('a')
    link.href='#community-'+cid
    const name=document.createElement('bdi')
    name.textContent=title
    link.append(name,' · #'+cid+' ↗')
    el('ppReleases').hidden=false
    el('ppReleases').append(link)
  }
  put('ppPaint',s.badges.regular?'Orbit paint unlocked · Visit Hangar →':mint?
    'Mint paint unlocked · Visit Hangar →':'Mint paint · '+s.games+' / 3 games · Visit Hangar →')
  put('ppStorage',s.saved?'Progress is saved in this browser.':'Storage unavailable. Progress lasts only in this tab.')
  return connectPanels(root)
}
