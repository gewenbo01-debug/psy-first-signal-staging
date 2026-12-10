const baseURL=new URL('.',document.currentScript.src).href;
const logKey='psy-flight-missions-v1';
const planets=['Azure Ring','Amber','Tidewater','Mist Sea'];
const jobs=[
 {title:'Chart the approach',prompt:'Pick a route for the next pilot to follow into port.',options:['Dawn approach','Dusk approach'],action:'follow the approach route',done:'Pilot arrived'},
 {title:'Power the station',prompt:'Which system gets power first? The next engineer will switch it on.',options:['Landing lights','Relay antenna'],action:'power up the equipment',done:'System online'},
 {title:'Choose a call sign',prompt:'Pick the call sign the next radio operator will use to answer the tower.',options:['Echo','Spark'],action:'answer the tower',done:'Tower received the reply'}
];
function weekNumber(time=Date.now()){return Math.floor((time-Date.UTC(2026,11,7))/604800000)}
function world(week){return planets[((week%planets.length)+planets.length)%planets.length]}
function taskLabel(t){return t.week==null?'Beacon #'+t.signal:world(t.week)+' · '+jobs[t.mentor].options[t.choice]+' · Beacon #'+t.signal}
function records(){return JSON.parse(localStorage.getItem(logKey)||'[]')}
// The flight log is capped at 30 entries. A weekly patch owns its relay
// receipt for as long as the pilot keeps the patch, even after log rotation.
const voyagePrefix = 'psy-station-rescue-v1/';
const launchedKey = week => voyagePrefix + week + '/launch';

function weeklyPatch(week) {
  if (!Number.isInteger(week)) return null;
  try {
    const patch = JSON.parse(localStorage.getItem(launchedKey(week)));
    return patch?.week === week && patch.direction === 'out' ? patch : null;
  } catch {return null}
}

function completedFlights() {
  const patches = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key?.startsWith(voyagePrefix) || !key.endsWith('/launch')) continue;
    const patch = weeklyPatch(Number(key.slice(voyagePrefix.length, -'/launch'.length)));
    if (patch) patches.push(patch);
  }
  return patches.sort((a,b) => b.week - a.week);
}

function patchFor(task) {
  const patch = weeklyPatch(task.week);
  return patch?.id === task.id ? patch : null;
}

function keepPatchReceipt(record) {
  if (record.direction !== 'out' || !record.ack) return;
  const patch = patchFor(record);
  if (patch && !patch.ack) {
    localStorage.setItem(launchedKey(record.week),JSON.stringify({...patch, ack:record.ack}));
  }
}

function writeRecord(record){
 const all=records().filter(item=>item.id!==record.id||item.direction!==record.direction);
 keepPatchReceipt(record);
 // Older versions kept the receipt only in the flight log.
 for (const evicted of all.slice(29)) keepPatchReceipt(evicted);
 localStorage.setItem(logKey,JSON.stringify([record,...all].slice(0,30)));window.drawLog?.();
}
function taskURL(task){
 const url=new URL(baseURL);
 url.hash=new URLSearchParams({flight:task.id,mentor:task.mentor,signal:task.signal});
 if(task.week!=null){const q=new URLSearchParams(url.hash.slice(1));q.set('week',task.week);q.set('choice',task.choice);url.hash=q}
 return url.href;
}
function createMission(mentor,signal,choice,week=weekNumber()){
 const id=crypto.randomUUID();
 if(![0,1].includes(choice))throw Error("Choose a mission first.");
 const record={id,mentor,week,choice,signal:signal??crypto.getRandomValues(new Uint8Array(1))[0],direction:'out',date:Date.now()};
 writeRecord(record);return record;
}
