'use strict';

const applicationKey = uid => 'psy-stage-request/' + APPLICATION_ID + '/' + uid;
let collection = {};
let supplyCheckpoint = -1;
let requestPoll = null;
let recoverableRequest = false;
const signingRequests = new Set();

function updateSupply(cp,issued) {
  if (!Number.isSafeInteger(cp) || cp < supplyCheckpoint) return;
  supplyCheckpoint = cp;
  $('supply').textContent = (SEASON_CAPACITY-issued)+' of '+SEASON_CAPACITY+' seats left · One per verified member';
}

async function readSupply() {
  try {
    const cp = await rpc(coordinator,'get_latest_checkpoint_id',[]);
    updateSupply(cp,await issuedSeats(cp));
  } catch {
    // The static cap stays visible when the public RPC is unavailable.
  }
}

function applyClaimState(flags) {
  [eligible,owned] = flags;
  collection = flags[2] || {};
  updateSupply(collection.cp,collection.issued);
  if (hasApplication() || eligible || owned) {
    stopRequestWatch();
    try { localStorage.removeItem(applicationKey(user)); } catch {}
  }
  // Only a last-seen hint for the arcade. The claim always reads Staging.
  try {
    sessionStorage.setItem('psy-flight-last',JSON.stringify({uid:user,event:true}));
  } catch {}
}

function hasApplication() {
  return Number.isInteger(collection.window) && collection.window >= 0 && collection.window < 3;
}

function claimRescueInputs() {
  if (hasApplication()) {
    const first = collection.window;
    return [first,first,(first+2)%3,(first+1)%3];
  }
  return airborne && catches.length === 3 ? [start,...catches] : null;
}

function requestRecord() {
  if (!user || eligible || owned || hasApplication()) return null;
  try { return localStorage.getItem(applicationKey(user)); } catch { return null; }
}

function stopRequestWatch() {
  clearTimeout(requestPoll);
  requestPoll = null;
  recoverableRequest = false;
}

function forgetCollection() {
  collection = {};
  stopRequestWatch();
  try { sessionStorage.removeItem('psy-flight-last'); } catch {}
}

function rewardStage() {
  if (owned) return 'owned';
  if (pendingClaim()) return 'claiming';
  if (eligible && claimRescueInputs()) return 'ready';
  if (eligible) return 'reserved';
  if (collection.issued === SEASON_CAPACITY) return 'full';
  if (hasApplication()) return 'review';
  if (requestRecord()) return 'submitting';
  if (airborne && user) return 'apply';
  return 'intro';
}

