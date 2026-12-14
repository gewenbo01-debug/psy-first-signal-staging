'use strict';
const titleOf=id=>games.find(g=>g[0]===id)?.[1]||id;
let legClock;
const savedKey=id=>'psy-arcade-saved/'+id;
const bestDockKey='psy-dock-best-v1/'+dayToday;

function showPlatformResult(finished){
  const run=finishLeg(finished[0]);
  if(!run)return;
  clearInterval(legClock);
  const count=run.splits.length;
  const result=$('leg-result');
  result.hidden=false;
  result.textContent='Leg '+count+'/3 · '+circuitTime(run.splits[count-1])+' · Total '+circuitTime(sumSplits(run.splits));
  if(run.rivalSplits){
    const gap=sumSplits(run.splits)-sumSplits(run.rivalSplits.slice(0,count));
    result.textContent+=gap===0?' · Level with challenger':gap<0?' · Ahead by '+circuitGap(-gap):' · Behind by '+circuitGap(gap);
  }
  $('next').href=runURL(run.day,circuitRoute(run.day)[count],run.pace,run.rivalSplits);
  $('next').textContent=count===3?'See circuit results →':'Start leg '+(count+1)+' →';
}
function drawDaily(){
  const box=$('daily');box.replaceChildren();
  const route=circuitRoute(routeDay);
  const run=runState();
  const best=stored(recordKey(routeDay,routeVersion));
  const total=run && sumSplits(run.splits);
  node('h2',hasPace?'Race a friend’s circuit':'Daily circuit',box);
  const date=new Date(routeDay*86400000).toISOString().slice(0,10);
  node('p',date+' UTC · Three games on identical boards. Fastest combined time wins. The clock pauses between games.',box);
  const course=node('ol','',box,'course');
  route.forEach((id,i)=>{
    const li=node('li','',course);node('small','LEG 0'+(i+1),li);
    node('strong',titleOf(id),li);
    if(i<(run?.splits.length||0))node('span',circuitTime(run.splits[i]),li);
  });
  if(hasPace)node('p','Challenger’s time · '+circuitTime(invitedTime),box,'pace');
  if(fullSplits(best))node('p','Your route record · '+circuitTime(sumSplits(best)),box);
  const actions=node('div','',box,'actions');
  if(run?.splits.length===3){
    let result='Finished in '+circuitTime(total);
    if(hasPace)result+=total===invitedTime?' · Tie':total<invitedTime?' · Ahead by '+circuitGap(invitedTime-total):' · Behind by '+circuitGap(total-invitedTime);
    node('strong',result,box,'race-result');
    const share=button(actions,'Challenge a friend',async ()=>{
      const link=runURL(run.day,null,total,run.splits);
      try{await navigator.clipboard.writeText(link);share.textContent='Challenge link copied'}catch{window.prompt('Copy circuit challenge',link)}
    });
  }
  const playing=run && run.splits.length<3;
  let launchLabel=hasPace?'Start challenge':'Start circuit';
  if(playing)launchLabel='Continue leg '+(run.splits.length+1);
  else if(run)launchLabel=hasPace?'Rematch':'Race again';
  const launch=button(actions,launchLabel,()=>{
    const latest=runState();
    if(latest?.id!==run?.id || latest?.splits.length!==run?.splits.length){
      drawDaily();
      return;
    }
    const current=playing?latest:{day:routeDay,version:routeVersion,id:crypto.randomUUID(),splits:[],started:null};
    if(!playing && hasPace){current.pace=invitedTime;current.rivalSplits=rivalSplits}
    if(!save(attemptKey(current),current)){node('p','Allow site storage to record a circuit run.',box);return}
    location.href=runURL(routeDay,route[current.splits.length],current.pace,current.rivalSplits);
  });
  launch.className='solid-action';
  for(const other of unfinishedCircuits()){
    const version=other.version??1;
    if(run && attemptKey(other)===attemptKey(run))continue;
    const date=new Date(other.day*86400000).toISOString().slice(0,10);
    const race=other.pace?' challenge · target '+circuitTime(other.pace):' circuit';
    rescueLink(box,'Resume '+date+race+' · leg '+(other.splits.length+1)+' →',runURL(other.day,null,other.pace,other.rivalSplits,version));
  }
}
async function readLockerNFT(){
  const card=$('locker-nft'), status=$('locker-status'), link=$('locker-link');
  let uid,event=false;
  try {
    const last=JSON.parse(sessionStorage.getItem('psy-flight-last'));
    uid=last?.uid;
    event=last?.event===true;
    const saved=localStorage.getItem('psy-wings/1/'+(uid||'guest'));
    const otherSaved=!uid && Object.keys(localStorage).some(key=>/^psy-wings\/1\/\d+$/.test(key));
    if(!event && !saved && otherSaved)status.textContent='Flight saved. Reconnect your original wallet in First Flight to resume.';
    if (!event && saved) {
      status.textContent='Flight saved on this device. '+(flightEnabled?'Return to First Flight to check your claim.':'NFT claims are paused.');
      link.href='../#nft';
      link.textContent='View flight →';
    }
    if(!event && !flightEnabled)return;
  } catch {return}
  card.querySelector('strong').textContent='Psychonaut NFT · '+(event?'First Signal event':'First Flight');
  if(!Number.isSafeInteger(uid) || uid<1)return;
  status.textContent='Checking pilot '+uid+' on Psy Staging…';
  card.dataset.status='checking';
  link.href=event?'../event.html#nft':'../#nft';
  link.textContent='Open First Flight →';
  try{
    const [approved,held,details]=await state(uid,event);
    if(held){
      card.dataset.status='owned';
      status.textContent='Pilot '+uid+' · Owned on Psy Staging · Checkpoint '+details.cp;
      link.textContent='Fly the weekly rescue →';
      link.href='./?view=weekly';
    }else if(!event){
      card.dataset.status='available';
      const saved=localStorage.getItem('psy-wings/1/'+uid);
      status.textContent='Pilot '+uid+(saved?' · Flight saved. Claim when you’re ready.':' · Complete First Flight to earn your NFT.');
      link.textContent=saved?'Resume claim →':'Start First Flight →';
      link.href=saved?'../#nft':'../';
    }else if(approved){
      status.textContent='Pilot '+uid+' · Seat confirmed. Return to First Flight with that wallet to claim.';
      link.textContent='Go to claim →';
    }else if(details.window!==null){
      status.textContent='Request '+APPLICATION_ID+' / '+uid+' · '+(details.issued===SEASON_CAPACITY?'All event seats assigned.':'Waiting for event verification.');
    }else{
      status.textContent='Pilot '+uid+' · Launch in First Flight to request a verified event seat.';
      link.href='../event.html';
    }
  }catch{
    status.textContent='Staging is unavailable. Reconnect in First Flight to check your NFT.';
  }
}
function drawLocker(){
  readLockerNFT();
  const box=$('locker-list');box.replaceChildren();
  const pins=games.filter(([id])=>stored(savedKey(id))===true);
  node('h3','Saved games',box);
  if(pins.length)for(const [id,title] of pins)rescueLink(box,title+' →','./#'+id);
  else node('p','Use “Save game” in any arcade game to pin it here.',box);
  node('h3','Flight records',box);
  const keys=[];try{keys.push(...Object.keys(localStorage))}catch{}
  const finished=keys.map(key=>/^psy-circuit-record-v([12])\/(\d{1,6})$/.exec(key))
    .filter(match=>match && fullSplits(stored(match[0]))).sort((a,b)=>Number(b[2])-Number(a[2]));
  if(!finished.length)node('p','Finish a daily circuit to record your three split times.',box);
  for(const [key,edition,date] of finished.slice(0,12)){
    const day=Number(date),splits=stored(key);
    rescueLink(box,new Date(day*86400000).toISOString().slice(0,10)+' · '+circuitTime(sumSplits(splits))+' →',runURL(day,null,null,null,Number(edition)));
  }
  const best=stored(bestDockKey);
  if(best!==null)rescueLink(box,'Today’s docking best · '+best+'/300 →','./#dock');
  try{for(const flight of completedFlights())node('p',world(flight.week)+' flight patch · Week '+(flight.week+1),box)}catch{}
}
if(game){
  const pin=$('save-game');
  function syncPin(){const saved=stored(savedKey(game[0]))===true;pin.textContent=saved?'Saved ✓':'Save game';pin.setAttribute('aria-pressed',saved)}
  pin.onclick=()=>{if(!save(savedKey(game[0]),stored(savedKey(game[0]))!==true)){say('Allow storage to save games.');return}syncPin()};syncPin();
  const select=$('switch-game');for(const [id,title] of games){const opt=node('option',title,select);opt.value=id}
  const first=node('option','First Flight',select);first.value='first-flight';select.value=game[0];
  select.onchange=()=>location.href=select.value==='first-flight'?'../':'./#'+select.value;
  const run=trialRunFor(game[0]);
  if(run){
    const info=$('leg-info');info.hidden=false;
    const showTime=()=>{info.textContent='Circuit · Leg '+(run.splits.length+1)+'/3 · '+circuitTime(sumSplits(run.splits)+Math.max(0,Date.now()-run.started))+
      (run.rivalSplits?' · Rival split '+circuitTime(run.rivalSplits[run.splits.length]):' · Restarts count')};
    showTime();legClock=setInterval(showTime,100);
  }
}else{
  const views=['play','library','weekly','locker'];
  function showView(view){
    if(!views.includes(view))view='play';
    for(const v of views)$('deck-'+v).hidden=v!==view;
    document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view));
    if(view==='play')drawDaily();
    if(view==='locker')drawLocker();
  }
  document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{
    const url=new URL(location.href);url.searchParams.set('view',b.dataset.view);history.pushState(null,'',url);showView(b.dataset.view);
  });
  window.addEventListener('popstate',()=>showView(new URLSearchParams(location.search).get('view')));
  for(const [i,label] of ['All crew',...crew.map(c=>c[0])].entries()){
    const filter=button($('filters'),label,()=>{
      document.querySelectorAll('#filters button').forEach(b=>b.setAttribute('aria-pressed',b===filter));
      document.querySelectorAll('.shelf').forEach((s,j)=>s.hidden=i!==0&&j!==i-1);
      document.querySelector('.flight-feature').hidden=i!==0;
    });filter.setAttribute('aria-pressed',i===0);
  }
  const best=stored(bestDockKey);
  if(best!==null){$('personal-dock').hidden=false;$('personal-dock').textContent='Your best today · '+best+'/300'}
  if(hasPace){
    document.querySelector('.spotlight').hidden=true;
    $('season-invite').hidden=true;
  }
  showView(new URLSearchParams(location.search).get('view'));
}
