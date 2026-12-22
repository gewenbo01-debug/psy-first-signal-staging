import { bronzePilot, COUNT, daily, custom, dayKey, score, beat, recordKey, encode, decode, inWindow } from './rush.js'
import {openShareCard} from './share-card.js'
import {createStudy, splitChallenge, studyStatus} from './study.js'
import { laneName, clamp, crossing } from './game.js'

const $ = id => document.getElementById(id)
const say = (id,msg) => { $(id).textContent=msg }
const action = (id,callback) => $(id).addEventListener('click',callback)
const pad = value => String(value).padStart(2,'0')
const savedTrack = 'sky-relay:studio:v1'
const linkFor = hash => location.origin + location.pathname + hash
const nextGoal = points => [[1200,'bronze'],[2000,'silver'],[2800,'gold'],[3740,'a flawless run']].find(([at])=>points<at)
const sign = n => n>0 ? '+'+n : String(n)
const direction = ['←','●','→']

// Each column is a ring. Alt text and controls stay usable without the line.
function pathView(box,lanes,edit) {
  box.replaceChildren()
  const width=edit?8:16
  for (let first=0; first<COUNT; first+=width) {
    const row=document.createElement('div')
    row.style.setProperty('--n',width)
    const points=[]
    for(let n=0;n<width;n++){
      const i=first+n, lane=lanes[i]
      const item = document.createElement(edit?'button':'span')
      item.style.setProperty('--lane',lane)
      const marker = document.createElement('b')
      marker.textContent=direction[lane]
      const number = document.createElement('em')
      number.textContent=pad(i+1)
      item.append(marker,number)
      item.setAttribute('aria-label','Ring '+(i+1)+' · '+laneName(lane))
      if(edit) item.onclick=()=>edit(i)
      row.append(item)
      points.push((n+.5)*100/width+','+(16+34*lane))
    }
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
    svg.setAttribute('viewBox','0 0 100 100')
    svg.setAttribute('preserveAspectRatio','none')
    svg.setAttribute('aria-hidden','true')
    const trail=document.createElementNS(svg.namespaceURI,'polyline')
    trail.setAttribute('points',points.join(' '))
    trail.setAttribute('vector-effect','non-scaling-stroke')
    svg.append(trail)
    row.append(svg)
    box.append(row)
  }
}

