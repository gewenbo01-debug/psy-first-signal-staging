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
  const results = node('ol','',panel,'pass-results');
  const tap = button(panel,'Lock docking clamp',land);
  let frame, start, target, speed;
  function animate() {
    needle.style.left=position()+'%';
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
    start=performance.now();animate();
  }
  function land() {
    cancelAnimationFrame(frame);
    const at=Math.round(position());
    const offset=at-target;
    marks.push(offset);
    needle.style.left=at+'%';
    const hit=Math.abs(offset)<=12;
    node('li','Clamp '+marks.length+' · '+(offset===0?'Dead center':Math.abs(offset)+' points '+(offset<0?'left':'right')+' of center')+
      (hit?' · +'+points(offset):' · Miss'),results);
    if(marks.length<3){approach();return}
    tap.disabled=true;
    if(marks.some(mark=>Math.abs(mark)>12)){
      readout.textContent='Docking incomplete · '+marks.filter(mark=>Math.abs(mark)<=12).length+'/3 clamps landed';
      say('Try the same approach again. Aim for the line inside the green zone.');
      return;
    }
    const score=total(marks);
    const difference=score-goal;
    readout.textContent=score+'/300 · '+(difference===0?'Tie with '+rival:difference>0?'You beat '+rival+' by '+difference:rival+' leads by '+(-difference));
    try{best=Math.max(score,Number(localStorage.getItem(key))||0);localStorage.setItem(key,String(best));header.textContent=rival+' · '+goal+'/300   |   Your best · '+best}catch{}
    win('Three clamps secured. Psychonaut is aboard.');
    const share=button(panel,'Challenge a friend to beat '+score,async()=>{
      const url=new URL('./',location.href);
      url.searchParams.set('route',String(route));url.searchParams.set('marks',marks.join(','));url.hash='dock';
      try{await navigator.clipboard.writeText(url.href);share.textContent='Challenge link copied'}catch{window.prompt('Copy your docking challenge',url.href)}
    });
  }
  cancel=()=>cancelAnimationFrame(frame);
  $('restart').textContent='Fly this route again';
  approach();
}
