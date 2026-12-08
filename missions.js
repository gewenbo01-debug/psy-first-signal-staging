const mailbox=task=>'https://ntfy.sh/psy-flight-'+task.id;
const baseURL='https://gewenbo01-debug.github.io/psy-first-signal-staging/';
const logKey='psy-flight-missions-v1';
const mentorNames=['Psychonaut','66','Ghost'];
const mentorArt=['psychonaut.png','66.png','ghost.png'];
const byId=id=>document.getElementById(id);
let flightTask=null,cachedRadio=null;
const planets=['Azure Ring','Amber','Tidewater','Mist Sea'];
const jobs=[
 {title:'Chart the approach',prompt:'Pick a route for the next pilot to follow into port.',options:['Dawn approach','Dusk approach'],action:'follow the approach route',done:'Pilot arrived'},
 {title:'Power the station',prompt:'Which system gets power first? The next engineer will switch it on.',options:['Landing lights','Relay antenna'],action:'power up the equipment',done:'System online'},
 {title:'Choose a call sign',prompt:'Pick the call sign the next radio operator will use to answer the tower.',options:['Echo','Spark'],action:'answer the tower',done:'Tower received the reply'}
];
function weekNumber(time=Date.now()){return Math.floor((time-Date.UTC(2026,11,7))/604800000)}
function world(week){return planets[((week%planets.length)+planets.length)%planets.length]}
function taskLabel(t){return t.week==null?'Beacon #'+t.signal:world(t.week)+' · '+jobs[t.mentor].options[t.choice]+' · Beacon #'+t.signal}
function records(){return JSON.parse(localStorage.getItem(logKey)||'[]')}
function writeRecord(record){
 const all=records().filter(item=>item.id!==record.id||item.direction!==record.direction);
 localStorage.setItem(logKey,JSON.stringify([record,...all].slice(0,30)));drawLog();
}
function taskURL(task){
 const url=new URL(baseURL);
 url.hash=new URLSearchParams({flight:task.id,mentor:task.mentor,signal:task.signal});
 if(task.week!=null){const q=new URLSearchParams(url.hash.slice(1));q.set('week',task.week);q.set('choice',task.choice);url.hash=q}
 return url.href;
}
function createMission(mentor,signal,choice){
 const id=crypto.randomUUID();
 if(![0,1].includes(choice))throw Error("Choose a mission first.");
 const record={id,mentor,week:weekNumber(),choice,signal:signal??crypto.getRandomValues(new Uint8Array(1))[0],direction:'out',date:Date.now()};
 writeRecord(record);return record;
}
function incomingTask(){
 const q=new URLSearchParams(location.hash.slice(1));
 const id=q.get('flight'),m=q.get('mentor'),s=q.get('signal');
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id)||!/^([012])$/.test(m)||!/^\d{1,3}$/.test(s)||Number(s)>255)return null;
 const task={id,mentor:Number(m),signal:Number(s)};
 if(q.has('week')||q.has('choice')){
   if(!/^-?\d{1,6}$/.test(q.get('week'))||! /^[01]$/.test(q.get('choice')))return null;
   task.week=Number(q.get('week'));task.choice=Number(q.get('choice'));
 }
 return task;
}
function tag(task){return 'psy-flight-v1-'+task.id}
function receiptContent(task){
 const legacy='PSY FLIGHT ACK '+task.mentor+' '+task.signal;
 return task.week==null?legacy:legacy+' WEEK '+task.week+' OPTION '+task.choice;
}
function makeReceipt(task){
 return PsySignal.finalizeEvent({kind:1,created_at:Math.floor(Date.now()/1000),tags:[['t',tag(task)]],content:receiptContent(task)},PsySignal.generateSecretKey());
}
function validReceipt(event,task){
 try{return event.kind===1&&event.tags.some(pair=>pair[0]==='t'&&pair[1]===tag(task))&&event.content===receiptContent(task)&&PsySignal.verifyEvent(event)}catch{return false}
}
async function postReceipt(event,task){
 const res=await fetch(mailbox(task),{method:'POST',body:JSON.stringify(event),signal:AbortSignal.timeout(9000)});
 if(!res.ok)throw Error('The temporary mailbox could not accept the reply.');
}
async function checkOne(task){
 const res=await fetch(mailbox(task)+'/json?poll=1&since=all',{cache:'no-store',signal:AbortSignal.timeout(9000)});
 if(!res.ok)throw Error('The temporary mailbox is unavailable.');
 for(const line of (await res.text()).split('\n')){
   try{const event=JSON.parse(JSON.parse(line).message);if(validReceipt(event,task))return event.id}catch{}
 }
 return null;
}
async function checkReplies(){
 if(byId('refresh-log').disabled)return;
 const outgoing=records().filter(x=>x.direction==='out'&&!x.ack);
 if(!outgoing.length){byId('log-status').textContent=' Up to date';return}
 byId('refresh-log').disabled=true;byId('log-status').textContent=' Checking…';
 let count=0,failed=0;
 try{
 for(let i=0;i<outgoing.length;i+=3){
   await Promise.all(outgoing.slice(i,i+3).map(async task=>{
    try{const ack=await checkOne(task);if(ack){writeRecord({...task,ack});count++}}catch{failed++}
   }));
 }
 byId('log-status').textContent=(count?' New replies: '+count:' No new replies')+(failed?' · Some mailboxes are unavailable':'');
 }finally{byId('refresh-log').disabled=false}
}
function returnURL(task,event){
 const url=new URL(taskURL(task)),params=new URLSearchParams(url.hash.slice(1));
 params.set('receipt',btoa(JSON.stringify(event)));url.hash=params;return url.href;
}
async function copyText(value){try{await navigator.clipboard.writeText(value)}catch{window.prompt('Copy link',value)}}
function drawLog(){
 const list=byId('log-list');list.replaceChildren();
 for(const task of records()){
   const li=document.createElement('li'),link=document.createElement('a');link.href=taskURL(task);
   link.textContent=mentorNames[task.mentor]+' · '+taskLabel(task);
   li.append(link,' · '+(task.direction==='out'?(task.ack?'Reply received'+(task.week!=null?' · '+jobs[task.mentor].done:''):'Mission sent. Awaiting reply'):(task.ack?'Reply sent':'Reply pending')));list.append(li);
 }
 if(!list.children.length)list.textContent='Your missions appear here after you launch or receive a request.';
}
function showIncoming(){
 const task=incomingTask(),panel=byId('incoming');panel.hidden=!task;if(!task)return;
 const all=records(),own=all.find(t=>t.id===task.id&&t.direction==='out'),guest=all.find(t=>t.id===task.id&&t.direction==='in');
 byId('incoming-art').src=mentorArt[task.mentor];byId('incoming-title').textContent=mentorNames[task.mentor]+' requests confirmation of beacon #'+task.signal+'.';
 const status=byId('incoming-status'),button=byId('ack');
 status.textContent=own?'You sent this mission. Share the link with a friend and check your flight log for a reply.':guest?.ack?'You have already acknowledged this beacon.':'Acknowledge the beacon to send the pilot an anonymous reply. No wallet is needed. The reply stays in a temporary ntfy.sh mailbox for about 12 hours. You can also copy a signed reply link for the pilot.';
 const handback=byId('handback');
 handback.hidden=true;
 const receipt=new URLSearchParams(location.hash.slice(1)).get('receipt');
 if(receipt&&own){
   try{
    if(receipt.length>2000)throw Error();
    const event=JSON.parse(atob(receipt));if(!validReceipt(event,own))throw Error();
    writeRecord({...own,ack:event.id});status.textContent='Signature verified and saved to your flight log. Mission complete!';
   }catch{status.textContent='Could not verify the reply. Ask your friend to copy the link again.'}
 }
 function enableReturn(event){handback.hidden=false;handback.onclick=()=>copyText(returnURL(task,event))}
 if(guest?.event)enableReturn(guest.event);
 const actions=byId('visitor-actions');
 actions.replaceChildren();actions.hidden=true;button.hidden=false;
 if(task.week!=null){
   byId('incoming-title').textContent=world(task.week)+' · '+jobs[task.mentor].title;
   button.hidden=true;
   if(!own&&!guest?.ack){
     const job=jobs[task.mentor],explanation='The pilot chose “'+job.options[task.choice]+'”. Select that target to send an anonymous reply via ntfy.sh.';
     status.textContent=explanation;actions.hidden=false;
     for(const [i,label] of job.options.entries()){
       const option=document.createElement('button');option.textContent=job.action+' · '+label;
       option.onclick=()=>{if(i!==task.choice){status.textContent='Try again. Look for '+job.options[task.choice];return}actions.hidden=true;button.onclick()};
       actions.append(option);
     }
   }
 }
 button.disabled=Boolean(own||guest?.ack);
 button.onclick=async()=>{
   button.disabled=true;
   try{
    const pending=guest?.event??makeReceipt(task), record={...task,date:Date.now(),direction:'in',event:pending};
    const previous=records().find(t=>t.id===task.id&&t.direction==='in');
    const event=previous?.event??pending;writeRecord({...record,event});
    enableReturn(event);status.textContent='Sending reply…';await postReceipt(event,task);
    writeRecord({...record,event,ack:event.id});status.textContent='Beacon acknowledged. The pilot can check their flight log for your reply.';
   }catch(e){status.textContent='Delivery failed. Try again or copy the signed reply link for the pilot.';button.disabled=false;if(task.week!=null)actions.hidden=false}
 };
}
byId('copy-task').onclick=async()=>{
 if(!flightTask)return;
 try{await navigator.clipboard.writeText(taskURL(flightTask));byId('copy-task').textContent='Link copied'}
 catch{window.prompt('Copy mission link',taskURL(flightTask))}
};
byId('refresh-log').onclick=checkReplies;
byId('journal').ontoggle=()=>{if(byId('journal').open)checkReplies()};
window.addEventListener('hashchange',showIncoming);
try{drawLog();showIncoming()}catch{byId('log-status').textContent=' Flight log unavailable. Allow site storage to continue.'}