function renderCollection() {
  const stage = rewardStage();
  const copy = {
    intro:['Your path to the NFT','Launch, request a seat and verify your event membership. Once approved, sign the claim with the same wallet.'],
    reserved:['Your seat is confirmed','Complete your rescue, training and launch to unlock the claim.'],
    apply:['Request your seat','You’ve earned your wings. Sign once to send your rescue record to the event organizer for review.'],
    submitting:['Request submitted for signing','Check Psy Wallet for the transaction. Refresh here to confirm that your request is on-chain.'],
    review:['Waiting for event verification','Your signed request is on-chain. Show your request ID to the organizer at check-in. Return with this wallet after approval.'],
    full:['All 64 seats have been assigned','You can still fly and earn a weekly patch. Only pilots with an assigned seat can claim this season.'],
    ready:['Your NFT is ready','Confirm the claim in Psy Wallet. The wallet shows the fee in test PSY before signing.'],
    claiming:['Checking your claim','We’ll check your on-chain balance. You can return with this wallet at any time.'],
    owned:['Psychonaut is yours','Your wallet holds the Season One collectible. Bring your crew back for the next weekly rescue.']
  };
  $('nft').dataset.stage = stage;
  $('reward-title').textContent = copy[stage][0];
  $('reward-copy').textContent = copy[stage][1];
  $('identity').hidden = Boolean(user);
  $('connect').disabled = walletBusy();
  $('connect').textContent = busy && !user ? 'Connecting…' : 'Connect Psy Wallet';
  $('request-panel').hidden = stage !== 'apply';
  $('request-seat').disabled = walletBusy();
  $('claim').hidden = !['ready','claiming'].includes(stage);
  $('claim').textContent = stage === 'claiming' ? 'Check claim' : 'Claim Psychonaut NFT';
  $('claim').disabled = $('claim').hidden || walletBusy();
  $('claim-recover').hidden = !canRecoverClaim();
  $('claim-recover').disabled = walletBusy();
  $('check-seat').hidden = !user || stage === 'claiming';
  $('check-seat').disabled = walletBusy();
  $('request-recover').hidden = stage !== 'submitting' || !recoverableRequest || signingRequests.has(user);
  $('request-recover').disabled = walletBusy();
  $('review-info').hidden = stage !== 'review';
  $('community').hidden = !['review','apply'].includes(stage);
  const events='https://services-stg.psy-protocol.xyz/api/v1/events?user_ids='+user+'&contract_ids=';
  if(stage==='review')$('request-event').href=events+APPLICATION_ID;
  else $('request-event').removeAttribute('href');
  if(owned)$('mint-event').href=events+CONTRACT_ID;
  else $('mint-event').removeAttribute('href');
  $('copy-application').textContent = 'Copy request ID · '+APPLICATION_ID+' / '+user;
  const hash = walletTxHash(requestRecord());
  $('request-receipt').hidden = !hash;
  $('request-receipt').textContent = hash ? 'Request transaction · '+hash : '';
  $('proof').hidden = !owned;
  const shortToken=collection.token ? ' · Token 0x'+collection.token.slice(0,6)+'…'+collection.token.slice(-6) : '';
  $('token-summary').textContent = owned ? 'Contract '+CONTRACT_ID+shortToken : '';
  $('token-detail').textContent = owned ? 'Checkpoint '+collection.cp+' · '+(collection.token ? 'Token ID 0x'+collection.token : 'Refresh to load token ID.') : '';
  $('back-arcade').hidden = !['full','review','owned','claiming'].includes(stage);
  $('back-arcade').textContent = owned ? 'Open my locker →' : 'Fly the weekly rescue →';
  $('back-arcade').href = owned ? 'arcade/?view=locker' : 'arcade/?view=weekly';
  $('reward-jump').hidden = !(airborne || (mentor !== null && !user));
  $('reward-jump').textContent = !user ? 'Connect your wallet ↓' : copy[stage][0]+' →';
  const done = owned ? 4 : airborne || hasApplication() ? 3 : trained ? 2 : catches.length === 3 ? 1 : 0;
  document.querySelectorAll('.flight-path li').forEach((item,i) => {
    item.classList.toggle('done',i<done);
    if(i===done)item.setAttribute('aria-current','step');
    else item.removeAttribute('aria-current');
  });
}

function checkInText() {
  if (owned) return 'Pilot '+user+' · Ownership confirmed on Psy Staging.';
  if (eligible) return 'Pilot '+user+' · Seat confirmed.';
  if (hasApplication()) return 'Request '+APPLICATION_ID+' / '+user+' · Recorded on Psy Staging.';
  return 'Pilot '+user+' · Psy Staging';
}

async function refreshCollection(recover=false) {
  if(!user || walletBusy())return;
  const uid=user, epoch=generation;
  busy=true;
  $('wallet').textContent='Reading Psy Staging…';
  render();
  try {
    const flags=await state(uid);
    if(epoch!==generation || uid!==user)return;
    applyClaimState(flags);
    if(requestRecord() && recover) {
      localStorage.removeItem(applicationKey(uid));
      stopRequestWatch();
    }
    $('wallet').textContent=requestRecord()?'Request not confirmed yet. Check wallet activity before trying again.':checkInText();
    recoverableRequest=Boolean(requestRecord());
  } catch (e) {
    if(epoch===generation)$('wallet').textContent=e.message;
  } finally {busy=false;render()}
}

function watchRequest() {
  stopRequestWatch();
  if(!requestRecord())return;
  const epoch=generation, uid=user;
  let attempts=0;
  async function poll() {
    if(epoch!==generation || !requestRecord())return;
    if(!walletBusy()){
      try {
        const flags=await state(uid);
        if(epoch!==generation || !requestRecord() || walletBusy())return;
        applyClaimState(flags);
        if(!requestRecord()){
          $('wallet').textContent=checkInText();
          render();
          return;
        }
      } catch {if(epoch!==generation)return}
      if(++attempts>=12){
        recoverableRequest=true;
        $('wallet').textContent='Confirmation pending. Check wallet activity, then refresh your NFT status.';
        render();
        return;
      }
    }
    requestPoll=setTimeout(poll,3500);
  }
  requestPoll=setTimeout(poll,2000);
}

