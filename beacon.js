const beaconKey=uid=>'psy-staging-cadet-beacon-v1-'+uid;
const receiptBase='https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/';
let displayedPilot,beaconInProgress=false;
function beaconProgress(uid){return JSON.parse(localStorage.getItem(beaconKey(uid))||'{}')}
function persistBeacon(uid,data){localStorage.setItem(beaconKey(uid),JSON.stringify(data))}
function renderBeacon(){
 if(displayedPilot!==user){$('beacon-status').textContent='';displayedPilot=user}
 if(!user)return;
 const record=beaconProgress(user);
 $('build-beacon').hidden=Boolean(record.hash);
 $('verify-beacon').hidden=!record.hash;
 $('test-beacon').hidden=!record.id||Boolean(record.complete)||Boolean(record.signalHash);
 for(const id of ['build-beacon','verify-beacon','test-beacon'])$(id).disabled=busy||radioSigning;
 $('build-beacon').textContent=radioSigning?'Waiting for transmission…':busy?(beaconInProgress?'Deploying beacon…':'Waiting for wallet…'):'Sign and deploy beacon';
 $('beacon-wait').textContent=radioSigning?'Your wallet is processing the radio transmission. You can deploy once it returns a transaction hash or an error.':busy&&!beaconInProgress?'Your wallet is handling another request. Open Psy Wallet and confirm or cancel it to continue.':'';
 $('beacon-record').textContent=record.hash?
  (record.id?'My beacon #'+record.id:'Deployment pending')+' · Deployment transaction: '+record.hash+
  (record.signalHash?' · Signal transaction: '+record.signalHash:'')+
  (record.complete?' · Training complete. Signal 42 verified':''):'';
}
async function verifyDeployment(uid,record){
 const res=await fetch(receiptBase+record.hash,{cache:'no-store',signal:AbortSignal.timeout(12000)});
 if(res.status===404)return null;
 if(!res.ok)throw Error('The staging receipt service is temporarily unavailable.');
 const {data}=await res.json();
 if(!data||data.status!=='included')return null;
 const id=data.result?.contract_id;
 if(data.tx_type!=='DeployContract'||data.content_hash!==record.hash||Number(data.owner_user_id)!==uid||!Number.isSafeInteger(id)||id<=0)throw Error('The deployment receipt does not match this account.');
 return id;
}
async function beaconAction(action){
 if(busy||radioSigning||!trained||!user||airborne)return;
 const uid=user,address=account,epoch=generation,record=beaconProgress(uid);
 const current=()=>epoch===generation&&uid===user;
 const report=message=>{if(current())$('beacon-status').textContent=message};
 beaconInProgress=true;busy=true;render();
 report('Checking your wallet network and account…');
 try{
   let timeout;
   let walletUid;
   try{
     walletUid=await Promise.race([
       (async()=>{await network();return Number(await window.psy.request({method:'psy_getUserId',params:[address]}))})(),
       new Promise((_,reject)=>{timeout=setTimeout(()=>reject(Error('Wallet timed out. Open and unlock Psy Wallet, handle any pending requests, then try again.')),12000)})
     ]);
   }finally{clearTimeout(timeout)}
   if(!current()||walletUid!==uid)throw Error('Your wallet account changed. Reconnect to continue.');
   if(action==='deploy'){
     if(record.hash)return;
     const response=await fetch('cadet-beacon.json',{signal:AbortSignal.timeout(12000)});if(!response.ok)throw Error('Could not load the beacon template.');
     const artifact=await response.json();
     if(!current())return;
     report('Check the Psy Wallet confirmation window. After approving deployment, wait for the wallet to generate the proof.');
     const raw=await window.psy.request({method:'psy_deployContract',params:[address,artifact.circuit_definitions,artifact.abi]});
     record.hash=walletTxHash(raw);if(!record.hash)throw Error('Could not read the deployment hash. Check your wallet activity before trying again.');
     persistBeacon(uid,record);
   }
   if(!record.hash||!current())return;
   let verifiedId=null;
   const attempts=action==='deploy'?12:1;
   for(let i=0;i<attempts;i++){
     const id=await verifyDeployment(uid,record);
     if(id){verifiedId=id;record.id=id;persistBeacon(uid,record);break}
     if(!current())return;
     if(i+1<attempts)await new Promise(r=>setTimeout(r,3000));
   }
   if(!current())return;
   if(!verifiedId){report('Submitted. Select “Check deployment and signal” to check again later.');return}
   const before=await readSignal(uid,record.id);
   if(!current())return;
   if(before.seq>0n&&before.signal===42){record.complete=true;persistBeacon(uid,record);report('Checkpoint '+before.cp+' · Your beacon received 42.');return}
   if(action!=='send'){report(record.signalHash?'Your first signal is awaiting confirmation. Check again later.':'Deployment confirmed. You can now call your beacon.');return}
   if(record.signalHash||record.complete)return;
   report('Confirm the transmission to beacon #'+record.id+' in your wallet to send 42.');
   const raw=await window.psy.sendTransaction(address,{contract_id:BigInt(record.id),method_name:'transmit',inputs:[before.seq,42n]});
   record.signalHash=walletTxHash(raw);
   if(!record.signalHash)throw Error('No transaction hash returned. Check your beacon again.');
   persistBeacon(uid,record);
   for(let i=0;i<12;i++){
     if(!current())return;
     const now=await readSignal(uid,record.id);
     if(now.seq>before.seq&&now.signal===42){record.complete=true;persistBeacon(uid,record);report('Training complete. Checkpoint '+now.cp+' confirms signal 42.');return}
     await new Promise(r=>setTimeout(r,3000));
   }
   report('Signal submitted. Check back to read it on-chain.');
 }catch(e){report(e.message)}finally{beaconInProgress=false;busy=false;render()}
}
$('build-beacon').onclick=()=>beaconAction('deploy');
$('verify-beacon').onclick=()=>beaconAction('verify');
$('test-beacon').onclick=()=>beaconAction('send');
