const $ = id => document.getElementById(id);
const coordinator='https://coordinator-stg.psy-protocol.xyz';
const realm=n=>'https://realm'+n+'-stg.psy-protocol.xyz';
let mentor=null,trained=false,airborne=false;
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
   };
   return button;
 }));
 $('game').textContent=count===3?'All three crew members are aboard!':'Look for '+crew[count].name+' and tap their window.';
 academy();
 $('claim').disabled=!airborne||count!==3||walletBusy()||!eligible||owned;$('connect').disabled=walletBusy();
 window.renderRadio?.();
}
let payloadChoice=null;
function clearPilotView(){
 trained=false;airborne=false;payloadChoice=null;flightTask=null;
 window.clearRadio?.();
 $('copy-task').textContent='Copy mission link';
 $('feedback').textContent='';
}
function reset(){
 pilotProgress={};clearPilotView();mentor=null;
 start=Math.floor(Math.random()*3);catches=[];saveRescue();render()
}
function saveRescue(){try{sessionStorage.setItem('psy-flight-rescue',JSON.stringify({start,catches,mentor,pilots:pilotProgress}))}catch{}}
function savePilotProgress(){
 if(!user||!trained)return;
 pilotProgress[user]={trained:true,choice:payloadChoice,flight:flightTask,signal:cachedRadio?.uid===user?cachedRadio.signal:null};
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
 const rescued=catches.length===3, chosen=mentor!==null, identified=Boolean(user);
 document.body.classList.toggle('launched',airborne);
 $('mentors').hidden=!rescued||chosen;
 $('identity').hidden=!rescued||!chosen||identified;
 $('lesson').hidden=!rescued||!chosen||!identified||trained;
 $('radio').hidden=!rescued||!identified||!trained||airborne;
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
 $('beacon').hidden=!rescued||!identified||!trained||airborne;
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
 $('claim').hidden=!airborne||!eligible||owned;
 $('reset').disabled=walletBusy();
 if(!rescued){$('chapter').textContent='Crew rescue';$('brief').textContent='Tap the window with a crew member in it. Once everyone is aboard, choose a mentor.';return}
 const course=courses[mentor];
 $('chapter').textContent=!chosen?'Choose your mentor':!identified?'Get your Alliance ID':!trained?course.title:!airborne?'Cleared for launch':'Welcome to orbit, astronaut!';
 $('brief').textContent=!chosen?'Each mentor teaches one flight skill. Pick the one you want to learn.':!identified?crew[mentor].name+' has accepted you as a cadet.':!trained?crew[mentor].name+': '+course.story:!airborne?'Mission Control has cleared you for takeoff. Choose your mission, then launch when ready.':'Alliance astronaut '+user+' · Mentor: '+crew[mentor].name+'. '+(owned?'Your wallet holds the Season One Psychonaut NFT.':eligible?'Your Season One NFT is ready to claim.':'First flight complete. You need an event seat to claim the Season One NFT.');
 if(!chosen){$('mentors').replaceChildren(...crew.map((member,i)=>{
   const btn=document.createElement('button'),img=document.createElement('img');img.src=member.image;img.alt='';btn.append(img,member.name+' · '+courses[i].role);
   btn.onclick=()=>{mentor=i;saveRescue();render()};return btn
 }))}
 if(!$('lesson').hidden){$('lesson').replaceChildren(...course.choices.map((choice,i)=>{
   const btn=document.createElement('button');btn.textContent=choice;btn.onclick=()=>{
     trained=i===course.answer;$('feedback').textContent=trained?'Training complete. Your ship is ready.':'Read your mentor’s message and try again.';savePilotProgress();render()
   };return btn
 }))}
}
$('launch').onclick=()=>{try{flightTask=createMission(mentor,cachedRadio?.uid===user?cachedRadio.signal:null,payloadChoice)}catch{ $('feedback').textContent='Allow local storage so this browser can save your mission.';return}airborne=true;savePilotProgress();$('feedback').textContent='Liftoff! Your mission is in the flight log.';render()};
async function rpc(host,method,params){
 const res=await fetch(host,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'psy_'+method,params}),signal:AbortSignal.timeout(12000)});
 const j=await res.json();if(!res.ok||j.error||j.result==null)throw Error('Could not read the testnet. Try again.');return j.result;
}
async function network(){
 const cfg=await window.psy.request({method:'psy_getNetworkConfig'});
 if(!cfg.coordinator_configs?.some(c=>[].concat(c.rpc_url).some(url=>new URL(url).origin===coordinator)))throw Error('Switch Psy Wallet to Staging and reconnect.');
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
async function state(uid){
 const cp=await rpc(coordinator,'get_latest_checkpoint_id',[]);
 const hosts=await Promise.all([0,1].map(n=>rpc(realm(n),'check_user_id_in_realm',[uid])));
 const n=hosts.indexOf(true);if(n<0)throw Error('Could not find the realm for this account.');
 async function flag(host,who,slot){
   const packed=await rpc(host,'get_user_contract_state_tree_leaf_hash',[cp,who,CONTRACT_ID,Math.floor(slot/4)]);
   if(typeof packed!=='string'||!/^[a-f0-9]{64}$/i.test(packed))throw Error('Could not read the on-chain state.');
   const offset=(3-slot%4)*16;
   return BigInt('0x'+packed.slice(offset,offset+16))===1n;
 }
 return Promise.all([flag(realm(0),994800,uid),flag(realm(n),uid,16777217)]);
}
function clearAccount(accounts){
 generation++;announcedAccount=Array.isArray(accounts)?accounts[0]:null;
 clearPilotView();eligible=false;owned=false;account=null;user=null;
 $('receipt').hidden=true;$('wallet').textContent='Connect your wallet to check your status.';render()
}
async function connect(){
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
 [eligible,owned]=flags;account=address;user=uid;restorePilotProgress(uid);
 $('wallet').textContent='User '+uid+' · '+(owned?'Psychonaut NFT held':eligible?'Seat confirmed':'No seat yet. Give this ID to the event organizer.');
 const last=localStorage.getItem('psy'+CONTRACT_ID+'-tx-'+uid);if(last)showReceipt(last);
 }catch(e){if(current===generation)$('wallet').textContent=e.message}finally{busy=false;render()}
}
function showReceipt(hash){if(!/^(0x)?[a-f0-9]{64}$/i.test(hash))return;$('receipt').textContent='Transaction hash: '+hash;$('receipt').hidden=false}
function walletTxHash(raw){
 if(typeof raw==='string'){
   const value=raw.trim().replace(/^0x/i,'');
   if(/^[a-f\d]{64}$/i.test(value))return value.toLowerCase();
   try{return walletTxHash(JSON.parse(raw))}catch{return null}
 }
 if(!raw||typeof raw!=='object')return null;
 return walletTxHash(raw.content_hash??raw.tx_hash??raw.txHash??raw.sendTxHash??raw.transaction_hash??raw.hash??raw.result);
}
async function claim(){
 if($('claim').disabled)return;const current=generation,uid=user;busy=true;render();
 try{const id=await walletUserId(account);if(id!==uid||current!==generation)throw Error('Reconnect your current account.');
 $('wallet').textContent='Confirm in your wallet and wait for the proof.';
 const hash=walletTxHash(await window.psy.sendTransaction(account,{contract_id:BigInt(CONTRACT_ID),method_name:'claim',inputs:[start,...catches].map(BigInt)}));
 if(!/^(0x)?[a-f0-9]{64}$/i.test(hash))throw Error('No transaction hash returned. Check your NFT ownership again.');
 localStorage.setItem('psy'+CONTRACT_ID+'-tx-'+uid,hash);
 if(current!==generation)return;showReceipt(hash);$('wallet').textContent='Transaction submitted. Waiting for on-chain confirmation.';
 for(let i=0;i<24;i++){await new Promise(r=>setTimeout(r,2500));if(current!==generation)return;const [,held]=await state(uid);if(current!==generation)return;if(held){owned=true;$('wallet').textContent='User '+uid+' · Psychonaut ownership confirmed';return}}
 $('wallet').textContent='Confirmation pending. Reconnect later to check ownership.';
 }catch(e){if(current===generation)$('wallet').textContent=e.message}finally{busy=false;render()}
}
$('cid').textContent=CONTRACT_ID;$('reset').onclick=reset;$('connect').onclick=connect;$('claim').onclick=claim;
function bind(){window.psy?.on?.('accountsChanged',clearAccount);window.psy?.on?.('chainChanged',clearAccount)}
if(window.psy)bind();else window.addEventListener('psy#initialized',bind,{once:true});
try{
 const saved=JSON.parse(sessionStorage.getItem('psy-flight-rescue'));
 if(!saved||![0,1,2].includes(saved.start)||!Array.isArray(saved.catches)||saved.catches.length>3||!saved.catches.every((v,i)=>v===(saved.start+[0,2,1][i])%3))throw Error();
 start=saved.start;catches=saved.catches;mentor=[0,1,2].includes(saved.mentor)&&catches.length===3?saved.mentor:null;
 if(saved.pilots&&typeof saved.pilots==='object'&&!Array.isArray(saved.pilots))pilotProgress=saved.pilots;
 render()
}catch{reset()}