async function requestSeat() {
  if(walletBusy() || !user || rewardStage()!=='apply' || signingRequests.has(user))return;
  const uid=user, epoch=generation, address=account;
  const current=()=>epoch===generation && uid===user;
  const key=applicationKey(uid);
  const route=claimRescueInputs();
  if(!route)return;
  let holdingWallet=true;
  busy=true;render();
  $('wallet').textContent='Checking the wallet and available seats…';
  async function submit(){
    const active=await walletUserId(address);
    if(!current() || active!==uid)throw Error('Wallet changed. Reconnect to continue.');
    const flags=await state(uid);
    if(!current())return;
    applyClaimState(flags);
    if(rewardStage()!=='apply'){$('wallet').textContent=checkInText();return}
    await checkSelectedWallet(address);
    if(!current() || requestRecord())return;
    try { localStorage.setItem(key,'awaiting-wallet'); }
    catch { throw Error('Allow site storage to save your request before signing.'); }
    $('wallet').textContent='Confirm your seat request in Psy Wallet.';
    signingRequests.add(uid);
    const slowWallet=setTimeout(()=>{
      holdingWallet=false;
      busy=false;
      if(current()){
        $('wallet').textContent='Waiting for Psy Wallet. You can check Staging while the proof runs.';
        watchRequest();
      }
      render();
    },90000);
    try {
      const response=await window.psy.sendTransaction(address,{
        contract_id:BigInt(APPLICATION_ID), method_name:'request_seat', inputs:route.map(BigInt)
      });
      const hash=walletTxHash(response);
      if(hash && localStorage.getItem(key)==='awaiting-wallet')localStorage.setItem(key,hash);
      else if(response?.success===false){localStorage.removeItem(key);throw Error(response.message || 'Request declined.')}
    }catch(e){
      if(Number(e.code)===4001 || /declined|reject|cancell?ed|^insufficient (?:funds|balance|gas)|^failed to send request to wallet/i.test(e.message))localStorage.removeItem(key);
      throw e;
    }finally{clearTimeout(slowWallet);signingRequests.delete(uid)}
    if(current() && requestRecord())$('wallet').textContent='Checking your rescue record on Psy Staging…';
  }
  try {
    if(navigator.locks)await navigator.locks.request(key,{ifAvailable:true},lock=>{
      if(!lock)throw Error('Another tab is handling your seat request.');
      return submit();
    });
    else await submit();
  }catch(e){
    if(current())$('wallet').textContent=e.message;
  }finally{
    if(holdingWallet)busy=false;
    if(current())watchRequest();
    render();
  }
}

function bindCollection() {
  $('request-seat').onclick=requestSeat;
  $('check-seat').onclick=()=>refreshCollection();
  $('request-recover').onclick=()=>{
    if(!requestRecord() || !recoverableRequest || signingRequests.has(user) || !confirm('Has Psy Wallet confirmed that this request failed or was cancelled? Clear the saved attempt only if it failed.'))return;
    if(navigator.locks){
      navigator.locks.request(applicationKey(user),{ifAvailable:true},lock=>{
        if(lock)return refreshCollection(true);
        $('wallet').textContent='Another tab is still handling your request.';
      });
    }else refreshCollection(true);
  };
  $('copy-application').onclick=async()=>{
    const id='Psy Staging · First Flight · Request '+APPLICATION_ID+' / '+user;
    try{await navigator.clipboard.writeText(id);$('copy-application').textContent='Request ID copied'}
    catch{window.prompt('Copy your request ID',id)}
  };
  window.addEventListener('storage',event=>{
    if(user && event.key===applicationKey(user)){
      if(event.newValue===null && !walletBusy())void refreshCollection();
      else {watchRequest();render()}
    }
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden || walletBusy() || rewardStage()!=='review')return;
    void refreshCollection();
  });
  readSupply();
}
