const $ = id => document.getElementById(id);
const coordinator='https://coordinator-stg.psy-protocol.xyz';
const realm=n=>'https://realm'+n+'-stg.psy-protocol.xyz';
let mentor=null,trained=false,airborne=false;
let start, catches, account, user, eligible=false, owned=false, busy=false, generation=0;
const crew=[
 {name:'Psychonaut',image:'psychonaut.png'},
 {name:'66',image:'66.png'},
 {name:'Ghost',image:'ghost.png'}
];
function render(){
 const count=catches.length;
 $('crew').replaceChildren(...crew.map((member,i)=>{
   const marker=document.createElement('li');
   marker.textContent=(i<count?'✓ ':'')+member.name;
   if(i===count)marker.setAttribute('aria-current','step');
   return marker;
 }));
 const target=(start+[0,2,1][count])%3;
 $('moves').textContent='已接到 '+count+' / 3';
 $('board').replaceChildren(...[0,1,2].map(i=>{
   const button=document.createElement('button');
   button.className='port';button.disabled=count===3;
   const visible=i===target;
   button.ariaLabel=visible?'接住 '+crew[count].name:'空舷窗 '+(i+1);
   if(visible){
     const image=document.createElement('img');
     image.src=crew[count].image;image.alt=crew[count].name;button.append(image);
   }else{button.textContent='✧'}
   button.onclick=()=>{
     if(!visible){$('game').textContent='他在另一个舷窗，再点一下。';return}
     catches.push(i);saveRescue();render();
   };
   return button;
 }));
 $('game').textContent=count===3?'全员到齐！三位伙伴都已登船。':'点一下 '+crew[count].name+' 所在的舷窗。';
 academy();
 $('claim').disabled=!airborne||count!==3||busy||!eligible||owned;$('connect').disabled=busy;
}
let payloadChoice=null;
function reset(){payloadChoice=null;window.clearRadio?.();mentor=null;trained=false;airborne=false;$('feedback').textContent='';start=Math.floor(Math.random()*3);catches=[];saveRescue();render()}
function saveRescue(){try{sessionStorage.setItem('psy-flight-rescue',JSON.stringify({start,catches,mentor}))}catch{}}
const courses=[
 {role:'领航员',title:'对准航标',story:'前方空间站亮起蓝色菱形航标。找到同形信号，对准进港航线。',choices:['○ 圆形','◇ 菱形','△ 三角形'],answer:1},
 {role:'工程师',title:'接通引擎',story:'引擎已经预热，供电指示灯还没有亮。你要操作哪个开关？',choices:['接通电源','开启舱灯','打开舱门'],answer:0},
 {role:'通讯员',title:'发出呼号',story:'塔台呼叫：「收到请回声。」选择正确的应答，让塔台确认你已就位。',choices:['保持静默','发送求救','回声，已就位'],answer:2}
];
function academy(){
 const rescued=catches.length===3, chosen=mentor!==null, identified=Boolean(user);
 $('mentors').hidden=!rescued||chosen;
 $('identity').hidden=!rescued||!chosen||identified;
 $('lesson').hidden=!rescued||!chosen||!identified||trained;
 $('radio').hidden=!rescued||!identified||!trained||airborne;
 $('destination').textContent='本周目的地 · '+world(weekNumber());
 $('assignment').hidden=!rescued||!identified||!trained||airborne;
 if(!$('assignment').hidden){
   const job=jobs[mentor];
   $('assignment-title').textContent=world(weekNumber())+' · '+job.title;
   $('assignment-brief').textContent=job.prompt;
   $('assignment-options').replaceChildren(...job.options.map((label,i)=>{
     const button=document.createElement('button');button.textContent=label;button.setAttribute('aria-pressed',String(payloadChoice===i));
     button.onclick=()=>{payloadChoice=i;render();$('launch').focus()};return button
   }));
 }
 $('beacon').hidden=!rescued||!identified||!trained||airborne;
 window.renderBeacon?.();
 $('launch').disabled=busy||payloadChoice===null;
 $('launch').hidden=!rescued||!identified||!trained||airborne;
 $('flight-share').hidden=!airborne;
 if(airborne && chosen){
   const teacher=crew[mentor];
   const message=teacher.name+' 在'+world(flightTask.week)+' 留下了「'+jobs[mentor].options[flightTask.choice]+'」。请接棒：'+jobs[mentor].action+'。';
   $('share-mentor').src=teacher.image;
   $('share-copy').textContent=message;
   const intent=new URL('https://twitter.com/intent/tweet');
   intent.searchParams.set('text',message);
   intent.searchParams.set('url',taskURL(flightTask));
   $('share-x').href=intent.href;
 }
 $('claim').hidden=!airborne||!eligible||owned;
 $('reset').disabled=busy;
 if(!rescued){$('chapter').textContent='救援任务';$('brief').textContent='点中舷窗里的伙伴。全员登船后选一位做导师。';return}
 const course=courses[mentor];
 $('chapter').textContent=!chosen?'选择你的导师':!identified?'建立联盟身份':!trained?course.title:!airborne?'获准起飞':'宇航员，欢迎入轨！';
 $('brief').textContent=!chosen?'每位导师教授一项登船技能。选一门完成首航。':!identified?crew[mentor].name+' 已接收你的学员申请。':!trained?crew[mentor].name+'：'+course.story:!airborne?'塔台已放行。准备好后，由你按下点火键。':'联盟宇航员 '+user+' · 指导老师 '+crew[mentor].name+'。'+(owned?'你的钱包已持有首季纪念 NFT。':eligible?'你的首季纪念 NFT 已开放领取。':'你已完成首航。首季 NFT 需活动席位。');
 if(!chosen){$('mentors').replaceChildren(...crew.map((member,i)=>{
   const btn=document.createElement('button'),img=document.createElement('img');img.src=member.image;img.alt='';btn.append(img,member.name+' · '+courses[i].role);
   btn.onclick=()=>{mentor=i;saveRescue();render()};return btn
 }))}
 if(!$('lesson').hidden){$('lesson').replaceChildren(...course.choices.map((choice,i)=>{
   const btn=document.createElement('button');btn.textContent=choice;btn.onclick=()=>{
     trained=i===course.answer;$('feedback').textContent=trained?'训练完成，飞船已就绪。':'再读一次导师的讯息，重新选择即可。';render()
   };return btn
 }))}
 document.body.classList.toggle('launched',airborne);
}
$('launch').onclick=()=>{try{flightTask=createMission(mentor,cachedRadio?.uid===user?cachedRadio.signal:null,payloadChoice)}catch{ $('feedback').textContent='请允许本网站使用本地存储，以便保存首航任务。';return}airborne=true;$('feedback').textContent='点火成功。首航日志已写入本次任务。';render()};
async function rpc(host,method,params){
 const res=await fetch(host,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'psy_'+method,params}),signal:AbortSignal.timeout(12000)});
 const j=await res.json();if(!res.ok||j.error||j.result==null)throw Error('测试网读取失败，请重试');return j.result;
}
async function network(){
 const cfg=await window.psy.request({method:'psy_getNetworkConfig'});
 if(!cfg.coordinator_configs?.some(c=>[].concat(c.rpc_url).some(url=>new URL(url).origin===coordinator)))throw Error('请将 Psy 钱包切换到 Staging 后重新连接');
}
async function state(uid){
 const cp=await rpc(coordinator,'get_latest_checkpoint_id',[]);
 const hosts=await Promise.all([0,1].map(n=>rpc(realm(n),'check_user_id_in_realm',[uid])));
 const n=hosts.indexOf(true);if(n<0)throw Error('找不到账户所属 Realm');
 async function flag(host,who,slot){
   const packed=await rpc(host,'get_user_contract_state_tree_leaf_hash',[cp,who,CONTRACT_ID,Math.floor(slot/4)]);
   if(typeof packed!=='string'||!/^[a-f0-9]{64}$/i.test(packed))throw Error('无法解析链上状态');
   const offset=(3-slot%4)*16;
   return BigInt('0x'+packed.slice(offset,offset+16))===1n;
 }
 return Promise.all([flag(realm(0),994800,uid),flag(realm(n),uid,16777217)]);
}
function clearAccount(){payloadChoice=null;window.clearRadio?.();generation++;trained=false;airborne=false;$('feedback').textContent='';eligible=false;owned=false;account=null;user=null;$('receipt').hidden=true;$('wallet').textContent='请连接钱包查询';render()}
async function connect(){
 clearAccount();busy=true;render();
 try{
 if(!window.psy)throw Error('请在装有 Psy 钱包扩展的浏览器中打开此页');
 const [address]=await window.psy.requestAccounts();if(!address)throw Error('钱包未授权');
 const current=generation;await network();
 const uid=Number(await window.psy.request({method:'psy_getUserId',params:[address]}));if(!Number.isSafeInteger(uid)||uid<=0)throw Error('请先在 staging 注册钱包');
 const flags=await state(uid);if(current!==generation)throw Error('账户已变更，请重连');
 [eligible,owned]=flags;account=address;user=uid;
 $('wallet').textContent='用户 '+uid+' · '+(owned?'已持有 Psychonaut':eligible?'席位已确认':'暂未获席，请将此 ID 交给活动组织者');
 const last=localStorage.getItem('psy'+CONTRACT_ID+'-tx-'+uid);if(last)showReceipt(last);
 }catch(e){$('wallet').textContent=e.message}finally{busy=false;render()}
}
function showReceipt(hash){if(!/^(0x)?[a-f0-9]{64}$/i.test(hash))return;$('receipt').textContent='交易哈希 '+hash;$('receipt').hidden=false}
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
 try{await network();const id=Number(await window.psy.request({method:'psy_getUserId',params:[account]}));if(id!==uid||current!==generation)throw Error('请重新连接当前账户');
 $('wallet').textContent='请在钱包中确认并等待生成证明。';
 const hash=walletTxHash(await window.psy.sendTransaction(account,{contract_id:BigInt(CONTRACT_ID),method_name:'claim',inputs:[start,...catches].map(BigInt)}));
 if(!/^(0x)?[a-f0-9]{64}$/i.test(hash))throw Error('未收到交易哈希，请重新查询持有状态');
 localStorage.setItem('psy'+CONTRACT_ID+'-tx-'+uid,hash);
 if(current!==generation)return;showReceipt(hash);$('wallet').textContent='交易已提交，等待链上确认。';
 for(let i=0;i<24;i++){await new Promise(r=>setTimeout(r,2500));if(current!==generation)return;const [,held]=await state(uid);if(held){owned=true;$('wallet').textContent='用户 '+uid+' · 已确认持有 Psychonaut';return}}
 $('wallet').textContent='尚待确认。可稍后重新连接查询持有状态。';
 }catch(e){$('wallet').textContent=e.message}finally{busy=false;render()}
}
$('cid').textContent=CONTRACT_ID;$('reset').onclick=reset;$('connect').onclick=connect;$('claim').onclick=claim;
function bind(){window.psy?.on?.('accountsChanged',clearAccount);window.psy?.on?.('chainChanged',clearAccount)}
if(window.psy)bind();else window.addEventListener('psy#initialized',bind,{once:true});
try{
 const saved=JSON.parse(sessionStorage.getItem('psy-flight-rescue'));
 if(!saved||![0,1,2].includes(saved.start)||!Array.isArray(saved.catches)||saved.catches.length>3||!saved.catches.every((v,i)=>v===(saved.start+[0,2,1][i])%3))throw Error();
 start=saved.start;catches=saved.catches;mentor=[0,1,2].includes(saved.mentor)&&catches.length===3?saved.mentor:null;render()
}catch{reset()}
