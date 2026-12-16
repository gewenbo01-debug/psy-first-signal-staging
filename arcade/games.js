'use strict';
const crew = [['Psychonaut','psychonaut.png'],['66','66.png'],['Ghost','ghost.png']];
const games = [
 ['dock','Docking Window',0,'Land all three clamps in the green zone. The closer you tap to the center line, the higher your score.',dock],
 ['maze','Moonwalk',0,'Guide your rover to the star. Use the direction pad or arrow keys to move around rocks.',maze],
 ['lander','Soft Landing',0,'Land at speed 2 or less. Gravity adds 1 speed each turn. A burn then removes 2 speed and costs 1 fuel.',lander],
 ['hanoi','Orbital Crane',0,'Move all three rings from A to C. Pick a source and a destination. Only smaller rings can sit on larger ones.',hanoi],
 ['cargo','Cargo Manifest',1,'Choose containers whose masses add up exactly to the payload limit.',cargo],
 ['power','Power Grid',1,'Light all five modules. Each switch flips its own light and its immediate neighbors.',power],
 ['pixels','Pixel Telescope',1,'Rebuild the star map. The row and column clues give the lengths of consecutive runs of lit pixels, in order.',pixels],
 ['pairs','Crew Quarters',2,'Open two doors at a time and reunite the three matching pairs.',pairs],
 ['echo','Echo Array',2,'Watch the beacons, then repeat them in order. Play each sequence at full speed or step through one signal at a time. Complete three rounds.',echo],
 ['relay','Last Relay',2,'Take one or two cells each turn. Whoever takes the last cell wins. Ghost plays after you.',relay]
];
const $ = id => document.getElementById(id);
const panel = $('boardarea');
let complete = false, cancel = () => {};
function node(tag, text, parent, cls) {
 const el=document.createElement(tag);el.textContent=text;
 if(cls)el.className=cls;parent.append(el);return el;
}
function button(parent,label,action){const el=node('button',label,parent);el.onclick=action;return el}
function say(text){$('status').textContent=text}
function line(text){return node('p',text,panel,'readout')}
function row(){return node('div','',panel,'row')}
function grid(n){const el=node('div','',panel,'tiles');el.style.setProperty('--cols',n);return el}
function mixed(values){
 const list=[...values];
 for(let i=list.length-1;i>0;i--){const j=Math.floor(trialRandom()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
 return list;
}
function win(note){
 const advanceFocus = panel.contains(document.activeElement);
 complete=true;
 cancel();
 say(note);
 panel.querySelectorAll('button').forEach(b=>b.disabled=true);
 $('finish').hidden=false;
 // Permanent on-device clear for Psy Arcade. Weekly rescue progress resets separately.
 try { localStorage.setItem('psy-arcade:cleared:v1:'+game[0], '1'); } catch {}
 recordRescueWin(game);
 showPlatformResult(game);
 if(advanceFocus)$('next').focus();
}
function maze(){
 const map=['..#..','#.#.#','....#','.##..','...#.'];
 const directions=[['Up',0,-1],['Left',-1,0],['Right',1,0],['Down',0,1]];
 let x=0,y=0,steps=0;
 const readout=line('');
 const board=grid(5);
 board.setAttribute('aria-hidden','true');
 const controls=node('div','',panel,'direction-pad');
 const cells=map.flatMap((r,j)=>[...r].map((tile,i)=>{
   const goal=i===4 && j===4;
   return node('span',goal?'★':tile==='#'?'▪':'·',board,'cell'+(tile==='#'?' wall':goal?' goal-cell':''));
 }));
 function update(){
   readout.textContent='Steps: '+steps+' · Goal: row 5, column 5';
   const cell=cells[y*5+x];
   cell.classList.add('rover-cell');
   cell.textContent='●';
 }
 function describe(){
   const exits=directions.filter(([,dx,dy])=>map[y+dy]?.[x+dx]==='.').map(([name])=>name.toLowerCase());
   return 'Row '+(y+1)+', column '+(x+1)+'. Open: '+exits.join(', ')+'.';
 }
 function move(dx,dy){
   if(map[y+dy]?.[x+dx]!=='.'){say('Route blocked. '+describe());return}
   const previous=cells[y*5+x];
   previous.classList.remove('rover-cell');
   previous.textContent='·';
   x+=dx;y+=dy;steps++;
   update();
   if(x===4&&y===4)win('Rover at the rendezvous point in '+steps+' steps.');
   else say(describe());
 }
 const keys=new Map();
 for(const [name,dx,dy] of directions){
   const b=button(controls,name,()=>move(dx,dy));
   b.style.gridArea=name.toLowerCase();
   keys.set('Arrow'+name,b);
 }
 function steer(event){
   if(event.altKey||event.ctrlKey||event.metaKey)return;
   if(event.target!==document.body&&!panel.contains(event.target))return;
   const target=keys.get(event.key);
   if(target&&!target.disabled){event.preventDefault();target.click()}
 }
 window.addEventListener('keydown',steer);
 cancel=()=>window.removeEventListener('keydown',steer);
 update();
 say(describe());
}
function lander(){
 let altitude=12,speed=1,fuel=4;
 const readout=line('');
 readout.setAttribute('aria-live','polite');
 const sky=node('div','',panel,'descent');
 sky.setAttribute('aria-hidden','true');
 const craft=node('span','✦',sky,'descent-craft');
 node('span','Landing pad',sky,'ground');
 const controls=row();
 const coast=button(controls,'Coast',()=>turn(false));
 const burn=button(controls,'Burn thruster',()=>turn(true));
 function update(){
   readout.textContent='Altitude '+altitude+' · Speed '+speed+' · Fuel '+fuel;
   craft.style.bottom=(8+altitude*6)+'%';
   if(!fuel && altitude && document.activeElement===burn)coast.focus();
   burn.disabled=!fuel;
 }
 function turn(braking){
   speed=Math.max(0,speed+1-(braking?2:0));
   if(braking)fuel--;
   altitude=Math.max(0,altitude-speed);
   update();
   if(altitude)return;
   if(speed<=2){win('Touchdown confirmed.');return}
   coast.disabled=true;burn.disabled=true;
   say('Hard landing. Restart and brake earlier.');
   $('restart').focus();
 }
 update();
}
function hanoi(){
 const stacks=[[3,2,1],[],[]];
 let source=null,moves=0;
 const readout=line('');
 const towers=grid(3);
 const buttons=stacks.map((_,i)=>button(towers,'',()=>select(i)));
 function draw(){
   readout.textContent='Moves: '+moves+' · Rings shown bottom to top';
   stacks.forEach((stack,i)=>{
     const b=buttons[i];
     b.textContent='ABC'[i]+' · '+(stack.join(' ')||'empty');
     b.setAttribute('aria-pressed',source===i);
     const rings=node('span','',b,'tower-rings');
     rings.setAttribute('aria-hidden','true');
     for(const size of [...stack].reverse())node('i','',rings).style.width=(25+size*22)+'%';
   });
 }
 function select(i){
   const stack=stacks[i];
   if(source===null){
     if(!stack.length){say('Choose a tower with a ring.');return}
     source=i;say('Choose the destination tower.');
   }else if(source===i){source=null;say('Selection cleared.')}
   else if(stack.length&&stack.at(-1)<stacks[source].at(-1)){say('That ring is too large. Choose another tower.');return}
   else{stack.push(stacks[source].pop());source=null;moves++;say('Ring transferred.')}
   draw();
   if(stacks[2].length===3)win('All rings delivered in '+moves+' moves.');
 }
 draw();
}
function cargo(){
 const weights=mixed([2,3,4,5,7,9]),target=weights[0]+weights[1]+weights[2],selected=new Set();
 const manifest=line(''),slots=row();function update(){manifest.textContent='Load: '+[...selected].reduce((a,b)=>a+b,0)+' / '+target+' kg'}
 for(const n of mixed(weights)){const b=button(slots,n+' kg',()=>{if(selected.has(n))selected.delete(n);else selected.add(n);b.setAttribute('aria-pressed',selected.has(n));update()});b.setAttribute('aria-pressed',false)}
 update();button(panel,'Seal cargo bay',()=>{const mass=[...selected].reduce((a,b)=>a+b,0);if(mass===target)win('Manifest verified. Bay sealed.');else say(mass<target?'Under capacity. Add cargo.':'Over capacity. Remove cargo.')});
}
function power(){
 const lamps=[true,true,true,true,true];
 function flip(i){for(let j=Math.max(i-1,0);j<=Math.min(i+1,4);j++)lamps[j]=!lamps[j]}
 mixed([0,1,2,3,4]).slice(0,2).forEach(flip);
 const board=grid(5);
 board.classList.add('lamp-bank');
 const buttons=lamps.map((_,i)=>button(board,'',()=>{
   flip(i);update();
   const count=lamps.filter(Boolean).length;
   if(count===5)win('Full power restored.');
   else say(count+' of 5 modules online.');
 }));
 function update(){
   lamps.forEach((on,i)=>{
     buttons[i].textContent=(i+1)+' '+(on?'ON':'OFF');
     buttons[i].setAttribute('aria-pressed',on);
   });
 }
 update();
}
function pixels(){
 const target=mixed(['010111010','111100110','100110111'])[0],bits=Array(9).fill(false);
 const clue=s=>(s.match(/1+/g)||[]).map(g=>g.length).join(' + ')||'0';
 const clues=s=>[0,1,2].map(i=>clue(s.slice(i*3,i*3+3))).concat([0,1,2].map(i=>clue(s[i]+s[i+3]+s[i+6])));
 const hints=clues(target);line('Rows: '+hints.slice(0,3).join(' / ')+'   ·   Columns: '+hints.slice(3).join(' / '));
 const board=grid(3);bits.forEach((_,i)=>{const b=button(board,'·',()=>{bits[i]=!bits[i];b.textContent=bits[i]?'★':'·';b.setAttribute('aria-pressed',bits[i])});b.setAttribute('aria-label','Row '+(1+Math.floor(i/3))+', column '+(i%3+1));b.setAttribute('aria-pressed',false)});
 button(panel,'Check star map',()=>{if(clues(bits.map(Number).join('')).every((v,i)=>v===hints[i]))win('Star map reconstructed.');else say('Check each row and column against its clue.')});
}
function pairs(){
 const cards=mixed([0,0,1,1,2,2]);
 const found=new Set();
 let open=[],timer;
 cancel=()=>clearTimeout(timer);
 const board=grid(3);
 board.classList.add('berths');
 const doors=cards.map((value,i)=>{
   const door=button(board,'',()=>reveal(i));
   node('span','Door '+(i+1),door,'door-name');
   const portrait=node('img','',door,'crew-tile');
   portrait.src='../'+crew[value][1];portrait.alt='';
   return door;
 });
 function update(){
   doors.forEach((door,i)=>{
     const visible=found.has(i)||open.includes(i);
     door.setAttribute('aria-disabled',visible||open.length===2);
     door.classList.toggle('revealed',visible);
     door.firstChild.textContent=visible?crew[cards[i]][0]:'Door '+(i+1);
     door.setAttribute('aria-label','Door '+(i+1)+(visible?' · '+crew[cards[i]][0]:'')+(found.has(i)?' · paired':''));
   });
 }
 function reveal(i){
   if(found.has(i)||open.includes(i)||open.length===2||complete)return;
   open.push(i);
   const discovery='Door '+(i+1)+' · '+crew[cards[i]][0]+'. ';
   if(open.length===1){say(discovery+'Choose a second door.');update();return}
   if(cards[open[0]]===cards[i]){
     open.forEach(k=>found.add(k));open=[];
     update();
     if(found.size===6)win('All six berths accounted for.');
     else say(discovery+'Pair reunited.');
   }else{
     update();say(discovery+'Different crew members. Remember their doors.');
     timer=setTimeout(()=>{open=[];update()},950);
   }
 }
 update();
}
function echo(){
 const names=['Moon','Ring','Star'];
 let round=1,sequence=[],phase,shown,entered,timer;
 cancel=()=>clearTimeout(timer);
 const cue=line(''),display=line('');
 display.setAttribute('aria-live','polite');
 display.setAttribute('aria-atomic','true');
 const playback=row();
 const play=button(playback,'Play sequence',()=>{startPlayback('auto');showSignal()});
 const step=button(playback,'Step through',()=>{
   if(phase!=='step')startPlayback('step');
   showSignal();
 });
 const controls=row();
 const pads=names.map((name,i)=>button(controls,name,()=>answer(i)));
 function ready(){
   phase='ready';
   if(pads.includes(document.activeElement))play.focus();
   pads.forEach(pad=>pad.disabled=true);
   play.textContent='Play sequence';
   step.textContent='Step through';
   display.textContent='Ready';
 }
 function beginRound(){
   sequence=Array.from({length:round+1},()=>Math.floor(trialRandom()*names.length));
   cue.textContent='Round '+round+' / 3 · '+sequence.length+' signals';
   ready();
 }
 function startPlayback(mode){
   clearTimeout(timer);
   phase=mode;shown=0;entered=0;
   pads.forEach(pad=>pad.disabled=true);
   play.textContent='Replay sequence';
   step.textContent='Step through';
   say('');
 }
 function showSignal(){
   if(shown===sequence.length){
     phase='answer';
     display.textContent='Your turn';
     step.textContent='Step through';
     pads.forEach(pad=>pad.disabled=false);
     if(playback.contains(document.activeElement))pads[0].focus();
     return;
   }
   const name=names[sequence[shown++]];
   display.textContent='Signal '+shown+' of '+sequence.length+' · '+name;
   if(phase==='auto')timer=setTimeout(showSignal,850);
   else step.textContent=shown===sequence.length?'Enter answer':'Next signal';
 }
 function answer(i){
   if(phase!=='answer')return;
   if(i!==sequence[entered]){
     ready();
     say('Signal '+(entered+1)+' was '+names[sequence[entered]]+'. Try the same sequence again.');
     return;
   }
   entered++;
   if(entered<sequence.length){
     display.textContent='Your turn · '+entered+' of '+sequence.length+' entered';
     return;
   }
   if(round===3){
     display.textContent='All '+sequence.length+' signals matched';
     win('Echo received loud and clear.');
     return;
   }
   say('Round '+round+' complete.');
   round++;beginRound();
 }
 beginRound();
}
function relay(){
 let cells=10;
 const gauge=line('');
 const controls=row();
 const choices=[1,2].map(n=>button(controls,'Take '+n,()=>take(n)));
 function update(){
   gauge.textContent='Cells remaining: '+cells;
   choices.forEach((b,i)=>b.disabled=i+1>cells);
 }
 function take(n){
   cells-=n;
   if(!cells){gauge.textContent='Cells remaining: 0';win('You took the last cell.');return}
   const ghost=cells%3||1;
   cells-=ghost;update();
   if(cells)say('Ghost took '+ghost+'. Your turn.');
   else{say('Ghost took the last cell. Restart to try a different opening.');$('restart').focus()}
 }
 update();
}
const game=games.find(g=>g[0]===location.hash.slice(1));
window.addEventListener('hashchange',()=>location.reload());
if(!game){
 crew.forEach(([name,image],i)=>{const shelf=node('section','',$('catalog'),'shelf'),head=node('div','',shelf,'crewhead'),pic=node('img','',head);pic.src='../'+image;pic.alt='';node('h2',name,head);
 games.filter(g=>g[2]===i).forEach(([id,title,,brief])=>{const a=node('a','',shelf);a.href='#'+id;node('strong',title+' ↗',a);node('span',brief.split('. ')[0].replace(/\.$/,'')+'.',a)})});
}else{
 const [id,title,pilot,brief,run]=game;
 $('lobby').hidden=true;$('cockpit').hidden=false;$('title').textContent=title;document.title=title+' · Psy Arcade';$('brief').textContent=brief;$('portrait').src='../'+crew[pilot][1];$('pilot').textContent=crew[pilot][0];
 $('next').href='#'+games[(games.indexOf(game)+1)%games.length][0];
 function start(){$('leg-result').hidden=true;cancel();cancel=()=>{};complete=false;panel.replaceChildren();say('');$('finish').hidden=true;startLeg(id);run()}
 $('restart').onclick=()=>{
   start();
   panel.querySelector('button:enabled')?.focus();
 };
 start();
}
