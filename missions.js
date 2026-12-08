const mailbox=task=>'https://ntfy.sh/psy-flight-'+task.id;
const baseURL='https://gewenbo01-debug.github.io/psy-first-signal-staging/';
const logKey='psy-flight-missions-v1';
const mentorNames=['Psychonaut','66','Ghost'];
const mentorArt=['psychonaut.png','66.png','ghost.png'];
const byId=id=>document.getElementById(id);
let flightTask=null,cachedRadio=null;
function records(){return JSON.parse(localStorage.getItem(logKey)||'[]')}
function writeRecord(record){
 const all=records().filter(item=>item.id!==record.id||item.direction!==record.direction);
 localStorage.setItem(logKey,JSON.stringify([record,...all].slice(0,30)));drawLog();
}
function taskURL(task){
 const url=new URL(baseURL);
 url.hash=new URLSearchParams({flight:task.id,mentor:task.mentor,signal:task.signal});
 return url.href;
}
function createMission(mentor,signal){
 const id=crypto.randomUUID();
 const record={id,mentor,signal:signal??crypto.getRandomValues(new Uint8Array(1))[0],direction:'out',date:Date.now()};
 writeRecord(record);return record;
}
function incomingTask(){
 const q=new URLSearchParams(location.hash.slice(1));
 const id=q.get('flight'),m=q.get('mentor'),s=q.get('signal');
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id)||!/^([012])$/.test(m)||!/^\d{1,3}$/.test(s)||Number(s)>255)return null;
 return {id,mentor:Number(m),signal:Number(s)};
}
function tag(task){return 'psy-flight-v1-'+task.id}
function makeReceipt(task){
 return PsySignal.finalizeEvent({kind:1,created_at:Math.floor(Date.now()/1000),tags:[['t',tag(task)]],content:'PSY FLIGHT ACK '+task.mentor+' '+task.signal},PsySignal.generateSecretKey());
}
function validReceipt(event,task){
 try{return event.kind===1&&event.tags.some(pair=>pair[0]==='t'&&pair[1]===tag(task))&&event.content==='PSY FLIGHT ACK '+task.mentor+' '+task.signal&&PsySignal.verifyEvent(event)}catch{return false}
}
async function postReceipt(event,task){
 const res=await fetch(mailbox(task),{method:'POST',body:JSON.stringify(event),signal:AbortSignal.timeout(9000)});
 if(!res.ok)throw Error('临时信箱未接受回信。');
}
async function checkOne(task){
 const res=await fetch(mailbox(task)+'/json?poll=1&since=all',{cache:'no-store',signal:AbortSignal.timeout(9000)});
 if(!res.ok)throw Error('暂时无法读取临时信箱。');
 for(const line of (await res.text()).split('\n')){
   try{const event=JSON.parse(JSON.parse(line).message);if(validReceipt(event,task))return event.id}catch{}
 }
 return null;
}
async function checkReplies(){
 if(byId('refresh-log').disabled)return;
 const outgoing=records().filter(x=>x.direction==='out'&&!x.ack);
 if(!outgoing.length){byId('log-status').textContent=' 已是最新';return}
 byId('refresh-log').disabled=true;byId('log-status').textContent=' 正在查收…';
 let count=0,failed=0;
 try{
 for(let i=0;i<outgoing.length;i+=3){
   await Promise.all(outgoing.slice(i,i+3).map(async task=>{
    try{const ack=await checkOne(task);if(ack){writeRecord({...task,ack});count++}}catch{failed++}
   }));
 }
 byId('log-status').textContent=(count?' 收到 '+count+' 封回信':' 暂无新回信')+(failed?' · 部分信箱暂时无法读取':'');
 }finally{byId('refresh-log').disabled=false}
}
function returnURL(task,event){
 const url=new URL(taskURL(task)),params=new URLSearchParams(url.hash.slice(1));
 params.set('receipt',btoa(JSON.stringify(event)));url.hash=params;return url.href;
}
async function copyText(value){try{await navigator.clipboard.writeText(value)}catch{window.prompt('复制链接',value)}}
function drawLog(){
 const list=byId('log-list');list.replaceChildren();
 for(const task of records()){
   const li=document.createElement('li'),link=document.createElement('a');link.href=taskURL(task);
   link.textContent=mentorNames[task.mentor]+' · '+task.signal+' 号信标';
   li.append(link,' · '+(task.direction==='out'?(task.ack?'收到访客回信':'已发出任务，等候回信'):(task.ack?'我已回信':'回信待发送')));list.append(li);
 }
 if(!list.children.length)list.textContent='首航或接信后，任务会出现在这里。';
}
function showIncoming(){
 const task=incomingTask(),panel=byId('incoming');panel.hidden=!task;if(!task)return;
 const all=records(),own=all.find(t=>t.id===task.id&&t.direction==='out'),guest=all.find(t=>t.id===task.id&&t.direction==='in');
 byId('incoming-art').src=mentorArt[task.mentor];byId('incoming-title').textContent=mentorNames[task.mentor]+' 请求确认 '+task.signal+' 号信标';
 const status=byId('incoming-status'),button=byId('ack');
 status.textContent=own?'这是你发出的任务。复制地址交给朋友，在飞行日志查收回信。':guest?.ack?'你已收到这封信并发回回执。':'点一下，向发信人的日志送达匿名回执。无需钱包。点击后将匿名回执投递至 ntfy.sh 临时信箱（约 12 小时），也可复制回执交给飞行员。';
 const handback=byId('handback');
 handback.hidden=true;
 const receipt=new URLSearchParams(location.hash.slice(1)).get('receipt');
 if(receipt&&own){
   try{
    if(receipt.length>2000)throw Error();
    const event=JSON.parse(atob(receipt));if(!validReceipt(event,own))throw Error();
    writeRecord({...own,ack:event.id});status.textContent='已验签并存入飞行日志。信标任务完成！';
   }catch{status.textContent='回执无法通过校验，请对方重新复制。'}
 }
 function enableReturn(event){handback.hidden=false;handback.onclick=()=>copyText(returnURL(task,event))}
 if(guest?.event)enableReturn(guest.event);
 button.disabled=Boolean(own||guest?.ack);
 button.onclick=async()=>{
   button.disabled=true;
   try{
    const pending=guest?.event??makeReceipt(task), record={...task,date:Date.now(),direction:'in',event:pending};
    const previous=records().find(t=>t.id===task.id&&t.direction==='in');
    const event=previous?.event??pending;writeRecord({...record,event});
    enableReturn(event);status.textContent='正在送达…';await postReceipt(event,task);
    writeRecord({...record,event,ack:event.id});status.textContent='信标已确认，发信人可在日志中查收。';
   }catch(e){status.textContent='自动投递失败，可重试或复制回执链接发给飞行员。';button.disabled=false}
 };
}
byId('copy-task').onclick=async()=>{
 if(!flightTask)return;
 try{await navigator.clipboard.writeText(taskURL(flightTask));byId('copy-task').textContent='链接已复制'}
 catch{window.prompt('复制任务链接',taskURL(flightTask))}
};
byId('refresh-log').onclick=checkReplies;
byId('journal').ontoggle=()=>{if(byId('journal').open)checkReplies()};
window.addEventListener('hashchange',showIncoming);
try{drawLog();showIncoming()}catch{byId('log-status').textContent=' 本地日志不可用，请允许网站存储。'}
