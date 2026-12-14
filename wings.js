'use strict';
let collection={};
const flightKey=uid=>'psy-wings/1/'+(uid||'guest');

// Local progress can restore a flight. Only a confirmed on-chain balance proves ownership.
function savedFlight(uid) {
  try {
    const f=JSON.parse(localStorage.getItem(flightKey(uid)));
    if(f && [0,1,2].includes(f.start) && [0,1,2].includes(f.mentor) &&
       f.answer===courses[f.mentor].answer && [0,1].includes(f.mission) &&
       f.first===f.start && f.second===(f.start+2)%3 && f.third===(f.start+1)%3)return f;
  } catch {}
  return null;
}
function saveWings(){
  const [first,second,third]=catches;
  const f={start,first,second,third,mentor,answer:courses[mentor].answer,mission:payloadChoice};
  localStorage.setItem(flightKey(user),JSON.stringify(f));
  try{sessionStorage.setItem('psy-flight-last', JSON.stringify({uid:user||null,event:false}))}catch{}
}
function savedRoute() {
  return savedFlight(user) || (user && savedFlight(null)) || null;
}
function hasApplication(){return !!savedRoute()}
function claimRescueInputs(){
  const f=savedRoute();
  return f && user && flightEnabled ?
    [user,f.start,f.first,f.second,f.third,f.mentor,f.answer,f.mission] : null;
}
function forgetCollection(){
  collection={};
  try{sessionStorage.removeItem('psy-flight-last')}catch{}
}
function applyClaimState(flags){
  [eligible,owned]=flags;
  collection=flags[2]||{};
  try{
    sessionStorage.setItem('psy-flight-last',JSON.stringify({uid:user,event:false}));
    // Only clear a guest route once it belongs to a specific verified wallet.
    if(owned && savedFlight(user))localStorage.removeItem(flightKey(user));
  }catch{}
}
function checkInText(){return 'Pilot '+user+' · '+(owned?'Ownership confirmed on Psy Staging.':'Psy Staging')}
function renderCollection(){
  const saved=hasApplication();
  const stage=owned?'owned':pendingClaim()?'claiming':saved?(flightEnabled?'ready':'saved'):'intro';
  const copy={
    intro:['Earn your wings',flightEnabled?'Launch to save your flight. You can claim later.':'Launch to save your flight in this browser. You can play without a wallet.'],
    saved:['Flight saved','Your mission is in My locker on this device. NFT claims are not open yet.'],
    ready:['Flight saved','Claim when you’re ready. Check the fee in Psy Wallet before signing.'],
    claiming:['Confirming your flight','You can leave this page. Reconnect the same wallet to check the result.'],
    owned:['Psychonaut is yours','Your First Flight NFT is on Psy Staging. Bring your crew back for the weekly rescue.']
  };
  $('nft').dataset.stage=stage;
  const f=savedRoute();
  $('supply').textContent=owned?'✓ Ownership confirmed · Psy Staging':f?'✓ '+courses[f.mentor].role+' · '+jobs[f.mentor].options[f.mission]:(flightEnabled?'One per person':'NFT claims paused');
  $('claim-guide').hidden=owned||stage==='claiming';
  $('claim-guide').textContent=stage==='saved'?'Open my locker →':'Flight & NFT details ↓';
  $('claim-guide').href=stage==='saved'?'arcade/?view=locker':'#rules';
  $('reward-title').textContent=copy[stage][0];
  $('reward-copy').textContent=copy[stage][1];
  $('identity').hidden=Boolean(user) || (stage==='saved' && airborne);
  $('connect').disabled=walletBusy();
  $('connect').textContent=busy&&!user?'Connecting…':stage==='ready'?'Claim NFT with Psy Wallet':'Connect Psy Wallet';
  $('connect').classList.toggle('primary',stage==='ready');
  $('claim').hidden=!user || !['ready','claiming'].includes(stage);
  $('claim').disabled=$('claim').hidden||walletBusy();
  $('claim').textContent=stage==='claiming'?'Check claim':busy?'Checking…':'Claim NFT';
  $('claim-recover').hidden=!canRecoverClaim();
  $('claim-recover').disabled=walletBusy();
  $('check-seat').hidden=!user||!flightEnabled||!owned;
  $('check-seat').disabled=walletBusy();
  $('proof').hidden=!owned;
  if(owned){
    $('mint-event').href='https://services-stg.psy-protocol.xyz/api/v1/events?user_ids='+user+'&contract_ids='+CONTRACT_ID;
    $('token-summary').textContent='Contract '+CONTRACT_ID+(collection.token?' · Token 0x'+collection.token.slice(0,6)+'…'+collection.token.slice(-6):'');
    $('token-detail').textContent='Checked at checkpoint '+collection.cp+' · '+(collection.token?'Token ID 0x'+collection.token:'Refresh to load token ID.');
  }else{
    $('mint-event').removeAttribute('href');
    $('token-summary').textContent='';$('token-detail').textContent='';
  }
  $('back-arcade').hidden=!airborne && !saved && !owned && !pendingClaim();
  $('back-arcade').href=owned?'arcade/?view=locker':'arcade/?view=weekly';
  $('back-arcade').textContent=owned?'Open my locker →':'Fly the weekly rescue →';
  $('reward-jump').hidden=!airborne;
  $('reward-jump').textContent=owned?'See my NFT ↓':flightEnabled?'View claim ↓':'View saved flight ↓';
  const done=airborne || saved || owned ? 3 : trained ? 2 : catches.length===3 ? 1 : 0;
  document.querySelectorAll('.flight-path li').forEach((el,i)=>{
    el.classList.toggle('done',i<done);
    if(i===done)el.setAttribute('aria-current','step');
    else el.removeAttribute('aria-current');
  });
}
async function refreshCollection(){
  if(walletBusy()||!user||!flightEnabled)return;
  const uid=user,epoch=generation;
  busy=true;render();
  try{
    const flags=await state(uid);
    if(epoch!==generation)return;
    applyClaimState(flags);
    $('wallet').textContent=checkInText();
  }catch(e){if(epoch===generation)$('wallet').textContent=e.message}
  finally{busy=false;render()}
}
function validApproval(value,cp){
  return Number.isSafeInteger(cp) && Number.isInteger(value?.deadline) && value.deadline>cp && value.deadline<2**32 &&
    Array.isArray(value.signature) && value.signature.length===16 &&
    value.signature.every(x=>Number.isInteger(x)&&x>=0&&x<0xffffffff);
}
function bindCollection(){
  $('cid').textContent=FLIGHT_CONTRACT?'Contract '+CONTRACT_ID:'';
  $('availability').textContent=flightEnabled?'Claims are open on Psy Staging.':'Claims are not open yet. You can play and save your flight now.';
  $('claim-guide').onclick=()=>{if($('claim-guide').hash==='#rules')$('rules').open=true};
  $('check-seat').onclick=refreshCollection;
  $('connect').onclick=async()=>{
    const wantsClaim=flightEnabled && hasApplication();
    await connect();
    if(wantsClaim && user && !owned && !pendingClaim() && hasApplication())await claim();
  };
}
