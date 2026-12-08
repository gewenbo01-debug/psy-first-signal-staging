let previewedSignal=null,radioRun=0,radioPending=false,radioSigning=false;
function clearRadio(){
 radioRun++;
 previewedSignal=null;
 $('program').value='transmit(42);';
 $('radio-status').textContent='';
 $('send-radio').disabled=true;
}
window.clearRadio=clearRadio;
function parseSignal(source){
 const match=/^transmit\(\s*(0|[1-9]\d{0,2})\s*\);$/.exec(source.trim());
 if(!match||Number(match[1])>255)throw Error('指令格式为 transmit(42);，括号内填 0 到 255 的整数。');
 return Number(match[1]);
}
$('program').oninput=()=>{previewedSignal=null;$('send-radio').disabled=true;$('radio-status').textContent='修改后请重新试译。'};
$('preview').onclick=()=>{
 try{previewedSignal=parseSignal($('program').value);$('radio-status').textContent='试译通过。向训练频道发送一字节信号 0x'+previewedSignal.toString(16).padStart(2,'0')+'（十进制 '+previewedSignal+'）。';$('send-radio').disabled=false}
 catch(e){previewedSignal=null;$('send-radio').disabled=true;$('radio-status').textContent=e.message}
};
async function readSignal(uid,contractId=RADIO_ID){
 const cp=await rpc(coordinator,'get_latest_checkpoint_id',[]);
 const hosts=await Promise.all([0,1].map(n=>rpc(realm(n),'check_user_id_in_realm',[uid])));
 const n=hosts.indexOf(true);if(n<0)throw Error('当前账户尚未注册');
 const raw=await rpc(realm(n),'get_user_contract_state_tree_leaf_hash',[cp,uid,contractId,0]);
 if(!/^[0-9a-f]{64}$/i.test(raw))throw Error('训练频道的状态格式异常');
 return {cp,seq:BigInt('0x'+raw.slice(-16)),signal:Number(BigInt('0x'+raw.slice(-32,-16)))};
}
function describe(result){
 return result.seq===0n?'该账户尚未发送训练信号。':'检查点 '+result.cp+' · 第 '+result.seq+' 条训练信号：transmit('+result.signal+');';
}
async function operate(send){
 if(busy||radioPending||!user||!trained||airborne)return;
 const uid=user,epoch=generation,address=account,value=previewedSignal;
 if(send&&(value===null||value!==parseSignal($('program').value)))return;
 const run=++radioRun;
 let holdsLock=true;
 radioPending=true;
 const controls=['program','preview','read-radio','send-radio'];
 controls.forEach(id=>$(id).disabled=true);
 const unlock=()=>{
   if(!holdsLock)return;
   holdsLock=false;radioPending=false;radioSigning=false;
   controls.forEach(id=>$(id).disabled=false);
   $('send-radio').disabled=previewedSignal===null;
   render();
 };
 const report=text=>{if(epoch===generation&&run===radioRun)$('radio-status').textContent=text};
 let tx='';
 try{
  report('正在读取训练频道…');
  const before=await readSignal(uid);
  if(epoch!==generation)return;
  if(!send){if(before.seq>0n)cachedRadio={uid,signal:before.signal};report(describe(before));return}
  await network();
  const active=Number(await window.psy.request({method:'psy_getUserId',params:[address]}));
  if(airborne||epoch!==generation||active!==uid)throw Error('钱包已变更，请重新连接');
  if(busy)throw Error('钱包正在处理另一笔请求，完成后再发送。');
  radioSigning=true;render();
  report('已请求钱包发送 '+value+'。确认后请等待钱包生成证明并返回交易哈希。');
  tx=walletTxHash(await window.psy.sendTransaction(address,{contract_id:BigInt(RADIO_ID),method_name:'transmit',inputs:[before.seq,BigInt(value)]}));
  if(!/^(0x)?[0-9a-f]{64}$/i.test(tx||'')){tx='';throw Error('未收到交易哈希，请读取频道确认状态')}
  unlock();
  for(let attempt=0;attempt<18;attempt++){
   if(epoch!==generation||run!==radioRun)return;
   report('已提交，等待链上读回。交易 '+tx);
   const now=await readSignal(uid);
   if(epoch!==generation||run!==radioRun)return;
   if(now.seq>before.seq){
    cachedRadio={uid,signal:now.signal};report(describe(now)+' 交易 '+tx);return
   }
   await new Promise(resolve=>setTimeout(resolve,3500));
  }
  report('交易仍待确认。可稍后读取最近一次通信。交易 '+tx);
 }catch(e){report(e.message+(tx?' · 交易 '+tx:''))}
 finally{unlock()}
}
$('send-radio').onclick=()=>operate(true);
$('read-radio').onclick=()=>operate(false);
