import {openShareCard} from './share-card.js'
import {saveSeries,receiveSeries} from './series.js'
import {board,score,options,dailySeed,makeMatch,readMatch,matchResult} from './circuit.js'
import {recordDaily,recordChallenge,readPassport} from './passport.js'
import {dayKey} from './rush.js'

const point=i=>[(i%4)*100+50,Math.floor(i/4)*100+50]
const arrow='<svg aria-hidden="true"><use href="#arrow"/></svg>'
const scoreLine=r=>r.wins+'–'+r.losses+(r.ties?' · '+r.ties+' tied':'')
const nonce=()=>crypto.getRandomValues(new Uint32Array(1))[0]
const view=()=>{
  const stars=Array.from({length:94},(_,i)=>'<circle cx="'+(i*3871%1366)+'" cy="'+(i*i*53%733)+'" r="'+(i%9===0?1.9:.95)+'" opacity="'+(.3+i%7*.1)+'"/>').join('')
  return `<svg class="scSky" viewBox="0 0 1366 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="scHaze" x2="0" y2="1"><stop stop-color="#3435a1"/><stop offset="1" stop-color="#1a2360"/></linearGradient>
      <linearGradient id="scMoon" x1=".25" y1="0" x2=".55" y2=".9"><stop stop-color="#ffedb1"/><stop offset=".48" stop-color="#ffafa2"/><stop offset="1" stop-color="#cb73d9"/></linearGradient>
      <path id="scFlare" d="M0 -13Q1 -1 11 0Q1 1 0 13Q-1 1-11 0Q-1-1 0-13"/>
    </defs>
    <g fill="#fff">${stars}</g>
    <g fill="#ffe5ad"><use href="#scFlare" x="360" y="96"/><use href="#scFlare" x="100" y="488"/><use href="#scFlare" x="1201" y="134"/></g>
    <g transform="translate(235 707) rotate(-16)">
      <ellipse rx="199" ry="34" stroke="#e7c8ff" stroke-width="1" opacity=".42"/>
      <circle r="100" fill="url(#scMoon)"/>
      <path d="M-153 0a153 22 0 0 0 306 0" stroke="#ffdcde" stroke-width="7"/>
      <path d="M-199 0a199 34 0 0 0 398 0" stroke="#f6efff" stroke-width="2"/>
      <circle cx="168" cy="18" r="7" fill="#ffe8a5"/>
    </g>
    <path fill="url(#scHaze)" d="M0 648 97 681 202 745 395 677 519 711 647 683 796 727 911 699 1039 733 1241 618 1366 641V800H0Z"/>
    <path fill="#1a286c" d="M0 678 97 699l78 36 61 3 207 25 264-46 59 15 160-33 84 44 162-48 57-36 65 4 72-77v214H0Z"/>
    <path fill="#0c1b51" d="M0 711 119 744 233 756 352 782 445 768 570 744 744 770 834 736 934 769 1118 738 1232 697 1366 674V800H0Z"/>
  </svg>`
}

// One bounded, tab-local draft per active board. Recheck the seed, sequence
// and legal path before restoring. No draft can supply an opponent or score.
function restore(key,link,fixedSeed,count) {
  try {
    const data=JSON.parse(sessionStorage.getItem(key))
    if(!data||data.link!==link||fixedSeed!=null&&fixedSeed!==data.seed||
      !Array.isArray(data.runs)||data.runs.length>=count)return null
    for(const [i,path] of [...data.runs,data.moves].entries()){
      if(!Array.isArray(path)||i<data.runs.length&&path.length!==5)return null
      score(board(data.seed,i),path)
    }
    if(data.moves.length<5)return data
  }catch{}
  return null
}

