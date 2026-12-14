'use strict';
let collection={}, verifying=null, lastApproval=null;
const flightKey=uid=>'psy-wings/1/'+(uid||'guest');

// Local progress is a convenience only. World ID, an attestation and a
// wallet-signed, confirmed contract call are required for ownership.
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
  verifying?.abort();
  collection={};lastApproval=null;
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
    intro:['Earn your wings',flightEnabled?'Launch first. You can verify with World ID and claim whenever you’re ready.':'Play without a wallet. Flights are saved here while NFT claims are offline.'],
    saved:['Flight saved','NFT claims are not open yet. Return in this browser to claim with World ID when they open.'],
    ready:['Flight saved','Claim whenever you’re ready. Verify with World ID, then approve the test PSY fee in Psy Wallet.'],
    claiming:['Confirming your flight','You can leave this page. Reconnect the same wallet to check the result.'],
    owned:['Psychonaut is yours','Your First Flight NFT is on Psy Staging. Bring your crew back for the weekly rescue.']
  };
  $('nft').dataset.stage=stage;
  const f=savedRoute();
  $('supply').textContent=owned?'✓ Ownership confirmed · Psy Staging':f?'✓ '+courses[f.mentor].role+' · '+jobs[f.mentor].options[f.mission]:'One per verified person · No seat limit';
  $('claim-guide').hidden=owned||stage==='claiming';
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
  const done=owned?4:saved||airborne?3:trained?2:catches.length===3?1:0;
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
async function verifierRequest(action,body,signal){
  const url=new URL(FLIGHT_ISSUER+'/'+action,location.href);
  if(url.protocol!=='https:' && !['127.0.0.1','localhost'].includes(url.hostname))throw Error('Verification is unavailable.');
  const response=await fetch(url,{method:'POST',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',
    headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.any([signal,AbortSignal.timeout(24000)])});
  const result=await response.json();
  if(!response.ok)throw Error(({
    already_bound:'This World ID is already linked to another pilot. Reconnect the original wallet.',
    invalid_proof:'Use a World ID 4.0 Proof of Human to claim. Your flight is saved.',
    expired:'Verification expired. Your flight is saved. Try again when ready.',
    replayed:'That verification has already been used. Start a new check with the same wallet.'
  })[result.error]||'Verification is unavailable. Your flight is saved.');
  return result;
}
async function authorizeFlight(flight){
  const key=JSON.stringify(flight);
  if(lastApproval?.key===key && lastApproval.value.deadline>collection.cp+2)return lastApproval.value;
  const dialog=$('verify-dialog'),controller=new AbortController();
  verifying=controller;
  const signal=controller.signal;
  $('verify-info').textContent='Confirm only for your own Psy Staging pilot '+flight.uid+'. Verification permanently links this reward to that wallet.';
  $('verify-status').textContent='Preparing World ID…';
  dialog.showModal();
  try{
    const [{collectProof},challenge]=await Promise.all([import('./vendor/world-client.js?v=8a98378d0b'),verifierRequest('challenge',flight,signal)]);
    signal.throwIfAborted();
    const proof=await collectProof(challenge,({url,qr})=>{
      if(signal.aborted)return;
      const link=new URL(url);
      if(link.protocol!=='https:')throw Error('Unexpected verification link.');
      $('verify-status').textContent='Scan with World App or open it on this phone. Requires an Orb-verified World ID.';
      $('verify-qr').src=qr;$('verify-qr').hidden=false;
      $('verify-link').href=link.href;$('verify-link').hidden=false;
    },signal);
    signal.throwIfAborted();
    $('verify-qr').hidden=true;$('verify-link').hidden=true;
    $('verify-status').textContent='Checking your proof…';
    const address=account;
    if(await walletUserId(address)!==flight.uid)throw Error('Reconnect the wallet you started with.');
    await checkSelectedWallet(address);
    signal.throwIfAborted();
    const value=await verifierRequest('verify',{ticket:challenge.ticket,proof},signal);
    signal.throwIfAborted();
    if(!validApproval(value,collection.cp))throw Error('Could not confirm eligibility. Verify again.');
    lastApproval={key,value};
    return value;
  }catch(error){
    if(signal.aborted)throw Error('Claim paused. Your flight is saved. Retry with the same wallet.');
    if(error instanceof TypeError || error instanceof SyntaxError)throw Error('Verification unavailable. Your flight is saved.');
    throw error;
  }finally{
    verifying=null;controller.abort();
    dialog.close();
    $('verify-qr').hidden=true;$('verify-qr').removeAttribute('src');
    $('verify-link').hidden=true;$('verify-link').removeAttribute('href');
    $('verify-info').textContent='';
  }
}
function validApproval(value,cp){
  return Number.isSafeInteger(cp) && Number.isInteger(value?.deadline) && value.deadline>cp && value.deadline<2**32 &&
    Array.isArray(value.signature) && value.signature.length===16 &&
    value.signature.every(x=>Number.isInteger(x)&&x>=0&&x<0xffffffff);
}
function bindCollection(){
  $('cid').textContent=FLIGHT_CONTRACT?'Contract '+CONTRACT_ID:'';
  $('availability').textContent=flightEnabled?'Claims are open on Psy Staging.':'Claims are not open yet. You can play and save your flight now.';
  $('claim-guide').onclick=()=>{$('rules').open=true};
  $('check-seat').onclick=refreshCollection;
  $('verify-cancel').onclick=()=>verifying?.abort();
  $('verify-dialog').oncancel=e=>{e.preventDefault();verifying?.abort()};
  $('connect').onclick=async()=>{
    const wantsClaim=flightEnabled && hasApplication();
    await connect();
    if(wantsClaim && user && !owned && !pendingClaim() && hasApplication())await claim();
  };
}
