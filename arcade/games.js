'use strict';
const crew = [['Psychonaut','psychonaut.png'],['66','66.png'],['Ghost','ghost.png']];
const games = [
 ['dock','Docking Window',0,'Land all three clamps in the green zone. The closer you tap to the center line, the higher your score.',dock],
 ['maze','Moonwalk',0,'Guide your rover from the landing pad to the star. Rock blocks your path.',maze],
 ['lander','Soft Landing',0,'Land at speed 2 or less. Gravity adds 1 speed each turn. A burn then removes 2 speed and costs 1 fuel.',lander],
 ['hanoi','Orbital Crane',0,'Move all three rings from A to C. Pick a source and a destination. Only smaller rings can sit on larger ones.',hanoi],
 ['cargo','Cargo Manifest',1,'Choose containers whose masses add up exactly to the payload limit.',cargo],
 ['power','Power Grid',1,'Light all five modules. Each switch flips its own light and its immediate neighbors.',power],
 ['pixels','Pixel Telescope',1,'Rebuild the star map. The row and column clues give the lengths of consecutive runs of lit pixels, in order.',pixels],
 ['pairs','Crew Quarters',2,'Open two doors at a time and reunite the three matching pairs.',pairs],
 ['echo','Echo Array',2,'Watch the beacon sequence, then repeat it. Complete three rounds.',echo],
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
function win(note){complete=true;cancel();say(note);panel.querySelectorAll('button').forEach(b=>b.disabled=true);$('finish').hidden=false;recordRescueWin(game);showPlatformResult(game)}
function maze(){
 const map=['..#..','#.#.#','....#','.##..','...#.'];let x=0,y=0,steps=0;
 function steer(event){
   const direction={ArrowUp:'Up',ArrowLeft:'Left',ArrowRight:'Right',ArrowDown:'Down'}[event.key];
   if(!direction || event.altKey || event.ctrlKey || event.metaKey || event.target.closest('select,input,textarea'))return;
   const target=Array.from(panel.querySelectorAll('button')).find(b=>b.textContent===direction);
   if(target && !target.disabled){event.preventDefault();target.click()}
 }
 window.addEventListener('keydown',steer);
 cancel=()=>window.removeEventListener('keydown',steer);
 function draw(){panel.replaceChildren();line('Steps: '+steps+' · Use arrows or tap to move');const board=grid(5);
 map.forEach((r,j)=>[...r].forEach((c,i)=>node('span',x===i&&y===j?'●':i===4&&j===4?'★':c==='#'?'▪':'·',board,c==='#'?'cell wall':'cell')));
 const controls=row();for(const [name,dx,dy] of [['Up',0,-1],['Left',-1,0],['Right',1,0],['Down',0,1]])button(controls,name,()=>{const dest=map[y+dy]?.[x+dx];if(dest!=='.'){say('Route blocked.');return}x+=dx;y+=dy;steps++;say('');draw();if(x===4&&y===4)win('Rover at the rendezvous point.')})}
 draw();
}
function lander(){
 let altitude=12,speed=1,fuel=4;
 function draw(){panel.replaceChildren();line('Altitude '+altitude+' · Speed '+speed+' · Fuel '+fuel);
 const sky=node('div','',panel,'descent');sky.setAttribute('aria-hidden','true');
 const craft=node('span','✦',sky,'descent-craft');craft.style.bottom=(8+altitude*6)+'%';
 const ground=node('span','Landing pad',sky,'ground');const controls=row();
 function turn(burn){speed=Math.max(0,speed+1-(burn?2:0));if(burn)fuel--;altitude=Math.max(0,altitude-speed);draw();if(!altitude){if(speed<=2)win('Touchdown confirmed.');else{panel.querySelectorAll('button').forEach(b=>b.disabled=true);say('Hard landing. Restart and brake earlier.')}}}
 button(controls,'Coast',()=>turn(false));button(controls,'Burn thruster',()=>turn(true)).disabled=!fuel}
 draw();
}
function hanoi(){
 const stacks=[[3,2,1],[],[]];let source=null,moves=0;
 function draw(){panel.replaceChildren();line('Moves: '+moves+' · Rings shown bottom to top');const towers=grid(3);
 stacks.forEach((stack,i)=>{const b=button(towers,'ABC'[i]+' · '+(stack.join(' ')||'empty'),()=>{
 if(source===null){if(!stack.length){say('Choose a tower with a ring.');return}source=i;say('Choose the destination tower.')}
 else if(source===i){source=null;say('Selection cleared.')}
 else if(stack.length&&stack.at(-1)<stacks[source].at(-1)){say('That ring is too large. Choose another tower.');return}
 else{stack.push(stacks[source].pop());source=null;moves++;say('Ring transferred.')}
 draw();if(stacks[2].length===3)win('All rings delivered in '+moves+' moves.')});b.setAttribute('aria-pressed',source===i);
 const rings=node('span','',b,'tower-rings');rings.setAttribute('aria-hidden','true');
 for(const size of [...stack].reverse()){const ring=node('i','',rings);ring.style.width=(25+size*22)+'%'}})}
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
 mixed([0,1,2,3,4]).slice(0,2).forEach(flip);const board=grid(5);
 function draw(){board.replaceChildren();lamps.forEach((on,i)=>{const b=button(board,(i+1)+' '+(on?'ON':'OFF'),()=>{flip(i);draw();if(lamps.every(Boolean))win('Full power restored.')});b.setAttribute('aria-pressed',on)})}draw();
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
 const cards=mixed([0,0,1,1,2,2]),found=new Set();let open=[],timer;
 cancel=()=>clearTimeout(timer);const board=grid(3);
 function draw(){board.replaceChildren();cards.forEach((v,i)=>{const visible=found.has(i)||open.includes(i);const b=button(board,visible?crew[v][0]:'Door '+(i+1),()=>{open.push(i);
 if(open.length===2&&cards[open[0]]===v){open.forEach(k=>found.add(k));open=[];say('Pair reunited.')}
 draw();if(found.size===6){win('All six berths accounted for.');return}
 if(open.length===2){say('Different crew members. Remember their doors.');timer=setTimeout(()=>{open=[];draw()},950)}
 });if(visible){const portrait=node('img','',b,'crew-tile');portrait.src='../'+crew[v][1];portrait.alt=''}
 b.disabled=visible||open.length===2})}draw();
}
function echo(){
 const names=['Moon','Ring','Star'];let round=1,sequence=[],index=0,timer;
 cancel=()=>clearTimeout(timer);const cue=line('Round 1 / 3'),display=line('Ready'),controls=row();
 const pads=names.map((name,i)=>button(controls,name,()=>{if(i!==sequence[index]){say('Listen again. The sequence will repeat.');play();return}index++;if(index<sequence.length){display.textContent='Your turn · '+index+' entered';return}if(round===3){win('Echo received loud and clear.');return}round++;begin()}));
 function play(){index=0;pads.forEach(b=>b.disabled=true);let step=0;function flash(){if(step===sequence.length){display.textContent='Your turn';pads.forEach(b=>b.disabled=false);return}display.textContent=names[sequence[step++]];timer=setTimeout(()=>{display.textContent='·';timer=setTimeout(flash,190)},600)}flash()}
 function begin(){cue.textContent='Round '+round+' / 3';sequence=Array.from({length:round+1},()=>Math.floor(Math.random()*3));say('Watch the sequence.');play()}begin();
}
function relay(){
 let cells=10;const gauge=line(''),controls=row();
 function draw(){gauge.textContent='Cells remaining: '+cells;controls.replaceChildren();for(const take of [1,2]){if(take>cells)continue;button(controls,'Take '+take,()=>{
 cells-=take;if(!cells){draw();win('You took the last cell.');return}const ghost=cells%3||1;cells-=ghost;draw();say(cells?'Ghost took '+ghost+'. Your turn.':'Ghost took the last cell. Restart to try a different opening.')})}}draw();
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
 $('restart').onclick=start;start();
}