export function mountCircuit({root,link,profile,tone,game}) {
  const invite=readMatch(link)
  if(!invite&&!['#match','#daily','#tiebreaker'].includes(link)){
    root.innerHTML='<div class="scInvalid"><h2>Incomplete challenge</h2><p>This replay is missing a move or has changed. Ask for a fresh link.</p><a href="#match">Start a new match →</a><a href="#games">All games</a></div>'
    return
  }
  const mode=invite?.mode??(link==='#match'?'match':'tiebreaker')
  const count=mode==='match'?3:1
  const today=dayKey()
  const daily=link==='#daily'||count===1&&invite?.seed===dailySeed(today)
  const fixed=invite?.seed??(daily?dailySeed(today):null)
  const key='psy-arcade:circuit:draft:'+ (daily?'daily':mode)
  const draft=restore(key,link,fixed,count)
  let seed=draft?.seed??fixed??nonce(),runs=draft?.runs??[],moves=draft?.moves??[]
  let round=runs.length,grid=board(seed,round),sharing='',generation=0
  const events=new AbortController()
  const listen=(el,type,fn)=>el.addEventListener(type,fn,{signal:events.signal})
  const rival=()=>invite?score(grid,invite.runs[round]):null
  const label=daily?'Daily puzzle':count===3?'Best of three':'Tiebreaker'
  let stats=readPassport()
  const date=new Date(today+'T00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'})
  root.innerHTML=view()+`
    <section class="scGame">
      <div class="scText">
        <div class="scTop"><small>${label} · ${daily?date+' UTC':invite?'Friend challenge':'New challenge'}</small><a href="#games">All games ↗</a></div>
        <h2>Star Circuit</h2>
        <p id="scBrief">Tap a glowing neighbor to collect its points. Make five moves without crossing your path.</p>
        <div class="scStats" aria-live="polite" aria-atomic="true">
          <span id="scScore">Score <strong></strong></span><span id="scGoal"><span>Goal</span> <strong></strong></span><span>Moves left <strong id="scLeft"></strong></span>
        </div>
        <p id="scTip"></p>
        <div id="scRounds" aria-label="Board scores" ${count===1?'hidden':''}></div>
        <div id="scPrevious" hidden></div>
      </div>
      <div class="scField">
        <div class="scFieldTop"><span id="scRound"></span><button type="button" id="scUndo">↶ Undo</button></div>
        <div id="circuitBoard" role="group" aria-label="Four by four star map">
          <svg aria-hidden="true" viewBox="0 0 400 400" class="scPaths">
            <path stroke="#adc8ff" opacity=".37" stroke-dasharray="2 8" d="M50 50H350M50 150H350M50 250H350M50 350H350M50 50V350M150 50V350M250 50V350M350 50V350"/>
            <polyline id="scLine" stroke="#75ffe0" stroke-width="5"/>
          </svg>
        </div>
        <div id="scLegend"><span>Current</span><span>Next move</span><span>Collected</span></div>
      </div>
      <div id="scFinish" hidden>
        <div id="circuitResult" role="status"></div>
        <div id="scActions">
          <button id="circuitNext">Next board ${arrow}</button>
          <button id="circuitShare">Challenge a friend</button>
          <button id="scRetry">Play again</button>
          <a id="scTie" href="#tiebreaker">Play tiebreaker ${arrow}</a>
        </div>
        <div id="scLink" hidden>
          <label for="scURL" id="scNote"></label>
          <div><input readonly id="scURL" aria-label="Challenge URL"><button id="scCopy">Copy</button><button id="scNative" hidden>Share</button></div>
        </div>
        <div id="scExtras"><button id="scCard" type="button">Share card ↗</button><a href="#passport">Psy Passport ↗</a><a href="#match" id="scOther">Best of three ↗</a></div>
      </div>
    </section>`
  const $=id=>root.querySelector('#'+id)
  const nodes=Array.from({length:16},(_,id)=>{
    const button=document.createElement('button')
    button.type='button'
    button.dataset.cell=id
    $('circuitBoard').append(button)
    listen(button,'click',()=>choose(id))
    return button
  })
  const local=receiveSeries(profile,invite)
  if(local?.outcome==='win')recordChallenge({gameId:game.id,hash:link,points:local.wins,rival:local.losses})
  const previous=local??(invite?.prior?matchResult(seed,invite.runs,invite.prior):null)
  const previousTie=previous?.outcome==='tie'
  function paint() {
    const total=score(grid,moves),target=rival()
    const path=[grid.start,...moves],current=path.at(-1)
    const avail=options(grid,moves)
    $('scScore').querySelector('strong').textContent=total
    $('scGoal').firstElementChild.textContent=target==null?'Target':'Rival'
    $('scGoal').lastElementChild.textContent=target??grid.par
    $('scLeft').textContent=5-moves.length
    $('scLine').setAttribute('points',path.map(i=>point(i).join(',')).join(' '))
    $('scUndo').disabled=moves.length===0||moves.length===5
    $('scRound').textContent=count===3?'Board '+(round+1)+' of 3':daily?'Today’s sky':'Deciding board'
    $('scTip').textContent=invite?(target===grid.max?'Match a perfect '+target+' points.':'Beat '+target+' points on this board.'):
      daily?(stats.today?'Your best today · '+stats.todayBest+' points':'A new sky every day at 00:00 UTC.') :
      (count===3?'Play all three boards and send your scores. Most boards won takes the match.':'Set a score and send the same board to your friend.')
    if(previous&&!round&&!moves.length){
      $('scPrevious').hidden=false
      const who=local?'':'Sender '
      const heading=local?({win:'You won',tie:'You tied',loss:'You lost'}[local.outcome]+' · '):'Last result · '
      $('scPrevious').textContent=heading+who+(count===3?scoreLine(previous):previous.points+' vs '+previous.otherPoints)
      if(previousTie){
        const a=document.createElement('a')
        a.href='#tiebreaker';a.textContent='Play tiebreaker →'
        $('scPrevious').append(a)
      }
    }else $('scPrevious').hidden=true
    if(count===3){
      $('scRounds').replaceChildren(...[0,1,2].map(i=>{
        const span=document.createElement('span')
        const value=runs[i]?score(board(seed,i),runs[i]):null
        const other=invite?score(board(seed,i),invite.runs[i]):null
        span.textContent=(i+1)+' · '+(value??'—')+(other===null?'':' vs '+other)
        span.className=value!==null&&other!==null?(value>other?'won':value<other?'lost':'even'):i===round?'active':''
        return span
      }))
    }
    for(const [i,button] of nodes.entries()){
      const state=current===i?'current':path.includes(i)?'taken':avail.includes(i)?'open':'far'
      button.disabled=state!=='open'
      button.dataset.state=state
      button.textContent=grid.cells[i]
      button.setAttribute('aria-label','Row '+(1+(i>>2))+', column '+(1+i%4)+', '+grid.cells[i]+' points, '+state)
    }
  }
  function save() {
    try{sessionStorage.setItem(key,JSON.stringify({link,seed,runs,moves}))}catch{}
  }
  function reset(fresh=false){
    generation++
    if(fresh)seed=nonce()
    round=0;runs=[];moves=[]
    grid=board(seed)
    root.dataset.phase='playing'
    $('scFinish').hidden=true
    $('scLink').hidden=true
    $('scURL').value=''
    sharing=''
    paint()
    root.scrollTop=0
    root.focus({preventScroll:true})
  }
  function complete() {
    const points=score(grid,moves),other=rival()
    runs.push([...moves])
    const final=runs.length===count
    const result=invite&&final?matchResult(seed,runs,invite.runs):null
    const tie=result?.outcome==='tie'
    const summary=result?({win:'Challenge won',tie:'Challenge tied',loss:'Challenge lost'}[result.outcome]):
      other!==null?(points===other?'Board tied':points>other?'Board won':'Board lost'):
      points===grid.max?'Perfect route!':points>=grid.par?'Target reached':'Try a higher route'
    let detail=other!==null?'You '+points+' · Friend '+other:points+' points · Best possible '+grid.max
    if(final) {
      const before=readPassport()
      const sum=runs.reduce((v,row,i)=>v+score(board(seed,i),row),0)
      profile.finish(game,Math.max(...runs.map((path,i)=>score(board(seed,i),path))))
      if(daily&&dayKey()===today)recordDaily({day:today,points,won:points>=grid.par})
      if(result)recordChallenge({gameId:game.id,hash:link,points:result.wins,rival:result.losses})
      const after=readPassport()
      stats=after
      if(count===3)detail=result?'You '+result.wins+' · Friend '+result.losses+(result.ties?' · '+result.ties+' tied':''):sum+' points across three boards'
      if(after.xp>before.xp)detail+=' · +'+(after.xp-before.xp)+' XP'
      if(daily)detail+=dayKey()===today?' · '+after.streak+'-day streak':' · A new daily puzzle is ready.'
      const hash=makeMatch({mode,seed,runs,prior:invite?.runs??null})
      saveSeries(profile,hash)
      sharing=location.origin+location.pathname+hash
      $('scURL').value=sharing
      $('circuitShare').textContent=invite?'Challenge back':'Challenge a friend'
      try{sessionStorage.removeItem(key)}catch{}
    }
    root.dataset.phase=final?'finished':'between'
    $('scFinish').hidden=false
    $('circuitNext').hidden=final
    $('circuitShare').hidden=$('scRetry').hidden=$('scExtras').hidden=!final
    $('scRetry').textContent=daily&&dayKey()!==today?'Play today’s puzzle':invite||daily?'Try again':'New '+(count===3?'match':'board')
    $('scOther').href=count===3?'#daily':'#match'
    $('scOther').textContent=count===3?'Daily puzzle ↗':'Best of three ↗'
    $('scTie').hidden=!tie
    $('scActions').classList.toggle('tied',!!tie)
    $('circuitResult').replaceChildren()
    const strong=document.createElement('strong')
    strong.textContent=count===3&&final&&!result?'Your match is ready':summary
    $('circuitResult').append(strong,document.createTextNode(detail))
    if(!final)try{sessionStorage.setItem(key,JSON.stringify({link,seed,runs,moves:[]}))}catch{}
    tone(points>=grid.par?880:440,.2,.11)
    paint()
    const primary=final?tie?$('scTie'):$('circuitShare'):$('circuitNext')
    primary.focus({preventScroll:true})
    $('scFinish').scrollIntoView({block:'nearest'})
  }
  function choose(id){
    if(!options(grid,moves).includes(id))return
    moves.push(id)
    tone(300+grid.cells[id]*48,.12)
    if(moves.length===5)complete()
    else{save();paint()}
  }
  listen($('scUndo'),'click',()=>{
    if(!moves.length||moves.length===5)return
    moves.pop();save();paint()
  })
  listen($('circuitNext'),'click',()=>{
    if(moves.length!==5||round+1===count)return
    round++;grid=board(seed,round);moves=[]
    $('scFinish').hidden=true;root.dataset.phase='playing'
    paint();root.scrollTop=0;root.focus({preventScroll:true})
  })
  listen($('scRetry'),'click',()=>{
    if(daily&&dayKey()!==today){
      if(location.hash==='#daily')location.reload()
      else location.hash='#daily'
    } else reset(!invite&&!daily)
  })
  listen(root,'keydown',e=>{
    if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.closest('input')||moves.length===5)return
    const delta={ArrowDown:4,ArrowUp:-4,ArrowRight:1,ArrowLeft:-1}[e.key]
    if(delta){e.preventDefault();choose((moves.at(-1)??grid.start)+delta)}
  })
  async function copy(){
    const version=generation
    $('scLink').hidden=false
    try{
      await navigator.clipboard.writeText(sharing)
      if(generation!==version||events.signal.aborted)return
      $('scNote').textContent='Link copied. Send it to a friend.'
    }catch{
      if(generation!==version||events.signal.aborted)return
      $('scNote').textContent='Copy this link to share your moves.'
      $('scURL').focus();$('scURL').select()
    }
    $('scLink').scrollIntoView({block:'nearest'})
  }
  listen($('scCard'),'click',()=>{
    if(!sharing||runs.length!==count)return
    const total=runs.reduce((sum,path,i)=>sum+score(board(seed,i),path),0)
    openShareCard({title:'Star Circuit',score:total,challenge:sharing,crew:'Ghost'})
  })
  listen($('circuitShare'),'click',copy)
  listen($('scCopy'),'click',copy)
  listen($('scURL'),'click',()=>$('scURL').select())
  if(navigator.share){
    $('scNative').hidden=false
    listen($('scNative'),'click',async()=>{
      try{await navigator.share({title:'Star Circuit · Psy Arcade',text:count===3?'Best of three. Can you beat my paths?':'Can you beat my Star Circuit score?',url:sharing})}
      catch(err){if(err?.name!=='AbortError')$('scNote').textContent='Copy the link instead.'}
    })
  }
  root.dataset.phase='playing'
  paint()
  return ()=>{events.abort();root.replaceChildren()}
}
