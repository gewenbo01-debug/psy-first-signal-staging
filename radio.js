let previewedSignal=null,radioRun=0,radioPending=false;
function renderRadio(){
 const locked=busy||radioPending;
 for(const id of ['program','preview','read-radio'])$(id).disabled=locked;
 $('send-radio').disabled=locked||previewedSignal===null;
}
window.renderRadio=renderRadio;
function clearRadio(){
 radioRun++;
 cachedRadio=null;
 previewedSignal=null;
 $('program').value='transmit(42);';
 $('radio-status').textContent='';
 $('send-radio').disabled=true;
}
window.clearRadio=clearRadio;
function parseSignal(source){
 const match=/^transmit\(\s*(0|[1-9]\d{0,2})\s*\);$/.exec(source.trim());
 if(!match||Number(match[1])>255)throw Error('Use transmit(42); with a whole number from 0 to 255 inside the parentheses.');
 return Number(match[1]);
}
$('program').oninput=()=>{previewedSignal=null;$('send-radio').disabled=true;$('radio-status').textContent='Preview your edited command before sending.'};
$('preview').onclick=()=>{
 try{previewedSignal=parseSignal($('program').value);$('radio-status').textContent='Ready to send one byte on the training channel: 0x'+previewedSignal.toString(16).padStart(2,'0')+' (decimal '+previewedSignal+').';$('send-radio').disabled=false}
 catch(e){previewedSignal=null;$('send-radio').disabled=true;$('radio-status').textContent=e.message}
};
async function readSignal(uid,contractId=RADIO_ID){
 const cp=await rpc(coordinator,'get_latest_checkpoint_id',[]);
 const hosts=await Promise.all([0,1].map(n=>rpc(realm(n),'check_user_id_in_realm',[uid])));
 const n=hosts.indexOf(true);if(n<0)throw Error('Register this account first.');
 const raw=await rpc(realm(n),'get_user_contract_state_tree_leaf_hash',[cp,uid,contractId,0]);
 if(!/^[0-9a-f]{64}$/i.test(raw))throw Error('The training channel returned an unexpected state.');
 return {cp,seq:BigInt('0x'+raw.slice(-16)),signal:Number(BigInt('0x'+raw.slice(-32,-16)))};
}
function describe(result){
 return result.seq===0n?'This account has not sent a training signal yet.':'Checkpoint '+result.cp+' · Signal #'+result.seq+' · transmit('+result.signal+');';
}
function rememberSignal(uid,signal){
 cachedRadio={uid,signal};
 savePilotProgress();
}
async function operate(send){
 if(busy||radioPending||!user||!trained||airborne)return;
 const uid=user,epoch=generation,address=account,value=previewedSignal;
 if(send&&(value===null||value!==parseSignal($('program').value)))return;
 const run=++radioRun;
 let holdsLock=true;
 radioPending=true;
 const current=()=>epoch===generation && run===radioRun;
 renderRadio();
 const unlock=()=>{
   if(!holdsLock)return;
   holdsLock=false;radioPending=false;radioSigning=false;
   render();
 };
 const report=text=>{if(epoch===generation&&run===radioRun)$('radio-status').textContent=text};
 let tx='';
 try{
  report('Reading the training channel…');
  const before=await readSignal(uid);
  if(!current()||airborne||!trained)return;
  if(!send){if(before.seq>0n)rememberSignal(uid,before.signal);report(describe(before));return}
  const active=await walletUserId(address);
  if(!current()||airborne||!trained)return;
  if(active!==uid)throw Error('Your wallet changed. Reconnect to continue.');
  if(busy)throw Error('Your wallet is handling another request. Wait before sending.');
  radioSigning=true;render();
  report('Your wallet has been asked to send '+value+'. After confirmation, wait for the proof and transaction hash.');
  tx=walletTxHash(await window.psy.sendTransaction(address,{contract_id:BigInt(RADIO_ID),method_name:'transmit',inputs:[before.seq,BigInt(value)]}));
  if(!/^(0x)?[0-9a-f]{64}$/i.test(tx||'')){tx='';throw Error('No transaction hash returned. Read the channel to check the signal.')}
  unlock();
  for(let attempt=0;attempt<18;attempt++){
   if(epoch!==generation||run!==radioRun)return;
   report('Submitted. Waiting to read the signal on-chain. Transaction: '+tx);
   const now=await readSignal(uid);
   if(epoch!==generation||run!==radioRun)return;
   if(now.seq>before.seq){
    if(now.seq===before.seq+1n && now.signal===value){
      rememberSignal(uid,now.signal);report(describe(now)+' · Transaction: '+tx);
    }else{
      report('The channel advanced to signal '+now.signal+'. Check wallet activity for your transmission. Transaction: '+tx);
    }
    return
   }
   await new Promise(resolve=>setTimeout(resolve,3500));
  }
  report('Still awaiting confirmation. Read the latest signal again later. Transaction: '+tx);
 }catch(e){report(e.message+(tx?' · Transaction: '+tx:''))}
 finally{unlock()}
}
$('send-radio').onclick=()=>operate(true);
$('read-radio').onclick=()=>operate(false);
