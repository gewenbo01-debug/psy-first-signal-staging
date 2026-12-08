const $ = id => document.getElementById(id);
const coordinator='https://coordinator-stg.psy-protocol.xyz';
const realm=n=>'https://realm'+n+'-stg.psy-protocol.xyz';
const services='https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/';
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
     catches.push(i);render();
   };
   return button;
 }));
 $('game').textContent=count===3?'全员到齐！三位伙伴都已登船。':'点一下 '+crew[count].name+' 所在的舷窗。';
 $('claim').disabled=count!==3||busy||!eligible||owned;$('connect').disabled=busy;
}
function reset(){start=Math.floor(Math.random()*3);catches=[];render()}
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
 const leaf=(host,who,slot)=>rpc(host,'get_user_contract_state_tree_leaf_hash',[cp,who,CONTRACT_ID,slot]);
 const values=await Promise.all([leaf(realm(0),994800,uid),leaf(realm(n),uid,16777217)]);
 if(!values.every(v=>typeof v==='string'&&/^(0x)?[a-f0-9]{64}$/i.test(v)))throw Error('无法解析链上状态');
 return values.map(v=>!/^0*(?:x0*)?$/.test(v));
}
function clearAccount(){generation++;eligible=false;owned=false;account=null;user=null;$('receipt').hidden=true;$('wallet').textContent='请连接钱包查询';render()}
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
function showReceipt(hash){if(!/^(0x)?[a-f0-9]{64}$/i.test(hash))return;$('receipt').href=services+hash.replace(/^0x/,'');$('receipt').hidden=false}
async function claim(){
 if($('claim').disabled)return;const current=generation,uid=user;busy=true;render();
 try{await network();const id=Number(await window.psy.request({method:'psy_getUserId',params:[account]}));if(id!==uid||current!==generation)throw Error('请重新连接当前账户');
 $('wallet').textContent='请在钱包中确认并等待生成证明。';
 const hash=await window.psy.sendTransaction(account,{contract_id:BigInt(CONTRACT_ID),method_name:'claim',inputs:[start,...catches].map(BigInt)});
 if(!/^(0x)?[a-f0-9]{64}$/i.test(hash))throw Error('未收到交易哈希，请重新查询持有状态');
 localStorage.setItem('psy'+CONTRACT_ID+'-tx-'+uid,hash);
 if(current!==generation)return;showReceipt(hash);$('wallet').textContent='交易已提交，等待链上确认。';
 for(let i=0;i<24;i++){await new Promise(r=>setTimeout(r,2500));if(current!==generation)return;const [,held]=await state(uid);if(held){owned=true;$('wallet').textContent='用户 '+uid+' · 已确认持有 Psychonaut';return}}
 $('wallet').textContent='尚待确认。可稍后重新连接查询持有状态。';
 }catch(e){$('wallet').textContent=e.message}finally{busy=false;render()}
}
$('cid').textContent=CONTRACT_ID;$('reset').onclick=reset;$('connect').onclick=connect;$('claim').onclick=claim;
function bind(){window.psy?.on?.('accountsChanged',clearAccount);window.psy?.on?.('chainChanged',clearAccount)}
if(window.psy)bind();else window.addEventListener('psy#initialized',bind,{once:true});reset();
