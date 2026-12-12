'use strict';
const stationSystems = ['Navigation', 'Power', 'Communications'];
const restored = ['Approach plotted', 'Station powered', 'Beacon transmitting'];
const objectives = ['Guide the rescue ship into orbit.', 'Bring the station equipment online.', 'Restore contact with the surface.'];
const clearKey = (week, id) => voyagePrefix + week + '/game/' + id;
const playedWeek = weekNumber();

function rescueState(week) {
  const cleared = games.filter(([id]) => localStorage.getItem(clearKey(week,id)) === '1');
  const ready = crew.map((_, i) => cleared.some(g => g[2] === i));
  const launched = weeklyPatch(week);
  return {cleared, ready, launched};
}

function suggestion(week, pilot) {
  const choices = games.filter(g => g[2] === pilot);
  return choices[((week % choices.length) + choices.length) % choices.length];
}

function recordRescueWin(finished) {
  const next = $('next');
  try {
    localStorage.setItem(clearKey(playedWeek, finished[0]), '1');
    const {ready, launched, cleared} = rescueState(playedWeek);
    const missing = ready.indexOf(false);
    $('rescue-result').textContent = restored[finished[2]] + ' · ' + ready.filter(Boolean).length + '/3 systems online. ' + cleared.length + '/10 games cleared this week.';
    const nextGame = launched && games.find(g => !cleared.includes(g));
    if (weekNumber() === playedWeek && nextGame) {
      next.href = '#' + nextGame[0];
      next.textContent = 'Fill your flight patch · ' + nextGame[1] + ' →';
    } else if (missing === -1 || weekNumber() !== playedWeek) {
      next.href = './?view=weekly';
      next.textContent = launched ? 'View flight patch →' : 'Return to mission control →';
    } else {
      const target = suggestion(playedWeek, missing);
      next.href = '#' + target[0];
      next.textContent = 'Restore ' + stationSystems[missing].toLowerCase() + ' · ' + target[1] + ' →';
    }
  } catch {
    $('rescue-result').textContent = 'Allow site storage to save your rescue progress.';
    next.href = './?view=weekly'; next.textContent = 'Back to the arcade →';
  }
}

function rescueLink(parent, label, href) {
  const link = node('a', label, parent); link.href = href; return link;
}

function renderRescue() {
  if (game) {
    const state=rescueState(playedWeek);
    $('crew-order').textContent=world(playedWeek)+' rescue · '+crew[game[2]][0]+' / '+stationSystems[game[2]]+' · '+state.ready.filter(Boolean).length+'/3 online';
    return;
  }
  const box = $('voyage');
  box.replaceChildren();
  const week = weekNumber();
  const {cleared, ready, launched} = rescueState(week);
  const place = world(week);
  const count = ready.filter(Boolean).length;
  node('h2', launched ? place + ' station is back online' : 'Rescue ' + place + ' Station', box).id = 'voyage-title';
  const badge = node('div','',box,'rescue-badge');
  badge.setAttribute('aria-hidden','true');
  badge.dataset.power = String(count);
  badge.dataset.world = String(((week % 4) + 4) % 4);
  if (launched) {
    badge.classList.add('earned-patch');
    badge.style.setProperty('--cleared-arc', (cleared.length / games.length) + 'turn');
  }
  const orbit = node('div','',badge,'badge-orbit');
  ready.forEach((online,i)=>{
    const light=node('span','',orbit,'badge-light');
    light.classList.toggle('lit',online);
    light.style.setProperty('--bearing', (i*120)+'deg');
  });
  node('p', launched ? 'Your crew brought the station home. Send your call sign to another pilot.' : 'Win one game with each crew member. Then choose the call sign that the next pilot will hear.', box);
  const systems = node('ol','',box,'systems');
  stationSystems.forEach((name, i) => {
    const item = node('li','',systems);
    item.classList.toggle('online',ready[i]);
    node('strong', (ready[i] ? '✓ ' : '') + name,item);
    node('span',ready[i] ? restored[i] : objectives[i],item);
    if (!ready[i]) {
      const target = suggestion(week,i);
      rescueLink(item,crew[i][0] + ' · ' + target[1] + ' →','#'+target[0]);
    }
  });
  const status = node('p',count+'/3 systems online · '+cleared.length+'/10 games cleared this week',box,'voyage-progress');
  status.setAttribute('role','status');
  if (count === 3 && !launched) {
    node('h3','Choose your broadcast call sign',box);
    const controls=node('div','',box,'row');
    jobs[2].options.forEach((label,choice) => button(controls,'Broadcast '+label,()=>{
      if(weekNumber()!==week || localStorage.getItem(launchedKey(week))) {renderRescue();return}
      const task=createMission(2,null,choice,week);
      localStorage.setItem(launchedKey(week),JSON.stringify(task));
      renderRescue();
    }));
  }
  if (launched) {
    const details=node('div','',box,'patch');
    node('strong',place+' flight patch · '+jobs[2].options[launched.choice],details);
    const acknowledged=launched.ack || records().some(t=>t.id===launched.id&&t.direction==='out'&&t.ack);
    node('p',acknowledged?'A pilot answered your call. Relay complete.':'Your patch is saved. A friend can answer your beacon without a wallet.',details);
    const share=button(details,'Copy beacon invitation',async()=>{
      try {await navigator.clipboard.writeText(taskURL(launched));share.textContent='Invitation copied'}
      catch {window.prompt('Copy beacon invitation',taskURL(launched))}
    });
    rescueLink(details,'Check replies in flight log →','../#journal');
    const remaining = games.filter(g => !cleared.includes(g));
    if (remaining.length) {
      node('h3','Fill your flight patch',box);
      node('p','Clear each remaining game once this week to complete your patch.',box);
      const checklist = node('ul','',box);
      for (const [id,title] of remaining) rescueLink(node('li','',checklist),title+' →','#'+id);
    } else {
      node('strong','Complete flight patch · '+cleared.length+'/'+games.length+' games cleared',details);
      rescueLink(details,'Fly the daily circuit →','./?view=play#daily');
    }
  }
  for(const a of $('catalog').querySelectorAll('a')){
    const won=cleared.some(g=>'#'+g[0]===a.hash);
    a.classList.toggle('cleared',won);
    if(won&&!a.querySelector('small'))node('small','Cleared this week',a);
    if(!won)a.querySelector('small')?.remove();
  }
  const previous=completedFlights().filter(t=>t.week!==week);
  if(previous.length){
    const history=node('details','',box);node('summary','Earlier flight patches ('+previous.length+')',history);
    for(const task of previous){
      const count = games.filter(([id]) => localStorage.getItem(clearKey(task.week,id)) === '1').length;
      const completion = count === games.length ? ' · Complete flight patch' : '';
      node('p',world(task.week)+' · Week '+(task.week+1)+' · '+jobs[2].options[task.choice]+' · '+count+'/'+games.length+completion,history);
    }
  }
  node('small','Weekly routes change Mondays at 00:00 UTC. Flight patches are saved in this browser.',box);
}
function refreshRescue(){
  try{renderRescue()}catch{if(!game)$('voyage').textContent='Allow site storage to keep weekly rescue progress. You can still play the games below.'}
}
window.addEventListener('storage',refreshRescue);
window.addEventListener('pageshow',refreshRescue);
window.addEventListener('focus',refreshRescue);
refreshRescue();