export function createRush({profile,screen,launch,tone,canBoost}) {
  let course, friend, ghost, rival, moves=[], stats, press=null, progress=0
  let draft, history=[], editing=false, practiceFromStudio=false
  let glowing=false, running=false, trainer=false
  function read(key) {
    try { return decode(profile.read(key)) } catch { return null }
  }
  function personal(track) {
    const record=read(recordKey(track))
    if (!record?.moves || recordKey(record.course)!==recordKey(track)) return null
    return {moves:record.moves,points:score(track,record.moves).points}
  }
  function chooseGhost() {
    ghost=friend || personal(course)?.moves
    trainer=Boolean(!ghost && course.day)
    if (trainer) ghost=bronzePilot(course)
    rival=ghost ? score(course,ghost) : null
  }
  const diary=createStudy()
  let invitation=null, offer=false, run=null, failedConsent=false
  function paintProgress(id,progress) {
    const box=$(id)
    box.hidden=course.day!==dayKey()
    if(box.hidden) return
    const msg=document.createElement('span')
    msg.textContent=progress.saved===false ? 'Storage unavailable. This tab only.' :
      progress.unlocked ? 'Coral unlocked! Equip it in Hangar.' :
      progress.days===3 ? 'Coral paint earned' :
      'Coral · '+progress.days+'/3 days · '+(progress.today?'Next track at 00:00 UTC':'Finish today’s track')
    box.replaceChildren(...Array.from({length:3},(_,i)=>{
      const step=document.createElement('i')
      if(i<progress.days) step.className='filled'
      return step
    }),msg)
  }
  function lobby(track=daily(),opponent=null,link=null,playtest=false){
    invitation=link
    offer=playtest
    course=track
    editing=false
    friend=opponent
    chooseGhost()
    const today=course.day===dayKey()
    screen('rushLobby',playtest ? '#playtest' : today&&!friend ? '#rush' : encode(course,friend)+(link?'~'+link:''))
    const enrolled=diary.read()
    $('studyOffer').hidden=Boolean(enrolled)||!(link||playtest)
    $('studyOptIn').checked=false
    $('studyManage').hidden=!enrolled
    if(enrolled) say('studyManage',studyStatus(enrolled.first).active?'Playtest on · View report →':'Playtest ended · Export report →')
    paintProgress('dailyPaint',profile.dailyProgress())
    say('rushDate',(course.day?course.day+' UTC':'Custom track')+'  /  16 rings')
    say('rushTitle',friend?'Ghost race':today?'Daily Rush':course.day?'Past Rush':'Custom Rush')
    pathView($('routeView'),course.lanes)
    const best=personal(course)
    say('ghostInfo',trainer ? 'Beat the training ghost · '+rival.points+' pts for Solar paint' : rival ? (friend?'Friend’s ghost':'Your best ghost')+' · '+rival.points+' pts'+
      (friend&&best?'  /  Your best '+best.points:'') : 'First target · 1200 pts for bronze and Solar paint')
    $('rushStart').focus({preventScroll:true})
  }
  function open(hash) {
    if(hash==='#rush') return lobby()
    if(hash==='#playtest') return lobby(daily(),null,null,true)
    try {
      const challenge=splitChallenge(hash)
      lobby(challenge.course,challenge.moves,challenge.invite)
    } catch {
      course=null
      screen('badRush','#rush')
    }
  }
  function start(test=false,rematch=false){
    const join=!test&&!rematch&&!$('studyOffer').hidden&&$('studyOptIn').checked
    $('studyOptIn').checked=false
    if(!test&&!friend&&!rematch&&course.day&&['#rush','#playtest'].includes(location.hash)) course=daily()
    run=test?null:diary.start({join,invite:invitation,rematch})
    failedConsent=join&&!run
    practiceFromStudio=test
    editing=false
    chooseGhost()
    moves=[]
    stats=score(course,[])
    running=true
    $('rushBar').replaceChildren(...Array.from({length:COUNT},()=>document.createElement('i')))
    launch()
    updateHUD()
    tick(0,true)
  }
  function updateHUD() {
    const index=moves.length
    say('hudCourse','Speed '+(Math.floor(index/4)+1)+' / 4')
    say('score',String(stats.points))
    say('combo',stats.combo>1 ? stats.combo+' streak' : stats.hits+(stats.hits===1?' hit':' hits'))
    say('nextRing','Ring '+pad(index+1))
    say('direction',laneName(course.lanes[index]))
    const gap = stats.points-(rival?.splits[index-1]||0)
    say('delta',rival ? (friend?'Ghost ':trainer?'Pilot ':'Best ')+sign(gap) : '')
    say('rushStep',index+' / '+COUNT)
    press=null
    progress=0
    glowing=false
    say('boostLabel','Boost')
    $('boost').dataset.window='wait'
    $('boost').style.setProperty('--progress','0%')
  }
  function tick(travel,counting) {
    if (!running) return
    progress=clamp(Math.round((travel-moves.length)*100),0,100)
    const gold=!counting && inWindow(progress)
    $('boost').disabled=counting || press!==null
    $('boost').style.setProperty('--progress',progress+'%')
    if (press===null && gold!==glowing) {
      glowing=gold
      if(gold) tone(780,.055)
      $('boost').dataset.window=gold?'gold':'wait'
      say('boostLabel',gold?'Boost now':'Boost')
    }
  }
  function boost(){
    if(!running || !canBoost() || press!==null || $('boost').disabled) return
    press=progress
    const timed=inWindow(press)
    $('boost').dataset.window=timed?'locked':'off'
    $('boost').disabled=true
    say('boostLabel',timed?'Locked':press<72?'Too early':'Too late')
    tone(timed?1080:180,.12)
  }
  function gate(position) {
    const index=moves.length, target=course.lanes[index]
    const lane=crossing(position,target)
    moves.push({lane,boost:press})
    const prior=stats.points
    stats=score(course,moves)
    const hit=lane===target, charged=hit && press!==null && inWindow(press)
    $('rushBar').children[index].className=hit?charged?'charged':'hit':'miss'
    const gained=stats.points-prior
    const msg=hit ? (charged?'Boost  ':gained===50?'Off beat  ': '')+'+'+gained : 'Miss'
    if (index===COUNT-1) finish()
    else updateHUD()
    return {hit,charged,msg,combo:stats.combo}
  }
  function finish(){
    running=false
    const previous=personal(course)
    const record=!previous || stats.points>previous.points
    const persisted=!record || profile.write(recordKey(course),encode(course,moves))
    const solar=profile.available('solar',[])
    const nova=profile.available('nova',[])
    const saved=profile.award(stats.medal)&&persisted
    const unlocked=!nova&&stats.medal==='Gold' ? (!solar?'Solar and Nova':'Nova') : !solar&&stats.medal?'Solar':''
    screen('rushResult')
    if(run) diary.finish(run)
    $('studyReport').hidden=!(failedConsent||diary.read())
    say('studyReport',failedConsent?'Storage unavailable · Playing without a report': 'My playtest report →')
    paintProgress('dayResult',profile.completeDay(course.day))
    say('challenge',friend?'Challenge back':'Challenge a friend')
    say('rushRank',(stats.medal || 'Rush') + (record?' · Personal best':' · Flight complete'))
    say('rushPoints',stats.points)
    say('rushStats',stats.hits+'/16 hits  ·  '+stats.perfect+(stats.perfect===1?' boost':' boosts')+'  ·  Best streak '+stats.bestCombo)
    $('rushSplits').replaceChildren(...moves.map(({lane,boost},i)=>{
      const tile=document.createElement('span')
      const hit=lane===course.lanes[i]
      tile.className=hit?boost===null?'hit':inWindow(boost)?'charged':'early':'miss'
      tile.textContent=hit ? (tile.className==='charged'?'✦':tile.className==='early'?'!':'✓') : '×'
      tile.title='Ring '+(i+1)+' · '+laneName(lane)+' · '+(stats.splits[i]-(stats.splits[i-1]||0))+' pts'
      tile.setAttribute('aria-label',tile.title)
      return tile
    }))
    const diff=rival ? stats.points-rival.points : 0
    const goal=nextGoal(stats.points)
    const target=goal ? (goal[0]-stats.points)+' more points for '+goal[1]+'.' : 'All 16 boosts. Perfect score!'
    say('gap',rival ? (diff===0?'Level with':diff>0?'You beat':'You trail')+(friend?' your friend':trainer?' the training ghost':' your best')+
      (diff?' by '+Math.abs(diff)+' pts.':'.')+' '+target : target)
    say('rushTip',!saved?'Storage unavailable. Save the challenge link before leaving.':unlocked?unlocked+' paint unlocked. Equip it in the Hangar.':
      stats.hits<14?'Skip the boost on hard turns. Hitting the ring keeps your streak alive.':
      stats.perfect<16?'Press Boost as the ring turns gold for 100 extra points.':'Challenge a friend or build a harder track.')
    $('rushShare').hidden=true
    $('rematch').focus({preventScroll:true})
    tone(660,.13);tone(880,.18,.12);tone(1320,.28,.24)
  }
  async function share(prefix,hash){
    const field=$(prefix+'URL')
    field.value=linkFor(hash)
    $(prefix+'Share').hidden=false
    say(prefix+'Copied','')
    field.scrollIntoView({block:'nearest'})
    try {
      await navigator.clipboard.writeText(field.value)
      say(prefix+'Copied','Link copied. Send it to a friend.')
    } catch {
      field.select()
      say(prefix+'Copied','Copy the selected link to share.')
    }
  }
  function paintEditor(){
    pathView($('studioGrid'),draft.lanes,i=>{
      const next=[...draft.lanes]
      next[i]=(next[i]+1)%3
      change(next)
      $('studioGrid').querySelectorAll('button')[i].focus({preventScroll:true})
      tone(350+next[i]*120)
    })
    $('trackShare').hidden=true
    $('loadTrack').hidden=!read(savedTrack)
    $('undo').disabled=!history.length
    const turns=draft.lanes.filter((l,i)=>Math.abs(l-(i?draft.lanes[i-1]:1))===2).length
    say('studioNote',turns+' double shifts  ·  '+(turns<2?'Gentle':turns<5?'Technical':'Expert'))
  }
  function change(lanes) {
    history.push(draft)
    if(history.length>50)history.shift()
    draft=custom(lanes)
    paintEditor()
  }
  function studio(track) {
    editing=true
    draft=custom((track||draft||read(savedTrack)?.course||daily()).lanes)
    history=[]
    screen('studioPanel','#studio')
    paintEditor()
  }
  action('rushStart',()=>start())
  action('rematch',()=>start(practiceFromStudio,true))
  action('rushEdit',()=>studio(course))
  action('remixTrack',()=>studio(course))
  action('rushCard',()=>{
    // Generate a fresh replay, never the playtest invitation or friend's run.
    if(!running&&course&&moves.length===COUNT)openShareCard({rush:encode(course,moves)})
  })
  action('challenge',()=>{
    const id=diary.issue(run)
    share('rush',encode(course,moves)+(id?'~'+id:''))
  })
  action('boost',boost)
  action('copyTrack',()=>share('track',encode(draft)))
  action('testTrack',()=>{ course=draft; friend=null; start(true) })
  action('shuffle',()=>change(Array.from(crypto.getRandomValues(new Uint8Array(COUNT)),x=>x%3)))
  action('undo',()=>{if(history.length){ draft=history.pop();paintEditor() }})
  action('loadTrack',()=>{const saved=read(savedTrack);if(saved)change(saved.course.lanes)})
  action('saveTrack',()=>say('studioNote',profile.write(savedTrack,encode(draft)) ?
    'Track saved on this device.' : 'Storage unavailable. Copy the track link to keep it.'))
  for (const id of ['trackURL','rushURL']) action(id,()=>$(id).select())
  return {
    lobby,open,studio,boost,gate,tick,
    returnToRace:()=>lobby(course,friend,invitation,offer),
    reset(){running=false;editing=false;course=friend=ghost=invitation=run=null;offer=false},
    leave(){running=false; if (practiceFromStudio) studio(course);else lobby(course,friend,invitation,offer)},
    get count(){return moves.length},
    get beat(){return beat(moves.length)},
    get combo(){return stats?.combo||0},
    get lanes(){return editing?draft.lanes:course?.lanes},
    todayBest(){return personal(daily())?.points},
    ghostAt(travel){
      if (!running||!ghost) return null
      const i=moves.length
      const from=i?ghost[i-1].lane:1, to=ghost[i].lane
      const fraction=clamp((travel-i)*beat(i)/.53,0,1)
      return from+(to-from)*fraction*fraction*(3-2*fraction)
    }
  }
}
