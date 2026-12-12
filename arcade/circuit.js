'use strict';

const legacyRunKey = 'psy-circuit-run-v1';
const runsPrefix = 'psy-circuit-attempt/';
const routeStorageKey = (day,version) => runsPrefix + version + '/' + day;
const recordKey = (day,version) => 'psy-circuit-record-v' + version + '/' + day;
const circuitQuery = new URLSearchParams(location.search);
const dayToday = Math.floor(Date.now()/86400000);
const fixedRoute = /^\d{1,6}$/.test(circuitQuery.get('circuit'));
const routeDay = fixedRoute ? Number(circuitQuery.get('circuit')) : dayToday;
// Links distributed before route editions existed used the original schedule.
const routeVersion = fixedRoute && circuitQuery.get('edition') !== '2' ? 1 : 2;
const invitedTime = Number(circuitQuery.get('pace'));
const hasPace = fixedRoute && Number.isSafeInteger(invitedTime) && invitedTime>0;
const receivedSplits=(circuitQuery.get('splits')||'').split(',').map(Number);
const validSplit = n => Number.isSafeInteger(n) && n>0;
const fullSplits = s => Array.isArray(s) && s.length===3 && s.every(validSplit);
const sumSplits = values=>values.reduce((a,b)=>a+b,0);
const rivalSplits=hasPace && fullSplits(receivedSplits) && sumSplits(receivedSplits)===invitedTime ? receivedSplits : null;
const circuitPools = [['maze','lander','hanoi'],['cargo','power','pixels'],['pairs','relay']];

function runKey(day,version,pace,splits){
  const course=routeStorageKey(day,version);
  if(!validSplit(pace))return course+'/solo';
  const target=fullSplits(splits) && sumSplits(splits)===pace ? '/'+splits.join(',') : '';
  return course+'/pace/'+pace+target;
}
function attemptKey(run){return runKey(run.day,run.version??1,run.pace,run.rivalSplits)}

function circuitRoute(day,version=routeVersion){
  if(version===1)return circuitPools.map((pool,i)=>pool[(day+Math.floor(day/(i+2)))%pool.length]);
  // Three openers × three engineering games × two finales, all within 18 days.
  return [circuitPools[0][day%3],circuitPools[1][(day+Math.floor(day/3))%3],circuitPools[2][day%2]];
}
function stored(key){
  try{return JSON.parse(localStorage.getItem(key))}catch{return null}
}
function save(key,value){
  try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}
}
function validRun(run,day,version){
  return run && typeof run.id==='string' && run.day===day && (run.version??1)===version &&
    Array.isArray(run.splits) && run.splits.length<=3 && run.splits.every(validSplit) &&
    (run.started===null || validSplit(run.started));
}
function runState(day=routeDay,version=routeVersion,pace=hasPace?invitedTime:null,splits=rivalSplits){
  const key=runKey(day,version,pace,splits);
  // Old releases kept only one attempt per route. Resume it only for its own target.
  const keys=[key,routeStorageKey(day,version)];
  if(version===1)keys.push(legacyRunKey);
  for(const source of keys){
    const run=stored(source);
    if(validRun(run,day,version) && attemptKey(run)===key)return run;
  }
  return null;
}
function unfinishedCircuits(){
  const attempts=new Map();
  let keys=[];
  try{keys=Object.keys(localStorage)}catch{return []}
  for(const key of keys){
    if(key!==legacyRunKey && !key.startsWith(runsPrefix))continue;
    const candidate=stored(key);
    if(!candidate || !Number.isInteger(candidate.day) || candidate.day<0 || candidate.day>999999)continue;
    const version=candidate.version??1;
    if(version!==1 && version!==2)continue;
    const run=runState(candidate.day,version,candidate.pace??null,candidate.rivalSplits??null);
    if(run && run.splits.length<3)attempts.set(attemptKey(run),run);
  }
  return [...attempts.values()].sort((a,b)=>b.day-a.day);
}
function circuitTime(ms){
  const tenths=Math.floor(ms/100);
  return Math.floor(tenths/600)+':'+String(Math.floor(tenths/10)%60).padStart(2,'0')+'.'+tenths%10;
}
function circuitGap(ms){
  return ms>0 && ms<100 ? ms+' ms' : circuitTime(ms);
}
function runURL(day,id,pace,splits,version=routeVersion){
  const u=new URL('./',location.href);
  u.searchParams.set('circuit',day);
  if(version===2)u.searchParams.set('edition','2');
  if(pace)u.searchParams.set('pace',pace);
  if(splits && pace)u.searchParams.set('splits',splits.join(','));
  if(id)u.hash=id;
  return u.href;
}
function trialRunFor(id){
  if(!fixedRoute)return null;
  const run=runState();
  if(!run || circuitRoute(run.day)[run.splits.length]!==id)return null;
  return run;
}
// Each leg starts its own generator so a restart reproduces the same board.
function courseRandom(day,leg){
  let seed=(day*31+leg+1)>>>0;
  return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
}
let trialRandom=Math.random;
let activeLeg=null;
function startLeg(id){
  const run=trialRunFor(id);
  trialRandom=run?courseRandom(run.day,run.splits.length):Math.random;
  activeLeg=run?{id:run.id,leg:run.splits.length}:null;
  if(run && run.started===null){run.started=Date.now();save(attemptKey(run),run)}
}
function finishLeg(id){
  const run=trialRunFor(id);
  if(!run || !validSplit(run.started) || !activeLeg || activeLeg.id!==run.id || activeLeg.leg!==run.splits.length)return null;
  run.splits.push(Math.max(1,Date.now()-run.started));run.started=null;
  if(!save(attemptKey(run),run))return null;
  if(run.splits.length===3){
    const key=recordKey(run.day,routeVersion);
    const best=stored(key);
    if(!fullSplits(best) || sumSplits(run.splits)<sumSplits(best))save(key,run.splits);
  }
  return run;
}
