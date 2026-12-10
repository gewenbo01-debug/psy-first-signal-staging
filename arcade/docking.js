'use strict';

// Each route fixes the target and speed of every pass. A shared flight carries
// the three landing positions so the other pilot can see and beat each mark.
function dock() {
  const query = new URLSearchParams(location.search);
  const validRoute = /^\d{1,6}$/.test(query.get('route'));
  const route = validRoute ? Number(query.get('route')) : Math.floor(Date.now()/86400000);
  const supplied = query.get('marks') || '';
  const invited = validRoute && /^(-?\d{1,2},){2}-?\d{1,2}$/.test(supplied) &&
    supplied.split(',').every(n => Math.abs(Number(n)) <= 12);
  const rival = invited ? 'Challenger' : 'Ghost';
  const rivalMarks = invited ? supplied.split(',').map(Number) : [-4, 5, -6];
  const points = offset => Math.max(0,100 - 4*Math.abs(offset));
  const total = marks => marks.reduce((sum,mark) => sum+points(mark),0);
  const goal = total(rivalMarks);
  const marks = [];
  const key = 'psy-dock-best-v1/'+route;
  let best = null;
  try {const stored=localStorage.getItem(key);if(stored!==null && /^\d{1,3}$/.test(stored))best=Number(stored)} catch {}
  const header = line(rival+' · '+goal+'/300'+(best===null?'':'   |   Your best · '+best));
  const readout = line('');
  const meter = node('div','',panel,'meter dock-track');
  const band = node('span','',meter,'lock-band');
  const center = node('span','',meter,'lock-center');
  const ghost = node('span','',meter,'rival-mark');
  const needle = node('span','',meter,'needle');
  const tap = button(panel,'Lock docking clamp',land);
  // Keep the action above the growing results, in the same place for every shot.
  const results = node('ol','',panel,'pass-results');
  results.setAttribute('aria-label','Clamp results');
  let displayedPosition, pressedPosition, nextPass;
  tap.addEventListener('pointerdown',event=>{
    if(event.isPrimary && event.button===0)pressedPosition=displayedPosition;
  });
  tap.addEventListener('pointercancel',()=>{pressedPosition=undefined});
  // A held key may produce multiple clicks from one press.
  tap.addEventListener('keydown',event=>{
    if(event.repeat && (event.key==='Enter' || event.key===' '))event.preventDefault();
  });
  let frame, start, target, speed;
  function animate() {
    displayedPosition=position();
    needle.style.left=displayedPosition+'%';
    frame=requestAnimationFrame(animate);
  }
  function position() {return Math.abs((performance.now()-start)/speed%200-100)}
  function approach() {
    const pass=marks.length;
    target=32+((route*13+pass*23)%36);
    speed=19-((route+pass*2)%6);
    readout.textContent='Clamp '+(pass+1)+' of 3 · Diamond marks '+rival+'’s landing';
    band.style.left=(target-12)+'%';
    center.style.left=target+'%';
    ghost.style.left=(target+rivalMarks[pass])+'%';
    pressedPosition=undefined;
    tap.setAttribute('aria-disabled','false');
    start=performance.now();animate();
  }
  function land(event) {
    if(tap.getAttribute('aria-disabled')==='true')return;
    tap.setAttribute('aria-disabled','true');
    cancelAnimationFrame(frame);
    // Use the last frame the pilot could see. Native pointer clicks commit on
    // release, but their mark is the frame at press; a cancelled tap never fires.
    const at=Math.round(event.detail>0 && pressedPosition!==undefined ? pressedPosition : displayedPosition);
    const offset=at-target;
    marks.push(offset);
    needle.style.left=at+'%';
    const hit=Math.abs(offset)<=12;
    const distance=offset===0?'Dead center':Math.abs(offset)+'% '+(offset<0?'left':'right')+' of center';
    const shot='Clamp '+marks.length+' · '+distance+(hit?' · +'+points(offset):' · Miss');
    node('li',shot,results);
    const secured=marks.filter(mark=>Math.abs(mark)<=12).length;
    const gap=total(marks)-total(rivalMarks.slice(0,marks.length));
    if(marks.length<3){
      const pace=gap===0?'Level with '+rival:Math.abs(gap)+' points '+(gap>0?'ahead of ':'behind ')+rival;
      say(shot+'. '+(secured===marks.length?pace+'.':'Land inside the green band.'));
      nextPass=setTimeout(approach,420);
      return;
    }
    tap.disabled=true;
    if(secured<3){
      readout.textContent='Docking incomplete · '+secured+'/3 clamps landed';
      const widest=marks.reduce((worst,mark,i)=>Math.abs(mark)>Math.abs(marks[worst])?i:worst,0);
      say('Retry clamp '+(widest+1)+' closer to the center. The same three approaches are ready.');
      offerRematch();
      return;
    }
    const score=total(marks);
    const difference=score-goal;
    readout.textContent=score+'/300 · '+(difference===0?'Tie with '+rival:difference>0?'You beat '+rival+' by '+difference:rival+' leads by '+(-difference));
    try{best=Math.max(score,Number(localStorage.getItem(key))||0);localStorage.setItem(key,String(best));header.textContent=rival+' · '+goal+'/300   |   Your best · '+best}catch{}
    win('Three clamps secured. Psychonaut is aboard.');
    offerRematch();
    const share=button(panel,'Challenge a friend to beat '+score,async()=>{
      const url=new URL('./',location.href);
      url.searchParams.set('route',String(route));url.searchParams.set('marks',marks.join(','));url.hash='dock';
      try{await navigator.clipboard.writeText(url.href);share.textContent='Challenge link copied'}catch{window.prompt('Copy your docking challenge',url.href)}
    });
  }
  function offerRematch(){
    // The primary control stays under the pilot’s thumb at the end of the run.
    tap.textContent='Fly this route again';
    tap.removeAttribute('aria-disabled');
    tap.disabled=false;
    tap.onclick=()=>$('restart').click();
    $('restart').hidden=true;
  }
  cancel=()=>{
    cancelAnimationFrame(frame);
    clearTimeout(nextPass);
  };
  $('restart').hidden=false;
  $('restart').textContent='Fly this route again';
  approach();
}
