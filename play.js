const $ = id => document.getElementById(id);
let mentor=null,trained=false,airborne=false,guest=false;
const rescueKey=eventEdition?'psy-flight-rescue':'psy-first-flight-rescue';
let start, catches, account, user, eligible=false, owned=false, busy=false, radioSigning=false, generation=0;
let pilotProgress={}, announcedAccount=null;
const crew=[
 {name:'Psychonaut',image:'psychonaut.png'},
 {name:'66',image:'66.png'},
 {name:'Ghost',image:'ghost.png'}
];
function walletBusy(){return busy || radioSigning}
function render(){
 const count=catches.length;
 $('crew').replaceChildren(...crew.map((member,i)=>{
   const marker=document.createElement('li');
   marker.textContent=(i<count?'✓ ':'')+member.name;
   if(i===count)marker.setAttribute('aria-current','step');
   return marker;
 }));
 const target=(start+[0,2,1][count])%3;
 $('moves').textContent='Crew aboard: '+count+' / 3';
 $('board').replaceChildren(...[0,1,2].map(i=>{
   const button=document.createElement('button');
   button.className='port';button.disabled=count===3;
   const visible=i===target;
   button.ariaLabel=visible?'Rescue '+crew[count].name:'Empty window '+(i+1);
   if(visible){
     const image=document.createElement('img');
     image.src=crew[count].image;image.alt=crew[count].name;button.append(image);
   }else{button.textContent='✧'}
   button.onclick=()=>{
     if(!visible){$('game').textContent='Try another window.';return}
     catches.push(i);saveRescue();render();
     if(catches.length===3)$('chapter').focus();
     else $('board').querySelector('button[aria-label^=Rescue]').focus({preventScroll:true});
   };
   return button;
 }));
 $('game').textContent=count===3?'All three crew members are aboard!':'Look for '+crew[count].name+' and tap their window.';
 academy();
 renderCollection();
 window.renderRadio?.();
}
let payloadChoice=null;
function clearPilotView(){
 guest=false;trained=false;airborne=false;payloadChoice=null;flightTask=null;
 window.clearRadio?.();
 $('copy-task').textContent='Copy mission link';
 $('feedback').textContent='';
}
function reset(){
 pilotProgress={};clearPilotView();mentor=null;
 start=Math.floor(Math.random()*3);catches=[];saveRescue();render()
}
function saveRescue(){try{sessionStorage.setItem(rescueKey,JSON.stringify({start,catches,mentor,guest,pilots:pilotProgress}))}catch{}}
function savePilotProgress(){
 if((!user&&!guest)||!trained)return;
 pilotProgress[user||'guest']={trained:true,choice:payloadChoice,flight:flightTask,signal:user&&cachedRadio?.uid===user?cachedRadio.signal:null};
 saveRescue();
}
function restorePilotProgress(uid){
 const saved=pilotProgress[uid];
 if(mentor===null||saved?.trained!==true)return;
 trained=true;
 payloadChoice=[0,1].includes(saved.choice)?saved.choice:null;
 if(Number.isInteger(saved.signal)&&saved.signal>=0&&saved.signal<=255){
   cachedRadio={uid,signal:saved.signal};
   $('radio-status').textContent='Last confirmed signal in this tab: '+saved.signal+'.';
 }
 const flight=saved.flight;
 if(!flight||payloadChoice===null||flight.choice!==payloadChoice||flight.mentor!==mentor||
    !Number.isSafeInteger(flight.week)||!Number.isInteger(flight.signal)||flight.signal<0||flight.signal>255||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(flight.id))return;
 flightTask=flight;airborne=true;
}
const courses=[
 {role:'Navigator',title:'Line up with the beacon',story:'The station is flashing a blue diamond. Pick the matching shape to line up for docking.',choices:['○ Circle','◇ Diamond','△ Triangle'],answer:1},
 {role:'Engineer',title:'Power up the engine',story:'The engine is warm, but its power light is off. Which switch do you flip?',choices:['Connect power','Turn on cabin lights','Open the hatch'],answer:0},
 {role:'Radio operator',title:'Answer Mission Control',story:'Mission Control calls, “Echo, are you in position?” Choose your reply.',choices:['Stay silent','Send a distress call','Echo, in position'],answer:2}
];
function academy(){
 const rescued=catches.length===3, chosen=mentor!==null, identified=Boolean(user)||guest;
 if(!eventEdition){$('guest').hidden=!rescued||!chosen||identified;$('guest').disabled=walletBusy()}
 document.body.classList.toggle('launched',airborne);
 $('mentors').hidden=!rescued||chosen;
 $('rescue').classList.toggle('rescued',rescued);
 $('lesson').hidden=!rescued||!chosen||!identified||trained;
 $('radio').hidden=!rescued||!user||!trained||airborne;
 $('destination').textContent=airborne?'Flight destination · '+world(flightTask.week):'This week’s destination · '+world(weekNumber());
 $('assignment').hidden=!rescued||!identified||!trained||airborne;
 if(!$('assignment').hidden){
   const job=jobs[mentor];
   $('assignment-title').textContent=world(weekNumber())+' · '+job.title;
   $('assignment-brief').textContent=job.prompt;
   $('assignment-options').replaceChildren(...job.options.map((label,i)=>{
     const button=document.createElement('button');button.textContent=label;button.setAttribute('aria-pressed',String(payloadChoice===i));
     button.onclick=()=>{payloadChoice=i;savePilotProgress();render();$('launch').focus()};return button
   }));
 }
 $('beacon').hidden=!rescued||!user||!trained||airborne;
 window.renderBeacon?.();
 $('launch').disabled=walletBusy()||payloadChoice===null;
 $('launch').hidden=!rescued||!identified||!trained||airborne;
 $('flight-share').hidden=!airborne;
 if(airborne && chosen){
   const teacher=crew[mentor];
   const message=teacher.name+' left a mission on '+world(flightTask.week)+'. Your target is “'+jobs[mentor].options[flightTask.choice]+'”. Next, '+jobs[mentor].action+'.';
   $('share-mentor').src=teacher.image;
   $('share-copy').textContent=message;
   const intent=new URL('https://twitter.com/intent/tweet');
   intent.searchParams.set('text',message);
   intent.searchParams.set('url',taskURL(flightTask));
   $('share-x').href=intent.href;
 }

 $('reset').disabled=walletBusy();
 if(!rescued){
   const returning=owned || hasApplication();
   $('chapter').textContent=returning?'Fly again':'Crew rescue';
   $('brief').textContent=returning?'Your rescue is on record. Play again for a new flight postcard, or check your NFT status.':'Each rescue brings a new mentor aboard. Choose one after the third pickup.';
   return;
 }
 const course=courses[mentor];
 $('chapter').textContent=!chosen?'Choose your mentor':!identified?(eventEdition?'Get your Alliance ID':'Ready for training?'):!trained?course.title:!airborne?'Cleared for launch':'Welcome to orbit, astronaut!';
 $('brief').textContent=!chosen?'Each mentor teaches one flight skill. Pick the one you want to learn.':!identified?crew[mentor].name+' has accepted you as a cadet.'+(eventEdition?'':' Start now or connect Psy Wallet for the optional radio and beacon labs.'):!trained?crew[mentor].name+': '+course.story:!airborne?'Mission Control has cleared you for takeoff. Choose your mission, then launch when ready.':'Alliance astronaut '+user+' · Mentor: '+crew[mentor].name+'. '+(owned?'Your wallet holds the Season One Psychonaut NFT.':eligible?'Claim your NFT in the Psychonaut panel.':'Your flight is recorded. Check your NFT status for the next step.');
 if(!eventEdition && airborne){
   $('brief').textContent=crew[mentor].name+' guided you to '+world(flightTask.week)+'. Your mission for the next pilot is “'+jobs[mentor].options[flightTask.choice]+'”.';
 }
 if(!chosen){$('mentors').replaceChildren(...crew.map((member,i)=>{
   const btn=document.createElement('button'),img=document.createElement('img');img.src=member.image;img.alt='';btn.append(img,member.name+' · '+courses[i].role);
   btn.onclick=()=>{mentor=i;saveRescue();render();if(!user)$(eventEdition?'connect':'guest').focus();else $('chapter').focus()};return btn
 }))}
 if(!$('lesson').hidden){$('lesson').replaceChildren(...course.choices.map((choice,i)=>{
   const btn=document.createElement('button');btn.textContent=choice;btn.onclick=()=>{
     trained=i===course.answer;$('feedback').textContent=trained?'Training complete. Your ship is ready.':'Read your mentor’s message and try again.';savePilotProgress();render();if(trained)$('assignment-options').querySelector('button').focus()
   };return btn
 }))}
}
if(!eventEdition)$('guest').onclick=()=>{guest=true;saveRescue();render();$('lesson').querySelector('button').focus()};
$('launch').onclick=()=>{
 if(!trained||airborne||walletBusy()||(!user&&!guest)||payloadChoice===null)return;
 try{
   flightTask=createMission(mentor,user&&cachedRadio?.uid===user?cachedRadio.signal:null,payloadChoice);
   if(!eventEdition)saveWings();
 }catch{
   $('feedback').textContent='Allow local storage so this browser can save your mission.';return;
 }
 airborne=true;savePilotProgress();
 $('feedback').textContent=eventEdition?'Liftoff! Your mission is in the flight log.':'';
 render();$('nft').focus();
};
async function network(){
 const cfg=await window.psy.request({method:'psy_getNetworkConfig'});
 if(!cfg.coordinator_configs?.some(c=>[].concat(c.rpc_url).some(url=>new URL(url).origin===coordinator)))throw Error('Switch Psy Wallet to Staging and reconnect.');
}
async function checkSelectedWallet(address){
 if(typeof window.psy?.accounts!=='function')return;
 const epoch=generation;
 let timer;
 try{
   const selected=await Promise.race([
     window.psy.accounts(),
     new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Unlock Psy Wallet and try again.')),12000)})
   ]);
   if(epoch!==generation || selected?.[0]!==address){
     if(epoch===generation)clearAccount();
     throw Error('Reconnect the active Psy Wallet account.');
   }
 }finally{clearTimeout(timer)}
}
async function walletUserId(address){
 let timer;
 try{
   return await Promise.race([
     (async()=>{
       await network();
       return Number(await window.psy.request({method:'psy_getUserId',params:[address]}));
     })(),
     new Promise((_,reject)=>{
       timer=setTimeout(()=>reject(Error('Psy Wallet timed out while checking the active account. Unlock the extension and try again.')),12000);
     })
   ]);
 }finally{clearTimeout(timer)}
}
function clearAccount(accounts){
 generation++;announcedAccount=Array.isArray(accounts)?accounts[0]:null;
 clearPilotView();forgetCollection();eligible=false;owned=false;account=null;user=null;
 $('receipt').hidden=true;$('wallet').textContent='Connect your wallet to check your status.';render()
}
async function connect(){
 const fromGuest=guest;
 clearAccount();busy=true;render();
 let current=generation;
 try{
 if(!window.psy)throw Error('Open this page in a browser with the Psy Wallet extension installed.');
 const [address]=await window.psy.requestAccounts();if(!address)throw Error('Wallet connection declined.');
 // The extension may announce the approved account while its prompt is open.
 if(current!==generation&&announcedAccount!==address)return;
 current=generation;
 const uid=await walletUserId(address);if(!Number.isSafeInteger(uid)||uid<=0)throw Error('Register your wallet on Staging first.');
 const flags=await state(uid);if(current!==generation)throw Error('Your account changed. Reconnect to continue.');
 await checkSelectedWallet(address);
 if(current!==generation)return;
 account=address;user=uid;applyClaimState(flags);
 if(fromGuest && !pilotProgress[uid] && pilotProgress.guest){
   pilotProgress[uid]=pilotProgress.guest;delete pilotProgress.guest;
 }
 restorePilotProgress(uid);saveRescue();
 $('wallet').textContent=checkInText();
 restoreClaim();
 if(eventEdition)watchRequest();
 }catch(e){if(current===generation)$('wallet').textContent=e.message}finally{
   busy=false;
   if(!user && fromGuest && current===generation){
     guest=true;restorePilotProgress('guest');
   }
   render();
   if(user&&mentor!==null&&!trained&&!owned&&!hasApplication()&&!pendingClaim())$('chapter').focus();
 }
}
function showReceipt(hash){if(!/^(0x)?[a-f0-9]{64}$/i.test(hash))return;$('receipt').textContent='Claim transaction · '+hash;$('receipt').hidden=false}
function walletTxHash(raw){
 if(typeof raw==='string'){
   const value=raw.trim().replace(/^0x/i,'');
   if(/^[a-f\d]{64}$/i.test(value))return value.toLowerCase();
   try{return walletTxHash(JSON.parse(raw))}catch{return null}
 }
 if(!raw||typeof raw!=='object')return null;
 return walletTxHash(raw.content_hash??raw.tx_hash??raw.txHash??raw.sendTxHash??raw.transaction_hash??raw.hash??raw.result);
}
// Keep legacy transaction hashes readable. The marker also survives a reload
// between opening the wallet and receiving its response.
const claimKey=uid=>'psy'+CONTRACT_ID+'-tx-'+uid;
const awaitingWallet='awaiting-wallet';
const signingClaims=new Set();
let claimWatch=null;
function claimRecord(uid=user){
 if(!uid)return null;
 try{
   const saved=localStorage.getItem(claimKey(uid));
   return saved===awaitingWallet?saved:walletTxHash(saved);
 }catch{return null}
}
function pendingClaim(){return !owned&&Boolean(claimRecord())}
function canRecoverClaim(){
 return Boolean(claimWatch?.recover&&claimWatch.current()&&!owned&&!signingClaims.has(user));
}
function showClaimOwnership(uid){
 claimWatch=null;
 $('wallet').textContent='Pilot '+uid+' · Psychonaut ownership confirmed.';
 render();
}
async function watchClaim(record,once=false){
 const uid=user,epoch=generation;
 const current=()=>claimWatch===watch&&generation===epoch&&user===uid&&claimRecord(uid)===record;
 const watch=claimWatch={current,recover:false};
 const deadline=Date.now()+60000;
 // A confirmed contract call can still return HTTP 404 from the deployment
 // receipt service. Only this pilot's on-chain balance proves ownership.
 $('wallet').textContent=record===awaitingWallet?'No claim hash yet. Check Psy Wallet activity while we check ownership.':'Claim submitted. Checking on-chain ownership…';
 let unavailable=false;
 do{
   let flags;
   try{flags=await state(uid)}catch{ /* Retry transient RPC failures. */ }
   if(!current()||owned)return;
   unavailable=!flags;
   if(flags){
     applyClaimState(flags);
     if(owned){showClaimOwnership(uid);return}
   }
   if(once||Date.now()>=deadline)break;
   await new Promise(resolve=>setTimeout(resolve,2500));
 }while(current());
 if(!current())return;
 watch.recover=true;
 $('wallet').textContent=(unavailable?'Could not read Staging.':'Confirmation pending.')+' Check Psy Wallet activity. Select “Check claim” to check ownership again without signing.';
 render();
}
function restoreClaim(){
 claimWatch=null;
 const record=claimRecord();
 $('receipt').hidden=true;
 if(record&&record!==awaitingWallet)showReceipt(record);
 if(record&&!owned)void watchClaim(record);
}
// Serialize submissions and recovery across tabs. Recheck the record inside
// the lock because another tab may have started while the wallet was opening.
async function withClaimLock(uid,action){
 if(!navigator.locks)return action();
 return navigator.locks.request(claimKey(uid),{ifAvailable:true},lock=>{
   if(!lock)throw Error('Another tab is handling this claim. Check Psy Wallet activity before continuing.');
   return action();
 });
}
async function recoverClaim(){
 if(walletBusy()||!canRecoverClaim())return;
 const watch=claimWatch,uid=user;
 if(!window.confirm('Only continue if Psy Wallet shows this claim failed or was cancelled. If it is pending, keep waiting. Clear the saved attempt and check ownership?'))return;
 busy=true;render();
 try{
   await withClaimLock(uid,async()=>{
     const flags=await state(uid);
     if(!watch.current())return;
     applyClaimState(flags);
     if(owned){showClaimOwnership(uid);return}
     localStorage.removeItem(claimKey(uid));
     claimWatch=null;$('receipt').hidden=true;
     $('wallet').textContent='Saved attempt cleared. No new transaction was sent.';
   });
 }catch(e){if(watch.current())$('wallet').textContent=e.message}
 finally{busy=false;render()}
}
async function claim(){
 if(!user||owned||walletBusy()||$('claim').disabled)return;
 const epoch=generation,uid=user,address=account,record=claimRecord();
 // The storage event from a second tab can arrive after the click. A
 // visible “Check claim” must stay read-only even if its marker just vanished.
 if(!record&&$('nft').dataset.stage==='claiming'){
   restoreClaim();
   return refreshCollection();
 }
 const current=()=>generation===epoch&&uid===user;
 let holdingWallet=true;
 busy=true;render();
 try{
   if(record){await watchClaim(record,true);return}
   if(!eligible||!claimRescueInputs()||signingClaims.has(uid))return;
   $('wallet').textContent='Checking your wallet and NFT ownership…';
   const id=await walletUserId(address);
   if(!current()||id!==uid)throw Error('Reconnect your current account.');
   const flags=await state(uid);
   if(!current())return;
   applyClaimState(flags);
   if(owned){showClaimOwnership(uid);return}
   if(!eligible)throw Error(eventEdition?'Your seat is not confirmed. Check your seat before claiming.':'NFT claims are not open yet.');
   await checkSelectedWallet(address);
   if(!current())return;
   let inputs=claimRescueInputs();
   if(!inputs)throw Error('Could not verify your rescue. Refresh NFT status before claiming.');
   await withClaimLock(uid,async()=>{
     if(!current())return;
     if(claimRecord(uid)){restoreClaim();return}
     if(!eventEdition){
       const [pilot,start,first,second,third,mentor,answer,mission]=inputs;
       const flight={cid:CONTRACT_ID,uid:pilot,start,first,second,third,mentor,answer,mission};
       $('wallet').textContent='Confirm your World ID to claim. Your flight is saved.';
       const approval=await authorizeFlight(flight);
       if(!current())return;
       // World App can keep focus for minutes. Re-read both network and owner.
       const [fresh,active]=await Promise.all([state(uid),walletUserId(address)]);
       if(!current())return;
       if(active!==uid)throw Error('Reconnect your original wallet.');
       applyClaimState(fresh);
       if(owned){showClaimOwnership(uid);return}
       if(!eligible || !validApproval(approval,collection.cp))throw Error('Verification expired. Retry with this wallet.');
       await checkSelectedWallet(address);
       if(!current()||claimRecord(uid))return;
       inputs=[...inputs,approval.deadline,...approval.signature];
       // Preserve the verified route if the player declines the wallet popup.
       const {cid,uid:boundUid,...route}=flight;
       localStorage.setItem(flightKey(boundUid),JSON.stringify(route));
       if(JSON.stringify(savedFlight(null))===JSON.stringify(route))localStorage.removeItem(flightKey(null));
     }
     const key=claimKey(uid);
     try{localStorage.setItem(key,awaitingWallet)}
     catch{throw Error('Allow site storage to save your claim before signing.')}
     $('wallet').textContent='Confirm the claim in Psy Wallet and wait for the proof.';
     // A proof can outlast the popup. Allow read-only checks while keeping
     // the submission lock until this wallet request actually settles.
     signingClaims.add(uid);
     const slowWallet=setTimeout(()=>{
       holdingWallet=false;busy=false;
       if(current())restoreClaim();
       render();
     },90000);
     let result;
     try{
       result=await window.psy.sendTransaction(address,{contract_id:BigInt(CONTRACT_ID),method_name:'claim',inputs:inputs.map(BigInt)});
     }catch(e){
       // Timeouts and malformed responses do not prove that submission failed.
       const reason=String(e?.message||e);
       const rejected=Number(e?.code)===4001||/^(?:(?:user|wallet|request|transaction) )?(?:reject(?:ed)?|declined|cancelled|canceled|denied)\b/i.test(reason);
       const unsent=/^failed to send request to wallet|^insufficient (?:funds|balance|gas)|^wallet not found/i.test(reason);
       if(rejected||unsent){
         localStorage.removeItem(key);
         throw Error(rejected?'Claim cancelled in Psy Wallet.':reason);
       }
     }finally{clearTimeout(slowWallet);signingClaims.delete(uid)}
     const hash=walletTxHash(result);
     if(!hash&&result?.success===false){
       localStorage.removeItem(key);
       throw Error(result.message||'The wallet could not submit your claim.');
     }
     if(hash){
       try{localStorage.setItem(key,hash)}catch{ /* Keep the pre-approval marker. */ }
     }
     if(user!==uid)return;
     restoreClaim();
     if(hash&&$('receipt').hidden)showReceipt(hash);
   });
 }catch(e){if(current()&&!owned)$('wallet').textContent=e?.message||'Could not complete the claim. Check Psy Wallet activity.'}
 finally{if(holdingWallet)busy=false;render()}
}
window.addEventListener('storage',event=>{
 if(!user||event.key!==claimKey(user))return;
 restoreClaim();
 if(!owned&&!claimRecord())$('wallet').textContent='The saved claim was cleared in another tab. Check Psy Wallet activity before claiming.';
 render();
});
$('claim-recover').onclick=recoverClaim;
$('cid').textContent=CONTRACT_ID;$('reset').onclick=reset;$('connect').onclick=connect;$('claim').onclick=claim;
function bind(){window.psy?.on?.('accountsChanged',clearAccount);window.psy?.on?.('chainChanged',clearAccount)}
if(window.psy)bind();else window.addEventListener('psy#initialized',bind,{once:true});
try{
 const saved=JSON.parse(sessionStorage.getItem(rescueKey));
 if(!saved||![0,1,2].includes(saved.start)||!Array.isArray(saved.catches)||saved.catches.length>3||!saved.catches.every((v,i)=>v===(saved.start+[0,2,1][i])%3))throw Error();
 start=saved.start;catches=saved.catches;mentor=[0,1,2].includes(saved.mentor)&&catches.length===3?saved.mentor:null;
 if(saved.pilots&&typeof saved.pilots==='object'&&!Array.isArray(saved.pilots))pilotProgress=saved.pilots;
 render()
}catch{reset()}

bindCollection();
