const beaconKey=uid=>'psy-staging-cadet-beacon-v1-'+uid;
const receiptBase='https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/';
let displayedPilot,beaconInProgress=false;
function beaconProgress(uid){return JSON.parse(localStorage.getItem(beaconKey(uid))||'{}')}
function persistBeacon(uid,data){localStorage.setItem(beaconKey(uid),JSON.stringify(data))}
function deploymentHash(raw){
 if(typeof raw==='string'){
   const value=raw.trim().replace(/^0x/i,'');
   if(/^[a-f\d]{64}$/i.test(value))return value.toLowerCase();
   try{return deploymentHash(JSON.parse(raw))}catch{return null}
 }
 if(!raw||typeof raw!=='object')return null;
 return deploymentHash(raw.content_hash??raw.tx_hash??raw.transaction_hash??raw.hash??raw.result);
}
function renderBeacon(){
 if(displayedPilot!==user){$('beacon-status').textContent='';displayedPilot=user}
 if(!user)return;
 const record=beaconProgress(user);
 $('build-beacon').hidden=Boolean(record.hash);
 $('verify-beacon').hidden=!record.hash;
 $('test-beacon').hidden=!record.id||Boolean(record.complete)||Boolean(record.signalHash);
 for(const id of ['build-beacon','verify-beacon','test-beacon'])$(id).disabled=busy||radioSigning;
 $('build-beacon').textContent=radioSigning?'等待通信交易返回…':busy?(beaconInProgress?'部署处理中…':'等待钱包操作完成…'):'签名部署信标';
 $('beacon-wait').textContent=radioSigning?'上一笔通信已交给钱包。钱包返回交易哈希或报错后，就能部署信标。':busy&&!beaconInProgress?'钱包正在处理上一项操作。请查看 Psy 钱包弹窗，确认或取消后即可继续。':'';
 $('beacon-record').textContent=record.hash?
  (record.id?'我的信标 #'+record.id:'部署待确认')+' · 部署交易 '+record.hash+
  (record.signalHash?' · 调用交易 '+record.signalHash:'')+
  (record.complete?' · 训练完成，已读回信号 42':''):'';
}
async function verifyDeployment(uid,record){
 const res=await fetch(receiptBase+record.hash,{cache:'no-store',signal:AbortSignal.timeout(12000)});
 if(res.status===404)return null;
 if(!res.ok)throw Error('测试网回执服务暂时不可用。');
 const {data}=await res.json();
 if(!data||data.status!=='included')return null;
 const id=data.result?.contract_id;
 if(data.tx_type!=='DeployContract'||data.content_hash!==record.hash||Number(data.owner_user_id)!==uid||!Number.isSafeInteger(id)||id<=0)throw Error('部署回执与当前账户不匹配。');
 return id;
}
async function beaconAction(action){
 if(busy||radioSigning||!trained||!user||airborne)return;
 const uid=user,address=account,epoch=generation,record=beaconProgress(uid);
 const current=()=>epoch===generation&&uid===user;
 const report=message=>{if(current())$('beacon-status').textContent=message};
 beaconInProgress=true;busy=true;render();
 report('正在检查 Psy 钱包的网络和当前账户…');
 try{
   let timeout;
   let walletUid;
   try{
     walletUid=await Promise.race([
       (async()=>{await network();return Number(await window.psy.request({method:'psy_getUserId',params:[address]}))})(),
       new Promise((_,reject)=>{timeout=setTimeout(()=>reject(Error('钱包未响应。请打开并解锁 Psy 钱包，处理待确认请求后再试。')),12000)})
     ]);
   }finally{clearTimeout(timeout)}
   if(!current()||walletUid!==uid)throw Error('钱包账户已变更，请重新连接。');
   if(action==='deploy'){
     if(record.hash)return;
     const response=await fetch('cadet-beacon.json',{signal:AbortSignal.timeout(12000)});if(!response.ok)throw Error('模板加载失败。');
     const artifact=await response.json();
     if(!current())return;
     report('已向 Psy 钱包请求部署。请查看浏览器的钱包确认窗口；确认后请等待生成证明。');
     const raw=await window.psy.request({method:'psy_deployContract',params:[address,artifact.circuit_definitions,artifact.abi]});
     record.hash=deploymentHash(raw);if(!record.hash)throw Error('未识别钱包返回的部署哈希，请先查看钱包交易记录。');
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
   if(!verifiedId){report('已提交。可稍后点「查询部署与信号」继续。');return}
   const before=await readSignal(uid,record.id);
   if(!current())return;
   if(before.seq>0n&&before.signal===42){record.complete=true;persistBeacon(uid,record);report('链上检查点 '+before.cp+' · 信标已收到 42。');return}
   if(action!=='send'){report(record.signalHash?'首条信号待确认，请稍后再查询。':'部署成功。现在可以调用你自己的信标。');return}
   if(record.signalHash||record.complete)return;
   report('请在钱包确认向 #'+record.id+' 发送 42。');
   const raw=await window.psy.sendTransaction(address,{contract_id:BigInt(record.id),method_name:'transmit',inputs:[before.seq,42n]});
   record.signalHash=deploymentHash(raw);
   if(!record.signalHash)throw Error('未收到调用交易哈希，请重新查询信标。');
   persistBeacon(uid,record);
   for(let i=0;i<12;i++){
     if(!current())return;
     const now=await readSignal(uid,record.id);
     if(now.seq>before.seq&&now.signal===42){record.complete=true;persistBeacon(uid,record);report('训练完成。检查点 '+now.cp+' 已读回信号 42。');return}
     await new Promise(r=>setTimeout(r,3000));
   }
   report('信号已提交，可稍后查询读回结果。');
 }catch(e){report(e.message)}finally{beaconInProgress=false;busy=false;render()}
}
$('build-beacon').onclick=()=>beaconAction('deploy');
$('verify-beacon').onclick=()=>beaconAction('verify');
$('test-beacon').onclick=()=>beaconAction('send');
