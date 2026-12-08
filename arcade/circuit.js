'use strict';

const circuitKey = 'psy-circuit-run-v1';
const recordKey = day => 'psy-circuit-record-v1/'+day;
const circuitQuery = new URLSearchParams(location.search);
const dayToday = Math.floor(Date.now()/86400000);
const routeDay = /^\d{1,6}$/.test(circuitQuery.get('circuit')) ? Number(circuitQuery.get('circuit')) : dayToday;
const invitedTime = Number(circuitQuery.get('pace'));
const hasPace = circuitQuery.has('circuit') && Number.isSafeInteger(invitedTime) && invitedTime>0 && invitedTime<=864000000;
const receivedSplits=(circuitQuery.get('splits')||'').split(',').map(Number);
const rivalSplits=hasPace && receivedSplits.length===3 && receivedSplits.every(n=>Number.isSafeInteger(n)&&n>0) &&
  receivedSplits.reduce((a,b)=>a+b,0)===invitedTime ? receivedSplits : null;
const circuitPools = [['maze','lander','hanoi'],['cargo','power','pixels'],['pairs','relay']];
function circuitRoute(day){
  return circuitPools.map((pool,i)=>pool[(day+Math.floor(day/(i+2)))%pool.length]);
}
function stored(key){
  try{return JSON.parse(localStorage.getItem(key))}catch{return null}
}
function save(key,value){
  try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}
}
function runState(){
  const run=stored(circuitKey);
  return run && typeof run.id==='string' && Number.isInteger(run.day) &&
    Array.isArray(run.splits) && run.splits.length<=3 && run.splits.every(t=>Number.isFinite(t)&&t>=0) ? run:null;
}
function circuitTime(ms){
  const tenths=Math.floor(ms/100);
  return Math.floor(tenths/600)+':'+String(Math.floor(tenths/10)%60).padStart(2,'0')+'.'+tenths%10;
}
function runURL(day,id,pace,splits){
  const u=new URL('./',location.href);
  u.searchParams.set('circuit',day);
  if(pace)u.searchParams.set('pace',pace);
  if(splits && pace)u.searchParams.set('splits',splits.join(','));
  if(id)u.hash=id;
  return u.href;
}
const sumSplits=values=>values.reduce((a,b)=>a+b,0);
function trialRunFor(id){
  if(!circuitQuery.has('circuit'))return null;
  const run=runState();
  if(!run || run.day!==routeDay || circuitRoute(run.day)[run.splits.length]!==id)return null;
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
  if(run && run.started===null){run.started=Date.now();save(circuitKey,run)}
}
function finishLeg(id){
  const run=trialRunFor(id);
  if(!run || !activeLeg || activeLeg.id!==run.id || activeLeg.leg!==run.splits.length)return null;
  run.splits.push(Math.max(1,Date.now()-run.started));run.started=null;
  if(!save(circuitKey,run))return null;
  if(run.splits.length===3){
    const best=stored(recordKey(run.day));
    if(!best || sumSplits(run.splits)<sumSplits(best))save(recordKey(run.day),run.splits);
  }
  return run;
}
