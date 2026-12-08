const $ = id => document.getElementById(id);
const coordinator='https://coordinator-stg.psy-protocol.xyz';
const realm=n=>'https://realm'+n+'-stg.psy-protocol.xyz';
const services='https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/';
let board, presses, steps, account, user, eligible=false, owned=false, busy=false, generation=0;
const masks=Array.from({length:9},(_,i)=>Array.from({length:9},(_,j)=>Math.abs(i%3-j%3)+Math.abs((i/3|0)-(j/3|0))<=1?1<<j:0).reduce((a,b)=>a|b));
function render(){
 $('moves').textContent=steps+' / 6 步';
 $('board').replaceChildren(...masks.map((mask,i)=>{const b=document.createElement('button'),lit=Boolean(board & (1<<i));b.classList.toggle('on',lit);b.textContent=lit?'◉':'·';b.ariaLabel='第 '+(i+1)+' 格，'+(lit?'亮':'暗');b.disabled=!board||steps>=6;b.onclick=()=>{board^=mask;presses^=1<<i;steps++;render()};return b}));
 $('game').textContent=!board?'通关！可以查看席位并领取。':steps===6?'步数已用完，再试一次。':'请熄灭所有亮灯。';
 if ($('guide').checked && board && steps < 6) {
   const remaining = Array.from({length:9}, (_,i)=>i).filter(i=>((145 ^ presses) >> i) & 1);
   if (remaining.length <= 6 - steps) {
     const i=remaining[0], cell=$('board').children[i];
     cell.classList.add('guided');
     cell.ariaLabel += '，推荐下一步';
     $('game').textContent='下一步：点第 '+(Math.floor(i/3)+1)+' 行、第 '+(i%3+1)+' 格。还需 '+remaining.length+' 步。';
   } else {
     $('game').textContent='剩余步数不够。点「再玩一次」，跟着蓝框走三步即可。';
   }
 }
 $('claim').disabled=!!board||busy||!eligible||owned;$('connect').disabled=busy;
}
function reset(){board=353;presses=0;steps=0;render()}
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
 const last=localStorage.getItem('psy567-tx-'+uid);if(last)showReceipt(last);
 }catch(e){$('wallet').textContent=e.message}finally{busy=false;render()}
}
function showReceipt(hash){if(!/^(0x)?[a-f0-9]{64}$/i.test(hash))return;$('receipt').href=services+hash.replace(/^0x/,'');$('receipt').hidden=false}
async function claim(){
 if($('claim').disabled)return;const current=generation,uid=user;busy=true;render();
 try{await network();const id=Number(await window.psy.request({method:'psy_getUserId',params:[account]}));if(id!==uid||current!==generation)throw Error('请重新连接当前账户');
 $('wallet').textContent='请在钱包中确认并等待生成证明。';
 const hash=await window.psy.sendTransaction(account,{contract_id:BigInt(CONTRACT_ID),method_name:'claim',inputs:[BigInt(presses)]});
 if(!/^(0x)?[a-f0-9]{64}$/i.test(hash))throw Error('未收到交易哈希，请重新查询持有状态');
 localStorage.setItem('psy567-tx-'+uid,hash);
 if(current!==generation)return;showReceipt(hash);$('wallet').textContent='交易已提交，等待链上确认。';
 for(let i=0;i<24;i++){await new Promise(r=>setTimeout(r,2500));if(current!==generation)return;const [,held]=await state(uid);if(held){owned=true;$('wallet').textContent='用户 '+uid+' · 已确认持有 Psychonaut';return}}
 $('wallet').textContent='尚待确认。可稍后重新连接查询持有状态。';
 }catch(e){$('wallet').textContent=e.message}finally{busy=false;render()}
}
$('guide').onchange=render;$('reset').onclick=reset;$('connect').onclick=connect;$('claim').onclick=claim;
function bind(){window.psy?.on?.('accountsChanged',clearAccount);window.psy?.on?.('chainChanged',clearAccount)}
if(window.psy)bind();else window.addEventListener('psy#initialized',bind,{once:true});reset();
