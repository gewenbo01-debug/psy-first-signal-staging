(()=>{var Yl={"moon-mirror":["#141359","#8f60e2",'<path d="M10 58h25l-4 6H15zM45 58h25l-4 6H50z" fill="#9cfff5"/><path d="M21 45l6 6 5-7m-5 6V35m30 11-6 5-5-7m5 6V35" stroke="#ced9ff" stroke-width="3"/><circle cx="40" cy="24" r="15" fill="#ffdc79"/><g fill="#412876"><circle cx="34" cy="23" r="2.4"/><circle cx="46" cy="23" r="2.4"/></g><path d="M37 28q3 5 6 0" stroke="#412876" stroke-width="2"/><path d="M14 14v8m-4-4h8m46 5v8m-4-4h8" stroke="#fff2af" stroke-width="2.5"/>'],pulse:["#3b236f","#8345de",'<path d="M17 44h12l5-9 5 18 7-28 6 19h12" stroke="#ffdb70" stroke-width="4"/><circle cx="40" cy="40" r="28" stroke="#80ffe5" stroke-width="3" stroke-dasharray="96 15"/><circle cx="62" cy="22" r="5" fill="white"/>'],dock:["#0e459d","#1c9cef",'<circle cx="40" cy="40" r="22" stroke="#c9f7ff" stroke-width="8" stroke-dasharray="36 10" transform="rotate(-17 40 40)"/><circle cx="40" cy="40" r="13" stroke="#72ffdb" stroke-width="3"/><path d="M40 9v13M9 40h13m36 0h13M40 58v13" stroke="#ffbb64" stroke-width="4"/><circle cx="40" cy="40" r="5" fill="white"/>'],maze:["#234392","#5865df",'<path d="M16 60V16h18v15h13V16h17v48H33V51H16m17-20H16m48 2H50v17" stroke="#dfecff" stroke-width="5"/><path d="M24 67V40h17v9" stroke="#75ffdb" stroke-width="3" stroke-dasharray="3 5"/><path fill="#ffe276" d="m41 43 4 9 9 1-7 6 2 8-8-4-8 4 2-8-7-6 9-1z"/>'],lander:["#082553","#5651bf",'<path d="m11 65 16-3 13 4 18-7 13 4" stroke="#adcaff" stroke-width="4"/><path d="m36 44 4 16 5-16" fill="#ffbd50"/><path d="m26 29 9-13h10l9 13v15H26z" fill="#ecf6ff"/><path d="M32 28h16v8H32z" fill="#2379e6"/><path d="m28 42-8 12h-5m37-12 8 12h5" stroke="white" stroke-width="3.5"/>'],hanoi:["#4140ad","#9461f6",'<path d="M40 12v48" stroke="#f3e4ff" stroke-width="5"/><path d="M15 57h50" stroke="#83f7f6" stroke-width="10"/><path d="M23 42h34" stroke="white" stroke-width="10"/><path d="M30 27h20" stroke="#ffce75" stroke-width="10"/>'],cargo:["#af4677","#fe8960",'<path fill="#ffddb2" d="M15 28 40 15l25 13-25 14z"/><path fill="#ffece4" d="M15 28v26l25 13V42z"/><path fill="#fcbd59" d="M65 28v26L40 67V42z"/><path stroke="#a35051" stroke-width="5" d="m27 22 26 14v10"/>'],power:["#005a74","#16bca1",'<path d="M17 18h15m16 44h15M17 18v37h8m39 8V26H54" stroke="#96fbf0" stroke-width="3"/><circle cx="17" cy="18" r="5" fill="white"/><circle cx="63" cy="62" r="5" fill="white"/><path fill="#ffde74" d="M44 12 22 45h16l-3 23 23-34H42z"/>'],pixels:["#1e3082","#3949bf",'<path d="M35 16h10v10h10v10h10v9H55v10H45v10H35V55H25V45H15v-9h10V26h10z" fill="#9ff5ff"/><path fill="white" d="M35 26h10v10h10v9H45v10H35V45H25v-9h10z"/><path d="M15 16h8v8h-8zm42 40h8v8h-8z" fill="#ffdd6f"/>'],pairs:["#452185","#b379ff",'<rect x="15" y="17" width="32" height="41" rx="6" transform="rotate(-12 31 37)" fill="#e0cfff"/><rect x="33" y="22" width="32" height="41" rx="6" transform="rotate(10 49 42)" fill="#ffcd86" stroke="#703ebf" stroke-width="3"/><path d="m50 31 3 8 8 2-7 5 1 8-7-5-8 3 3-8-5-6 8 1z" fill="#fff"/>'],echo:["#13408d","#338def",'<path d="M40 17v46M20 28v24m40-25v26M10 36v8m60-8v8" stroke="#aae7ff" stroke-width="5"/><path d="M30 23v34m20-34v34" stroke="#ffde7b" stroke-width="5"/>'],relay:["#091858","#703dba",'<g transform="rotate(-20 40 40)"><rect x="22" y="17" width="36" height="48" rx="7" stroke="#faf7ff" stroke-width="4"/><path d="M34 11h12" stroke="white" stroke-width="4"/><path d="M31 54h18M31 43h18" stroke="#79ffcd" stroke-width="7"/><path d="M31 32h18" stroke="#fcdd74" stroke-width="7"/></g>'],mint:["#74dec5","#aaffed",'<g transform="rotate(-12 40 40)"><path d="M40 4 69 53 50 49 40 71 30 49 11 53z" fill="#176077"/><path d="M40 4 64 48 48 41 40 63 32 41 16 48z" fill="#f6fffe"/><path d="M40 12 48 41 40 62 32 41z" fill="#16ccab"/><path d="m40 18 4 15-4 4-4-4z" fill="#034482"/></g>']};function Zl(n){let[e,t,i]=Object.hasOwn(Yl,n)?Yl[n]:Yl.pulse,r="ink-"+n,s=document.createElementNS("http://www.w3.org/2000/svg","svg");return s.setAttribute("aria-hidden","true"),s.setAttribute("viewBox","0 0 80 80"),s.innerHTML='<defs><linearGradient id="'+r+'" x2=".7" y2="1"><stop stop-color="'+e+'"/><stop offset="1" stop-color="'+t+'"/></linearGradient></defs>'+(n==="mint"?"":'<rect width="80" height="80" rx="17" fill="url(#'+r+')"/><path d="m0 55 80-44v12L0 67z" fill="#ffffff0e"/>')+'<g stroke-linejoin="round" stroke-linecap="round" fill="none">'+i+"</g>",s}var $s=[..."LRrLlrRlLrlR"].map((n,e)=>{let t=e<4?e*2500:e<8?1e4+(e-4)*2e3:18e3+(e-8)*1500,i=e<4?2500:e<8?2e3:1500,r=n.toUpperCase(),s=r!==n,o=s?r==="L"?"R":"L":r;return{start:t,duration:i,end:t+i,side:r,mirror:s,target:o}});function Ef(n,e=[]){let t=[],i=0,r=0,s=0,o=0,a=1;for(let l of $s){let h=e.find(({at:d,side:u})=>d>=l.start&&d<l.end&&d<=n&&(u==="L"||u==="R"));if(h||n>=l.end){let d=h?.side===l.target,u=d?100+10*Math.min(s,3):0;t.push({choice:h,hit:d,gain:u}),i+=u,r+=Number(d),s=d?s+1:0}if(n<l.end){a=Math.max(0,(n-l.start)/l.duration);break}o++}let c=o===$s.length;return{index:o,progress:a,history:t,points:i,catches:r,streak:s,done:c,won:c&&r>=9}}function z0({now:n,onUpdate:e,finish:t}){let i="idle",r,s,o;function a(c){if(i!=="playing")return;let l=n()-r,h=Ef(l,o);c&&!h.done&&!h.history[h.index]&&(o.push({at:l,side:c}),h=Ef(l,o)),h.done?(i="done",e(h,t(h.points))):e(h)}return{start(){i!=="idle"&&i!=="done"||(o=[],i="playing",r=n(),a())},tick(){a()},choose(c){(c==="L"||c==="R")&&a(c)},pause(){i==="playing"&&(s=n(),i="paused")},resume(){i==="paused"&&(r+=n()-s,i="playing",a())},quit(){i="disposed"}}}var V0=`
  #moonMirror { --ivory:#fff7cb; --butter:#ffcd68; --ice:#87f4eb; --mist:#c2d8ff;
    color:white; text-align:left; container-type:inline-size; font:500 16px/1.3 Space,Arial,sans-serif }
  #moonMirror .mmTop {display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:12px}
  #moonMirror h2 {font:italic 900 clamp(26px,10cqw,46px)/1 Archivo,Arial,sans-serif; margin:0; letter-spacing:-.05em; word-spacing:0}
  #moonMirror:focus {outline:none}
  #moonMirror button {border-radius:12px; min-height:48px; font-size:18px; transition:none; -webkit-tap-highlight-color:transparent}
  #moonMirror button:focus-visible {outline:3px solid white; outline-offset:3px}
  #moonMirror .mmBack {gap:4px; font-size:14px; min-height:44px; white-space:nowrap; color:var(--mist)}
  #moonMirror .mmBack:hover {color:white; text-decoration:underline}
  #moonMirror .mmBack svg {width:17px}
  #moonMirror .mmStage {position:relative; overflow:hidden; border-radius:16px; background:#101445; border:1px solid #a8c3ff44}
  #moonMirror .mmScene {width:100%; height:auto; display:block; stroke:none; fill:none}
  #moonMirror .mmBay {color:#c2d8ff}
  #moonMirror .mmBay[data-state=hit] {color:var(--ice)}
  #moonMirror .mmBay[data-state=miss] {color:#ffa597}
  #moonMirror .mmBay[data-state=target] {color:var(--butter)}
  #moonMirror .mmBay:not([data-state]) .mmBeam {display:none}
  #moonMirror .mmCue {display:flex; align-items:center; justify-content:center; gap:9px; position:absolute; inset:5% 0 auto; margin:0;
    color:var(--ice); font:700 clamp(17px,5.6cqw,24px)/1 Space,Arial,sans-serif}
  #moonMirror .mmCue strong {color:white; font:inherit}
  #moonMirror .mmCue[data-mirror=true], #moonMirror .mmRule:last-child {color:var(--butter)}
  #moonMirror .mmCue svg, #moonMirror .mmRule svg {width:1.22em; height:1.22em; stroke-width:2.5}
  #moonMirror .mmTime {height:5px; position:absolute; inset:auto 0 0; background:#435387}
  #moonMirror .mmTime span {background:var(--ivory); display:block; height:100%; transform-origin:left}
  #moonMirror .mmStats {display:grid; grid-template-columns:repeat(4,1fr); margin-bottom:10px}
  #moonMirror .mmStats div {display:grid; gap:2px; color:var(--mist); font:500 clamp(11px,3.2cqw,13px)/1.2 var(--mono)}
  #moonMirror .mmStats div:last-child {text-align:right}
  #moonMirror .mmStats strong {color:white; font:700 clamp(18px,5.7cqw,25px)/1 Space,Arial,sans-serif}
  #moonMirror .mmStats div:last-child strong {color:var(--butter)}
  #moonMirror .mmGoal {text-align:center; font:700 clamp(15px,5.2cqw,21px)/1.25 Space,Arial,sans-serif; margin:15px 0 13px}
  #moonMirror .mmRules, #moonMirror .mmPads {display:grid; grid-template-columns:1fr 1fr; text-align:center; gap:10px}
  #moonMirror .mmRules {margin-bottom:16px; gap:0}
  #moonMirror .mmRule {color:var(--ice); font-weight:700; font-size:clamp(16px,4.5cqw,19px)}
  #moonMirror .mmRule + .mmRule {border-left:1px solid #ffffff33}
  #moonMirror .mmRule div {display:flex; align-items:center; gap:6px; justify-content:center}
  #moonMirror .mmRule span {color:#fff; font:500 clamp(14px,4cqw,16px)/1.4 Space,Arial,sans-serif}
  #moonMirror .mmStart, #moonMirror .mmPads button {width:100%; min-height:54px; font-weight:700; color:#101445; background:var(--ivory); touch-action:manipulation}
  #moonMirror .mmStart {background:var(--butter)}
  #moonMirror .mmStart:hover, #moonMirror .mmPads button[aria-disabled=false]:hover {background:#fff}
  #moonMirror .mmPads button[aria-disabled=true] {cursor:default; background:#354678; color:white}
  #moonMirror .mmPads button[data-state=hit] {background:var(--ice); color:#101445}
  #moonMirror .mmPads button[data-state=miss] {background:#ffa597; color:#101445}
  #moonMirror .mmPads button[data-state=target] {box-shadow:inset 0 0 0 2px var(--butter); color:var(--butter)}
  #moonMirror kbd {font:500 14px/1 var(--mono); padding:4px 6px; border:1px solid #10144566; border-radius:5px}
  #moonMirror .mmFeedback {font:600 clamp(14px,4.5cqw,18px)/1.5 Space,Arial,sans-serif; margin:10px 0 5px; text-align:center; padding:12px 0; color:var(--ice)}
  #moonMirror .mmFeedback[data-miss=true] {color:var(--ivory)}
  #moonMirror .mmResult {text-align:center; margin:14px 0; font-size:clamp(14px,4cqw,17px)}
  #moonMirror .mmBest {font-weight:700; color:var(--ice); margin-bottom:6px}
  #moonMirror .mmStorage {margin-top:5px; color:var(--butter)}
  #moonMirror .mmHeadline {position:absolute; inset:8% 0 auto; text-align:center;
    font:italic 900 clamp(24px,8cqw,36px)/1 Archivo,Arial,sans-serif; color:var(--ivory); letter-spacing:-.04em}
  @container (max-width:320px) {
    #moonMirror .mmBack {font-size:13px}
    #moonMirror .mmBack svg, #moonMirror kbd {display:none}
  }
  @media (pointer:coarse) { #moonMirror kbd {display:none} }
  @media (max-height:650px) {
    #moonMirror .mmStage {max-width:320px; margin:auto}
    #moonMirror .mmTop {margin-bottom:4px}
    #moonMirror .mmFeedback {padding:8px 0}
    #moonMirror .mmRules, #moonMirror .mmGoal, #moonMirror .mmResult {margin:8px 0}
    #moonMirror .mmStart, #moonMirror .mmPads button {min-height:48px}
  }
  @media (prefers-reduced-motion:reduce) {
    #moonMirror button {transition:none; transform:none}
  }
`,Af='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v16m-7-7 7 7 7-7"/></svg>',Tf='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 7h18l-4-4M21 17H3l4 4"/></svg>';function Cf(n,e){return`<g class="mmBay" id="mmBay${n}" transform="translate(${e} 189)">
    <path class="mmBeam" d="M-40 0l-8-90H48L40 0" fill="url(#mmBeam)"/>
    <ellipse cy="21" rx="47" ry="4" fill="#111651" opacity=".6"/>
    <ellipse cy="22" rx="30" ry="1.6" fill="currentColor" opacity=".6"/>
    <path d="M-46-7Q-39 14 0 15T46-7Z" fill="#364297" stroke="#111651" stroke-width="3"/>
    <path d="M-46-9Q0 5 46-9Q41 8 0 9T-46-9Z" fill="currentColor"/>
    <ellipse cy="-9" rx="45" ry="6" fill="#2f377c" stroke="currentColor" stroke-width="3"/>
    <ellipse cy="-9" rx="33" ry="2.5" fill="currentColor"/>
    <path d="M-5 7 0 2 5 7 0 12Z" fill="#151853"/>
  </g>`}var H0=`
  <svg class="mmScene" aria-hidden="true" viewBox="0 0 420 232">
    <defs>
      <linearGradient id="mmSky" x2="0" y2="1">
        <stop stop-color="#100f3e"/><stop offset=".52" stop-color="#35318b"/><stop offset=".82" stop-color="#bb78be"/><stop offset="1" stop-color="#f9a482"/>
      </linearGradient>
      <linearGradient id="mmSea" x2="0" y2="1">
        <stop stop-color="#806eca"/><stop offset="1" stop-color="#131858"/>
      </linearGradient>
      <linearGradient id="mmBeam" x2="0" y2="1">
        <stop stop-color="currentColor" stop-opacity="0"/><stop offset="1" stop-color="currentColor" stop-opacity=".55"/>
      </linearGradient>
      <radialGradient id="mmHalo">
        <stop stop-color="#ffdf87" stop-opacity=".8"/><stop offset="1" stop-color="#ffcf94" stop-opacity="0"/>
      </radialGradient>
      <path id="mmStar" d="M0-6Q1-1 5 0Q1 1 0 6Q-1 1-5 0Q-1-1 0-6" fill="#fff7cb"/>
    </defs>
    <path fill="url(#mmSky)" d="M0 0h420v232H0z"/>
    <g fill="#fff7cb">
      ${Array.from({length:58},(n,e)=>{let t=(e*113+17)%420,i=(e*e*31+51)%143;return i<60&&t>70&&t<350?"":`<circle cx="${t}" cy="${i}" r="${e%3===0?1.3:.8}" opacity="${e%4===0?.45:.9}"/>`}).join("")}
      <use href="#mmStar" x="38" y="52"/><use href="#mmStar" x="75" y="24"/><use href="#mmStar" x="336" y="95"/>
      <use href="#mmStar" x="88" y="104"/><use href="#mmStar" x="248" y="68"/><use href="#mmStar" x="399" y="24"/>
    </g>
    <path d="M10 100l46-19m260-52 37-15" stroke="#ffedde" opacity=".5"/>
    <path fill="#7655ac" d="M0 130l44-17 43 39 37-16 46 24 17-5 24 11 51-29 33 9 42-29 37 20 46-30v75H0Z"/>
    <path fill="#45388b" d="M0 104l23 14 28 20 27 2 53 31 36-10 38 11 37-4 55-19 28 3 55-28 40 6v56H0Z"/>
    <path fill="#232061" d="M0 126l56 26 21 2 40 27H0ZM420 132l-39 10-19 17-31 5-38 18h127z"/>
    <path fill="url(#mmSea)" d="M0 175h420v57H0z"/>
    <path stroke="#b79dea" stroke-width="2" d="M175 178h67m-82 5h35m17 3h53m-65 3h26m-59 4h24m14 6h29m-27 7h10M10 195h24m353 2h33M16 216h44m70 5h20m139-7h23"/>
    <path class="mmPreview" d="M189 96Q105 66 105 153M231 96Q315 66 315 153" fill="none" stroke="#fff7cb" stroke-dasharray="4 7" stroke-width="2.8"/>
    ${Cf("L",105)}${Cf("R",315)}
    <g class="mmMoon" transform="translate(210 82) scale(1.9)">
      <circle r="45" fill="url(#mmHalo)"/>
      <circle r="24" fill="#ffbc5d"/>
      <circle r="22" cx="-1.3" cy="-1.8" fill="#fff7cb"/>
      <g fill="#ffde88"><circle cx="-12" cy="-10" r="4.7"/><circle cx="-5" cy="-15" r="2.3"/><circle cx="15" cy="-5" r="2.9"/><circle cx="9" cy="15" r="2.2"/></g>
      <g fill="#302968"><ellipse cx="-8" cy="1" rx="2" ry="3.4"/><ellipse cx="8" cy="1" rx="2" ry="3.4"/></g>
      <path stroke="#302968" stroke-width="2.2" d="M-4 6Q0 12 4 6"/>
      <path stroke="#ffa185" stroke-width="4" d="M-14 6h3M11 6h3"/>
    </g>
  </svg>`,Ks=n=>n==="L"?"Left":"Right",G0=n=>n.mirror?"Mirror":"Direct",Rf={id:"moon-mirror",title:"Moon Mirror",crew:"Ghost",genre:"Timing",max:1500,pitch:"Read the reflection. Catch nine falling moons.",mount({root:n,finish:e,exit:t,exitLabel:i="All games"}){let r=document.createElement("section");r.id="moonMirror",r.tabIndex=-1,r.setAttribute("aria-labelledby","mmTitle"),r.innerHTML=`
      <style>${V0}</style>
      <div class="mmTop">
        <h2 id="mmTitle">Moon Mirror</h2>
        <button class="mmBack" type="button">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M21 12H3m7-7-7 7 7 7"/></svg><span></span>
        </button>
      </div>
      <div class="mmStats" hidden>
        <div>Wave<strong id="mmWave"></strong></div>
        <div>Catches<strong id="mmCatches"></strong></div>
        <div>Streak<strong id="mmStreak"></strong></div>
        <div>Score<strong id="mmScore"></strong></div>
      </div>
      <div class="mmStage">
        ${H0}
        <div class="mmCue" role="status" aria-atomic="true" hidden></div>
        <div class="mmTime" hidden><span></span></div>
        <div class="mmHeadline" hidden></div>
      </div>
      <div class="mmIntro">
        <p class="mmGoal">Catch 9 of 12 moons in 24 seconds.</p>
        <div class="mmRules">
          <div class="mmRule"><div>${Af}Direct</div><span>Same side</span></div>
          <div class="mmRule"><div>${Tf}Mirror</div><span>Opposite side</span></div>
        </div>
      </div>
      <div class="mmPlay" hidden>
        <div class="mmFeedback" role="status" aria-atomic="true"></div>
        <div class="mmPads">
          <button type="button" aria-label="Left" aria-keyshortcuts="ArrowLeft A" id="mmL">\u2190 Left <kbd aria-hidden="true">A</kbd></button>
          <button type="button" aria-label="Right" aria-keyshortcuts="ArrowRight D" id="mmR">Right \u2192 <kbd aria-hidden="true">D</kbd></button>
        </div>
      </div>
      <div class="mmResult" hidden>
        <div class="mmBest"></div>
        <div class="mmRecap"></div>
        <div class="mmStorage"></div>
      </div>
      <button class="mmStart" type="button">Start</button>`,n.append(r);let s=y=>r.querySelector(y);s(".mmBack span").textContent=i;let o=s(".mmStart"),a=s(".mmMoon"),c=s(".mmTime span"),l=s(".mmCue"),h=s(".mmFeedback"),d=s(".mmHeadline"),u=matchMedia("(prefers-reduced-motion: reduce)"),f=new AbortController,g={signal:f.signal},x,m,p,v=!1;function S(y,b){let{index:V,progress:P,history:N,done:E}=y,A=$s[V],T=N[V];if(V!==m||p!==N.length){m=V,p=N.length,s("#mmWave").textContent=Math.min(V+1,12)+"/12",s("#mmCatches").textContent=y.catches+"/12",s("#mmStreak").textContent=y.streak,s("#mmScore").textContent=y.points;for(let ue of["L","R"]){let G=s("#mm"+ue),H=s("#mmBay"+ue);G.setAttribute("aria-disabled",String(!!T)),delete G.dataset.state,delete H.dataset.state,T&&ue===A.target?G.dataset.state=H.dataset.state=T.hit?"hit":"target":T&&ue===T.choice.side&&(G.dataset.state=H.dataset.state="miss")}if(E){v=!1,cancelAnimationFrame(x),s(".mmPlay").hidden=l.hidden=s(".mmTime").hidden=!0,s(".mmResult").hidden=d.hidden=o.hidden=!1,d.textContent=y.won?"You won!":"You lost",a.setAttribute("transform","translate(210 115) scale(1.55)"),s(".mmBest").textContent=(b.record?"New personal best":"Personal best")+" \xB7 "+b.best+" points";let ue=N.findLastIndex(H=>!H.hit),G=$s[ue];s(".mmRecap").textContent=ue<0?"Perfect round! All 12 moons caught.":"Wave "+(ue+1)+" \xB7 "+(G.mirror?"Mirror sent it from "+Ks(G.side).toLowerCase()+" to ":"Direct kept it on the ")+Ks(G.target).toLowerCase()+".",s(".mmStorage").textContent=b.saved?"":"This result lasts only in this tab.",o.textContent="Play again",o.setAttribute("aria-describedby","mmSummary"),o.focus({preventScroll:!0});return}l.dataset.mirror=A.mirror,l.innerHTML=(A.mirror?Tf:Af)+G0(A)+" <strong>\xB7 "+Ks(A.side)+"</strong>";let ee=Ks(A.target),ne=V>0&&!N[V-1].choice;h.dataset.miss=T?!T.hit:ne,h.textContent=T?T.hit?"Caught "+ee.toLowerCase()+" \xB7 +"+T.gain:"Miss \xB7 "+ee+" was correct":ne?"Time up \xB7 Wave "+V+" needed "+Ks($s[V-1].target).toLowerCase():"Choose once per wave"}c.style.transform="scaleX("+(1-P)+")";let L=A.side==="L"?105:315,B=T?(T.choice.at-A.start)/A.duration:0,K=T&&A.mirror?Math.min(1,(P-B)/Math.min(.32,1-B)):0,q=u.matches?T&&A.mirror?420-L:L:L+(420-2*L)*K,J=u.matches?109:72+84*P-24*Math.sin(Math.PI*K);a.setAttribute("transform","translate("+q+" "+J+")")}let w=z0({now:()=>performance.now(),onUpdate:S,finish:e});function I(){f.signal.aborted||!v||document.hidden||(w.tick(),v&&(x=requestAnimationFrame(I)))}function C(){v||document.hidden||(m=p=-1,v=!0,s(".mmIntro").hidden=d.hidden=s(".mmResult").hidden=o.hidden=!0,s(".mmPreview").setAttribute("visibility","hidden"),l.hidden=s(".mmStats").hidden=s(".mmTime").hidden=s(".mmPlay").hidden=!1,w.start(),r.focus({preventScroll:!0}),x=requestAnimationFrame(I))}function D(){f.signal.aborted||(f.abort(),v=!1,cancelAnimationFrame(x),w.quit(),r.remove())}d.id="mmSummary",o.addEventListener("click",C,g);for(let y of["L","R"])s("#mm"+y).addEventListener("click",()=>w.choose(y),g);return r.addEventListener("keydown",y=>{if(y.metaKey||y.altKey||y.ctrlKey||(y.repeat&&["Enter","Space"].includes(y.code)&&y.preventDefault(),!v))return;let b={ArrowLeft:"L",ArrowRight:"R",KeyA:"L",KeyD:"R"}[y.code];b&&(y.preventDefault(),y.repeat||w.choose(b))},g),document.addEventListener("visibilitychange",()=>{v&&(cancelAnimationFrame(x),document.hidden?w.pause():(w.resume(),v&&(x=requestAnimationFrame(I))))},g),s(".mmBack").addEventListener("click",()=>{D(),t()},g),o.focus({preventScroll:!0}),D}};var If=[Rf];var oa=[2e3,1850,1700,1550,1400],Kl=n=>n>=72&&n<=96;function W0(n){if(n===null)return 0;if(!Number.isInteger(n)||n<0||n>100)throw Error("Invalid pulse position.");return Math.max(0,100-3*Math.max(0,Math.abs(n-84)-3))}function Pf({root:n,finish:e,exit:t,exitLabel:i="All games"}){let r=document.createElement("section");r.id="pulseLab",r.setAttribute("aria-labelledby","pulseTitle"),r.innerHTML=`
    <style>
      #pulseLab{--mint:#83ffea;--gold:#ffda76;color:#fff;font-family:Space,Arial,sans-serif;text-align:left;max-width:440px;margin:auto;container-type:inline-size}
      #pulseLab .plRow{display:flex;align-items:center;justify-content:space-between;gap:10px}
      #pulseLab h2{font:italic 900 clamp(32px,5vw,45px)/1 Archivo,Arial,sans-serif;letter-spacing:-.05em;margin:0}
      #pulseLab .plScore{font:500 13px var(--mono);white-space:nowrap;color:#c0d8ff}
      #pulseLab #pulseScore{font:italic 900 25px Archivo,Arial,sans-serif;color:var(--mint)}
      #pulseLab #pulseHelp{margin:12px 0 0;font-size:15px;line-height:1.4;color:#e5f1ff;letter-spacing:-.012em}
      #pulseLab #pulseAction{display:flex;flex-direction:column;gap:0;width:100%;background:none;padding:0;touch-action:manipulation;border:0;color:inherit;border-radius:14px;transform:none;cursor:pointer}
      #pulseLab svg{width:100%;height:clamp(130px,25vh,195px);max-width:100%;overflow:visible;fill:none;stroke:none}
      #pulseLab #plArc{stroke:var(--mint)}
      #pulseLab .plDot{fill:var(--mint);stroke:#0c2467;stroke-width:3}
      #pulseLab text{fill:white;text-anchor:middle;letter-spacing:-1px;font:italic 900 34px Archivo,Arial,sans-serif}
      #pulseLab #plIndex{font:500 13px var(--mono);letter-spacing:1px;fill:#cae1ff}
      #pulseLab .plPad{display:block;width:100%;padding:12px 0;border-radius:12px;background:var(--mint);font:700 18px Space,Arial,sans-serif;color:#08275e}
      #pulseLab[data-window=gold] .plPad{background:var(--gold)}
      #pulseLab[data-window=gold] #plCue{fill:var(--gold)}
      #pulseLab[data-window=gold] .plDot{fill:white}
      #pulseLab[data-phase=gap] .plPad{background:#254986;color:#e6f6ff}
      #pulseLab #pulseAction:hover .plPad{box-shadow:inset 0 0 0 2px #ffffff99}
      #pulseLab #pulseAction:focus-visible{outline:none}
      #pulseLab #pulseAction:focus-visible .plPad{outline:2px solid white;outline-offset:3px}
      #pulseLab .plHistory{display:flex;gap:5px;list-style:none;padding:0;margin:12px 0}
      #pulseLab .plHistory li{flex:1;min-width:0;text-align:center;padding:7px 0;background:#031b50a1;border-radius:6px;font:500 14px var(--mono);color:#cad9ff}
      #pulseLab .plHistory li[data-hit=gold]{background:var(--gold);color:#0a2458}
      #pulseLab .plHistory li[data-hit=other]{color:#fff;background:#2a5094}
      #pulseLab #pulseFeedback{font:500 13px/1.45 var(--mono);color:var(--mint)}
      #pulseLab #pulseExit{font:600 14px Space,Arial,sans-serif;color:white;text-decoration:underline;text-underline-offset:4px;white-space:nowrap;min-height:42px}
      @container (max-width:300px){
        #pulseLab h2{font-size:26px}
        #pulseLab .plScore,#pulseLab #pulseFeedback{font-size:11px}
        #pulseLab #pulseScore{font-size:20px}
        #pulseLab #pulseExit{font-size:13px}
      }
      @media(prefers-reduced-motion:reduce){#pulseLab #plNeedle,#pulseLab #plArc{display:none}}
    </style>
    <div class="plRow">
      <h2 id="pulseTitle">Pulse Lab</h2>
      <span class="plScore"><strong id="pulseScore">0</strong> / 500</span>
    </div>
    <p id="pulseHelp">Tap or press Space when the dial turns gold. Aim for the white tick to score 100.</p>
    <button id="pulseAction" type="button" aria-describedby="pulseHelp" aria-keyshortcuts="Space">
      <svg viewBox="0 0 300 200" aria-hidden="true">
        <path d="M83.53 176.47A94 94 0 1 1 216.47 176.47" stroke="#315590" stroke-width="15" stroke-linecap="round"/>
        <path id="plArc" d="M83.53 176.47A94 94 0 1 1 216.47 176.47" pathLength="100" stroke-width="4" stroke-linecap="round"/>
        <path d="M83.53 176.47A94 94 0 1 1 216.47 176.47" pathLength="100" stroke="#ffda76" stroke-width="15" stroke-dasharray="0 72 24 4" stroke-linecap="butt"/>
        <path d="M229 110H260" transform="rotate(1.8 150 110)" stroke="white" stroke-width="4"/>
        <g id="plNeedle"><circle class="plDot" cx="244" cy="110" r="10"/></g>
        <text id="plIndex" x="150" y="90"></text>
        <text id="plCue" x="150" y="133">Ready</text>
      </svg>
      <span class="plPad">Start pulses</span>
    </button>
    <ol class="plHistory" aria-label="Points per pulse"></ol>
    <div class="plRow">
      <div id="pulseFeedback" role="status" aria-atomic="true">Five pulses \xB7 One tap each</div>
      <button id="pulseExit" type="button"></button>
    </div>`,n.append(r);let s=E=>r.querySelector(E),o=s("#pulseAction"),a=s(".plPad"),c=s("#plCue"),l=s("#plIndex"),h=s("#plArc"),d=s("#plNeedle"),u=s("#pulseFeedback"),f=s("#pulseScore");s("#pulseExit").textContent=i;let g=oa.map(()=>s(".plHistory").appendChild(document.createElement("li"))),x=new AbortController,m={signal:x.signal},p,v,S,w,I,C;function D(E){w=E,h.setAttribute("stroke-dasharray",E+" 100"),d.setAttribute("transform","rotate("+(135+2.7*E)+" 150 110)");let A=Kl(E)?"gold":E<72?"early":"late";r.dataset.window!==A&&(r.dataset.window=A,c.textContent=A==="gold"?"Tap!":A==="late"?"Late":"Wait",a.textContent=A==="gold"?"Tap now":"Tap")}function y(){S=0,r.dataset.phase="play",r.dataset.window="closed",l.textContent="PULSE "+(I+1)+"/5",D(0)}function b(E){let A=W0(E),T=E===null?"Missed":A===100?"Perfect":Kl(E)?"Gold":E<72?"Early":"Late",L=g[I++];if(L.textContent=A,L.dataset.hit=Kl(E)?"gold":"other",L.setAttribute("aria-label","Pulse "+I+", "+T+", "+A+" points"),C+=A,f.textContent=C,r.dataset.window="closed",u.textContent=T+" \xB7 +"+A,S=0,I<oa.length){r.dataset.phase="gap",c.textContent="+"+A,a.textContent="Next pulse\u2026";return}r.dataset.phase="done",cancelAnimationFrame(p),l.textContent="FINAL",c.textContent=C,a.textContent="Try again";let{best:B,record:K,saved:q}=e(C),J=K?"New best":"Best "+B;u.textContent=C+"/500 \xB7 "+(q?J:"Not saved")}function V(E){x.signal.aborted||(document.hidden||(S+=v===null?0:Math.min(100,E-v),v=E,r.dataset.phase==="gap"?S>=600&&y():S>=oa[I]?b(null):D(Math.floor(100*S/oa[I]))),r.dataset.phase!=="done"&&(p=requestAnimationFrame(V)))}function P(){let E=r.dataset.phase;if(E==="play")return b(w);if(E!=="gap"){I=C=0,f.textContent="0",v=null;for(let A of g)A.textContent="\u2013",A.removeAttribute("aria-label"),delete A.dataset.hit;u.textContent="Watch for gold",y(),p=requestAnimationFrame(V)}}function N(){x.abort(),cancelAnimationFrame(p),r.remove()}r.dataset.phase="ready",l.textContent="PULSE 1/5";for(let E of g)E.textContent="\u2013";return D(0),c.textContent="Ready",a.textContent="Start pulses",matchMedia("(prefers-reduced-motion: reduce)").matches&&(s("#pulseHelp").textContent="Tap or press Space when you see \u201CTap!\u201D in gold. Aim for five perfect pulses."),o.addEventListener("click",P,m),o.addEventListener("keydown",E=>{E.code!=="Space"&&E.code!=="Enter"||(E.preventDefault(),E.stopPropagation(),E.repeat||P())},m),document.addEventListener("visibilitychange",()=>{v=null},m),s("#pulseExit").addEventListener("click",()=>{N(),t()},m),o.focus({preventScroll:!0}),N}var aa=[{id:"pulse",title:"Pulse Lab",genre:"Timing",crew:"66",pitch:"Time five taps. Chase a perfect 500.",max:500,mount:Pf},...If],Lf=[["dock","Docking Window","Timing","Catch three moving clamps."],["maze","Moonwalk","Puzzle","Steer a rover through the rocks."],["lander","Soft Landing","Strategy","Spend your fuel on a gentle landing."],["hanoi","Orbital Crane","Strategy","Rebuild the stack on the far pad."],["cargo","Cargo Manifest","Puzzle","Match the cargo to the weight limit."],["power","Power Grid","Puzzle","Light five connected modules."],["pixels","Pixel Telescope","Puzzle","Decode the hidden star map."],["pairs","Crew Quarters","Memory","Reunite three pairs of astronauts."],["echo","Echo Array","Memory","Repeat the beacon sequence."],["relay","Last Relay","Strategy","Outplay Ghost for the final cell."]].map(([n,e,t,i],r)=>({id:n,title:e,genre:t,pitch:i,crew:r<4?"Psychonaut":r<7?"66":"Ghost"})),En=[...aa,...Lf],X0={Psychonaut:"psychonaut",66:"66",Ghost:"ghost"};function q0(n){let e=new Set(["games","studio","hangar","rush","playtest","mint","two-pilots","relay-link","home","flight"]);for(let t of n){if(typeof t.id!="string"||!/^[a-z][a-z0-9-]{0,30}$/.test(t.id)||e.has(t.id)||!Object.hasOwn(X0,t.crew)||![t.title,t.genre,t.pitch].every(i=>typeof i=="string"&&i.trim()))throw Error("Invalid or duplicate arcade entry "+t.id);if(!Lf.includes(t)&&(typeof t.mount!="function"||!Number.isSafeInteger(t.max)||t.max<1))throw Error("Missing game rules for "+t.id);e.add(t.id)}return n}q0(En);var Y0=[2,1.7,1.45,1.25],$l="#rush=",Jl="1";function Dt(n,e="Invalid Rush challenge link."){if(!n)throw Error(e)}var Js=(n,e)=>Number.isInteger(n)&&n>=0&&n<=e;function jl(n){return Dt(Js(n,15),"Invalid Rush ring."),Y0[Math.floor(n/4)]}function Vi(n){return Number.isInteger(n)&&n>=72&&n<=96}function un(n=Date.now()){let e=n instanceof Date?n.getTime():n;Dt(Number.isFinite(e),"Invalid UTC date.");let t=new Date(e);return Dt(Js(t.getUTCFullYear(),9999),"Invalid UTC date."),t.toISOString().slice(0,10)}function Nf(n){let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return e>>>0}function Df(n){return n^=n<<13,n^=n>>>17,n^=n<<5,n>>>0}function Hi(n=un()){Dt(typeof n=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(n),"Invalid UTC date.");let e=Date.parse(n+"T00:00:00Z");Dt(un(e)===n,"Invalid UTC date.");let t=Df(Nf(n)||1),i=o=>(t=Df(t))%o,r=e/864e5&1?0:2,s=[1,r,1,2-r];for(;s.length<16;){let o=[0,1,2];for(let a=2;a>0;a--){let c=i(a+1);[o[a],o[c]]=[o[c],o[a]]}if(o.splice(i(4),0,i(3)),o[0]===s.at(-1)&&(o[0]===o[1]||o[0]===s.at(-2))){let a=o.findIndex(c=>c!==o[0]);[o[0],o[a]]=[o[a],o[0]]}s.push(...o)}return{day:n,lanes:s}}function Uf(n){Dt(Array.isArray(n)&&n.length===16,"A Rush course needs 16 rings.");for(let e of n)Dt(Js(e,2),"Invalid Rush lane.")}function ca(n){return Uf(n),{day:null,lanes:[...n]}}function la(n){return Uf(n?.lanes),n.day===null?"c"+n.lanes.join(""):(Dt(typeof n.day=="string"&&Hi(n.day).lanes.every((e,t)=>e===n.lanes[t]),"Daily course has changed."),"d"+n.day)}function js(n){return"sky-relay:rush:v"+Jl+":"+la(n)}function es(n,e){la(n),Dt(Array.isArray(e)&&e.length<=16,"Invalid Rush moves.");let t=0,i=0,r=0,s=0,o=0,a=[];for(let[l,h]of e.entries()){Dt(h&&Js(h.lane,2)&&(h.boost===null||Js(h.boost,100)),"Invalid Rush move.");let{lane:d,boost:u}=h;d!==n.lanes[l]?r=0:(i++,u!==null&&!Vi(u)?(t+=50,r=0):(t+=100+Math.min(r,4)*10,u!==null&&(o++,t+=100),r++,s=Math.max(s,r))),a.push(t)}let c=null;return e.length===16&&(t>=2800?c="Gold":t>=2e3?c="Silver":t>=1200&&(c="Bronze")),{points:t,hits:i,combo:r,bestCombo:s,perfect:o,medal:c,splits:a}}var Bf=n=>Nf(n).toString(16).padStart(8,"0");function vr(n,e=null){let t=Jl+"."+la(n);return e!==null&&(Dt(Array.isArray(e)&&e.length===16,"Finish all 16 rings before sharing a score."),es(n,e),t+="."+e.map(({lane:i,boost:r})=>(i*102+(r===null?0:r+1)).toString(36).padStart(2,"0")).join("")),$l+t+"."+Bf(t)}function ua(n){Dt(typeof n=="string"&&n.startsWith($l)&&n.length<=67);let e=n.slice($l.length).split(".");Dt(e.length===3||e.length===4);let t=e.pop(),[i,r,s]=e;Dt(i===Jl&&Bf(e.join("."))===t);let o;/^c[012]{16}$/.test(r)?o=ca([...r.slice(1)].map(Number)):(Dt(r.startsWith("d")),o=Hi(r.slice(1)));let a=null;return s!==void 0&&(Dt(/^[a-z0-9]{32}$/.test(s)),a=s.match(/../g).map(c=>{let l=parseInt(c,36);Dt(l<306);let h=l%102;return{lane:Math.floor(l/102),boost:h?h-1:null}})),Dt(vr(o,a)===n),{course:o,moves:a}}function Ff(n){la(n);let e="1110111011001110";return n.lanes.map((t,i)=>({lane:e[i]==="1"?t:(t+1)%3,boost:null}))}var fa=[{id:"azure",name:"Azure",color:"#4687ff",requirement:"Original flight colors."},{id:"solar",name:"Solar",color:"#ff9045",requirement:"Earn bronze in Rush."},{id:"mint",name:"Mint",color:"#57f4cc",requirement:"Finish 3 different games in the library."},{id:"nova",name:"Nova",color:"#b090ff",requirement:"Earn gold in Rush."},{id:"coral",name:"Coral",color:"#ff688c",requirement:"Finish Daily Rush on 3 different UTC days."}],_r="psy-arcade:",Of=n=>_r+"cleared:v1:"+n,kf=n=>_r+"best:v1:"+n,Ql=_r+"rush-days:v1",ha=3;function Z0(n){if(typeof n!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(n))return!1;let e=Date.parse(n+"T00:00:00Z");return Number.isFinite(e)&&un(e)===n}function zf(n){let e=new Map;function t(m){if(e.has(m))return e.get(m);try{return(n??globalThis.localStorage).getItem(m)}catch{return null}}function i(m,p){try{return(n??globalThis.localStorage).setItem(m,String(p)),e.delete(m),!0}catch{return e.set(m,String(p)),!1}}function r(m){let p=Number(t(kf(m.id)));return Number.isSafeInteger(p)&&p>=0&&p<=m.max?p:0}function s(m,p){if(!Number.isSafeInteger(p)||p<0||p>m.max)throw Error("Score outside this game\u2019s range.");let v=r(m),S=Math.max(v,p),w=i(kf(m.id),S),I=i(Of(m.id),"1")&&w;return{best:S,record:p>v,saved:I}}let o=m=>t(Of(m))==="1",a=m=>m.filter(p=>o(p.id)).length;function c(m){if(!m)return!0;let p=["Bronze","Silver","Gold"].indexOf(m)+1;if(!p)throw Error("Invalid medal.");return i(_r+"rush-medal:v1",Math.max(p,l()))}function l(){let m=Number(t(_r+"rush-medal:v1"));return[1,2,3].includes(m)?m:0}function h(){try{let m=t(Ql);if(!m||m.length>128)return[];let p=JSON.parse(m);return!Array.isArray(p)||p.length>ha?[]:[...new Set(p.filter(Z0))]}catch{return[]}}function d(m=Date.now()){let p=h();return{days:p.length,today:p.includes(un(m))}}function u(m,p=Date.now()){let v=un(p),S=h(),w=S.includes(v),I=!e.has(Ql);if(m!==v||w&&I)return{days:S.length,today:w,unlocked:!1,saved:I};let C=!w&&S.length===ha-1;return w||S.push(v),S.length>ha&&S.shift(),I=i(Ql,JSON.stringify(S)),{days:S.length,today:!0,unlocked:C,saved:I}}function f(m,p){return m==="azure"||m==="solar"&&l()>=1||m==="nova"&&l()===3||m==="mint"&&a(p)>=3||m==="coral"&&d().days===ha}function g(m){let p=t(_r+"paint:v1");return f(p,m)?p:"azure"}function x(m,p){if(!f(m,p))throw Error("This paint is locked.");return i(_r+"paint:v1",m)}return{read:t,write:i,finish:s,best:r,cleared:o,count:a,award:c,available:f,current:g,equip:x,dailyProgress:d,completeDay:u}}var K0=["v","pilot","revision","first","observed","finished","rematch","returned","sent","received"],$0=()=>new Date().toISOString().slice(0,10);function hn(n,e){if(!n)throw Error(e)}function Hf(n,e){return n!==null&&typeof n=="object"&&!Array.isArray(n)&&Object.keys(n).length===e.length&&e.every(t=>Object.hasOwn(n,t))}function eu(n){hn(typeof n=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(n),"Expected a UTC day in YYYY-MM-DD format.");let e=Date.parse(n+"T00:00:00Z");return hn(Number.isFinite(e)&&new Date(e).toISOString().slice(0,10)===n,"Invalid UTC calendar day."),e/864e5}var Gf=n=>typeof n=="string"&&/^[a-f0-9]{16}$/.test(n);function Vf(n,e){hn(Array.isArray(n)&&n.length<=16&&Object.keys(n).length===n.length,"Expected up to 16 invitations in each list.");let t=new Set;for(let i of n){e&&hn(Hf(i,["id","finished"])&&typeof i.finished=="boolean","Invalid invitation receipt.");let r=e?i.id:i;hn(Gf(r)&&!t.has(r),"Invalid or repeated invitation ID."),t.add(r)}}function tu(n,e=$0()){hn(Hf(n,K0)&&n.v===1,"Expected a version 1 playtest report."),hn(Gf(n.pilot),"Invalid pilot ID."),hn(Number.isSafeInteger(n.revision)&&n.revision>0,"Invalid report revision.");let t=eu(n.first),i=eu(n.observed);return hn(t<=i&&i<=eu(e),"Report dates are out of order or in the future."),hn([n.finished,n.rematch,n.returned].every(r=>typeof r=="boolean"),"Expected yes/no playtest fields."),Vf(n.sent,!1),Vf(n.received,!0),hn(!n.returned||i>t,"The next UTC day has not started in this report."),hn(n.finished||!n.rematch&&!n.sent.length,"A first-day rematch or challenge requires a finished run."),hn(n.finished||i>t||!n.received.some(r=>r.finished),"A completed invitation on the first day requires a finished run."),n}var nu="psy-arcade:study:v1",Wf=864e5,J0=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),n=>n.toString(16).padStart(2,"0")).join(""),Xf=n=>typeof n=="string"&&/^[a-f0-9]{16}$/.test(n);function qf(n){let[e,t,...i]=n.split("~"),{course:r,moves:s}=ua(e);if(i.length||t!==void 0&&(!Xf(t)||!s))throw Error("Invalid playtest link.");return{course:r,moves:s,invite:t??null}}function iu(n,e=un()){let t=(Date.parse(e)-Date.parse(n))/Wf;return{active:t===0||t===1,due:un(Date.parse(n)+2*Wf),elapsed:t}}function Yf({storage:n,clock:e=Date.now,random:t=J0}={}){let i=()=>un(e()),r=()=>n??globalThis.localStorage;function s(){try{let u=r().getItem(nu);return!u||u.length>4096?null:tu(JSON.parse(u),i())}catch{return null}}function o(u){try{return u.revision++,u.observed=i(),r().setItem(nu,JSON.stringify(tu(u,i()))),!0}catch{return!1}}function a({join:u=!1,invite:f=null,rematch:g=!1}={}){let x=i(),m=s();if(!m&&!u)return null;m||(m={v:1,pilot:t(),revision:0,first:x,observed:x,finished:!1,rematch:!1,returned:!1,sent:[],received:[]});let p=iu(m.first,x);return!p.active||(p.elapsed===1&&(m.returned=!0),x===m.first&&m.finished&&g&&(m.rematch=!0),Xf(f)&&!m.sent.includes(f)&&!m.received.some(v=>v.id===f)&&m.received.length<16&&m.received.push({id:f,finished:!1}),!o(m))?null:{pilot:m.pilot,day:x,invite:f}}function c(u){let f=s();if(!u||!f||f.pilot!==u.pilot)return!1;u.day===f.first&&(f.finished=!0);let g=f.received.find(x=>x.id===u.invite);return g&&(g.finished=!0),o(f)}function l(u){let f=s();if(!u||!f||f.pilot!==u.pilot||!f.finished||f.first!==i())return null;if(u.link&&f.sent.includes(u.link))return u.link;if(f.sent.length>=16)return null;let g=t();return f.sent.includes(g)||f.received.some(x=>x.id===g)||(f.sent.push(g),!o(f))?null:(u.link=g,g)}function h(){let u=s();return u?{...u,observed:i()}:null}function d(){try{return r().removeItem(nu),!0}catch{return!1}}return{read:s,start:a,finish:c,issue:l,snapshot:h,erase:d}}var fn=[{name:"Azure Bay",code:18065,beat:2.65},{name:"Twin Peaks",code:25625,beat:2.35},{name:"Halo Run",code:25185,beat:2.1},{name:"Blue Shift",code:33929,beat:1.85}],Kn=8,Vt=(n,e)=>Math.floor(n/4**e)%4;function An(n,e,t=Kn){if(!fn.some(r=>r.code===n)||!Number.isInteger(t)||t<1||t>Kn||!Number.isInteger(e)||e<0||e>=4**t)throw Error("Invalid route.");let i=0;for(let r=0;r<t;r++){let s=Vt(e,r);if(s>2)throw Error("Invalid lane.");s===Vt(n,r)&&i++}return i}var gi=n=>["Left","Center","Right"][n],Zf=n=>({cid:0,uid:0,round:1,course:n,deadline:0}),on=(n,e,t)=>Math.min(t,Math.max(e,n));function da(n,e){let t=on(Math.round(n),0,2);return Math.abs(e-n)<=.36?e:t===e?n<e?e-1:e+1:t}var Je=n=>document.getElementById(n),mt=(n,e)=>{Je(n).textContent=e},dn=(n,e)=>Je(n).addEventListener("click",e),$f=n=>String(n).padStart(2,"0"),pa="sky-relay:studio:v1",j0=n=>location.origin+location.pathname+n,Q0=n=>[[1200,"bronze"],[2e3,"silver"],[2800,"gold"],[3740,"a flawless run"]].find(([e])=>n<e),eg=n=>n>0?"+"+n:String(n),tg=["\u2190","\u25CF","\u2192"];function Kf(n,e,t){n.replaceChildren();let i=t?8:16;for(let r=0;r<16;r+=i){let s=document.createElement("div");s.style.setProperty("--n",i);let o=[];for(let l=0;l<i;l++){let h=r+l,d=e[h],u=document.createElement(t?"button":"span");u.style.setProperty("--lane",d);let f=document.createElement("b");f.textContent=tg[d];let g=document.createElement("em");g.textContent=$f(h+1),u.append(f,g),u.setAttribute("aria-label","Ring "+(h+1)+" \xB7 "+gi(d)),t&&(u.onclick=()=>t(h)),s.append(u),o.push((l+.5)*100/i+","+(16+34*d))}let a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.setAttribute("viewBox","0 0 100 100"),a.setAttribute("preserveAspectRatio","none"),a.setAttribute("aria-hidden","true");let c=document.createElementNS(a.namespaceURI,"polyline");c.setAttribute("points",o.join(" ")),c.setAttribute("vector-effect","non-scaling-stroke"),a.append(c),s.append(a),n.append(s)}}function Jf({profile:n,screen:e,launch:t,tone:i,canBoost:r}){let s,o,a,c,l=[],h,d=null,u=0,f,g=[],x=!1,m=!1,p=!1,v=!1,S=!1;function w(H){try{return ua(n.read(H))}catch{return null}}function I(H){let F=w(js(H));return!F?.moves||js(F.course)!==js(H)?null:{moves:F.moves,points:es(H,F.moves).points}}function C(){a=o||I(s)?.moves,S=!!(!a&&s.day),S&&(a=Ff(s)),c=a?es(s,a):null}let D=Yf(),y=null,b=!1,V=null,P=!1;function N(H,F){let Z=Je(H);if(Z.hidden=s.day!==un(),Z.hidden)return;let te=document.createElement("span");te.textContent=F.saved===!1?"Storage unavailable. This tab only.":F.unlocked?"Coral unlocked! Equip it in Hangar.":F.days===3?"Coral paint earned":"Coral \xB7 "+F.days+"/3 days \xB7 "+(F.today?"Next track at 00:00 UTC":"Finish today\u2019s track"),Z.replaceChildren(...Array.from({length:3},(he,ae)=>{let xe=document.createElement("i");return ae<F.days&&(xe.className="filled"),xe}),te)}function E(H=Hi(),F=null,Z=null,te=!1){y=Z,b=te,s=H,x=!1,o=F,C();let he=s.day===un();e("rushLobby",te?"#playtest":he&&!o?"#rush":vr(s,o)+(Z?"~"+Z:""));let ae=D.read();Je("studyOffer").hidden=!!ae||!(Z||te),Je("studyOptIn").checked=!1,Je("studyManage").hidden=!ae,ae&&mt("studyManage",iu(ae.first).active?"Playtest on \xB7 View report \u2192":"Playtest ended \xB7 Export report \u2192"),N("dailyPaint",n.dailyProgress()),mt("rushDate",(s.day?s.day+" UTC":"Custom track")+"  /  16 rings"),mt("rushTitle",o?"Ghost race":he?"Daily Rush":s.day?"Past Rush":"Custom Rush"),Kf(Je("routeView"),s.lanes);let xe=I(s);mt("ghostInfo",S?"Beat the training ghost \xB7 "+c.points+" pts for Solar paint":c?(o?"Friend\u2019s ghost":"Your best ghost")+" \xB7 "+c.points+" pts"+(o&&xe?"  /  Your best "+xe.points:""):"First target \xB7 1200 pts for bronze and Solar paint"),Je("rushStart").focus({preventScroll:!0})}function A(H){if(H==="#rush")return E();if(H==="#playtest")return E(Hi(),null,null,!0);try{let F=qf(H);E(F.course,F.moves,F.invite)}catch{s=null,e("badRush","#rush")}}function T(H=!1,F=!1){let Z=!H&&!F&&!Je("studyOffer").hidden&&Je("studyOptIn").checked;Je("studyOptIn").checked=!1,!H&&!o&&!F&&s.day&&["#rush","#playtest"].includes(location.hash)&&(s=Hi()),V=H?null:D.start({join:Z,invite:y,rematch:F}),P=Z&&!V,m=H,x=!1,C(),l=[],h=es(s,[]),v=!0,Je("rushBar").replaceChildren(...Array.from({length:16},()=>document.createElement("i"))),t(),L(),B(0,!0)}function L(){let H=l.length;mt("hudCourse","Speed "+(Math.floor(H/4)+1)+" / 4"),mt("score",String(h.points)),mt("combo",h.combo>1?h.combo+" streak":h.hits+(h.hits===1?" hit":" hits")),mt("nextRing","Ring "+$f(H+1)),mt("direction",gi(s.lanes[H]));let F=h.points-(c?.splits[H-1]||0);mt("delta",c?(o?"Ghost ":S?"Pilot ":"Best ")+eg(F):""),mt("rushStep",H+" / "+16),d=null,u=0,p=!1,mt("boostLabel","Boost"),Je("boost").dataset.window="wait",Je("boost").style.setProperty("--progress","0%")}function B(H,F){if(!v)return;u=on(Math.round((H-l.length)*100),0,100);let Z=!F&&Vi(u);Je("boost").disabled=F||d!==null,Je("boost").style.setProperty("--progress",u+"%"),d===null&&Z!==p&&(p=Z,Z&&i(780,.055),Je("boost").dataset.window=Z?"gold":"wait",mt("boostLabel",Z?"Boost now":"Boost"))}function K(){if(!v||!r()||d!==null||Je("boost").disabled)return;d=u;let H=Vi(d);Je("boost").dataset.window=H?"locked":"off",Je("boost").disabled=!0,mt("boostLabel",H?"Locked":d<72?"Too early":"Too late"),i(H?1080:180,.12)}function q(H){let F=l.length,Z=s.lanes[F],te=da(H,Z);l.push({lane:te,boost:d});let he=h.points;h=es(s,l);let ae=te===Z,xe=ae&&d!==null&&Vi(d);Je("rushBar").children[F].className=ae?xe?"charged":"hit":"miss";let Ze=h.points-he,Be=ae?(xe?"Boost  ":Ze===50?"Off beat  ":"")+"+"+Ze:"Miss";return F===15?J():L(),{hit:ae,charged:xe,msg:Be,combo:h.combo}}function J(){v=!1;let H=I(s),F=!H||h.points>H.points,Z=!F||n.write(js(s),vr(s,l)),te=n.available("solar",[]),he=n.available("nova",[]),ae=n.award(h.medal)&&Z,xe=!he&&h.medal==="Gold"?te?"Nova":"Solar and Nova":!te&&h.medal?"Solar":"";e("rushResult"),V&&D.finish(V),Je("studyReport").hidden=!(P||D.read()),mt("studyReport",P?"Storage unavailable \xB7 Playing without a report":"My playtest report \u2192"),N("dayResult",n.completeDay(s.day)),mt("challenge",o?"Challenge back":"Challenge a friend"),mt("rushRank",(h.medal||"Rush")+(F?" \xB7 Personal best":" \xB7 Flight complete")),mt("rushPoints",h.points),mt("rushStats",h.hits+"/16 hits  \xB7  "+h.perfect+(h.perfect===1?" boost":" boosts")+"  \xB7  Best streak "+h.bestCombo),Je("rushSplits").replaceChildren(...l.map(({lane:et,boost:Ce},We)=>{let U=document.createElement("span"),ht=et===s.lanes[We];return U.className=ht?Ce===null?"hit":Vi(Ce)?"charged":"early":"miss",U.textContent=ht?U.className==="charged"?"\u2726":U.className==="early"?"!":"\u2713":"\xD7",U.title="Ring "+(We+1)+" \xB7 "+gi(et)+" \xB7 "+(h.splits[We]-(h.splits[We-1]||0))+" pts",U.setAttribute("aria-label",U.title),U}));let Ze=c?h.points-c.points:0,Be=Q0(h.points),Ke=Be?Be[0]-h.points+" more points for "+Be[1]+".":"All 16 boosts. Perfect score!";mt("gap",c?(Ze===0?"Level with":Ze>0?"You beat":"You trail")+(o?" your friend":S?" the training ghost":" your best")+(Ze?" by "+Math.abs(Ze)+" pts.":".")+" "+Ke:Ke),mt("rushTip",ae?xe?xe+" paint unlocked. Equip it in the Hangar.":h.hits<14?"Skip the boost on hard turns. Hitting the ring keeps your streak alive.":h.perfect<16?"Press Boost as the ring turns gold for 100 extra points.":"Challenge a friend or build a harder track.":"Storage unavailable. Save the challenge link before leaving."),Je("rushShare").hidden=!0,Je("rematch").focus({preventScroll:!0}),i(660,.13),i(880,.18,.12),i(1320,.28,.24)}async function ee(H,F){let Z=Je(H+"URL");Z.value=j0(F),Je(H+"Share").hidden=!1,mt(H+"Copied",""),Z.scrollIntoView({block:"nearest"});try{await navigator.clipboard.writeText(Z.value),mt(H+"Copied","Link copied. Send it to a friend.")}catch{Z.select(),mt(H+"Copied","Copy the selected link to share.")}}function ne(){Kf(Je("studioGrid"),f.lanes,F=>{let Z=[...f.lanes];Z[F]=(Z[F]+1)%3,ue(Z),Je("studioGrid").querySelectorAll("button")[F].focus({preventScroll:!0}),i(350+Z[F]*120)}),Je("trackShare").hidden=!0,Je("loadTrack").hidden=!w(pa),Je("undo").disabled=!g.length;let H=f.lanes.filter((F,Z)=>Math.abs(F-(Z?f.lanes[Z-1]:1))===2).length;mt("studioNote",H+" double shifts  \xB7  "+(H<2?"Gentle":H<5?"Technical":"Expert"))}function ue(H){g.push(f),g.length>50&&g.shift(),f=ca(H),ne()}function G(H){x=!0,f=ca((H||f||w(pa)?.course||Hi()).lanes),g=[],e("studioPanel","#studio"),ne()}dn("rushStart",()=>T()),dn("rematch",()=>T(m,!0)),dn("rushEdit",()=>G(s)),dn("remixTrack",()=>G(s)),dn("challenge",()=>{let H=D.issue(V);ee("rush",vr(s,l)+(H?"~"+H:""))}),dn("boost",K),dn("copyTrack",()=>ee("track",vr(f))),dn("testTrack",()=>{s=f,o=null,T(!0)}),dn("shuffle",()=>ue(Array.from(crypto.getRandomValues(new Uint8Array(16)),H=>H%3))),dn("undo",()=>{g.length&&(f=g.pop(),ne())}),dn("loadTrack",()=>{let H=w(pa);H&&ue(H.course.lanes)}),dn("saveTrack",()=>mt("studioNote",n.write(pa,vr(f))?"Track saved on this device.":"Storage unavailable. Copy the track link to keep it."));for(let H of["trackURL","rushURL"])dn(H,()=>Je(H).select());return{lobby:E,open:A,studio:G,boost:K,gate:q,tick:B,returnToRace:()=>E(s,o,y,b),reset(){v=!1,x=!1,s=o=a=y=V=null,b=!1},leave(){v=!1,m?G(s):E(s,o,y,b)},get count(){return l.length},get beat(){return jl(l.length)},get combo(){return h?.combo||0},get lanes(){return x?f.lanes:s?.lanes},todayBest(){return I(Hi())?.points},ghostAt(H){if(!v||!a)return null;let F=l.length,Z=F?a[F-1].lane:1,te=a[F].lane,he=on((H-F)*jl(F)/.53,0,1);return Z+(te-Z)*he*he*(3-2*he)}}}var Et=n=>document.getElementById(n),ts=(n,e)=>document.querySelectorAll(n).forEach(t=>t.addEventListener("click",e)),pn=(n,e)=>Object.assign(document.createElement(n),{textContent:e}),ng=()=>location.pathname.includes("/jam/")?new URL("../",location.href):new URL("https://gewenbo01-debug.github.io/psy-first-signal-staging/");function jf({show:n,home:e,launch:t,tone:i,canBoost:r}){let s=zf(),o,a="All",c=s.current(En),l=ng(),h=Jf({profile:s,screen:d,launch:t,tone:i,canBoost:r});function d(p,v){if(typeof o=="function"&&o(),o=null,Et("miniGame").replaceChildren(),v!==void 0)try{history.replaceState(null,"",location.pathname+location.search+v)}catch{}n(p),Et(p).scrollTop=0,Et(p).setAttribute("tabindex","-1"),Et(p).focus({preventScroll:!0})}function u(p,v=x){d("miniGame","#"+p.id);try{o=p.mount({root:Et("miniGame"),exit:v,exitLabel:v===x?"All games":"Back to Rush",finish:S=>s.finish(p,S)})}catch{let S=pn("button","Back to games");S.className="primary",S.onclick=x,Et("miniGame").replaceChildren(pn("p","The game stopped. Try another game or reload."),S)}}function f(){d("hangarPanel","#hangar"),c=s.current(En);let p=v=>s.available(v,En);Et("paintMeta").textContent=fa.filter(v=>p(v.id)).length+" / "+fa.length+" paints unlocked",Et("paintStatus").textContent="Local progress \xB7 "+s.count(En)+" different games finished.",Et("paints").replaceChildren(...fa.map(v=>{let S=pn("button",""),w=pn("i","");w.style.setProperty("--paint",v.color);let I=pn("strong",v.name),C=pn("span",p(v.id)?v.id===c?"Equipped":"Equip":v.id==="coral"?s.dailyProgress().days+" / 3 days \xB7 Daily Rush":v.requirement);return S.disabled=!p(v.id),S.setAttribute("aria-pressed",String(v.id===c)),S.append(w,I,C),S.onclick=()=>{let D=s.equip(v.id,En);f(),Et("paintStatus").textContent=v.name+" equipped."+(D?"":" Storage unavailable. This tab only."),Et("paints").querySelector("[aria-pressed=true]")?.focus({preventScroll:!0}),i(670)},S}))}function g(){Et("shelfMint").textContent=s.available("mint",En)?"Unlocked \xB7 Equip in Hangar \u2192":s.count(En)+" / 3 games finished \xB7 View paints \u2192",Et("shelfRace").textContent=h.todayBest()?"Today\u2019s best \xB7 "+h.todayBest()+" pts \u2192":"Take on Daily Rush \u2192";let p=En.filter(v=>a==="All"||(a==="Finished"?s.cleared(v.id):v.genre===a));Et("totalGames").textContent=p.length+" "+(p.length===1?"game":"games");for(let v of Et("categories").children)v.setAttribute("aria-pressed",String(a===v.textContent));Et("catalog").replaceChildren(...p.map(v=>{let S=document.createElement(v.mount?"button":"a");v.mount?S.onclick=()=>u(v):S.href=new URL("arcade/#"+v.id,l).href,S.dataset.game=v.id;let w=Zl(v.id),I=pn("span",""),C=s.cleared(v.id),D=v.genre+(C?v.mount?"  \xB7  Best "+s.best(v):"  \xB7  Cleared":"  \xB7  "+v.crew);return I.append(pn("small",D),pn("strong",v.title),pn("span",v.pitch)),S.append(w,I,pn("b","\u2197")),S})),p.length||Et("catalog").append(pn("p","Finish a game to see it here. Try Pulse Lab for a five-tap warmup."))}function x(){d("gameShelf","#games"),g()}Et("categories").replaceChildren(...["All",...new Set(En.map(p=>p.genre)),"Finished"].map(p=>{let v=pn("button",p);return v.onclick=()=>{a=p,g()},v})),document.querySelector(".gear").append(Zl("mint")),Et("firstFlight").href=l.href,Et("weekly").href=new URL("arcade/?view=weekly",l).href,ts("[data-home]",e),ts("[data-library]",x),ts("[data-hangar]",f),ts("[data-rush]",()=>h.lobby()),ts("#studio",()=>h.studio()),ts("#trainBoost",()=>u(aa.find(p=>p.id==="pulse"),h.returnToRace));function m(p){if(p==="#games")x();else if(p==="#studio")h.studio();else if(p==="#hangar")f();else if(p==="#rush"||p==="#playtest"||p.startsWith("#rush="))h.open(p);else{let v=aa.find(S=>"#"+S.id===p);if(v)u(v);else return!1}return!0}return{rush:h,route:m,get skin(){return c},reset(){h.reset(),typeof o=="function"&&o(),o=null;let p=h.todayBest();Et("dailyGoal").textContent=p?"Daily best \xB7 "+p+" pts":"Daily challenge \xB7 16 rings",c=s.current(En)},refresh(p){p==="gameShelf"&&g(),p==="hangarPanel"&&f(),p==="menu"&&this.reset()}}}var br=typeof globalThis=="object"&&"crypto"in globalThis?globalThis.crypto:void 0;function Sr(n){return n instanceof Uint8Array||ArrayBuffer.isView(n)&&n.constructor.name==="Uint8Array"}function eo(n){if(!Number.isSafeInteger(n)||n<0)throw new Error("positive integer expected, got "+n)}function Nn(n,...e){if(!Sr(n))throw new Error("Uint8Array expected");if(e.length>0&&!e.includes(n.length))throw new Error("Uint8Array expected of length "+e+", got length="+n.length)}function ma(n){if(typeof n!="function"||typeof n.create!="function")throw new Error("Hash should be wrapped by utils.createHasher");eo(n.outputLen),eo(n.blockLen)}function is(n,e=!0){if(n.destroyed)throw new Error("Hash instance has been destroyed");if(e&&n.finished)throw new Error("Hash#digest() has already been called")}function ed(n,e){Nn(n);let t=e.outputLen;if(n.length<t)throw new Error("digestInto() expects output buffer of length at least "+t)}function Mr(...n){for(let e=0;e<n.length;e++)n[e].fill(0)}function ga(n){return new DataView(n.buffer,n.byteOffset,n.byteLength)}function Un(n,e){return n<<32-e|n>>>e}var td=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",ig=Array.from({length:256},(n,e)=>e.toString(16).padStart(2,"0"));function Tn(n){if(Nn(n),td)return n.toHex();let e="";for(let t=0;t<n.length;t++)e+=ig[n[t]];return e}var xi={_0:48,_9:57,A:65,F:70,a:97,f:102};function Qf(n){if(n>=xi._0&&n<=xi._9)return n-xi._0;if(n>=xi.A&&n<=xi.F)return n-(xi.A-10);if(n>=xi.a&&n<=xi.f)return n-(xi.a-10)}function yi(n){if(typeof n!="string")throw new Error("hex string expected, got "+typeof n);if(td)return Uint8Array.fromHex(n);let e=n.length,t=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let i=new Uint8Array(t);for(let r=0,s=0;r<t;r++,s+=2){let o=Qf(n.charCodeAt(s)),a=Qf(n.charCodeAt(s+1));if(o===void 0||a===void 0){let c=n[s]+n[s+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+s)}i[r]=o*16+a}return i}function xa(n){if(typeof n!="string")throw new Error("string expected");return new Uint8Array(new TextEncoder().encode(n))}function to(n){return typeof n=="string"&&(n=xa(n)),Nn(n),n}function Bn(...n){let e=0;for(let i=0;i<n.length;i++){let r=n[i];Nn(r),e+=r.length}let t=new Uint8Array(e);for(let i=0,r=0;i<n.length;i++){let s=n[i];t.set(s,r),r+=s.length}return t}var ns=class{};function nd(n){let e=i=>n().update(to(i)).digest(),t=n();return e.outputLen=t.outputLen,e.blockLen=t.blockLen,e.create=()=>n(),e}function ya(n=32){if(br&&typeof br.getRandomValues=="function")return br.getRandomValues(new Uint8Array(n));if(br&&typeof br.randomBytes=="function")return Uint8Array.from(br.randomBytes(n));throw new Error("crypto.getRandomValues must be defined")}function rg(n,e,t,i){if(typeof n.setBigUint64=="function")return n.setBigUint64(e,t,i);let r=BigInt(32),s=BigInt(4294967295),o=Number(t>>r&s),a=Number(t&s),c=i?4:0,l=i?0:4;n.setUint32(e+c,o,i),n.setUint32(e+l,a,i)}function id(n,e,t){return n&e^~n&t}function rd(n,e,t){return n&e^n&t^e&t}var va=class extends ns{constructor(e,t,i,r){super(),this.finished=!1,this.length=0,this.pos=0,this.destroyed=!1,this.blockLen=e,this.outputLen=t,this.padOffset=i,this.isLE=r,this.buffer=new Uint8Array(e),this.view=ga(this.buffer)}update(e){is(this),e=to(e),Nn(e);let{view:t,buffer:i,blockLen:r}=this,s=e.length;for(let o=0;o<s;){let a=Math.min(r-this.pos,s-o);if(a===r){let c=ga(e);for(;r<=s-o;o+=r)this.process(c,o);continue}i.set(e.subarray(o,o+a),this.pos),this.pos+=a,o+=a,this.pos===r&&(this.process(t,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){is(this),ed(e,this),this.finished=!0;let{buffer:t,view:i,blockLen:r,isLE:s}=this,{pos:o}=this;t[o++]=128,Mr(this.buffer.subarray(o)),this.padOffset>r-o&&(this.process(i,0),o=0);for(let d=o;d<r;d++)t[d]=0;rg(i,r-8,BigInt(this.length*8),s),this.process(i,0);let a=ga(e),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen should be aligned to 32bit");let l=c/4,h=this.get();if(l>h.length)throw new Error("_sha2: outputLen bigger than state");for(let d=0;d<l;d++)a.setUint32(4*d,h[d],s)}digest(){let{buffer:e,outputLen:t}=this;this.digestInto(e);let i=e.slice(0,t);return this.destroy(),i}_cloneInto(e){e||(e=new this.constructor),e.set(...this.get());let{blockLen:t,buffer:i,length:r,finished:s,destroyed:o,pos:a}=this;return e.destroyed=o,e.finished=s,e.length=r,e.pos=a,r%t&&e.buffer.set(i),e}clone(){return this._cloneInto()}},vi=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var sg=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),Gi=new Uint32Array(64),ru=class extends va{constructor(e=32){super(64,e,8,!1),this.A=vi[0]|0,this.B=vi[1]|0,this.C=vi[2]|0,this.D=vi[3]|0,this.E=vi[4]|0,this.F=vi[5]|0,this.G=vi[6]|0,this.H=vi[7]|0}get(){let{A:e,B:t,C:i,D:r,E:s,F:o,G:a,H:c}=this;return[e,t,i,r,s,o,a,c]}set(e,t,i,r,s,o,a,c){this.A=e|0,this.B=t|0,this.C=i|0,this.D=r|0,this.E=s|0,this.F=o|0,this.G=a|0,this.H=c|0}process(e,t){for(let d=0;d<16;d++,t+=4)Gi[d]=e.getUint32(t,!1);for(let d=16;d<64;d++){let u=Gi[d-15],f=Gi[d-2],g=Un(u,7)^Un(u,18)^u>>>3,x=Un(f,17)^Un(f,19)^f>>>10;Gi[d]=x+Gi[d-7]+g+Gi[d-16]|0}let{A:i,B:r,C:s,D:o,E:a,F:c,G:l,H:h}=this;for(let d=0;d<64;d++){let u=Un(a,6)^Un(a,11)^Un(a,25),f=h+u+id(a,c,l)+sg[d]+Gi[d]|0,x=(Un(i,2)^Un(i,13)^Un(i,22))+rd(i,r,s)|0;h=l,l=c,c=a,a=o+f|0,o=s,s=r,r=i,i=f+x|0}i=i+this.A|0,r=r+this.B|0,s=s+this.C|0,o=o+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,h=h+this.H|0,this.set(i,r,s,o,a,c,l,h)}roundClean(){Mr(Gi)}destroy(){this.set(0,0,0,0,0,0,0,0),Mr(this.buffer)}};var sd=nd(()=>new ru);var _a=class extends ns{constructor(e,t){super(),this.finished=!1,this.destroyed=!1,ma(e);let i=to(t);if(this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("Expected instance of class which extends utils.Hash");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let r=this.blockLen,s=new Uint8Array(r);s.set(i.length>r?e.create().update(i).digest():i);for(let o=0;o<s.length;o++)s[o]^=54;this.iHash.update(s),this.oHash=e.create();for(let o=0;o<s.length;o++)s[o]^=106;this.oHash.update(s),Mr(s)}update(e){return is(this),this.iHash.update(e),this}digestInto(e){is(this),Nn(e,this.outputLen),this.finished=!0,this.iHash.digestInto(e),this.oHash.update(e),this.oHash.digestInto(e),this.destroy()}digest(){let e=new Uint8Array(this.oHash.outputLen);return this.digestInto(e),e}_cloneInto(e){e||(e=Object.create(Object.getPrototypeOf(this),{}));let{oHash:t,iHash:i,finished:r,destroyed:s,blockLen:o,outputLen:a}=this;return e=e,e.finished=r,e.destroyed=s,e.blockLen=o,e.outputLen=a,e.oHash=t._cloneInto(e.oHash),e.iHash=i._cloneInto(e.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},su=(n,e,t)=>new _a(n,e).update(t).digest();su.create=(n,e)=>new _a(n,e);var cu=BigInt(0),au=BigInt(1);function no(n,e=""){if(typeof n!="boolean"){let t=e&&`"${e}"`;throw new Error(t+"expected boolean, got type="+typeof n)}return n}function Wi(n,e,t=""){let i=Sr(n),r=n?.length,s=e!==void 0;if(!i||s&&r!==e){let o=t&&`"${t}" `,a=s?` of length ${e}`:"",c=i?`length=${r}`:`type=${typeof n}`;throw new Error(o+"expected Uint8Array"+a+", got "+c)}return n}function io(n){let e=n.toString(16);return e.length&1?"0"+e:e}function od(n){if(typeof n!="string")throw new Error("hex string expected, got "+typeof n);return n===""?cu:BigInt("0x"+n)}function rs(n){return od(Tn(n))}function lu(n){return Nn(n),od(Tn(Uint8Array.from(n).reverse()))}function ba(n,e){return yi(n.toString(16).padStart(e*2,"0"))}function uu(n,e){return ba(n,e).reverse()}function Ht(n,e,t){let i;if(typeof e=="string")try{i=yi(e)}catch(s){throw new Error(n+" must be hex string or Uint8Array, cause: "+s)}else if(Sr(e))i=Uint8Array.from(e);else throw new Error(n+" must be hex string or Uint8Array");let r=i.length;if(typeof t=="number"&&r!==t)throw new Error(n+" of length "+t+" expected, got "+r);return i}var ou=n=>typeof n=="bigint"&&cu<=n;function ad(n,e,t){return ou(n)&&ou(e)&&ou(t)&&e<=n&&n<t}function cd(n,e,t,i){if(!ad(e,t,i))throw new Error("expected valid "+n+": "+t+" <= n < "+i+", got "+e)}function Sa(n){let e;for(e=0;n>cu;n>>=au,e+=1);return e}var Xi=n=>(au<<BigInt(n))-au;function ld(n,e,t){if(typeof n!="number"||n<2)throw new Error("hashLen must be a number");if(typeof e!="number"||e<2)throw new Error("qByteLen must be a number");if(typeof t!="function")throw new Error("hmacFn must be a function");let i=f=>new Uint8Array(f),r=f=>Uint8Array.of(f),s=i(n),o=i(n),a=0,c=()=>{s.fill(1),o.fill(0),a=0},l=(...f)=>t(o,s,...f),h=(f=i(0))=>{o=l(r(0),f),s=l(),f.length!==0&&(o=l(r(1),f),s=l())},d=()=>{if(a++>=1e3)throw new Error("drbg: tried 1000 values");let f=0,g=[];for(;f<e;){s=l();let x=s.slice();g.push(x),f+=s.length}return Bn(...g)};return(f,g)=>{c(),h(f);let x;for(;!(x=g(d()));)h();return c(),x}}function ro(n,e,t={}){if(!n||typeof n!="object")throw new Error("expected valid options object");function i(r,s,o){let a=n[r];if(o&&a===void 0)return;let c=typeof a;if(c!==s||a===null)throw new Error(`param "${r}" is invalid: expected ${s}, got ${c}`)}Object.entries(e).forEach(([r,s])=>i(r,s,!1)),Object.entries(t).forEach(([r,s])=>i(r,s,!0))}function hu(n){let e=new WeakMap;return(t,...i)=>{let r=e.get(t);if(r!==void 0)return r;let s=n(t,...i);return e.set(t,s),s}}var $t=BigInt(0),Gt=BigInt(1),wr=BigInt(2),fd=BigInt(3),dd=BigInt(4),pd=BigInt(5),og=BigInt(7),md=BigInt(8),ag=BigInt(9),gd=BigInt(16);function Cn(n,e){let t=n%e;return t>=$t?t:e+t}function mn(n,e,t){let i=n;for(;e-- >$t;)i*=i,i%=t;return i}function ud(n,e){if(n===$t)throw new Error("invert: expected non-zero number");if(e<=$t)throw new Error("invert: expected positive modulus, got "+e);let t=Cn(n,e),i=e,r=$t,s=Gt,o=Gt,a=$t;for(;t!==$t;){let l=i/t,h=i%t,d=r-o*l,u=s-a*l;i=t,t=h,r=o,s=a,o=d,a=u}if(i!==Gt)throw new Error("invert: does not exist");return Cn(r,e)}function fu(n,e,t){if(!n.eql(n.sqr(e),t))throw new Error("Cannot find square root")}function xd(n,e){let t=(n.ORDER+Gt)/dd,i=n.pow(e,t);return fu(n,i,e),i}function cg(n,e){let t=(n.ORDER-pd)/md,i=n.mul(e,wr),r=n.pow(i,t),s=n.mul(e,r),o=n.mul(n.mul(s,wr),r),a=n.mul(s,n.sub(o,n.ONE));return fu(n,a,e),a}function lg(n){let e=qi(n),t=yd(n),i=t(e,e.neg(e.ONE)),r=t(e,i),s=t(e,e.neg(i)),o=(n+og)/gd;return(a,c)=>{let l=a.pow(c,o),h=a.mul(l,i),d=a.mul(l,r),u=a.mul(l,s),f=a.eql(a.sqr(h),c),g=a.eql(a.sqr(d),c);l=a.cmov(l,h,f),h=a.cmov(u,d,g);let x=a.eql(a.sqr(h),c),m=a.cmov(l,h,x);return fu(a,m,c),m}}function yd(n){if(n<fd)throw new Error("sqrt is not defined for small field");let e=n-Gt,t=0;for(;e%wr===$t;)e/=wr,t++;let i=wr,r=qi(n);for(;hd(r,i)===1;)if(i++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(t===1)return xd;let s=r.pow(i,e),o=(e+Gt)/wr;return function(c,l){if(c.is0(l))return l;if(hd(c,l)!==1)throw new Error("Cannot find square root");let h=t,d=c.mul(c.ONE,s),u=c.pow(l,e),f=c.pow(l,o);for(;!c.eql(u,c.ONE);){if(c.is0(u))return c.ZERO;let g=1,x=c.sqr(u);for(;!c.eql(x,c.ONE);)if(g++,x=c.sqr(x),g===h)throw new Error("Cannot find square root");let m=Gt<<BigInt(h-g-1),p=c.pow(d,m);h=g,d=c.sqr(p),u=c.mul(u,d),f=c.mul(f,p)}return f}}function ug(n){return n%dd===fd?xd:n%md===pd?cg:n%gd===ag?lg(n):yd(n)}var hg=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function du(n){let e={ORDER:"bigint",MASK:"bigint",BYTES:"number",BITS:"number"},t=hg.reduce((i,r)=>(i[r]="function",i),e);return ro(n,t),n}function fg(n,e,t){if(t<$t)throw new Error("invalid exponent, negatives unsupported");if(t===$t)return n.ONE;if(t===Gt)return e;let i=n.ONE,r=e;for(;t>$t;)t&Gt&&(i=n.mul(i,r)),r=n.sqr(r),t>>=Gt;return i}function Ma(n,e,t=!1){let i=new Array(e.length).fill(t?n.ZERO:void 0),r=e.reduce((o,a,c)=>n.is0(a)?o:(i[c]=o,n.mul(o,a)),n.ONE),s=n.inv(r);return e.reduceRight((o,a,c)=>n.is0(a)?o:(i[c]=n.mul(o,i[c]),n.mul(o,a)),s),i}function hd(n,e){let t=(n.ORDER-Gt)/wr,i=n.pow(e,t),r=n.eql(i,n.ONE),s=n.eql(i,n.ZERO),o=n.eql(i,n.neg(n.ONE));if(!r&&!s&&!o)throw new Error("invalid Legendre symbol result");return r?1:s?0:-1}function wa(n,e){e!==void 0&&eo(e);let t=e!==void 0?e:n.toString(2).length,i=Math.ceil(t/8);return{nBitLength:t,nByteLength:i}}function qi(n,e,t=!1,i={}){if(n<=$t)throw new Error("invalid field: expected ORDER > 0, got "+n);let r,s,o=!1,a;if(typeof e=="object"&&e!=null){if(i.sqrt||t)throw new Error("cannot specify opts in two arguments");let u=e;u.BITS&&(r=u.BITS),u.sqrt&&(s=u.sqrt),typeof u.isLE=="boolean"&&(t=u.isLE),typeof u.modFromBytes=="boolean"&&(o=u.modFromBytes),a=u.allowedLengths}else typeof e=="number"&&(r=e),i.sqrt&&(s=i.sqrt);let{nBitLength:c,nByteLength:l}=wa(n,r);if(l>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");let h,d=Object.freeze({ORDER:n,isLE:t,BITS:c,BYTES:l,MASK:Xi(c),ZERO:$t,ONE:Gt,allowedLengths:a,create:u=>Cn(u,n),isValid:u=>{if(typeof u!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof u);return $t<=u&&u<n},is0:u=>u===$t,isValidNot0:u=>!d.is0(u)&&d.isValid(u),isOdd:u=>(u&Gt)===Gt,neg:u=>Cn(-u,n),eql:(u,f)=>u===f,sqr:u=>Cn(u*u,n),add:(u,f)=>Cn(u+f,n),sub:(u,f)=>Cn(u-f,n),mul:(u,f)=>Cn(u*f,n),pow:(u,f)=>fg(d,u,f),div:(u,f)=>Cn(u*ud(f,n),n),sqrN:u=>u*u,addN:(u,f)=>u+f,subN:(u,f)=>u-f,mulN:(u,f)=>u*f,inv:u=>ud(u,n),sqrt:s||(u=>(h||(h=ug(n)),h(d,u))),toBytes:u=>t?uu(u,l):ba(u,l),fromBytes:(u,f=!0)=>{if(a){if(!a.includes(u.length)||u.length>l)throw new Error("Field.fromBytes: expected "+a+" bytes, got "+u.length);let x=new Uint8Array(l);x.set(u,t?0:x.length-u.length),u=x}if(u.length!==l)throw new Error("Field.fromBytes: expected "+l+" bytes, got "+u.length);let g=t?lu(u):rs(u);if(o&&(g=Cn(g,n)),!f&&!d.isValid(g))throw new Error("invalid field element: outside of range 0..ORDER");return g},invertBatch:u=>Ma(d,u),cmov:(u,f,g)=>g?f:u});return Object.freeze(d)}function vd(n){if(typeof n!="bigint")throw new Error("field order must be bigint");let e=n.toString(2).length;return Math.ceil(e/8)}function pu(n){let e=vd(n);return e+Math.ceil(e/2)}function mu(n,e,t=!1){let i=n.length,r=vd(e),s=pu(e);if(i<16||i<s||i>1024)throw new Error("expected "+s+"-1024 bytes of input, got "+i);let o=t?lu(n):rs(n),a=Cn(o,e-Gt)+Gt;return t?uu(a,r):ba(a,r)}var ss=BigInt(0),Er=BigInt(1);function so(n,e){let t=e.negate();return n?t:e}function Aa(n,e){let t=Ma(n.Fp,e.map(i=>i.Z));return e.map((i,r)=>n.fromAffine(i.toAffine(t[r])))}function Md(n,e){if(!Number.isSafeInteger(n)||n<=0||n>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+n)}function gu(n,e){Md(n,e);let t=Math.ceil(e/n)+1,i=2**(n-1),r=2**n,s=Xi(n),o=BigInt(n);return{windows:t,windowSize:i,mask:s,maxNumber:r,shiftBy:o}}function _d(n,e,t){let{windowSize:i,mask:r,maxNumber:s,shiftBy:o}=t,a=Number(n&r),c=n>>o;a>i&&(a-=s,c+=Er);let l=e*i,h=l+Math.abs(a)-1,d=a===0,u=a<0,f=e%2!==0;return{nextN:c,offset:h,isZero:d,isNeg:u,isNegF:f,offsetF:l}}function dg(n,e){if(!Array.isArray(n))throw new Error("array expected");n.forEach((t,i)=>{if(!(t instanceof e))throw new Error("invalid point at index "+i)})}function pg(n,e){if(!Array.isArray(n))throw new Error("array of scalars expected");n.forEach((t,i)=>{if(!e.isValid(t))throw new Error("invalid scalar at index "+i)})}var xu=new WeakMap,wd=new WeakMap;function yu(n){return wd.get(n)||1}function bd(n){if(n!==ss)throw new Error("invalid wNAF")}var Ea=class{constructor(e,t){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=t}_unsafeLadder(e,t,i=this.ZERO){let r=e;for(;t>ss;)t&Er&&(i=i.add(r)),r=r.double(),t>>=Er;return i}precomputeWindow(e,t){let{windows:i,windowSize:r}=gu(t,this.bits),s=[],o=e,a=o;for(let c=0;c<i;c++){a=o,s.push(a);for(let l=1;l<r;l++)a=a.add(o),s.push(a);o=a.double()}return s}wNAF(e,t,i){if(!this.Fn.isValid(i))throw new Error("invalid scalar");let r=this.ZERO,s=this.BASE,o=gu(e,this.bits);for(let a=0;a<o.windows;a++){let{nextN:c,offset:l,isZero:h,isNeg:d,isNegF:u,offsetF:f}=_d(i,a,o);i=c,h?s=s.add(so(u,t[f])):r=r.add(so(d,t[l]))}return bd(i),{p:r,f:s}}wNAFUnsafe(e,t,i,r=this.ZERO){let s=gu(e,this.bits);for(let o=0;o<s.windows&&i!==ss;o++){let{nextN:a,offset:c,isZero:l,isNeg:h}=_d(i,o,s);if(i=a,!l){let d=t[c];r=r.add(h?d.negate():d)}}return bd(i),r}getPrecomputes(e,t,i){let r=xu.get(t);return r||(r=this.precomputeWindow(t,e),e!==1&&(typeof i=="function"&&(r=i(r)),xu.set(t,r))),r}cached(e,t,i){let r=yu(e);return this.wNAF(r,this.getPrecomputes(r,e,i),t)}unsafe(e,t,i,r){let s=yu(e);return s===1?this._unsafeLadder(e,t,r):this.wNAFUnsafe(s,this.getPrecomputes(s,e,i),t,r)}createCache(e,t){Md(t,this.bits),wd.set(e,t),xu.delete(e)}hasCache(e){return yu(e)!==1}};function Ed(n,e,t,i){let r=e,s=n.ZERO,o=n.ZERO;for(;t>ss||i>ss;)t&Er&&(s=s.add(r)),i&Er&&(o=o.add(r)),r=r.double(),t>>=Er,i>>=Er;return{p1:s,p2:o}}function Ad(n,e,t,i){dg(t,n),pg(i,e);let r=t.length,s=i.length;if(r!==s)throw new Error("arrays of points and scalars must have equal length");let o=n.ZERO,a=Sa(BigInt(r)),c=1;a>12?c=a-3:a>4?c=a-2:a>0&&(c=2);let l=Xi(c),h=new Array(Number(l)+1).fill(o),d=Math.floor((e.BITS-1)/c)*c,u=o;for(let f=d;f>=0;f-=c){h.fill(o);for(let x=0;x<s;x++){let m=i[x],p=Number(m>>BigInt(f)&l);h[p]=h[p].add(t[x])}let g=o;for(let x=h.length-1,m=o;x>0;x--)m=m.add(h[x]),g=g.add(m);if(u=u.add(g),f!==0)for(let x=0;x<c;x++)u=u.double()}return u}function Sd(n,e,t){if(e){if(e.ORDER!==n)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return du(e),e}else return qi(n,{isLE:t})}function Td(n,e,t={},i){if(i===void 0&&(i=n==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${n} CURVE object`);for(let c of["p","n","h"]){let l=e[c];if(!(typeof l=="bigint"&&l>ss))throw new Error(`CURVE.${c} must be positive bigint`)}let r=Sd(e.p,t.Fp,i),s=Sd(e.n,t.Fn,i),a=["Gx","Gy","a",n==="weierstrass"?"b":"d"];for(let c of a)if(!r.isValid(e[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:r,Fn:s}}var Cd=(n,e)=>(n+(n>=0?e:-e)/Rd)/e;function mg(n,e,t){let[[i,r],[s,o]]=e,a=Cd(o*n,t),c=Cd(-r*n,t),l=n-a*i-c*s,h=-a*r-c*o,d=l<bi,u=h<bi;d&&(l=-l),u&&(h=-h);let f=Xi(Math.ceil(Sa(t)/2))+as;if(l<bi||l>=f||h<bi||h>=f)throw new Error("splitScalar (endomorphism): failed, k="+n);return{k1neg:d,k1:l,k2neg:u,k2:h}}function _u(n){if(!["compact","recovered","der"].includes(n))throw new Error('Signature format must be "compact", "recovered", or "der"');return n}function vu(n,e){let t={};for(let i of Object.keys(e))t[i]=n[i]===void 0?e[i]:n[i];return no(t.lowS,"lowS"),no(t.prehash,"prehash"),t.format!==void 0&&_u(t.format),t}var bu=class extends Error{constructor(e=""){super(e)}},_i={Err:bu,_tlv:{encode:(n,e)=>{let{Err:t}=_i;if(n<0||n>256)throw new t("tlv.encode: wrong tag");if(e.length&1)throw new t("tlv.encode: unpadded data");let i=e.length/2,r=io(i);if(r.length/2&128)throw new t("tlv.encode: long form length too big");let s=i>127?io(r.length/2|128):"";return io(n)+s+r+e},decode(n,e){let{Err:t}=_i,i=0;if(n<0||n>256)throw new t("tlv.encode: wrong tag");if(e.length<2||e[i++]!==n)throw new t("tlv.decode: wrong tlv");let r=e[i++],s=!!(r&128),o=0;if(!s)o=r;else{let c=r&127;if(!c)throw new t("tlv.decode(long): indefinite length not supported");if(c>4)throw new t("tlv.decode(long): byte length is too big");let l=e.subarray(i,i+c);if(l.length!==c)throw new t("tlv.decode: length bytes not complete");if(l[0]===0)throw new t("tlv.decode(long): zero leftmost byte");for(let h of l)o=o<<8|h;if(i+=c,o<128)throw new t("tlv.decode(long): not minimal encoding")}let a=e.subarray(i,i+o);if(a.length!==o)throw new t("tlv.decode: wrong value length");return{v:a,l:e.subarray(i+o)}}},_int:{encode(n){let{Err:e}=_i;if(n<bi)throw new e("integer: negative integers are not allowed");let t=io(n);if(Number.parseInt(t[0],16)&8&&(t="00"+t),t.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return t},decode(n){let{Err:e}=_i;if(n[0]&128)throw new e("invalid signature integer: negative");if(n[0]===0&&!(n[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return rs(n)}},toSig(n){let{Err:e,_int:t,_tlv:i}=_i,r=Ht("signature",n),{v:s,l:o}=i.decode(48,r);if(o.length)throw new e("invalid signature: left bytes after parsing");let{v:a,l:c}=i.decode(2,s),{v:l,l:h}=i.decode(2,c);if(h.length)throw new e("invalid signature: left bytes after parsing");return{r:t.decode(a),s:t.decode(l)}},hexFromSig(n){let{_tlv:e,_int:t}=_i,i=e.encode(2,t.encode(n.r)),r=e.encode(2,t.encode(n.s)),s=i+r;return e.encode(48,s)}},bi=BigInt(0),as=BigInt(1),Rd=BigInt(2),Ta=BigInt(3),gg=BigInt(4);function os(n,e){let{BYTES:t}=n,i;if(typeof e=="bigint")i=e;else{let r=Ht("private key",e);try{i=n.fromBytes(r)}catch{throw new Error(`invalid private key: expected ui8a of size ${t}, got ${typeof e}`)}}if(!n.isValidNot0(i))throw new Error("invalid private key: out of range [1..N-1]");return i}function xg(n,e={}){let t=Td("weierstrass",n,e),{Fp:i,Fn:r}=t,s=t.CURVE,{h:o,n:a}=s;ro(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",wrapPrivateKey:"boolean"});let{endo:c}=e;if(c&&(!i.is0(s.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=Pd(i,r);function h(){if(!i.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function d(N,E,A){let{x:T,y:L}=E.toAffine(),B=i.toBytes(T);if(no(A,"isCompressed"),A){h();let K=!i.isOdd(L);return Bn(Id(K),B)}else return Bn(Uint8Array.of(4),B,i.toBytes(L))}function u(N){Wi(N,void 0,"Point");let{publicKey:E,publicKeyUncompressed:A}=l,T=N.length,L=N[0],B=N.subarray(1);if(T===E&&(L===2||L===3)){let K=i.fromBytes(B);if(!i.isValid(K))throw new Error("bad point: is not on curve, wrong x");let q=x(K),J;try{J=i.sqrt(q)}catch(ue){let G=ue instanceof Error?": "+ue.message:"";throw new Error("bad point: is not on curve, sqrt error"+G)}h();let ee=i.isOdd(J);return(L&1)===1!==ee&&(J=i.neg(J)),{x:K,y:J}}else if(T===A&&L===4){let K=i.BYTES,q=i.fromBytes(B.subarray(0,K)),J=i.fromBytes(B.subarray(K,K*2));if(!m(q,J))throw new Error("bad point: is not on curve");return{x:q,y:J}}else throw new Error(`bad point: got length ${T}, expected compressed=${E} or uncompressed=${A}`)}let f=e.toBytes||d,g=e.fromBytes||u;function x(N){let E=i.sqr(N),A=i.mul(E,N);return i.add(i.add(A,i.mul(N,s.a)),s.b)}function m(N,E){let A=i.sqr(E),T=x(N);return i.eql(A,T)}if(!m(s.Gx,s.Gy))throw new Error("bad curve params: generator point");let p=i.mul(i.pow(s.a,Ta),gg),v=i.mul(i.sqr(s.b),BigInt(27));if(i.is0(i.add(p,v)))throw new Error("bad curve params: a or b");function S(N,E,A=!1){if(!i.isValid(E)||A&&i.is0(E))throw new Error(`bad point coordinate ${N}`);return E}function w(N){if(!(N instanceof b))throw new Error("ProjectivePoint expected")}function I(N){if(!c||!c.basises)throw new Error("no endo");return mg(N,c.basises,r.ORDER)}let C=hu((N,E)=>{let{X:A,Y:T,Z:L}=N;if(i.eql(L,i.ONE))return{x:A,y:T};let B=N.is0();E==null&&(E=B?i.ONE:i.inv(L));let K=i.mul(A,E),q=i.mul(T,E),J=i.mul(L,E);if(B)return{x:i.ZERO,y:i.ZERO};if(!i.eql(J,i.ONE))throw new Error("invZ was invalid");return{x:K,y:q}}),D=hu(N=>{if(N.is0()){if(e.allowInfinityPoint&&!i.is0(N.Y))return;throw new Error("bad point: ZERO")}let{x:E,y:A}=N.toAffine();if(!i.isValid(E)||!i.isValid(A))throw new Error("bad point: x or y not field elements");if(!m(E,A))throw new Error("bad point: equation left != right");if(!N.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function y(N,E,A,T,L){return A=new b(i.mul(A.X,N),A.Y,A.Z),E=so(T,E),A=so(L,A),E.add(A)}class b{constructor(E,A,T){this.X=S("x",E),this.Y=S("y",A,!0),this.Z=S("z",T),Object.freeze(this)}static CURVE(){return s}static fromAffine(E){let{x:A,y:T}=E||{};if(!E||!i.isValid(A)||!i.isValid(T))throw new Error("invalid affine point");if(E instanceof b)throw new Error("projective point not allowed");return i.is0(A)&&i.is0(T)?b.ZERO:new b(A,T,i.ONE)}static fromBytes(E){let A=b.fromAffine(g(Wi(E,void 0,"point")));return A.assertValidity(),A}static fromHex(E){return b.fromBytes(Ht("pointHex",E))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(E=8,A=!0){return P.createCache(this,E),A||this.multiply(Ta),this}assertValidity(){D(this)}hasEvenY(){let{y:E}=this.toAffine();if(!i.isOdd)throw new Error("Field doesn't support isOdd");return!i.isOdd(E)}equals(E){w(E);let{X:A,Y:T,Z:L}=this,{X:B,Y:K,Z:q}=E,J=i.eql(i.mul(A,q),i.mul(B,L)),ee=i.eql(i.mul(T,q),i.mul(K,L));return J&&ee}negate(){return new b(this.X,i.neg(this.Y),this.Z)}double(){let{a:E,b:A}=s,T=i.mul(A,Ta),{X:L,Y:B,Z:K}=this,q=i.ZERO,J=i.ZERO,ee=i.ZERO,ne=i.mul(L,L),ue=i.mul(B,B),G=i.mul(K,K),H=i.mul(L,B);return H=i.add(H,H),ee=i.mul(L,K),ee=i.add(ee,ee),q=i.mul(E,ee),J=i.mul(T,G),J=i.add(q,J),q=i.sub(ue,J),J=i.add(ue,J),J=i.mul(q,J),q=i.mul(H,q),ee=i.mul(T,ee),G=i.mul(E,G),H=i.sub(ne,G),H=i.mul(E,H),H=i.add(H,ee),ee=i.add(ne,ne),ne=i.add(ee,ne),ne=i.add(ne,G),ne=i.mul(ne,H),J=i.add(J,ne),G=i.mul(B,K),G=i.add(G,G),ne=i.mul(G,H),q=i.sub(q,ne),ee=i.mul(G,ue),ee=i.add(ee,ee),ee=i.add(ee,ee),new b(q,J,ee)}add(E){w(E);let{X:A,Y:T,Z:L}=this,{X:B,Y:K,Z:q}=E,J=i.ZERO,ee=i.ZERO,ne=i.ZERO,ue=s.a,G=i.mul(s.b,Ta),H=i.mul(A,B),F=i.mul(T,K),Z=i.mul(L,q),te=i.add(A,T),he=i.add(B,K);te=i.mul(te,he),he=i.add(H,F),te=i.sub(te,he),he=i.add(A,L);let ae=i.add(B,q);return he=i.mul(he,ae),ae=i.add(H,Z),he=i.sub(he,ae),ae=i.add(T,L),J=i.add(K,q),ae=i.mul(ae,J),J=i.add(F,Z),ae=i.sub(ae,J),ne=i.mul(ue,he),J=i.mul(G,Z),ne=i.add(J,ne),J=i.sub(F,ne),ne=i.add(F,ne),ee=i.mul(J,ne),F=i.add(H,H),F=i.add(F,H),Z=i.mul(ue,Z),he=i.mul(G,he),F=i.add(F,Z),Z=i.sub(H,Z),Z=i.mul(ue,Z),he=i.add(he,Z),H=i.mul(F,he),ee=i.add(ee,H),H=i.mul(ae,he),J=i.mul(te,J),J=i.sub(J,H),H=i.mul(te,F),ne=i.mul(ae,ne),ne=i.add(ne,H),new b(J,ee,ne)}subtract(E){return this.add(E.negate())}is0(){return this.equals(b.ZERO)}multiply(E){let{endo:A}=e;if(!r.isValidNot0(E))throw new Error("invalid scalar: out of range");let T,L,B=K=>P.cached(this,K,q=>Aa(b,q));if(A){let{k1neg:K,k1:q,k2neg:J,k2:ee}=I(E),{p:ne,f:ue}=B(q),{p:G,f:H}=B(ee);L=ue.add(H),T=y(A.beta,ne,G,K,J)}else{let{p:K,f:q}=B(E);T=K,L=q}return Aa(b,[T,L])[0]}multiplyUnsafe(E){let{endo:A}=e,T=this;if(!r.isValid(E))throw new Error("invalid scalar: out of range");if(E===bi||T.is0())return b.ZERO;if(E===as)return T;if(P.hasCache(this))return this.multiply(E);if(A){let{k1neg:L,k1:B,k2neg:K,k2:q}=I(E),{p1:J,p2:ee}=Ed(b,T,B,q);return y(A.beta,J,ee,L,K)}else return P.unsafe(T,E)}multiplyAndAddUnsafe(E,A,T){let L=this.multiplyUnsafe(A).add(E.multiplyUnsafe(T));return L.is0()?void 0:L}toAffine(E){return C(this,E)}isTorsionFree(){let{isTorsionFree:E}=e;return o===as?!0:E?E(b,this):P.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:E}=e;return o===as?this:E?E(b,this):this.multiplyUnsafe(o)}isSmallOrder(){return this.multiplyUnsafe(o).is0()}toBytes(E=!0){return no(E,"isCompressed"),this.assertValidity(),f(b,this,E)}toHex(E=!0){return Tn(this.toBytes(E))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}get px(){return this.X}get py(){return this.X}get pz(){return this.Z}toRawBytes(E=!0){return this.toBytes(E)}_setWindowSize(E){this.precompute(E)}static normalizeZ(E){return Aa(b,E)}static msm(E,A){return Ad(b,r,E,A)}static fromPrivateKey(E){return b.BASE.multiply(os(r,E))}}b.BASE=new b(s.Gx,s.Gy,i.ONE),b.ZERO=new b(i.ZERO,i.ONE,i.ZERO),b.Fp=i,b.Fn=r;let V=r.BITS,P=new Ea(b,e.endo?Math.ceil(V/2):V);return b.BASE.precompute(8),b}function Id(n){return Uint8Array.of(n?2:3)}function Pd(n,e){return{secretKey:e.BYTES,publicKey:1+n.BYTES,publicKeyUncompressed:1+2*n.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function yg(n,e={}){let{Fn:t}=n,i=e.randomBytes||ya,r=Object.assign(Pd(n.Fp,t),{seed:pu(t.ORDER)});function s(f){try{return!!os(t,f)}catch{return!1}}function o(f,g){let{publicKey:x,publicKeyUncompressed:m}=r;try{let p=f.length;return g===!0&&p!==x||g===!1&&p!==m?!1:!!n.fromBytes(f)}catch{return!1}}function a(f=i(r.seed)){return mu(Wi(f,r.seed,"seed"),t.ORDER)}function c(f,g=!0){return n.BASE.multiply(os(t,f)).toBytes(g)}function l(f){let g=a(f);return{secretKey:g,publicKey:c(g)}}function h(f){if(typeof f=="bigint")return!1;if(f instanceof n)return!0;let{secretKey:g,publicKey:x,publicKeyUncompressed:m}=r;if(t.allowedLengths||g===x)return;let p=Ht("key",f).length;return p===x||p===m}function d(f,g,x=!0){if(h(f)===!0)throw new Error("first arg must be private key");if(h(g)===!1)throw new Error("second arg must be public key");let m=os(t,f);return n.fromHex(g).multiply(m).toBytes(x)}return Object.freeze({getPublicKey:c,getSharedSecret:d,keygen:l,Point:n,utils:{isValidSecretKey:s,isValidPublicKey:o,randomSecretKey:a,isValidPrivateKey:s,randomPrivateKey:a,normPrivateKeyToScalar:f=>os(t,f),precompute(f=8,g=n.BASE){return g.precompute(f,!1)}},lengths:r})}function vg(n,e,t={}){ma(e),ro(t,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let i=t.randomBytes||ya,r=t.hmac||((A,...T)=>su(e,A,Bn(...T))),{Fp:s,Fn:o}=n,{ORDER:a,BITS:c}=o,{keygen:l,getPublicKey:h,getSharedSecret:d,utils:u,lengths:f}=yg(n,t),g={prehash:!1,lowS:typeof t.lowS=="boolean"?t.lowS:!1,format:void 0,extraEntropy:!1},x="compact";function m(A){let T=a>>as;return A>T}function p(A,T){if(!o.isValidNot0(T))throw new Error(`invalid signature ${A}: out of range 1..Point.Fn.ORDER`);return T}function v(A,T){_u(T);let L=f.signature,B=T==="compact"?L:T==="recovered"?L+1:void 0;return Wi(A,B,`${T} signature`)}class S{constructor(T,L,B){this.r=p("r",T),this.s=p("s",L),B!=null&&(this.recovery=B),Object.freeze(this)}static fromBytes(T,L=x){v(T,L);let B;if(L==="der"){let{r:ee,s:ne}=_i.toSig(Wi(T));return new S(ee,ne)}L==="recovered"&&(B=T[0],L="compact",T=T.subarray(1));let K=o.BYTES,q=T.subarray(0,K),J=T.subarray(K,K*2);return new S(o.fromBytes(q),o.fromBytes(J),B)}static fromHex(T,L){return this.fromBytes(yi(T),L)}addRecoveryBit(T){return new S(this.r,this.s,T)}recoverPublicKey(T){let L=s.ORDER,{r:B,s:K,recovery:q}=this;if(q==null||![0,1,2,3].includes(q))throw new Error("recovery id invalid");if(a*Rd<L&&q>1)throw new Error("recovery id is ambiguous for h>1 curve");let ee=q===2||q===3?B+a:B;if(!s.isValid(ee))throw new Error("recovery id 2 or 3 invalid");let ne=s.toBytes(ee),ue=n.fromBytes(Bn(Id((q&1)===0),ne)),G=o.inv(ee),H=I(Ht("msgHash",T)),F=o.create(-H*G),Z=o.create(K*G),te=n.BASE.multiplyUnsafe(F).add(ue.multiplyUnsafe(Z));if(te.is0())throw new Error("point at infinify");return te.assertValidity(),te}hasHighS(){return m(this.s)}toBytes(T=x){if(_u(T),T==="der")return yi(_i.hexFromSig(this));let L=o.toBytes(this.r),B=o.toBytes(this.s);if(T==="recovered"){if(this.recovery==null)throw new Error("recovery bit must be present");return Bn(Uint8Array.of(this.recovery),L,B)}return Bn(L,B)}toHex(T){return Tn(this.toBytes(T))}assertValidity(){}static fromCompact(T){return S.fromBytes(Ht("sig",T),"compact")}static fromDER(T){return S.fromBytes(Ht("sig",T),"der")}normalizeS(){return this.hasHighS()?new S(this.r,o.neg(this.s),this.recovery):this}toDERRawBytes(){return this.toBytes("der")}toDERHex(){return Tn(this.toBytes("der"))}toCompactRawBytes(){return this.toBytes("compact")}toCompactHex(){return Tn(this.toBytes("compact"))}}let w=t.bits2int||function(T){if(T.length>8192)throw new Error("input is too large");let L=rs(T),B=T.length*8-c;return B>0?L>>BigInt(B):L},I=t.bits2int_modN||function(T){return o.create(w(T))},C=Xi(c);function D(A){return cd("num < 2^"+c,A,bi,C),o.toBytes(A)}function y(A,T){return Wi(A,void 0,"message"),T?Wi(e(A),void 0,"prehashed message"):A}function b(A,T,L){if(["recovered","canonical"].some(F=>F in L))throw new Error("sign() legacy options not supported");let{lowS:B,prehash:K,extraEntropy:q}=vu(L,g);A=y(A,K);let J=I(A),ee=os(o,T),ne=[D(ee),D(J)];if(q!=null&&q!==!1){let F=q===!0?i(f.secretKey):q;ne.push(Ht("extraEntropy",F))}let ue=Bn(...ne),G=J;function H(F){let Z=w(F);if(!o.isValidNot0(Z))return;let te=o.inv(Z),he=n.BASE.multiply(Z).toAffine(),ae=o.create(he.x);if(ae===bi)return;let xe=o.create(te*o.create(G+ae*ee));if(xe===bi)return;let Ze=(he.x===ae?0:2)|Number(he.y&as),Be=xe;return B&&m(xe)&&(Be=o.neg(xe),Ze^=1),new S(ae,Be,Ze)}return{seed:ue,k2sig:H}}function V(A,T,L={}){A=Ht("message",A);let{seed:B,k2sig:K}=b(A,T,L);return ld(e.outputLen,o.BYTES,r)(B,K)}function P(A){let T,L=typeof A=="string"||Sr(A),B=!L&&A!==null&&typeof A=="object"&&typeof A.r=="bigint"&&typeof A.s=="bigint";if(!L&&!B)throw new Error("invalid signature, expected Uint8Array, hex string or Signature instance");if(B)T=new S(A.r,A.s);else if(L){try{T=S.fromBytes(Ht("sig",A),"der")}catch(K){if(!(K instanceof _i.Err))throw K}if(!T)try{T=S.fromBytes(Ht("sig",A),"compact")}catch{return!1}}return T||!1}function N(A,T,L,B={}){let{lowS:K,prehash:q,format:J}=vu(B,g);if(L=Ht("publicKey",L),T=y(Ht("message",T),q),"strict"in B)throw new Error("options.strict was renamed to lowS");let ee=J===void 0?P(A):S.fromBytes(Ht("sig",A),J);if(ee===!1)return!1;try{let ne=n.fromBytes(L);if(K&&ee.hasHighS())return!1;let{r:ue,s:G}=ee,H=I(T),F=o.inv(G),Z=o.create(H*F),te=o.create(ue*F),he=n.BASE.multiplyUnsafe(Z).add(ne.multiplyUnsafe(te));return he.is0()?!1:o.create(he.x)===ue}catch{return!1}}function E(A,T,L={}){let{prehash:B}=vu(L,g);return T=y(T,B),S.fromBytes(A,"recovered").recoverPublicKey(T).toBytes()}return Object.freeze({keygen:l,getPublicKey:h,getSharedSecret:d,utils:u,lengths:f,Point:n,sign:V,verify:N,recoverPublicKey:E,Signature:S,hash:e})}function _g(n){let e={a:n.a,b:n.b,p:n.Fp.ORDER,n:n.n,h:n.h,Gx:n.Gx,Gy:n.Gy},t=n.Fp,i=n.allowedPrivateKeyLengths?Array.from(new Set(n.allowedPrivateKeyLengths.map(o=>Math.ceil(o/2)))):void 0,r=qi(e.n,{BITS:n.nBitLength,allowedLengths:i,modFromBytes:n.wrapPrivateKey}),s={Fp:t,Fn:r,allowInfinityPoint:n.allowInfinityPoint,endo:n.endo,isTorsionFree:n.isTorsionFree,clearCofactor:n.clearCofactor,fromBytes:n.fromBytes,toBytes:n.toBytes};return{CURVE:e,curveOpts:s}}function bg(n){let{CURVE:e,curveOpts:t}=_g(n),i={hmac:n.hmac,randomBytes:n.randomBytes,lowS:n.lowS,bits2int:n.bits2int,bits2int_modN:n.bits2int_modN};return{CURVE:e,curveOpts:t,hash:n.hash,ecdsaOpts:i}}function Sg(n,e){let t=e.Point;return Object.assign({},e,{ProjectivePoint:t,CURVE:Object.assign({},n,wa(t.Fn.ORDER,t.Fn.BITS))})}function Ld(n){let{CURVE:e,curveOpts:t,hash:i,ecdsaOpts:r}=bg(n),s=xg(e,t),o=vg(s,i,r);return Sg(n,o)}function Dd(n,e){let t=i=>Ld({...n,hash:i});return{...t(e),create:t}}var Mu={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},Mg={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]};var Nd=BigInt(2);function wg(n){let e=Mu.p,t=BigInt(3),i=BigInt(6),r=BigInt(11),s=BigInt(22),o=BigInt(23),a=BigInt(44),c=BigInt(88),l=n*n*n%e,h=l*l*n%e,d=mn(h,t,e)*h%e,u=mn(d,t,e)*h%e,f=mn(u,Nd,e)*l%e,g=mn(f,r,e)*f%e,x=mn(g,s,e)*g%e,m=mn(x,a,e)*x%e,p=mn(m,c,e)*m%e,v=mn(p,a,e)*x%e,S=mn(v,t,e)*h%e,w=mn(S,o,e)*g%e,I=mn(w,i,e)*l%e,C=mn(I,Nd,e);if(!Su.eql(Su.sqr(C),n))throw new Error("Cannot find square root");return C}var Su=qi(Mu.p,{sqrt:wg}),Fn=Dd({...Mu,Fp:Su,lowS:!0,endo:Mg},sd);function gt(n){for(var e=[],t=0,i=n.length;t<i;t++)e[t]=BigInt(n[t]);return e}var oo=gt(["0xb585f766f2144405","0x7746a55f43921ad7","0xb2fb0d31cee799b4","0xf6760a4803427d7","0xe10d666650f4e012","0x8cae14cb07d09bf1","0xd438539c95f63e9f","0xef781c7ce35b4c3d","0xcdc4a239b0c44426","0x277fa208bf337bff","0xe17653a29da578a1","0xc54302f225db2c76","0xac6c9c2b4418dd61","0xe0888eb1e8a01286","0x813dbe952b98904e","0xcc3033609c9cf175","0x72cebc82a59c0f82","0x8150d8525753e741","0xb1122c74b268d66e","0x7c6ddd482375aa2","0xa4dd6f1ef49fb6af","0xd33b0d5b4f7ccfe5","0xc523112247209124","0x464804200134c32d","0xcd09dea180de4f2c","0xadb069225c93e4e6","0xbf01209b8a7c8534","0xb1eb37d319913823","0xdadf943b8d3e5a0d","0x6d15f3cb7a3520ba","0xf07af62b134ef181","0x568355076c6b0de6","0x31ca4bf93cab68b8","0xfbad37a125735ba","0x9d3a9caaf1ac9e0a","0x4f265810f020c095","0x6a84c9524e81a8bc","0x68ba410537925c79","0x422604631b34b07a","0x28e3a001f62f8290","0x3adfdccb8f734d41","0x73503e539baec66a","0xe8c1fd0142d9849c","0xe204ac13660546c5","0x8e2bb3ea97a40c53","0xac2800d1bf56548c","0x9494dca005d180d0","0xf36e1d066383ef53","0x8aa35b97a0e03c04","0xcf42a59addbd1f0c","0xa43ace89f8fdbd79","0x37585d8c243870c","0x4ab94ee3e26596fe","0xcee3abbb50d57b23","0xac91a7101a5ec55b","0x9173aa8462280d2d","0xaec1ca46ccb95105","0x57b2f2845db61e4a","0x95704158500c90c6","0x66e023b0e6c9df5f","0x315f63f4fec360ba","0xf3009795713abcf1","0xf4decc3fb00765ee","0x32620ac918682d50","0x49717d63a5fc742e","0x153516f22014ea2d","0xcc316380a2761fe4","0x2e49b3f7076d203d","0x44ac3e9bf0a2dc89","0x49d1e388d8e35c","0x53ec867cb39989fa","0xd2c9bcc8d65f5a62","0xc0cc930ee8540455","0x40651e0872505e8","0x168973b2ebafbe6c","0x9c7eecb3b40581c2","0x389473bcdfca97a2","0xb1cb0b3abe9753ad","0x41afceccffdb18e6","0x7bf841e237ccd6c9","0x6082a3f101fb888","0x8c1a39196f4163cc","0xb56664760c1c9476","0x2a02ac020d1eb5a3","0x6a9d48e8aa83605d","0x8a0d2f5c4c9c51b2","0x75fc65575b284ad4","0xadaedf7d1ce2a8dd","0x235bc889cc83968e","0xa8c30cf1781738f5","0x546b2a846753bcf8","0x9b68e8c06c04bd25","0x3fdf80794ebb443b","0x92ca132a9bec5a45","0x76133eecfd9bd1ff","0x3fb0fd5381054812","0xf15925978dbd52ff","0x2ee289ac37f0e879","0xd8af8654e9a2e659","0x8595bbd7f34c5e8a","0x206ddbf781e47b2","0xe101a767854a2f97","0xf4d4f0a01072c996","0x197aec2894aab642","0x8d0c3911220db49b","0xa62a8bad609227ca","0x1e4813a7e7b9cbce","0x6b547528731244eb","0xd08e48512bfea84e","0xb2920c88d3885857","0x1f0cd5d7a309fcc2","0x99a0ea0842fdb4fb","0xc227210554b6c53d","0x70e5269708f6f3a9","0xbe8f71c8c98bb3bd","0xf96fb39adc4baaf6","0x7f9a7555c60fc6c7","0xccaa5446d71fe6a5"]),Ud=gt(["0x19","0x3d999c961b7c63b0","0x814e82efcd172529","0x2421e5d236704588","0x887af7d4dd482328","0xa5e9c291f6119b27","0xbdc52b2676a4b4aa","0x64832009d29bcf57","0x9c4155174a552cc","0x463f9ee03d290810","0xc810936e64982542","0x43b1c289f7bc3ac","0x94877900674181c3","0xc6c67cc37a2a2bbd","0xd667c2055387940f","0xba63a63e94b5ff0","0x99460cc41b8f079f","0x7ff02375ed524bb3","0xea0870b47a8caf0e","0xabcad82633b7bc9d","0x3b8d135261052241","0xfb4515f5e5b0d539","0x3ee8011c2b37f77c","0x19","0x673655aae8be5a8b","0xd510fe714f39fa10","0x2c68a099b51c9e73","0xa667bfa9aa96999d","0x4d67e72f063e2108","0xf84dde3e6acda179","0x40f9cc8c08f80981","0x5ead032050097142","0x6591b02092d671bb","0xe18c71963dd1b7","0x8a21bcd24a14218a","0xadef3740e71c726","0xa37bf67c6f986559","0xc6b16f7ed4fa1b00","0x6a065da88d8bfc3c","0x4cabc0916844b46f","0x407faac0f02e78d1","0x7a786d9cf0852cf","0x42433fb6949a629a","0x891682a147ce43b0","0x26cfd58e7b003b55","0x2bbf0ed7b657acb3","0x19","0x202800f4addbdc87","0xe4b5bdb1cc3504ff","0xbe32b32a825596e7","0x8e0f68c5dc223b9a","0x58022d9e1c256ce3","0x584d29227aa073ac","0x8b9352ad04bef9e7","0xaead42a3f445ecbf","0x3c667a1d833a3cca","0xda6f61838efa1ffe","0xe8f749470bd7c446","0x481ac7746b159c67","0xe367de32f108e278","0x73f260087ad28bec","0x5cfc82216bc1bdca","0xcaccc870a2663a0e","0xdb69cd7b4298c45d","0x7bc9e0c57243e62d","0x3cc51c5d368693ae","0x366b4e8cc068895b","0x2bd18715cdabbca4","0xa752061c4f33b8cf","0x19","0xc5b85bab9e5b3869","0x45245258aec51cf7","0x16e6b8e68b931830","0xe2ae0f051418112c","0x470e26a0093a65b","0x6bef71973a8146ed","0x119265be51812daf","0xb0be7356254bea2e","0x8584defff7589bd7","0x3c5fe4aeb1fb52ba","0x9e7cd88acf543a5e","0xb22d2432b72d5098","0x9e18a487f44d2fe4","0x4b39e14ce22abd3c","0x9e77fde2eb315e0d","0xca5e0385fe67014d","0xc2cb99bf1b6bddb","0x99ec1cd2a4460bfe","0x8577a815a2ff843f","0x7d80a6b4fd6518a5","0xeb6c67123eab62cb","0x8f7851650eca21a5","0x19","0x179be4bba87f0a8c","0xacf63d95d8887355","0x6696670196b0074f","0xd99ddf1fe75085f9","0xc2597881fef0283b","0xcf48395ee6c54f14","0x15226a8e4cd8d3b6","0xc053297389af5d3b","0x2c08893f0d1580e2","0xed3cbcff6fcc5ba","0xc82f510ecf81f6d0","0x11ba9a1b81718c2a","0x9f7d798a3323410c","0xa821855c8c1cf5e5","0x535e8d6fac0031b2","0x404e7c751b634320","0xa729353f6e55d354","0x4db97d92e58bb831","0xb53926c27897bf7d","0x965040d52fe115c5","0x9565fa41ebd31fd7","0xaae4438c877ea8f4","0x19","0x94b06183acb715cc","0x500392ed0d431137","0x861cc95ad5c86323","0x5830a443f86c4ac","0x3b68225874a20a7c","0x10b3309838e236fb","0x9b77fc8bcd559e2c","0xbdecf5e0cb9cb213","0x30276f1221ace5fa","0x7935dd342764a144","0xeac6db520bb03708","0x37f4e36af6073c6e","0x4edc0918210800e9","0xc44998e99eae4188","0x9f4310d05d068338","0x9ec7fe4350680f29","0xc5b2c1fdc0b50874","0xa01920c5ef8b2ebe","0x59fa6f8bd91d58ba","0x8bfc9eb89b515a82","0xbe86a7a2555ae775","0xcbb8bbaa3810babf","0x19","0x7186a80551025f8f","0x622247557e9b5371","0xc4cbe326d1ad9742","0x55f1523ac6a23ea2","0xa13dfe77a3d52f53","0xe30750b6301c0452","0x8bd488070a3a32b","0xcd800caef5b72ae3","0x83329c90f04233ce","0xb5b99e6664a0a3ee","0x6b0731849e200a7f","0x577f9a9e7ee3f9c2","0x88c522b949ace7b1","0x82f07007c8b72106","0x8283d37c6675b50e","0x98b074d9bbac1123","0x75c56fb7758317c1","0xfed24e206052bc72","0x26d7c3d1bc07dae5","0xf88c5e441e28dbb4","0x4fe27f9f96615270","0x514d4ba49c2b14fe","0x19","0xec3fabc192b01799","0x382b38cee8ee5375","0x3bfb6c3f0e616572","0x514abd0cf6c7bc86","0x47521b1361dcc546","0x178093843f863d14","0xad1003c5d28918e7","0x738450e42495bc81","0xaf947c59af5e4047","0x4653fb0685084ef2","0x57fde2062ae35bf","0xf02a3ac068ee110b","0xa3630dafb8ae2d7","0xce0dc874eaf9b55c","0x9a95f6cff5b55c7e","0x626d76abfed00c7b","0xa0c1cf1251c204ad","0xdaebd3006321052c","0x3d4bd48b625a8065","0x7f1e584e071f6ed2","0x720574f0501caed3","0xe3260ba93d23540a","0x19","0xe376678d843ce55e","0x66f3860d7514e7fc","0x7817f3dfff8b4ffa","0x3929624a9def725b","0x126ca37f215a80a","0xfce2f5d02762a303","0x1bc927375febbad7","0x85b481e5243f60bf","0x2d3c5f42a39c91a0","0x811719919351ae8","0xf669de0add993131","0xab1cbd41d8c1e335","0x9322ed4c0bc2df01","0x51c3c0983d4284e5","0x94178e291145c231","0xfd0f1a973d6b2085","0xd427ad96e2b39719","0x8a52437fecaac06b","0xdc20ee4b8c4c9a80","0xa2c98e9549da2100","0x1603fe12613db5b6","0xe174929433c5505","0x19","0x7de38bae084da92d","0x5b848442237e8a9b","0xf6c705da84d57310","0x31e6a4bdb6a49017","0x889489706e5c5c0f","0xe4a205459692a1b","0xbac3fa75ee26f299","0x5f5894f4057d755e","0xb0dc3ecd724bb076","0x5e34d8554a6452ba","0x4f78fd8c1fdcc5f","0x3d4eab2b8ef5f796","0xcfff421583896e22","0x4143cb32d39ac3d9","0x22365051b78a5b65","0x6f7fd010d027c9b6","0xd9dd36fba77522ab","0xa44cf1cb33e37165","0x3fc83d3038c86417","0xc4588d418e88d270","0xce1320f10ab80fe2","0xdb5eadbbec18de5d","0x19","0x4dd19c38779512ea","0xdb79ba02704620e9","0x92a29a3675a5d2be","0xd5177029fe495166","0xd32b3298a13330c1","0x251c4a3eb2c5f8fd","0xe1c48b26e0d98825","0x3301d3362a4ffccb","0x9bb6c88de8cd178","0xdc05b676564f538a","0x60192d883e473fee","0x1183dfce7c454afd","0x21cea4aa3d3ed949","0xfce6f70303f2304","0x19557d34b55551be","0x4c56f689afc5bbc9","0xa1e920844334f944","0xbad66d423d2ec861","0xf318c785dc9e0479","0x99e2032e765ddd81","0x400ccc9906d66f45","0xe1197454db2e0dd9","0x19","0x16b9774801ac44a0","0x3cb8411e786d3c8e","0xa86e9cf505072491","0x178928152e109ae","0x5317b905a6e1ab7b","0xda20b3be7f53d59f","0xcb97dedecebee9ad","0x4bd545218c59f58d","0x77dc8d856c05a44a","0x87948589e4f243fd","0x7e5217af969952c2","0x84d1ecc4d53d2ff1","0xd8af8b9ceb4e11b6","0x335856bb527b52f4","0xc756f17fb59be595","0xc0654e4ea5553a78","0x9e9a46b61f2ea942","0x14fc8b5b3b809127","0xd7009f0f103be413","0x3e0ee7b7a9fb4601","0xa74e888922085ed7","0xe80a7cde3d4ac526","0x19","0xbc58987d06a84e4d","0xb5d420244c9cae3","0xa3c4711b938c02c0","0x3aace640a3e03990","0x865a0f3249aacd8a","0x8d00b2a7dbed06c7","0x6eacb905beb7e2f8","0x45322b216ec3ec7","0xeb9de00d594828e6","0x88c5f20df9e5c26","0xf555f4112b19781f","0x238aa6daa612186d","0x9137a5c630bad4b4","0xc7db3817870c5eda","0x217e4f04e5718dc9","0xcae814e2817bd99d","0xe3292e7ab770a8ba","0x7bb36ef70b6b9482","0x3c7835fb85bca2d3","0xfe2cdf8ee3c25e86","0x61b3915ad7274b20","0xeab75ca7c918e4ef","0x19","0xa8cedbff1813d3a7","0x50dcaee0fd27d164","0xf1cb02417e23bd82","0xfaf322786e2abe8b","0x937a4315beb5d9b6","0x1b18992921a11d85","0x7d66c4368b3c497b","0xe7946317a6b4e99","0xbe4430134182978b","0x3771e82493ab262d","0xa671690d8095ce82","0xd6e15ffc055e154e","0xec67881f381a32bf","0xfbb1196092bf409c","0xdc9d2e07830ba226","0x698ef3245ff7988","0x194fae2974f8b576","0x7a5d9bea6ca4910e","0x7aebfea95ccdd1c9","0xf9bd38a67d5f0e86","0xfa65539de65492d8","0xf0dfcbe7653ff787","0x19","0xb035585f6e929d9d","0xba1579c7e219b954","0xcb201cf846db4ba3","0x287bf9177372cf45","0xa350e4f61147d0a6","0xd5d0ecfb50bcff99","0x2e166aa6c776ed21","0xe1e66c991990e282","0x662b329b01e7bb38","0x8aa674b36144d9a9","0xcbabf78f97f95e65","0xbd87ad390420258","0xad8617bca9e33c8","0xc00ad377a1e2666","0xac6fc58b3f0518f","0xc0cc8a892cc4173","0xc210accb117bc21","0xb73630dbb46ca18","0xc8be4920cbd4a54","0xbfe877a21be1690","0xae790559b0ded81","0xbf50db2f8d6ce31","0x19","0xeec24b15a06b53fe","0xc8a7aa07c5633533","0xefe9c6fa4311ad51","0xb9173f13977109a1","0x69ce43c9cc94aedc","0xecf623c9cd118815","0x28625def198c33c7","0xccfc5f7de5c3636a","0xf5e6c40f1621c299","0xcec0e58c34cb64b1","0xa868ea113387939f","0xcf29427ff7c58","0xbd9b3cf49eec8","0xd1dc8aa81fb26","0xbc792d5c394ef","0xd2ae0b2266453","0xd413f12c496c1","0xc84128cfed618","0xdb5ebd48fc0d4","0xd1b77326dcb90","0xbeb0ccc145421","0xd10e5b22b11d1","0x19","0xd8dddbdc5ce4ef45","0xacfc51de8131458c","0x146bb3c0fe499ac0","0x9e65309f15943903","0x80d0ad980773aa70","0xf97817d4ddbf0607","0xe4626620a75ba276","0xdfdc7fd6fc74f66","0xf464864ad6f2bb93","0x2d55e52a5d44414","0xdd8de62487c40925","0xe24c99adad8","0xcf389ed4bc8","0xe580cbf6966","0xcde5fd7e04f","0xe63628041b3","0xe7e81a87361","0xdabe78f6d98","0xefb14cac554","0xe5574743b10","0xd05709f42c1","0xe4690c96af1","0x19","0xc15acf44759545a3","0xcbfdcf39869719d4","0x33f62042e2f80225","0x2599c5ead81d8fa3","0xb306cb6c1d7c8d0","0x658c80d3df3729b1","0xe8d1b2b21b41429c","0xa1b67f09d4b3ccb8","0xe1adf8b84437180","0xd593a5e584af47b","0xa023d94c56e151c7","0xf7157bc98","0xe3006d948","0xfa65811e6","0xe0d127e2f","0xfc18bfe53","0xfd002d901","0xeed6461d8","0x1068562754","0xfa0236f50","0xe3af13ee1","0xfa460f6d1","0x19","0x49026cc3a4afc5a6","0xe06dff00ab25b91b","0xab38c561e8850ff","0x92c3c8275e105eeb","0xb65256e546889bd0","0x3c0468236ea142f6","0xee61766b889e18f2","0xa206f41b12c30415","0x2fe9d756c9f12d1","0xe9633210630cbf12","0x1ffea9fe85a0b0b1","0x11131738","0xf56d588","0x11050f86","0xf848f4f","0x111527d3","0x114369a1","0x106f2f38","0x11e2ca94","0x110a29f0","0xfa9f5c1","0x10f625d1","0x19","0x81d1ae8cc50240f3","0xf4c77a079a4607d7","0xed446b2315e3efc1","0xb0a6b70915178c3","0xb11ff3e089f15d9a","0x1d4dba0b7ae9cc18","0x65d74e2f43b48d05","0xa2df8c6b8ae0804a","0xa4e6f0a8c33348a6","0xc0a26efc7be5669b","0xa6b6582c547d0d60","0x11f718","0x10b6c8","0x134a96","0x10cf7f","0x124d03","0x13f8a1","0x117c58","0x132c94","0x134fc0","0x10a091","0x128961","0x19","0x84afc741f1c13213","0x2f8f43734fc906f3","0xde682d72da0a02d9","0xbb005236adb9ef2","0x5bdf35c10a8b5624","0x739a8a343950010","0x52f515f44785cfbc","0xcbaf4e5d82856c60","0xac9ea09074e3e150","0x8f0fa011a2035fb0","0x1a37905d8450904a","0x1300","0x1750","0x114e","0x131f","0x167b","0x1371","0x1230","0x182c","0x1368","0xf31","0x15c9","0x19","0x3abeb80def61cc85","0x9d19c9dd4eac4133","0x75a652d9641a985","0x9daf69ae1b67e667","0x364f71da77920a18","0x50bd769f745c95b1","0xf223d1180dbbf3fc","0x2f885e584e04aa99","0xb69a0fa70aea684a","0x9584acaa6e062a0","0xbc051640145b19b","0x14","0x22","0x12","0x27","0xd","0xd","0x1c","0x2","0x10","0x29","0xf"]),wu=[gt(["0x19","0x14","0x22","0x12","0x27","0xd","0xd","0x1c","0x2","0x10","0x29","0xf"]),gt(["0xf","0x11","0x14","0x22","0x12","0x27","0xd","0xd","0x1c","0x2","0x10","0x29"]),gt(["0x29","0xf","0x11","0x14","0x22","0x12","0x27","0xd","0xd","0x1c","0x2","0x10"]),gt(["0x10","0x29","0xf","0x11","0x14","0x22","0x12","0x27","0xd","0xd","0x1c","0x2"]),gt(["0x2","0x10","0x29","0xf","0x11","0x14","0x22","0x12","0x27","0xd","0xd","0x1c"]),gt(["0x1c","0x2","0x10","0x29","0xf","0x11","0x14","0x22","0x12","0x27","0xd","0xd"]),gt(["0xd","0x1c","0x2","0x10","0x29","0xf","0x11","0x14","0x22","0x12","0x27","0xd"]),gt(["0xd","0xd","0x1c","0x2","0x10","0x29","0xf","0x11","0x14","0x22","0x12","0x27"]),gt(["0x27","0xd","0xd","0x1c","0x2","0x10","0x29","0xf","0x11","0x14","0x22","0x12"]),gt(["0x12","0x27","0xd","0xd","0x1c","0x2","0x10","0x29","0xf","0x11","0x14","0x22"]),gt(["0x22","0x12","0x27","0xd","0xd","0x1c","0x2","0x10","0x29","0xf","0x11","0x14"]),gt(["0x14","0x22","0x12","0x27","0xd","0xd","0x1c","0x2","0x10","0x29","0xf","0x11"])],Eg=[gt(["0x19","0x78566230aa7cc5d0","0xdbf23e50005e7f24","0xb4a02c5c826d523e","0x466d8f66a8f9fed5","0x68da2264f65ec3e","0xb59f9ff0ac6d5d78","0xcfb03c902d447551","0x2044ce14eaf8f5d9","0xfb9373c8481e0f0d","0x72af70cdcb99214f","0xe3ef40eacc6ff78d"]),gt(["0xf","0x817bd8a7869ed1b5","0x819f2c14a8366b1f","0x7a5cf5b7b922e946","0x727eca45c8d7bb71","0x605a82c52b5ad2f1","0x59ccc4d5184bc93a","0x66c8bab2096cfd38","0xeb4c0ce280c3e935","0x17f9202c16676b2f","0x9b6e5164ed35d878","0x6fadc9347faeee81"]),gt(["0x29","0xd267254bea1097f4","0x2dc10fce3233f443","0xfa9db0de2d852e7a","0xde2a0516f8c9d943","0xe6fdf23648931b99","0x3743057c07a5dbfa","0xa6fdb8ebccc51667","0x2c4916605e3dea58","0xe95c10ae32e05085","0x97f9b7d2cfc2ade5","0x9b6e5164ed35d878"]),gt(["0x10","0x60c33ebd1e023f0a","0xdb6945a20d277091","0x383dd77e07998487","0xe04ea1957ad8305c","0xd499fcbf63fbd266","0x462269e4b04620a5","0x63c9679d8572a867","0x81c44e9699915693","0x62ecbe05e02433fc","0xe95c10ae32e05085","0x17f9202c16676b2f"]),gt(["0x2","0xa89ef32ae1462322","0x77c1a153e73659e8","0x2aec981be4b62ed5","0xb70fb5f2b4f1f85f","0x7c66d474cd2087cb","0x39302966be7df654","0xb827c807875511c0","0xa4daffb3ffd0e78f","0x81c44e9699915693","0x2c4916605e3dea58","0xeb4c0ce280c3e935"]),gt(["0x1c","0x6250f5f176d483e7","0xaad1255d46e78f07","0x8a00c7c83c762584","0xc734f3829ed30b0c","0xb1a0132288b1619b","0x88685b4f0798dfd1","0xfc02e869e21b72f8","0xb827c807875511c0","0x63c9679d8572a867","0xa6fdb8ebccc51667","0x66c8bab2096cfd38"]),gt(["0xd","0xe16a6c1dee3ba347","0x13d316e45539aef4","0x577e0472764f061d","0x226a4dcf5db3316d","0x3373035a3ca3dac6","0x441f3a3747b5adb7","0x88685b4f0798dfd1","0x39302966be7df654","0x462269e4b04620a5","0x3743057c07a5dbfa","0x59ccc4d5184bc93a"]),gt(["0xd","0xec9730136b7c2c05","0xe1ecc5c21eec0646","0x956d3c8b5528e064","0x6df1d31fa84398f4","0xf4898a1a3554ee49","0x3373035a3ca3dac6","0xb1a0132288b1619b","0x7c66d474cd2087cb","0xd499fcbf63fbd266","0xe6fdf23648931b99","0x605a82c52b5ad2f1"]),gt(["0x27","0x3cf7c3a39d94c236","0x9e62c7d7b000cb0b","0xe202be7ad7265af6","0x82178371fa5fff69","0x6df1d31fa84398f4","0x226a4dcf5db3316d","0xc734f3829ed30b0c","0xb70fb5f2b4f1f85f","0xe04ea1957ad8305c","0xde2a0516f8c9d943","0x727eca45c8d7bb71"]),gt(["0x12","0xb4707207455f57e3","0x8e1de42b665c6706","0xee7b04568203481","0xe202be7ad7265af6","0x956d3c8b5528e064","0x577e0472764f061d","0x8a00c7c83c762584","0x2aec981be4b62ed5","0x383dd77e07998487","0xfa9db0de2d852e7a","0x7a5cf5b7b922e946"]),gt(["0x22","0xaadb39e83e76a9e0","0xcd9bf0bd292c5fda","0x8e1de42b665c6706","0x9e62c7d7b000cb0b","0xe1ecc5c21eec0646","0x13d316e45539aef4","0xaad1255d46e78f07","0x77c1a153e73659e8","0xdb6945a20d277091","0x2dc10fce3233f443","0x819f2c14a8366b1f"]),gt(["0x14","0x32f8ae916e567d39","0xaadb39e83e76a9e0","0xb4707207455f57e3","0x3cf7c3a39d94c236","0xec9730136b7c2c05","0xe16a6c1dee3ba347","0x6250f5f176d483e7","0xa89ef32ae1462322","0x60c33ebd1e023f0a","0xd267254bea1097f4","0x817bd8a7869ed1b5"])],Ag=(function(){function n(t){this.zero=BigInt(0),this.one=BigInt(1),this.prime=t}var e=n.prototype;return e.e=function(i){return typeof i=="bigint"?i%this.prime:BigInt(i)%this.prime},e.add=function(i,r){return(i+r)%this.prime},e.sub=function(i,r){return(this.prime+i-r)%this.prime},e.mul=function(i,r){return i*r%this.prime},e.square=function(i){return i*i%this.prime},e.div=function(i,r){return i/r%this.prime},n})(),Ca=8;var Tg=BigInt("18446744069414584321"),Rn=BigInt(0),dt=new Ag(Tg),ao=function(e){return dt.mul(e,dt.square(dt.mul(e,dt.square(e))))},Si=12,co=8,Bd=22,Eu=function(e){if(e.length!=12)throw new Error("Invalid state size (must be 12)");for(var t=e.map(function(l,h){return dt.add(l,oo[h])}),i=function(h){t=t.map(function(d){return ao(d)}),t=t.map(function(d,u){return dt.add(d,oo[(h+1)*Si+u])}),t=t.map(function(d,u){return t.reduce(function(f,g,x){return dt.add(f,dt.mul(wu[x][u],g))},dt.zero)})},r=0;r<co/2-1;r++)i(r);t=t.map(function(l){return ao(l)}),t=t.map(function(l,h){return dt.add(l,oo[(co/2-1+1)*Si+h])}),t=t.map(function(l,h){return t.reduce(function(d,u,f){return dt.add(d,dt.mul(Eg[f][h],u))},dt.zero)});for(var s=function(h){t[0]=ao(t[0]),t[0]=dt.add(t[0],oo[(co/2+1)*Si+h]);for(var d=t.reduce(function(f,g,x){return dt.add(f,dt.mul(Ud[(Si*2-1)*h+x],g))},dt.zero),u=1;u<Si;u++)t[u]=dt.add(t[u],dt.mul(t[0],Ud[(Si*2-1)*h+Si+u-1]));t[0]=d},o=0;o<Bd;o++)s(o);for(var a=function(h){t=t.map(function(d){return ao(d)}),t=t.map(function(d,u){return dt.add(d,oo[(co/2+1)*Si+Bd+h*Si+u])}),t=t.map(function(d,u){return t.reduce(function(f,g,x){return dt.add(f,dt.mul(wu[x][u],g))},dt.zero)})},c=0;c<co/2-1;c++)a(c);return t=t.map(function(l){return ao(l)}),t=t.map(function(l,h){return t.reduce(function(d,u,f){return dt.add(d,dt.mul(wu[f][h],u))},dt.zero)}),t};function Cg(n,e){for(var t=n.map(function(p){return dt.e(p)}),i=t.length,r=[Rn,Rn,Rn,Rn,Rn,Rn,Rn,Rn,Rn,Rn,Rn,Rn],s=Math.floor(i/Ca),o=0;o<s;o++){r[0]=t[o*8+0],r[1]=t[o*8+1],r[2]=t[o*8+2],r[3]=t[o*8+3],r[4]=t[o*8+4],r[5]=t[o*8+5],r[6]=t[o*8+6],r[7]=t[o*8+7];var a=Eu(r);r[0]=a[0],r[1]=a[1],r[2]=a[2],r[3]=a[3],r[4]=a[4],r[5]=a[5],r[6]=a[6],r[7]=a[7],r[8]=a[8],r[9]=a[9],r[10]=a[10],r[11]=a[11]}var c=s*Ca,l=i-c;if(l>0&&l<r.length){for(var h=0;h<l;h++)r[h]=t[c+h];var d=Eu(r);r[0]=d[0],r[1]=d[1],r[2]=d[2],r[3]=d[3],r[4]=d[4],r[5]=d[5],r[6]=d[6],r[7]=d[7],r[8]=d[8],r[9]=d[9],r[10]=d[10],r[11]=d[11]}if(e===4)return[r[0],r[1],r[2],r[3]];for(var u=[],f=Math.ceil(e/Ca),g=0,x=0;x<f;x++){for(var m=0;m<Ca&&g<e;m++)u.push(r[m]),g++;r=Eu(r)}return u}function Rg(n){var e=Cg(n,4);return[e[0],e[1],e[2],e[3]]}function $n(n,e){return Rg([n[0],n[1],n[2],n[3],e[0],e[1],e[2],e[3]])}var Ra="0000000000000000";function Fd(n){var e=Ra+n[0].toString(16),t=Ra+n[1].toString(16),i=Ra+n[2].toString(16),r=Ra+n[3].toString(16);return"0x"+r.substring(r.length-16)+i.substring(i.length-16)+t.substring(t.length-16)+e.substring(e.length-16)}function Od(n){if(!Number.isInteger(n)||n<0||n>65535)throw new RangeError("Expected 16-bit moves");let e=[n&15,n>>4&15,n>>8&15,n>>12],t=60-e[0]-e[1]-e[2]-e[3];return[...e,t&15,t>>4]}function Au(n,e,t,i){for(let r=t;r<i;r++)n=$n(n,[BigInt(e),BigInt(r),1n,7n]);return n}function kd(n){return n.reduce((e,t)=>$n(e,t),[0n,0n,0n,0n]).map(String)}function zd(){let n=crypto.getRandomValues(new Uint32Array(24)),e=s=>Array.from(n.subarray(s*4,s*4+4),BigInt);function t(){n?.fill(0),n=null}function i(s){if(!n)throw new Error("One-time key is closed");let o=Od(s);try{return o.flatMap((a,c)=>Au(e(c),c,0,a).map(String))}finally{t()}}let r=kd(Array.from({length:6},(s,o)=>Au(e(o),o,0,15)));return Object.freeze({pk:Object.freeze(r),record:i,close:t})}function Vd(n,e){if(!Array.isArray(n)||n.length!==e)throw new TypeError("Invalid length");return Array.from(n,t=>{if(typeof t!="string"||!/^(0|[1-9][0-9]{0,19})$/.test(t))throw new TypeError("Invalid decimal");let i=BigInt(t);if(i>=0xffffffff00000001n)throw new RangeError("Invalid Goldilocks felt");return i})}var Yi=n=>Vd(n,4);function Hd(n,e,t){try{let i=Od(e);Yi(n);let r=Vd(t,24),s=i.map((o,a)=>Au(r.slice(a*4,a*4+4),a,o,15));return kd(s).every((o,a)=>o===n[a])}catch{return!1}}var Xd={prehash:!1,lowS:!0},lo=0,Ia=1;function Nt(n,e="Malformed duo packet."){if(!n)throw new Error(e)}function uo(n,...e){Nt(n&&typeof n=="object"&&!Array.isArray(n)&&Object.keys(n).length===e.length&&e.every(t=>Object.hasOwn(n,t)))}function Ru(n,e){Nt(Array.isArray(n)&&n.length===e&&Object.keys(n).length===e);for(let t=0;t<e;t++)Nt(Object.hasOwn(n,t))}var Gd=n=>Number.isInteger(n)&&n>=0&&n<2**32;function qd(n){uo(n,"cid","uid","round","course","nonce");let{cid:e,uid:t,round:i,course:r,nonce:s}=n,o=e===0&&t===0&&i===1,a=Number.isSafeInteger(e)&&e>0&&Number.isInteger(t)&&t>0&&t<2**24&&Gd(i)&&i>0;Nt((o||a)&&fn.some(c=>c.code===r),"Invalid duo round."),Ru(s,4),Nt(s.every(Gd)&&s.some(Boolean),"Invalid duo nonce.")}function Yd(n){uo(n,"key","routeKey"),Nt(typeof n.key=="string"&&/^0[23][0-9a-f]{64}$/.test(n.key)),Ru(n.routeKey,4),Nt(Yi(n.routeKey).some(Boolean))}var Tu=({cid:n,uid:e,round:t,course:i,nonce:r})=>[n,e,t,i,r],Zd=(n,{key:e,routeKey:t})=>[n,e,t],Kd=({context:n,captain:e,firstMoves:t})=>[Tu(n),Zd(lo,e),t],$d=n=>Tn(Fn.hash(xa(JSON.stringify(n)))),Jd=n=>$d(["SkyRelay/duo/handoff/v1",...Kd(n)]);function Ar({handoff:n,wing:e,moves:t}){return $d(["SkyRelay/duo/finish/v1",...Kd(n),n.signature,Zd(Ia,e),t])}function jd(n){let e=[n&15,n>>4&15,n>>8&15,n>>12],t=60-e[0]-e[1]-e[2]-e[3];return[...e,t&15,t>>4]}function Qd({cid:n,uid:e,round:t,course:i,nonce:r}){return $n([n,e,t,i].map(BigInt),r.map(BigInt))}function Cu(n,e,t,i,r,s){for(let o=r;o<s;o++)n=$n(n,[BigInt(o+i*16+t*128),e[0],e[1],e[2]]);return n}function ep(n){let e=[0n,0n,0n,0n];for(let t=0;t<6;t++)e=$n(e,n(t));return e.map(String)}function tp(n,e,t){Nt(typeof t=="string"&&/^[0-9a-f]{128}$/.test(t)&&Fn.verify(t,e,n,{...Xd,format:"compact"}),"Invalid pilot signature.")}function Iu(n){uo(n,"context","captain","firstMoves","signature"),qd(n.context),Yd(n.captain),An(n.context.course,n.firstMoves,4),tp(n.captain.key,Jd(n),n.signature)}function np({handoff:n,wing:e,moves:t}){let{captain:i,context:r,firstMoves:s}=n;Yd(e),Nt(i.key!==e.key&&i.routeKey.some((o,a)=>o!==e.routeKey[a]),"Captain and wing need separate keys."),An(r.course,t),Nt((t&255)===s,"The first four gates changed.")}function Wd(n,e,t,i,r,s){uo(e,"signature","routeSignature"),tp(n.key,s,e.signature),Ru(e.routeSignature,24);let o=jd(r),a=ep(c=>{let l=Yi(e.routeSignature.slice(c*4,c*4+4));return Cu(l,i,t,c,o[c],15)});Nt(a.every((c,l)=>c===n.routeKey[l]),"Invalid route signature.")}function Pu(n,e){uo(n,"handoff","wing","moves","wingSeal",...e?["captainSeal"]:[]),Iu(n.handoff),np(n);let t=Ar(n),i=Qd(n.handoff.context);Wd(n.wing,n.wingSeal,Ia,i,n.moves,t),e&&Wd(n.handoff.captain,n.captainSeal,lo,i,n.moves,t)}function Lu(n){try{return n(),!0}catch{return!1}}var Du=n=>Lu(()=>Iu(n)),Pa=n=>Lu(()=>Pu(n,!1)),Mi=n=>Lu(()=>Pu(n,!0));function ip(n,e){Nt(e===lo||e===Ia,"Unknown pilot role.");let t=structuredClone(n);qd(t);let i=Qd(t),r=Fn.utils.randomSecretKey(),s=crypto.getRandomValues(new Uint32Array(24)),o=p=>Array.from(s.subarray(4*p,4*p+4),BigInt),a=ep(p=>Cu(o(p),i,e,p,0,15)),c=Object.freeze({key:Tn(Fn.getPublicKey(r,!0)),routeKey:Object.freeze(a)}),l;function h(){r?.fill(0),s?.fill(0),r=s=null}function d(p){Nt(r,"Pilot closed."),Nt(e===p,"Wrong pilot role.")}function u(p){return Fn.sign(p,r,Xd).toHex("compact")}function f(p){try{let v=u(Ar(p)),S=jd(p.moves).flatMap((w,I)=>Cu(o(I),i,e,I,0,w).map(String));return{signature:v,routeSignature:S}}finally{h()}}function g(p){d(lo),Nt(!l,"Handoff already issued."),An(t.course,p,4);let v={context:t,captain:c,firstMoves:p};return l=u(Jd(v)),structuredClone({...v,signature:l})}function x(p,v){d(Ia);let S=structuredClone(p);Iu(S),Nt(JSON.stringify(Tu(t))===JSON.stringify(Tu(S.context)),"Handoff belongs to a different round.");let w={handoff:S,wing:c,moves:v};return np(w),{...w,wingSeal:f(w)}}function m(p){d(lo),Nt(l,"Issue a handoff first.");let v=structuredClone(p);return Pu(v,!1),Nt(v.handoff.signature===l&&v.handoff.captain.key===c.key,"The response belongs to another handoff."),{...v,captainSeal:f(v)}}return Object.freeze({pilot:c,handoff:g,finish:x,approve:m,close:h})}var La=Object.freeze([18065,25625,25185,33929]),ho=8,Nu=4294967295,op={prehash:!1,lowS:!0};function Zi(n,e,t){return Number.isInteger(n)&&n>=e&&n<t}function ap({cid:n,uid:e,round:t,course:i,deadline:r}){let s=n===0&&e===0&&t===1&&r===0,o=Zi(n,1,2**53)&&Zi(e,1,2**24)&&Zi(t,1,2**32)&&Zi(r,1,2**32);if(!s&&!o||!La.includes(i))throw new RangeError("Invalid Sky Relay round");return{cid:n,uid:e,round:t,course:i,deadline:r}}function cp({cid:n,uid:e,round:t,course:i,deadline:r},s,o,a){let c=$n([BigInt(n),BigInt(e),BigInt(t),BigInt(i)],[BigInt(r),BigInt(s),BigInt(o),1n]),l=$n(c,Yi(a));return yi(Fd(l).slice(2))}var lp=n=>(n^7)*4;function rp(n){let e=new DataView(n.buffer,n.byteOffset,n.byteLength);return Array.from({length:16},(t,i)=>e.getUint32(lp(i)))}function sp(n){if(!Array.isArray(n)||n.length!==16)throw new TypeError("Expected 16 limbs");let e=new Uint8Array(64),t=new DataView(e.buffer);for(let i=0;i<16;i++){let r=n[i];if(!Zi(r,0,Nu))throw new RangeError("Invalid Psy limb");t.setUint32(lp(i),r)}return e}function Uu(){let n,e,t,i=0,r=0;do n?.fill(0),n=Fn.utils.randomSecretKey(),e=rp(Fn.getPublicKey(n,!1).subarray(1));while(e.includes(Nu));let s=zd();function o(){n?.fill(0),n=null,s.close()}function a(l){if(!n)throw new Error("Session closed");if(t)throw new Error("Session already bound");t=ap(l)}function c(l){if(!n)throw new Error("Session closed");if(!t)throw new Error("Bind the session before recording a move");if(!Zi(l,0,3))throw new RangeError("Invalid lane");let h=r+l*4**i,d=cp(t,i+1,h,s.pk),u;do{let g=Fn.sign(d,n,{...op,extraEntropy:!0});u=rp(g.toBytes("compact"))}while(u.includes(Nu));r=h,i++;let f={count:i,moves:r,signature:u};if(i===ho)try{f.routeSignature=s.record(r)}finally{o()}return f}return Object.freeze({publicKey:Object.freeze(e),routeKey:s.pk,bind:a,record:c,close:o})}function Bu(n,e,t,i){try{let{count:r,moves:s,signature:o}=t;if(!Zi(r,1,ho+1)||!Zi(s,0,4**r))return!1;for(let l=s;l;l>>=2)if((l&3)===3)return!1;let a=Uint8Array.of(4,...sp(e)),c=cp(ap(n),r,s,i);return Fn.verify(sp(o),c,a,{...op,format:"compact"})?r===ho?Hd(i,s,t.routeSignature):!Object.hasOwn(t,"routeSignature"):!1}catch{return!1}}function fo(n){let{context:e,publicKey:t,routeKey:i,receipts:r}=n??{};if(!Array.isArray(r)||r.length!==ho)return!1;let s=0;for(let o=0;o<ho;o++){let a=r[o];if(a?.count!==o+1||!Bu(e,t,a,i)||a.moves%4**o!==s)return!1;s=a.moves}return!0}var up="https://coordinator-stg.psy-protocol.xyz",ku=[0,1].map(n=>`https://realm${n}-stg.psy-protocol.xyz`),po=4294967295,hp=n=>Number.isInteger(n)&&n>0&&n<2**24,cs=(n,e)=>n.every((t,i)=>t===e[i]),Ig=n=>new Promise(e=>setTimeout(e,n));async function fp(n,e,t){let i;try{return await Promise.race([n,new Promise((r,s)=>{i=setTimeout(()=>s(t),e)})])}finally{clearTimeout(i)}}function zu(){let n=globalThis.window?.psy;if(!n?.request)throw Error("Install Psy Wallet and reload this page.");return n}function Pg(n){try{let e=n?.coordinator_configs?.flatMap(t=>t.rpc_url);return e?.length>0&&e.every(t=>new URL(t).origin===up)&&(n.realm_configs??[]).every(t=>[t.rpc_url].flat().every(i=>ku.includes(new URL(i).origin)))}catch{return!1}}async function Lg(n,e){let t=await n.request({method:"psy_getNetworkConfig"});if(!Pg(t))throw Error("Switch Psy Wallet to Staging and reconnect.");let i=await n.request({method:"psy_getUserId",params:[e]}),r=Number(i);if(!["number","bigint","string"].includes(typeof i)||!/^\d+$/.test(String(i))||!hp(r))throw Error("Register a pilot on Psy Staging first.");let s=n.accounts?await n.accounts():await n.request({method:"psy_accounts",params:[]});if(n!==zu()||!Array.isArray(s)||s[0]!==e)throw Error("Wallet account changed. Reconnect your pilot.");return r}async function dp(n,e){let t=!1,i=()=>{t=!0},r=o=>{o?.[0]!==e&&i()},s=n.on&&n.removeListener;s&&(n.on("chainChanged",i),n.on("accountsChanged",r));try{let o=await fp(Lg(n,e),12e3,Error("Unlock Psy Wallet and reconnect."));if(t)throw Error("Wallet changed. Reconnect your pilot.");return o}finally{s&&(n.removeListener("chainChanged",i),n.removeListener("accountsChanged",r))}}async function Tr(){let n=zu(),e=await n.requestAccounts(),t=Array.isArray(e)&&e[0];if(!t||typeof t!="string")throw Error("Wallet connection declined.");return{address:t,uid:await dp(n,t)}}async function Fu(n,e,t){try{let i=await fetch(n,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:"psy_"+e,params:t}),signal:AbortSignal.timeout(12e3)});if(!i.ok)throw Error();let{result:r,error:s}=await i.json();if(s||r==null)throw Error();return r}catch{throw Error("Could not read Psy Staging. Try again.")}}function Dg(n,e){if(typeof n!="string"||!/^[0-9a-f]{64}$/i.test(n))throw Error("Invalid Staging leaf.");return n.match(/.{16}/g).reverse().map(t=>{let i=BigInt("0x"+t);if(e){if(i>=0xffffffff00000001n)throw Error("Invalid Staging route key.");return i.toString()}if(i>po)throw Error("Invalid Staging word.");return Number(i)})}async function Vu(n,e,t,i,r){if(!Number.isSafeInteger(n)||n<=0||!hp(e))throw Error("Invalid contract or pilot ID.");let[s,...o]=await Promise.all([Fu(up,"get_latest_checkpoint_id",[]),...ku.map(h=>Fu(h,"check_user_id_in_realm",[e]))]),a=r??s;if(!Number.isSafeInteger(s)||!Number.isSafeInteger(a)||a<=0||a>s)throw Error("Invalid Staging checkpoint.");if(o.filter(h=>h===!0).length!==1)throw Error("Could not locate this Staging pilot.");let c=ku[o.indexOf(!0)],l=await Promise.all(Array.from({length:t},async(h,d)=>Dg(await Fu(c,"get_user_contract_state_tree_leaf_hash",[a,e,n,d]),d>=i)));return{cp:a,leaves:l}}async function Hu(n,e){let{cp:t,leaves:i}=await Vu(n,e,7,6),r=i[6],s=i.slice(0,6).flat(),[o,a,c,l,h,d,u,f,...g]=s,x=r.some(p=>p!=="0");if(l===0?s.some(Boolean)||x:l>2||!o||!La.includes(a)||!c||c>t+90||!x||!g.some(Boolean)||g.includes(po)||h>65535||h&h>>1&21845||u>8||d>u||f>o||l===2&&!f)throw Error("Unexpected Sky Relay state on Staging.");return{cp:t,round:o,course:a,deadline:c,status:l,moves:h,hits:d,best:u,finished:f,publicKey:g,routeKey:r}}function Na(n){for(let e=0;n&&e<6;e++)if(typeof n=="string"){let t=n.trim().replace(/^0x/i,"");if(/^[a-f\d]{64}$/i.test(t))return t.toLowerCase();try{n=JSON.parse(n)}catch{return null}}else n=n.content_hash??n.tx_hash??n.txHash??n.sendTxHash??n.transaction_hash??n.hash??n.result;return null}function ls(n,e="Confirmation pending. Check Psy Wallet activity."){return Object.assign(Error(e),{pending:!0,hash:n})}var Ua=new Map,pp=(n,e)=>`sky-relay:stg:${n}:${e}`;function mo(n){if(Ua.has(n))return Ua.get(n);try{return JSON.parse(window.localStorage.getItem(n))}catch{return null}}function Gu(n,e,t,i){let r=mo(pp(n,e)+":"+t);if(r?.id===i)throw ls(Na(r.hash))}function Da(n,e){try{e?window.localStorage.setItem(n,JSON.stringify(e)):window.localStorage.removeItem(n),Ua.delete(n)}catch{Ua.set(n,e)}}var Ou=new Set;async function Ng(n,e){let t=()=>ls(null,"Another tab is handling this pilot. Check Psy Wallet activity.");if(Ou.has(n))throw t();Ou.add(n);try{let i=globalThis.navigator?.locks;return i?await i.request(n,{ifAvailable:!0},r=>{if(!r)throw t();return e()}):await e()}finally{Ou.delete(n)}}async function Ug(n,e,t,i,r){Da(i,{id:r,hash:null});let s;try{s=await n.sendTransaction(e,t)}catch(a){let c=String(a?.message||a),l=Number(a?.code)===4001||/^(?:(?:user|wallet|request|transaction) )?(?:reject(?:ed)?|declined|cancelled|canceled|denied)\b/i.test(c),h=/^failed to send request to wallet|^insufficient (?:funds|balance|gas)|^wallet not found/i.test(c);if(!Na(a)&&(l||h))throw mo(i)?.id===r&&Da(i,null),Error(l?"Cancelled in Psy Wallet.":c);s=a}let o=Na(s);if(!o&&s?.success===!1)throw mo(i)?.id===r&&Da(i,null),Error(s.message||"Psy Wallet could not submit this transaction.");return o&&mo(i)?.id===r&&Da(i,{id:r,hash:o}),o}function Ba(n,{uid:e,address:t},i,r,s,o=()=>{},a=Hu){let c=pp(n,e),l=c+":"+i;return Ng(c,async()=>{o("Checking the round on Psy Staging\u2026");let h=mo(l),d=h?.id===r,u=d?Na(h.hash):null,f=await a(n,e).catch(w=>{throw d?ls(u):w}),{confirmed:g,inputs:x,check:m}=s(f);if(g)return{...g,hash:u};if(d)throw ls(u);let p=zu();if(!p.sendTransaction)throw Error("Update Psy Wallet to sign transactions.");if(await dp(p,t)!==e)throw Error("Pilot ID changed. Reconnect your wallet.");Gu(n,e,i,r);let v={contract_id:BigInt(n),method_name:i,inputs:x.map(BigInt)};o((i.startsWith("settle")?"Confirm your score":"Approve the session")+" in Psy Wallet. Proof generation can take several minutes."),u=await fp(Ug(p,t,v,l,r),24e4,ls(null)),o("Waiting for Staging confirmation. This can take several minutes.");let S=Date.now()+18e4;for(let w=0;w<72&&Date.now()<S;w++){w&&await Ig(2500);let I=await a(n,e).catch(()=>null);if(!I||I.cp<f.cp)continue;let C=m(I);if(C)return{...C,hash:u}}throw ls(u)})}function mp(n,e,t,i,r){let s=Array.isArray(i)?[...i]:[],o=Yi(r).map(String);if(o.every(h=>h==="0"))throw Error("Empty route key.");if(!La.includes(t)||s.length!==16||!s.some(Boolean)||s.some(h=>!Number.isInteger(h)||h<0||h>=po))throw Error("Invalid course or session key.");function a(h){let{cp:d,round:u,deadline:f}=h;if(h.status!==1||h.course!==t||!cs(s,h.publicKey)||!cs(o,h.routeKey))throw Error("Another round is active. Start with a fresh session key.");if(d>f)throw Error("Session expired. Start a new round.");return{cp:d,context:{cid:n,uid:e,round:u,course:t,deadline:f}}}let c=[...s,...o].join(",");function l(h){if(cs(s,h.publicKey)||cs(o,h.routeKey))return{confirmed:a(h)};if(h.round===po||h.cp>po-90)throw Error("Staging round limit reached.");return{inputs:[h.round,t,...s,...o],check(d){if(d.round<=h.round)return null;if(d.round!==h.round+1)throw Error("A later round replaced this session.");return a(d)}}}return{id:c,plan:l}}async function gp(n,e,t,i,r){let{id:s,plan:o}=mp(n,e,t,i,r),{confirmed:a}=o(await Hu(n,e));return a||(Gu(n,e,"open_session",s),null)}async function xp(n,e,t,i,r,s){let{id:o,plan:a}=mp(n,e.uid,t,i,r);return Ba(n,e,"open_session",o,a,s)}function yp(n){if(!fo(n)||!n.context.cid)throw Error("Could not verify the signed Staging replay.");let{cid:e,uid:t,round:i,course:r,deadline:s}=n.context,{moves:o,routeSignature:a}=n.receipts[7];return{cid:e,uid:t,round:i,course:r,deadline:s,moves:o,publicKey:[...n.publicKey],routeKey:[...n.routeKey],routeSignature:[...a]}}function vp(n,e){let{round:t,course:i,deadline:r,publicKey:s,routeKey:o,moves:a}=n;if(e.round!==t||e.course!==i||e.deadline!==r||!cs(s,e.publicKey)||!cs(o,e.routeKey))throw Error("This replay does not match the current round.");if(e.status===2){if(e.moves!==a)throw Error("Different moves already settled this round.");let{cp:c,hits:l,best:h,finished:d}=e;if(l!==An(i,a))throw Error("The confirmed score differs from the replay.");return{cp:c,hits:l,best:h,finished:d}}if(e.cp>r)throw Error("Session expired. Start a new round.");return null}var _p=n=>[n.round,n.course,n.deadline,...n.publicKey,...n.routeKey].join(",");async function bp(n){let e=yp(n),t=vp(e,await Hu(e.cid,e.uid));return t||Gu(e.cid,e.uid,"settle",_p(e)),t}async function Sp(n,e,t){let i=yp(e),{cid:r,uid:s,round:o,moves:a,routeSignature:c}=i;if(s!==n.uid)throw Error("Reconnect the pilot who opened this round.");let l=[o,a,...c],h=d=>vp(i,d);return Ba(r,n,"settle",_p(i),d=>({confirmed:h(d),inputs:l,check:h}),t)}var wp=180,Mp=4294967295,Oa=(n,e)=>n.every((t,i)=>t===e[i]),Fa=n=>n.every(e=>e==="0"),Ep=n=>fn.some(e=>e.code===n);async function Xu(n,e,t){let{cp:i,leaves:r}=await Vu(n,e,5,3,t),[[s,o,a,c],[l,h,d,u],f,g,x]=r;if(c===0?r.slice(0,3).flat().some(Boolean)||!Fa(g)||!Fa(x):c>2||!s||!Ep(o)||!a||a>i+wp||!f.some(Boolean)||Fa(g)||Fa(x)||Oa(g,x)||l>65535||l&l>>1&21845||h>d||d>8||u>s||c===2&&!u)throw Error("Unexpected Duo state on Psy Staging.");return{cp:i,round:s,course:o,deadline:a,status:c,moves:l,hits:h,best:d,finished:u,nonce:f,captain:g,wing:x}}function Ap({cp:n,round:e}){if(e===Mp||n>Mp-wp)throw Error("Staging round limit reached.")}async function Tp(n,e,t){if(!Ep(t))throw Error("Unknown Duo course.");let i=e?.uid,r=await Xu(n,i);Ap(r);let s=new Uint32Array(4);do crypto.getRandomValues(s);while(!s.some(Boolean));return{cid:n,uid:i,round:r.round+1,course:t,nonce:[...s]}}function Cp(n){if(!Mi(n))throw Error("Could not verify both pilots\u2019 signatures.");let{cid:e,uid:t,round:i,course:r,nonce:s}=n.handoff.context;if(!e||!t)throw Error("Practice flights cannot be checked or settled on Staging.");return{cid:e,uid:t,round:i,course:r,nonce:[...s],moves:n.moves,captain:[...n.handoff.captain.routeKey],wing:[...n.wing.routeKey],sigA:[...n.captainSeal.routeSignature],sigB:[...n.wingSeal.routeSignature]}}function Wu(n,e){let{cp:t,round:i,deadline:r,status:s,hits:o,best:a,finished:c}=e;if(i+1===n.round)return Ap(e),{state:"ready",cp:t,deadline:0,hits:0,best:a,finished:c};if(i!==n.round||e.course!==n.course||!Oa(e.nonce,n.nonce)||!Oa(e.captain,n.captain)||!Oa(e.wing,n.wing))throw Error("This Duo replay does not match the current round.");if(s===2){if(e.moves!==n.moves||o!==An(n.course,n.moves))throw Error("The settled Duo result differs from this replay.");return{state:"settled",cp:t,deadline:r,hits:o,best:a,finished:c}}if(t>r)throw Error("Duo session expired. Start a new round.");return{state:"open",cp:t,deadline:r,hits:0,best:a,finished:c}}async function Rp(n){let e=Cp(n);return Wu(e,await Xu(e.cid,e.uid))}function Ip(n,e,t,i){let r=Cp(e);if(n?.uid!==r.uid||!n.address)throw Error("Reconnect the captain\u2019s Psy Wallet.");let s=t==="open_duo",o=[r.course,...r.nonce,...r.captain,...r.wing],a=[r.round,...o].join(","),c=s?[r.round-1,...o]:[r.round,r.moves,...r.sigA,...r.sigB],l=h=>h.state==="settled"||s&&h.state==="open";return Ba(r.cid,n,t,a,h=>{let d=Wu(r,h);if(l(d))return{confirmed:d};if(!s&&d.state==="ready")throw Error("Open the Duo session before settling.");return{inputs:c,check(u){let f=Wu(r,u);return l(f)?f:null}}},i,Xu)}async function Pp(n,e,t){return Ip(n,e,"open_duo",t)}async function Lp(n,e,t){return Ip(n,e,"settle_duo",t)}var je=n=>document.getElementById(n),Wt=(n,e)=>{je(n).textContent=e},qu="sky-relay:duo:v1:"+1580,Dp=qu+":captain",ka="#relay=",Bg="sky-relay:exchange:v1",Cr=n=>{je(n).hidden=!1},Fg=n=>Ar(n).slice(0,10).toUpperCase().replace(/^(.{5})/,"$1 ");function Og(n){let e=btoa(JSON.stringify(n)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");return location.origin+location.pathname+ka+e}function kg(n){let e=n.trim();if(e.length>12e3)throw Error("This relay is too large.");if(e.startsWith("{"))return JSON.parse(e);let t=e.indexOf(ka);if(t<0)throw Error("Missing relay link.");let i=e.slice(t+ka.length);if(!/^[A-Za-z0-9_-]+$/.test(i))throw Error("Invalid relay link.");return JSON.parse(atob(i.replaceAll("-","+").replaceAll("_","/")))}function Np({course:n,selectCourse:e,display:t,flyLeg:i,home:r}){let s="off",o=null,a,c,l,h,d,u,f=0,g=0,x,m=!1,p="check",v,S,w;try{w=new BroadcastChannel(Bg)}catch{}let I=[...je("team").querySelectorAll(".teamButtons button,.teamLinks a,.teamLinks button")],C=(G,H=!1)=>{Wt("duoNotice",G),je("duoNotice").classList.toggle("error",H)};function D(G,H){je(G).addEventListener("click",async()=>{if(!m)try{await H()}catch(F){C(F.message,!0)}})}function y(){a?.close(),a=c=l=h=d=u=void 0,o=null,f=g=0,s="off",p="check",je("packet").value=je("incoming").value="",je("otherTab").removeAttribute("href")}function b(G,H,F,Z){s=G,t(),je("team").scrollTop=0,Wt("duoLabel","Duo  /  "+n().name+(u?.cid?"  \xB7  Staging":"")),Wt("duoTitle",H),Wt("duoHelp",F);for(let te of I)te.hidden=!Z.includes(te.id);for(let te of["inbox","outbox","match"])je(te).hidden=!0;je("teamStrip").hidden=G==="invalid"||G==="leave",je("incoming").value="",Wt("copyPacket","Copy link"),C(""),Wt("duoScore",g?An(n().code,f,g)+" / "+g:"4 + 4"),je("duoGates").replaceChildren(...Array.from({length:8},(te,he)=>{let ae=document.createElement("span"),xe=he<g,Ze=Vt(f,he),Be=xe&&Ze===Vt(n().code,he);return ae.className=xe?Be?"hit":"miss":"",ae.textContent=xe?["\u2190","\u25CF","\u2192"][Ze]:he+1,xe&&(ae.title="Ring "+(he+1)+" \xB7 "+(Be?"Hit":"Miss")),ae})),je("duoTitle").focus({preventScroll:!0})}function V(G){Cr("inbox"),Wt("receiveLabel",G)}function P(G,H){Cr("outbox"),Wt("sendLabel",H),je("packet").value=Og(G)}function N(G){Cr("match"),Wt("matchCode",Fg(G))}function E(){y(),je("lead").firstChild.textContent="Fly first ",b("lobby","Fly together","Take the first four rings. Send a link to your wing for the last four, then both sign the same flight.",["lead","duoLive","importDuo","fileDuo","exampleDuo"]),C("Practice needs no wallet. On Staging, only the captain pays test PSY."),v&&Cr("reviewDuo"),S&&Cr("reviewLiveDuo"),je("duoLive").hidden=!1580}function A(G){m=G;for(let H of je("team").querySelectorAll("button"))H.disabled=G}function T(G,H){u=G,o=H,a=ip(G,H),f=H?l.firstMoves:0,g=H?4:0,s="fly",i(G,H,f)}D("lead",()=>T(s==="ready"?u:{cid:0,uid:0,round:1,course:n().code,nonce:[...crypto.getRandomValues(new Uint32Array(4))]},0)),D("duoLive",async()=>{A(!0);try{if(!window.psy?.request){Cr("duoWallet"),C("Install Psy Wallet for Staging and reload. You can still practice with Fly first.",!0);return}C("Connect the captain\u2019s Staging wallet. No transaction yet."),c=await Tr(),u=await Tp(1580,c,n().code),b("ready","Captain ready","Both pilots sign the flight first. Then you open the round and settle it in two wallet transactions. Opening replaces any unfinished Duo round.",["lead","duoDone"]),je("lead").firstChild.textContent="Fly rings 1\u20134 ",C("Pilot "+u.uid+" \xB7 Contract "+u.cid+" \xB7 Round "+u.round)}finally{A(!1)}});function L(){b("half","Pass the flight","Sign your four moves to create a link. Keep this tab open until your wing sends a reply.",["pass"])}function B(){f=l.firstMoves,g=4,b("wait","Over to your wing","Send your invite. Keep this tab open and paste the signed reply here. Two tabs in this browser can exchange it automatically.",["otherTab"]),P(l,"1 \xB7 Share this invite"),V("2 \xB7 Paste the signed reply"),je("otherTab").href=je("packet").value}D("pass",()=>{if(l=a.handoff(f),!Du(l))throw Error("The handoff signature failed.");B()}),D("join",()=>T(l.context,1));function K(){b("wingReview","Your four are in","Check the eight moves. Sign once to send the combined route back to the captain. A dot means center.",["signWing"])}function q(){b("reply","Signed by wing","Return this link to the captain. Compare your match codes before the captain co-signs.",["duoDone"]),P(h,"Share your signed reply"),N(h),V("Optional \xB7 Paste the final link")}D("signWing",()=>{if(h=a.finish(l,f),!Pa(h))throw Error("Could not verify your signature.");q(),w?.postMessage(h)});function J(){f=h.moves,g=8,b("review","Confirm both legs","Your wing signed these eight moves. Compare the code with your partner before you co-sign. You can sign only once.",["signCaptain","switchPartner"]),N(h)}D("switchPartner",()=>{h=null,B()});function ee(G,H=!1){if(!Mi(G))throw Error("These two signatures do not match.");d=G,u=G.handoff.context,e(u.course),g=8,f=G.moves;let F=u.cid>0,Z=!0;if(H){F?S=G:v=G;try{localStorage.setItem(F?Dp:qu,JSON.stringify(G))}catch{Z=!1}}b("signed","Flight co-signed",F?"Both signatures verified. Check Staging before the captain submits this round.":"Both signatures verified on this device. Share the final link or export the signed replay. This is a practice flight.",["duoExport","another","duoDone"]),N(G),P(G,"Final link \xB7 both signatures"),F&&(u.cid===1580?(p="check",Wt("duoSubmit","Check Staging"),Cr("duoSubmit"),C("Contract "+u.cid+" \xB7 Captain "+u.uid+" \xB7 Round "+u.round)):C("Contract ID differs from this deployment. Export only.",!0)),Z||C("Browser storage is unavailable. Export before leaving.",!0)}D("signCaptain",()=>{let G=a.approve(h);ee(G,!0),w?.postMessage(G)}),D("duoExport",()=>{let G=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)+`
`],{type:"application/json"})),H=document.createElement("a");H.href=G,H.download="sky-relay-duo-"+Ar(d).slice(0,10)+".json",H.click(),setTimeout(()=>URL.revokeObjectURL(G),3e3)}),D("duoSubmit",async()=>{if(!d||!Mi(d)||!u.cid||u.cid!==1580)throw Error("Check this flight\u2019s signatures and contract first.");A(!0);try{let G;if(p==="check")C("Reading this round on Psy Staging\u2026"),G=await Rp(d);else{if(c??=await Tr(),c.uid!==u.uid)throw Error("Only captain "+u.uid+" can submit this result.");G=await(p==="ready"?Pp:Lp)(c,d,H=>C(H))}p=G.state,p==="settled"?(je("duoSubmit").hidden=!0,Wt("duoTitle","Flight settled"),Wt("duoHelp","Psy Staging verified both route signatures. Share the final link for a read-only check."),C("Verified at checkpoint "+G.cp+" \xB7 Best "+G.best+"/8")):p==="open"?(Wt("duoSubmit","Settle flight"),C("Round open \xB7 Settle by checkpoint "+G.deadline+" \xB7 Wallet fee in test PSY.")):(Wt("duoSubmit","Open round"),C("Pilot "+u.uid+" \xB7 Opening replaces any unfinished round. Two approvals cost test PSY."))}catch(G){throw c=void 0,p="check",Wt("duoSubmit","Check Staging"),G}finally{A(!1)}});function ne(G){if(s==="wait"){if(!Pa(G)||G.handoff.signature!==l.signature||G.handoff.captain.key!==a.pilot.key)throw Error("This reply is invalid or belongs to another relay.");h=G,J();return}if(s==="reply"){if(!Mi(G)||Ar(G)!==Ar(h))throw Error("This final link does not match your flight.");ee(G);return}if(Du(G)){if(G.context.cid&&G.context.cid!==1580)throw Error("Unknown contract.");y(),l=G,u=l.context,e(u.course),f=l.firstMoves,g=4,b("invite","You\u2019re the wing","The captain signed the first four moves. Fly the last four and review the combined result. You won\u2019t need a wallet.",["join","duoDone"]),C(u.cid?"Staging \xB7 Captain "+u.uid+" \xB7 Contract "+u.cid:"Practice \xB7 Captain signature verified")}else if(Mi(G))y(),ee(G);else if(Pa(G))y(),h=G,u=G.handoff.context,e(u.course),f=G.moves,g=8,b("forward","Return to captain","The captain must paste this reply into the original tab. Only that tab has the signing key.",["duoDone"]),P(G,"Signed reply"),N(G),w?.postMessage(G);else throw Error("Signature or route mismatch.")}function ue(G,H=!1){try{ne(kg(G))}catch{H&&(y(),b("invalid","Invalid relay","Ask your partner for the complete link. No wallet action was requested.",["duoDone","importDuo"])),C("Unable to verify this relay. Check the link and flight.",!0)}}w&&(w.onmessage=({data:G})=>{if(!(m||!["wait","reply"].includes(s))&&G?.handoff?.signature===l?.signature)try{ne(G)}catch{}}),D("copyPacket",async()=>{try{await navigator.clipboard.writeText(je("packet").value),Wt("copyPacket","Copied")}catch{je("packet").select(),C("Copy the selected link and send it to your partner.")}}),je("packet").addEventListener("click",G=>G.target.select()),D("readPacket",()=>ue(je("incoming").value)),je("incoming").addEventListener("keydown",G=>{G.key==="Enter"&&je("readPacket").click()}),D("importDuo",()=>{V("Paste an invite or a co-signed result"),je("incoming").focus()}),D("fileDuo",()=>je("fileField").click()),je("fileField").addEventListener("change",async()=>{let G=je("fileField").files[0];if(je("fileField").value="",!G||s!=="lobby")return;if(G.size>12e3)return C("Replay file is too large.",!0);let H=await G.text();s==="lobby"&&ue(H)}),D("reviewLiveDuo",()=>{S&&ee(S)}),D("reviewDuo",()=>{v&&ee(v)}),D("another",E),D("duoDone",r),D("duoExit",()=>{["wait","half","wingReview","review"].includes(s)?(x=s,b("leave","Leave this relay?","Leaving discards your private signing key. You won\u2019t be able to finish this flight.",["stayPair","leavePair"])):r()}),D("stayPair",()=>({wait:B,half:L,wingReview:K,review:J})[x]()),D("leavePair",r);try{let G=JSON.parse(localStorage.getItem(qu));Mi(G)&&!G.handoff.context.cid&&(v=G);let H=JSON.parse(localStorage.getItem(Dp));Mi(H)&&H.handoff.context.cid===1580&&(S=H)}catch{}return{reset:y,lobby:E,launch(){if(location.hash==="#two-pilots"){try{history.replaceState(null,"",location.href.split("#")[0])}catch{}E()}else if(location.hash.startsWith(ka)){let G=location.hash;try{history.replaceState(null,"",location.href.split("#")[0])}catch{}ue(G,!0)}},finishLeg(G){f=G,g=o?8:4,o?K():L()}}}var tm=0,wh=1,nm=2;var Go=1,im=2,Ds=3,Ii=0,tn=1,nn=2,si=0,Ur=1,kr=2,Eh=3,Ah=4,rm=5;var nr=100,sm=101,om=102,am=103,cm=104,lm=200,um=201,hm=202,fm=203,ac=204,cc=205,dm=206,pm=207,mm=208,gm=209,xm=210,ym=211,vm=212,_m=213,bm=214,lc=0,uc=1,hc=2,Br=3,fc=4,dc=5,pc=6,mc=7,Wo=0,Sm=1,Mm=2,Gn=0,Th=1,Ch=2,Rh=3,Ih=4,Ph=5,Lh=6,Dh=7;var Nh=300,cr=301,zr=302,zc=303,Vc=304,Xo=306,gc=1e3,Qn=1001,xc=1002,Bt=1003,wm=1004;var qo=1005;var kt=1006,Hc=1007;var lr=1008;var an=1009,Uh=1010,Bh=1011,Ns=1012,Gc=1013,Wn=1014,Xn=1015,oi=1016,Wc=1017,Xc=1018,Us=1020,Fh=35902,Oh=35899,kh=1021,zh=1022,Ln=1023,ei=1026,ur=1027,Vh=1028,qc=1029,Vr=1030,Yc=1031;var Zc=1033,Yo=33776,Zo=33777,Ko=33778,$o=33779,Kc=35840,$c=35841,Jc=35842,jc=35843,Qc=36196,el=37492,tl=37496,nl=37488,il=37489,rl=37490,sl=37491,ol=37808,al=37809,cl=37810,ll=37811,ul=37812,hl=37813,fl=37814,dl=37815,pl=37816,ml=37817,gl=37818,xl=37819,yl=37820,vl=37821,_l=36492,bl=36494,Sl=36495,Ml=36283,wl=36284,El=36285,Al=36286;var So=2300,yc=2301,oc=2302,mh=2303,gh=2400,xh=2401,yh=2402;var Em=3200;var Jo=0,Am=1,Li="",jt="srgb",Fr="srgb-linear",Mo="linear",st="srgb";var Nr=7680;var vh=519,Tm=512,Cm=513,Rm=514,Tl=515,Im=516,Pm=517,Cl=518,Lm=519,_h=35044;var Hh="300 es",Vn=2e3,ws=2001;function zg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Vg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function wo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dm(){let n=wo("canvas");return n.style.display="block",n}var Up={},Es=null;function Gh(...n){let e="THREE."+n.shift();Es?Es("log",e,...n):console.log(e,...n)}function Nm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=Nm(n);let e="THREE."+n.shift();if(Es)Es("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ne(...n){n=Nm(n);let e="THREE."+n.shift();if(Es)Es("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Eo(...n){let e=n.join(" ");e in Up||(Up[e]=!0,Ue(...n))}function Um(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Bm={[lc]:uc,[hc]:pc,[fc]:mc,[Br]:dc,[uc]:lc,[pc]:hc,[mc]:fc,[dc]:Br},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bp=1234567,_o=Math.PI/180,As=180/Math.PI;function Bs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function Xe(n,e,t){return Math.max(e,Math.min(t,n))}function Wh(n,e){return(n%e+e)%e}function Hg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Gg(n,e,t){return n!==e?(t-n)/(e-n):0}function bo(n,e,t){return(1-t)*n+t*e}function Wg(n,e,t,i){return bo(n,e,1-Math.exp(-t*i))}function Xg(n,e=1){return e-Math.abs(Wh(n,e*2)-e)}function qg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Yg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Zg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Kg(n,e){return n+Math.random()*(e-n)}function $g(n){return n*(.5-Math.random())}function Jg(n){n!==void 0&&(Bp=n);let e=Bp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jg(n){return n*_o}function Qg(n){return n*As}function ex(n){return(n&n-1)===0&&n!==0}function tx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function nx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ix(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),d=s((e-i)/2),u=o((e-i)/2),f=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*d,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*d,a*l);break;case"ZXZ":n.set(c*d,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ss(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Jt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var jo={DEG2RAD:_o,RAD2DEG:As,generateUUID:Bs,clamp:Xe,euclideanModulo:Wh,mapLinear:Hg,inverseLerp:Gg,lerp:bo,damp:Wg,pingpong:Xg,smoothstep:qg,smootherstep:Yg,randInt:Zg,randFloat:Kg,randFloatSpread:$g,seededRandom:Jg,degToRad:jg,radToDeg:Qg,isPowerOfTwo:ex,ceilPowerOfTwo:tx,floorPowerOfTwo:nx,setQuaternionFromProperEuler:ix,normalize:Jt,denormalize:Ss},qe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],d=i[r+3],u=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(d!==x||c!==u||l!==f||h!==g){let m=c*u+l*f+h*g+d*x;m<0&&(u=-u,f=-f,g=-g,x=-x,m=-m);let p=1-a;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);p=Math.sin(p*v)/S,a=Math.sin(a*v)/S,c=c*p+u*a,l=l*p+f*a,h=h*p+g*a,d=d*p+x*a}else{c=c*p+u*a,l=l*p+f*a,h=h*p+g*a,d=d*p+x*a;let v=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=v,l*=v,h*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],d=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*d+c*f-l*u,e[t+1]=c*g+h*u+l*d-a*f,e[t+2]=l*g+h*f+a*u-c*d,e[t+3]=h*g-a*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),d=a(s/2),u=c(i/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+c*l+o*d-a*h,this.y=i+c*h+a*l-s*d,this.z=r+c*d+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yu.copy(this).projectOnVector(e),this.sub(Yu)}reflect(e){return this.sub(Yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yu=new W,Fp=new ti,ze=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],x=r[0],m=r[3],p=r[6],v=r[1],S=r[4],w=r[7],I=r[2],C=r[5],D=r[8];return s[0]=o*x+a*v+c*I,s[3]=o*m+a*S+c*C,s[6]=o*p+a*w+c*D,s[1]=l*x+h*v+d*I,s[4]=l*m+h*S+d*C,s[7]=l*p+h*w+d*D,s[2]=u*x+f*v+g*I,s[5]=u*m+f*S+g*C,s[8]=u*p+f*w+g*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,u=a*c-h*s,f=l*s-o*c,g=t*d+i*u+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(r*l-h*i)*x,e[2]=(a*i-r*o)*x,e[3]=u*x,e[4]=(h*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Zu.makeScale(e,t)),this}rotate(e){return this.premultiply(Zu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Zu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zu=new ze,Op=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kp=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rx(){let n={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===st&&(r.r=Ri(r.r),r.g=Ri(r.g),r.b=Ri(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===st&&(r.r=Ms(r.r),r.g=Ms(r.g),r.b=Ms(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Li?Mo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Eo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Eo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fr]:{primaries:e,whitePoint:i,transfer:Mo,toXYZ:Op,fromXYZ:kp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:i,transfer:st,toXYZ:Op,fromXYZ:kp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),n}var $e=rx();function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var us,vc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{us===void 0&&(us=wo("canvas")),us.width=e.width,us.height=e.height;let r=us.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=us}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ri(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ri(t[i]/255)*255):t[i]=Ri(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sx=0,Ts=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ku(r[o].image)):s.push(Ku(r[o]))}else s=Ku(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Ku(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var ox=0,$u=new W,en=class n extends Pi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Qn,r=Qn,s=kt,o=lr,a=Ln,c=an,l=n.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Bs(),this.name="",this.source=new Ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($u).x}get height(){return this.source.getSize($u).y}get depth(){return this.source.getSize($u).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gc:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case xc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gc:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case xc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Nh;en.DEFAULT_ANISOTROPY=1;var yt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,w=(f+1)/2,I=(p+1)/2,C=(h+u)/4,D=(d+x)/4,y=(g+m)/4;return S>w&&S>I?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=C/i,s=D/i):w>I?w<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),i=C/r,s=y/r):I<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),i=D/s,r=y/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_c=class extends Pi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:i.depth},s=new en(r),o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ts(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends _c{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ao=class extends en{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends en{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bt=class n{constructor(e,t,i,r,s,o,a,c,l,h,d,u,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,d,u,f,g,x,m)}set(e,t,i,r,s,o,a,c,l,h,d,u,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,i=e.elements,r=1/hs.setFromMatrixColumn(e,0).length(),s=1/hs.setFromMatrixColumn(e,1).length(),o=1/hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,x=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=u-x*l,t[9]=-a*c,t[2]=x-u*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,g=l*h,x=l*d;t[0]=u+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,g=l*h,x=l*d;t[0]=u-x*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,x=a*d;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+x,t[1]=c*d,t[5]=x*l+u,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*d+g,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+x,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ax,e,cx)}lookAt(e,t,i){let r=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ki.crossVectors(i,gn),Ki.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ki.crossVectors(i,gn)),Ki.normalize(),za.crossVectors(gn,Ki),r[0]=Ki.x,r[4]=za.x,r[8]=gn.x,r[1]=Ki.y,r[5]=za.y,r[9]=gn.y,r[2]=Ki.z,r[6]=za.z,r[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],S=i[7],w=i[11],I=i[15],C=r[0],D=r[4],y=r[8],b=r[12],V=r[1],P=r[5],N=r[9],E=r[13],A=r[2],T=r[6],L=r[10],B=r[14],K=r[3],q=r[7],J=r[11],ee=r[15];return s[0]=o*C+a*V+c*A+l*K,s[4]=o*D+a*P+c*T+l*q,s[8]=o*y+a*N+c*L+l*J,s[12]=o*b+a*E+c*B+l*ee,s[1]=h*C+d*V+u*A+f*K,s[5]=h*D+d*P+u*T+f*q,s[9]=h*y+d*N+u*L+f*J,s[13]=h*b+d*E+u*B+f*ee,s[2]=g*C+x*V+m*A+p*K,s[6]=g*D+x*P+m*T+p*q,s[10]=g*y+x*N+m*L+p*J,s[14]=g*b+x*E+m*B+p*ee,s[3]=v*C+S*V+w*A+I*K,s[7]=v*D+S*P+w*T+I*q,s[11]=v*y+S*N+w*L+I*J,s[15]=v*b+S*E+w*B+I*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15],v=c*f-l*u,S=a*f-l*d,w=a*u-c*d,I=o*f-l*h,C=o*u-c*h,D=o*d-a*h;return t*(x*v-m*S+p*w)-i*(g*v-m*I+p*C)+r*(g*S-x*I+p*D)-s*(g*w-x*C+m*D)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=t*a-i*o,S=t*c-r*o,w=t*l-s*o,I=i*c-r*a,C=i*l-s*a,D=r*l-s*c,y=h*x-d*g,b=h*m-u*g,V=h*p-f*g,P=d*m-u*x,N=d*p-f*x,E=u*p-f*m,A=v*E-S*N+w*P+I*V-C*b+D*y;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return e[0]=(a*E-c*N+l*P)*T,e[1]=(r*N-i*E-s*P)*T,e[2]=(x*D-m*C+p*I)*T,e[3]=(u*C-d*D-f*I)*T,e[4]=(c*V-o*E-l*b)*T,e[5]=(t*E-r*V+s*b)*T,e[6]=(m*w-g*D-p*S)*T,e[7]=(h*D-u*w+f*S)*T,e[8]=(o*N-a*V+l*y)*T,e[9]=(i*V-t*N-s*y)*T,e[10]=(g*C-x*w+p*v)*T,e[11]=(d*w-h*C-f*v)*T,e[12]=(a*b-o*P-c*y)*T,e[13]=(t*P-i*b+r*y)*T,e[14]=(x*S-g*I-m*v)*T,e[15]=(h*I-d*S+u*v)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,d=a+a,u=s*l,f=s*h,g=s*d,x=o*h,m=o*d,p=a*d,v=c*l,S=c*h,w=c*d,I=i.x,C=i.y,D=i.z;return r[0]=(1-(x+p))*I,r[1]=(f+w)*I,r[2]=(g-S)*I,r[3]=0,r[4]=(f-w)*C,r[5]=(1-(u+p))*C,r[6]=(m+v)*C,r[7]=0,r[8]=(g+S)*D,r[9]=(m-v)*D,r[10]=(1-(u+x))*D,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinant();if(s===0)return i.set(1,1,1),t.identity(),this;let o=hs.set(r[0],r[1],r[2]).length(),a=hs.set(r[4],r[5],r[6]).length(),c=hs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),On.copy(this);let l=1/o,h=1/a,d=1/c;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=d,On.elements[9]*=d,On.elements[10]*=d,t.setFromRotationMatrix(On),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=Vn,c=!1){let l=this.elements,h=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),f=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Vn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===ws)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Vn,c=!1){let l=this.elements,h=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),f=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Vn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===ws)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},hs=new W,On=new bt,ax=new W(0,0,0),cx=new W(1,1,1),Ki=new W,za=new W,gn=new W,zp=new bt,Vp=new ti,_n=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vp.setFromEuler(this),this.setFromQuaternion(Vp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var To=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lx=0,Hp=new W,fs=new ti,wi=new bt,Va=new W,go=new W,ux=new W,hx=new ti,Gp=new W(1,0,0),Wp=new W(0,1,0),Xp=new W(0,0,1),qp={type:"added"},fx={type:"removed"},ds={type:"childadded",child:null},Ju={type:"childremoved",child:null},Zt=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new _n,i=new ti,r=new W(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new ze}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.multiply(fs),this}rotateOnWorldAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.premultiply(fs),this}rotateX(e){return this.rotateOnAxis(Gp,e)}rotateY(e){return this.rotateOnAxis(Wp,e)}rotateZ(e){return this.rotateOnAxis(Xp,e)}translateOnAxis(e,t){return Hp.copy(e).applyQuaternion(this.quaternion),this.position.add(Hp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gp,e)}translateY(e){return this.translateOnAxis(Wp,e)}translateZ(e){return this.translateOnAxis(Xp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Va.copy(e):Va.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(go,Va,this.up):wi.lookAt(Va,go,this.up),this.quaternion.setFromRotationMatrix(wi),r&&(wi.extractRotation(r.matrixWorld),fs.setFromRotationMatrix(wi),this.quaternion.premultiply(fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qp),ds.child=e,this.dispatchEvent(ds),ds.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fx),Ju.child=e,this.dispatchEvent(Ju),Ju.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qp),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,ux),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,hx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Zt.DEFAULT_UP=new W(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},dx={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dx)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new yn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Fm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function ju(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=$e.workingColorSpace){if(e=Wh(e,1),t=Xe(t,0,1),i=Xe(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=ju(o,s,e+1/3),this.g=ju(o,s,e),this.b=ju(o,s,e-1/3)}return $e.colorSpaceToWorking(this,r),this}setStyle(e,t=jt){function i(s){s!==void 0&&parseFloat(s)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let i=Fm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return $e.workingToColorSpace(qt.copy(this),e),Math.round(Xe(qt.r*255,0,255))*65536+Math.round(Xe(qt.g*255,0,255))*256+Math.round(Xe(qt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(qt.copy(this),t);let i=qt.r,r=qt.g,s=qt.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=jt){$e.workingToColorSpace(qt.copy(this),e);let t=qt.r,i=qt.g,r=qt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(Ha);let i=bo($i.h,Ha.h,t),r=bo($i.s,Ha.s,t),s=bo($i.l,Ha.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Fe;Fe.NAMES=Fm;var Co=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ro=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},kn=new W,Ei=new W,Qu=new W,Ai=new W,ps=new W,ms=new W,Yp=new W,eh=new W,th=new W,nh=new W,ih=new yt,rh=new yt,sh=new yt,tr=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),kn.subVectors(e,t),r.cross(kn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){kn.subVectors(r,t),Ei.subVectors(i,t),Qu.subVectors(e,t);let o=kn.dot(kn),a=kn.dot(Ei),c=kn.dot(Qu),l=Ei.dot(Ei),h=Ei.dot(Qu),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ai.x),c.addScaledVector(o,Ai.y),c.addScaledVector(a,Ai.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return ih.setScalar(0),rh.setScalar(0),sh.setScalar(0),ih.fromBufferAttribute(e,t),rh.fromBufferAttribute(e,i),sh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ih,s.x),o.addScaledVector(rh,s.y),o.addScaledVector(sh,s.z),o}static isFrontFacing(e,t,i,r){return kn.subVectors(i,t),Ei.subVectors(e,t),kn.cross(Ei).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),kn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;ps.subVectors(r,i),ms.subVectors(s,i),eh.subVectors(e,i);let c=ps.dot(eh),l=ms.dot(eh);if(c<=0&&l<=0)return t.copy(i);th.subVectors(e,r);let h=ps.dot(th),d=ms.dot(th);if(h>=0&&d<=h)return t.copy(r);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(ps,o);nh.subVectors(e,s);let f=ps.dot(nh),g=ms.dot(nh);if(g>=0&&f<=g)return t.copy(s);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(ms,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Yp.subVectors(s,r),a=(d-h)/(d-h+(f-g)),t.copy(r).addScaledVector(Yp,a);let p=1/(m+x+u);return o=x*p,a=u*p,t.copy(i).addScaledVector(ps,o).addScaledVector(ms,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ir=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(s,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ga.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ga.copy(i.boundingBox)),Ga.applyMatrix4(e.matrixWorld),this.union(Ga)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xo),Wa.subVectors(this.max,xo),gs.subVectors(e.a,xo),xs.subVectors(e.b,xo),ys.subVectors(e.c,xo),Ji.subVectors(xs,gs),ji.subVectors(ys,xs),Ir.subVectors(gs,ys);let t=[0,-Ji.z,Ji.y,0,-ji.z,ji.y,0,-Ir.z,Ir.y,Ji.z,0,-Ji.x,ji.z,0,-ji.x,Ir.z,0,-Ir.x,-Ji.y,Ji.x,0,-ji.y,ji.x,0,-Ir.y,Ir.x,0];return!oh(t,gs,xs,ys,Wa)||(t=[1,0,0,0,1,0,0,0,1],!oh(t,gs,xs,ys,Wa))?!1:(Xa.crossVectors(Ji,ji),t=[Xa.x,Xa.y,Xa.z],oh(t,gs,xs,ys,Wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new W,new W,new W,new W,new W,new W,new W,new W],zn=new W,Ga=new ir,gs=new W,xs=new W,ys=new W,Ji=new W,ji=new W,Ir=new W,xo=new W,Wa=new W,Xa=new W,Pr=new W;function oh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Pr.fromArray(n,s);let a=r.x*Math.abs(Pr.x)+r.y*Math.abs(Pr.y)+r.z*Math.abs(Pr.z),c=e.dot(Pr),l=t.dot(Pr),h=i.dot(Pr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ct=new W,qa=new qe,px=0,Qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:px++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_h,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)qa.fromBufferAttribute(this,t),qa.applyMatrix3(e),this.setXY(t,qa.x,qa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ss(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Jt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),i=Jt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),i=Jt(i,this.array),r=Jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),i=Jt(i,this.array),r=Jt(r,this.array),s=Jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_h&&(e.usage=this.usage),e}};var Io=class extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Po=class extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Qe=class extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},mx=new ir,yo=new W,ah=new W,Rs=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):mx.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yo.subVectors(e,this.center);let t=yo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(yo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yo.copy(e.center).add(ah)),this.expandByPoint(yo.copy(e.center).sub(ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gx=0,In=new bt,ch=new Zt,vs=new W,xn=new ir,vo=new ir,Ut=new W,St=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zg(e)?Po:Io)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,i){return In.makeTranslation(e,t,i),this.applyMatrix4(In),this}scale(e,t,i){return In.makeScale(e,t,i),this.applyMatrix4(In),this}lookAt(e){return ch.lookAt(e),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];vo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(xn.min,vo.min),xn.expandByPoint(Ut),Ut.addVectors(xn.max,vo.max),xn.expandByPoint(Ut)):(xn.expandByPoint(vo.min),xn.expandByPoint(vo.max))}xn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ut.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ut));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ut.fromBufferAttribute(a,l),c&&(vs.fromBufferAttribute(e,l),Ut.add(vs)),r=Math.max(r,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let y=0;y<i.count;y++)a[y]=new W,c[y]=new W;let l=new W,h=new W,d=new W,u=new qe,f=new qe,g=new qe,x=new W,m=new W;function p(y,b,V){l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,V),u.fromBufferAttribute(s,y),f.fromBufferAttribute(s,b),g.fromBufferAttribute(s,V),h.sub(l),d.sub(l),f.sub(u),g.sub(u);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[y].add(x),a[b].add(x),a[V].add(x),c[y].add(m),c[b].add(m),c[V].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let y=0,b=v.length;y<b;++y){let V=v[y],P=V.start,N=V.count;for(let E=P,A=P+N;E<A;E+=3)p(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let S=new W,w=new W,I=new W,C=new W;function D(y){I.fromBufferAttribute(r,y),C.copy(I);let b=a[y];S.copy(b),S.sub(I.multiplyScalar(I.dot(b))).normalize(),w.crossVectors(C,b);let P=w.dot(c[y])<0?-1:1;o.setXYZW(y,S.x,S.y,S.z,P)}for(let y=0,b=v.length;y<b;++y){let V=v[y],P=V.start,N=V.count;for(let E=P,A=P+N;E<A;E+=3)D(e.getX(E+0)),D(e.getX(E+1)),D(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let r=new W,s=new W,o=new W,a=new W,c=new W,l=new W,h=new W,d=new W;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new Qt(u,h,d)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],d=s[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xx=0,ni=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=Ur,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=cc,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nr,this.stencilZFail=Nr,this.stencilZPass=Nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ur&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ac&&(i.blendSrc=this.blendSrc),this.blendDst!==cc&&(i.blendDst=this.blendDst),this.blendEquation!==nr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Br&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Nr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Nr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Nr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ci=new W,lh=new W,Ya=new W,Qi=new W,uh=new W,Za=new W,hh=new W,Sc=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){lh.copy(e).add(t).multiplyScalar(.5),Ya.copy(t).sub(e).normalize(),Qi.copy(this.origin).sub(lh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ya),a=Qi.dot(this.direction),c=-Qi.dot(Ya),l=Qi.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=s*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(lh).addScaledVector(Ya,u),f}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let i=Ci.dot(this.direction),r=Ci.dot(Ci)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,i,r,s){uh.subVectors(t,e),Za.subVectors(i,e),hh.crossVectors(uh,Za);let o=this.direction.dot(hh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qi.subVectors(this.origin,e);let c=a*this.direction.dot(Za.crossVectors(Qi,Za));if(c<0)return null;let l=a*this.direction.dot(uh.cross(Qi));if(l<0||c+l>o)return null;let h=-a*Qi.dot(hh);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zp=new bt,Lr=new Sc,Ka=new Rs,Kp=new W,$a=new W,Ja=new W,ja=new W,fh=new W,Qa=new W,$p=new W,ec=new W,At=class extends Zt{constructor(e=new St,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Qa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],d=s[c];h!==0&&(fh.fromBufferAttribute(d,e),o?Qa.addScaledVector(fh,h):Qa.addScaledVector(fh.sub(t),h))}t.add(Qa)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(s),Lr.copy(e.ray).recast(e.near),!(Ka.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(Ka,Kp)===null||Lr.origin.distanceToSquared(Kp)>(e.far-e.near)**2))&&(Zp.copy(s).invert(),Lr.copy(e.ray).applyMatrix4(Zp),!(i.boundingBox!==null&&Lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Lr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let w=v,I=S;w<I;w+=3){let C=a.getX(w),D=a.getX(w+1),y=a.getX(w+2);r=tc(this,p,e,i,l,h,d,C,D,y),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),S=a.getX(m+1),w=a.getX(m+2);r=tc(this,o,e,i,l,h,d,v,S,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let w=v,I=S;w<I;w+=3){let C=w,D=w+1,y=w+2;r=tc(this,p,e,i,l,h,d,C,D,y),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,S=m+1,w=m+2;r=tc(this,o,e,i,l,h,d,v,S,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function yx(n,e,t,i,r,s,o,a){let c;if(e.side===tn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Ii,a),c===null)return null;ec.copy(a),ec.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ec);return l<t.near||l>t.far?null:{distance:l,point:ec.clone(),object:n}}function tc(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,$a),n.getVertexPosition(c,Ja),n.getVertexPosition(l,ja);let h=yx(n,e,t,i,$a,Ja,ja,$p);if(h){let d=new W;tr.getBarycoord($p,$a,Ja,ja,d),r&&(h.uv=tr.getInterpolatedAttribute(r,a,c,l,d,new qe)),s&&(h.uv1=tr.getInterpolatedAttribute(s,a,c,l,d,new qe)),o&&(h.normal=tr.getInterpolatedAttribute(o,a,c,l,d,new W),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new W,materialIndex:0};tr.getNormal($a,Ja,ja,u.normal),h.face=u,h.barycoord=d}return h}var Mc=class extends en{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Bt,h=Bt,d,u){super(null,o,a,c,l,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dh=new W,vx=new W,_x=new ze,jn=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=dh.subVectors(i,t).cross(vx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(dh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||_x.getNormalMatrix(e),r=this.coplanarPoint(dh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Dr=new Rs,bx=new qe(.5,.5),nc=new W,Is=class{constructor(e=new jn,t=new jn,i=new jn,r=new jn,s=new jn,o=new jn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vn,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],d=s[5],u=s[6],f=s[7],g=s[8],x=s[9],m=s[10],p=s[11],v=s[12],S=s[13],w=s[14],I=s[15];if(r[0].setComponents(l-o,f-h,p-g,I-v).normalize(),r[1].setComponents(l+o,f+h,p+g,I+v).normalize(),r[2].setComponents(l+a,f+d,p+x,I+S).normalize(),r[3].setComponents(l-a,f-d,p-x,I-S).normalize(),i)r[4].setComponents(c,u,m,w).normalize(),r[5].setComponents(l-c,f-u,p-m,I-w).normalize();else if(r[4].setComponents(l-c,f-u,p-m,I-w).normalize(),t===Vn)r[5].setComponents(l+c,f+u,p+m,I+w).normalize();else if(t===ws)r[5].setComponents(c,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(e){Dr.center.set(0,0,0);let t=bx.distanceTo(e.center);return Dr.radius=.7071067811865476+t,Dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(nc.x=r.normal.x>0?e.max.x:e.min.x,nc.y=r.normal.y>0?e.max.y:e.min.y,nc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Lo=class extends en{constructor(e=[],t=cr,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Do=class extends en{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},rr=class extends en{constructor(e,t,i=Wn,r,s,o,a=Bt,c=Bt,l,h=ei,d=1){if(h!==ei&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ts(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wc=class extends rr{constructor(e,t=Wn,i=cr,r,s,o=Bt,a=Bt,c,l=ei){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,r,s,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},No=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ii=class n extends St{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(d,2));function g(x,m,p,v,S,w,I,C,D,y,b){let V=w/D,P=I/y,N=w/2,E=I/2,A=C/2,T=D+1,L=y+1,B=0,K=0,q=new W;for(let J=0;J<L;J++){let ee=J*P-E;for(let ne=0;ne<T;ne++){let ue=ne*V-N;q[x]=ue*v,q[m]=ee*S,q[p]=A,l.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[p]=C>0?1:-1,h.push(q.x,q.y,q.z),d.push(ne/D),d.push(1-J/y),B+=1}}for(let J=0;J<y;J++)for(let ee=0;ee<D;ee++){let ne=u+ee+T*J,ue=u+ee+T*(J+1),G=u+(ee+1)+T*(J+1),H=u+(ee+1)+T*J;c.push(ne,ue,H),c.push(ue,G,H),K+=6}a.addGroup(f,K,b),f+=K,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Or=class n extends St{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],f=[],g=0,x=[],m=i/2,p=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Qe(d,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(f,2));function v(){let w=new W,I=new W,C=0,D=(t-e)/i;for(let y=0;y<=s;y++){let b=[],V=y/s,P=V*(t-e)+e;for(let N=0;N<=r;N++){let E=N/r,A=E*c+a,T=Math.sin(A),L=Math.cos(A);I.x=P*T,I.y=-V*i+m,I.z=P*L,d.push(I.x,I.y,I.z),w.set(T,D,L).normalize(),u.push(w.x,w.y,w.z),f.push(E,1-V),b.push(g++)}x.push(b)}for(let y=0;y<r;y++)for(let b=0;b<s;b++){let V=x[b][y],P=x[b+1][y],N=x[b+1][y+1],E=x[b][y+1];(e>0||b!==0)&&(h.push(V,P,E),C+=3),(t>0||b!==s-1)&&(h.push(P,N,E),C+=3)}l.addGroup(p,C,0),p+=C}function S(w){let I=g,C=new qe,D=new W,y=0,b=w===!0?e:t,V=w===!0?1:-1;for(let N=1;N<=r;N++)d.push(0,m*V,0),u.push(0,V,0),f.push(.5,.5),g++;let P=g;for(let N=0;N<=r;N++){let A=N/r*c+a,T=Math.cos(A),L=Math.sin(A);D.x=b*L,D.y=m*V,D.z=b*T,d.push(D.x,D.y,D.z),u.push(0,V,0),C.x=T*.5+.5,C.y=L*.5*V+.5,f.push(C.x,C.y),g++}for(let N=0;N<r;N++){let E=I+N,A=P+N;w===!0?h.push(A,A+1,E):h.push(A+1,A,E),y+=3}l.addGroup(p,y,w===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hn=class n extends St{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,d=e/a,u=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*u-o;for(let S=0;S<l;S++){let w=S*d-s;g.push(w,-v,0),x.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let S=v+l*p,w=v+l*(p+1),I=v+1+l*(p+1),C=v+1+l*p;f.push(S,w,C),f.push(w,I,C)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Uo=class n extends St{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],h=[],d=e,u=(t-e)/r,f=new W,g=new qe;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let p=s+m/i*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<r;x++){let m=x*(i+1);for(let p=0;p<i;p++){let v=p+m,S=v,w=v+i+1,I=v+i+2,C=v+1;a.push(S,w,C),a.push(w,I,C)}}this.setIndex(a),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ri=class n extends St{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let c=[],l=[],h=[],d=[],u=new W,f=new W,g=new W;for(let x=0;x<=i;x++){let m=o+x/i*a;for(let p=0;p<=r;p++){let v=p/r*s;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/r),d.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=r;m++){let p=(r+1)*x+m-1,v=(r+1)*(x-1)+m-1,S=(r+1)*(x-1)+m,w=(r+1)*x+m;c.push(p,v,w),c.push(v,S,w)}this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};function Hr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Kt(n){let e={};for(let t=0;t<n.length;t++){let i=Hr(n[t]);for(let r in i)e[r]=i[r]}return e}function Sx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var Om={clone:Hr,merge:Kt},Mx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vt=class extends ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mx,this.fragmentShader=wx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hr(e.uniforms),this.uniformsGroups=Sx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ec=class extends vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bo=class extends ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Fo=class extends ni{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Fe(16777215),this.specular=new Fe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Wo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Oo=class extends ni{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Wo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ac=class extends ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tc=class extends ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ic(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}var sr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cc=class extends sr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case xh:s=e,a=2*t-i;break;case yh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case xh:o=e,c=2*i-t;break;case yh:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,S=(-1-f)*m+(1.5+f)*x+.5*g,w=f*m-f*x;for(let I=0;I!==a;++I)s[I]=p*o[h+I]+v*o[l+I]+S*o[c+I]+w*o[d+I];return s}},Rc=class extends sr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[l+u]*d+o[c+u]*h;return s}},Ic=class extends sr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Pc=class extends sr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.settings||this.DefaultSettings_,d=h.inTangents,u=h.outTangents;if(!d||!u){let x=(i-t)/(r-t),m=1-x;for(let p=0;p!==a;++p)s[p]=o[l+p]*m+o[c+p]*x;return s}let f=a*2,g=e-1;for(let x=0;x!==a;++x){let m=o[l+x],p=o[c+x],v=g*f+x*2,S=u[v],w=u[v+1],I=e*f+x*2,C=d[I],D=d[I+1],y=(i-t)/(r-t),b,V,P,N,E;for(let A=0;A<8;A++){b=y*y,V=b*y,P=1-y,N=P*P,E=N*P;let L=E*t+3*N*y*S+3*P*b*C+V*r-i;if(Math.abs(L)<1e-10)break;let B=3*N*(S-t)+6*P*y*(C-S)+3*b*(r-C);if(Math.abs(B)<1e-10)break;y=y-L/B,y=Math.max(0,Math.min(1,y))}s[x]=E*m+3*N*y*w+3*P*b*D+V*p}return s}},bn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ic(t,this.TimeBufferType),this.values=ic(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ic(e.times,Array),values:ic(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case So:t=this.InterpolantFactoryMethodDiscrete;break;case yc:t=this.InterpolantFactoryMethodLinear;break;case oc:t=this.InterpolantFactoryMethodSmooth;break;case mh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return So;case this.InterpolantFactoryMethodLinear:return yc;case this.InterpolantFactoryMethodSmooth:return oc;case this.InterpolantFactoryMethodBezier:return mh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Ne("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ne("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Vg(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Ne("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===oc,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let x=t[d+g];if(x!==t[u+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=yc;var or=class extends bn{constructor(e,t,i){super(e,t,i)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=So;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends bn{constructor(e,t,i,r){super(e,t,i,r)}};Lc.prototype.ValueTypeName="color";var Dc=class extends bn{constructor(e,t,i,r){super(e,t,i,r)}};Dc.prototype.ValueTypeName="number";var Nc=class extends sr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)ti.slerpFlat(s,0,o,l-a,o,l,c);return s}},ko=class extends bn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Nc(this.times,this.values,this.getValueSize(),e)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends bn{constructor(e,t,i){super(e,t,i)}};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=So;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends bn{constructor(e,t,i,r){super(e,t,i,r)}};Uc.prototype.ValueTypeName="vector";var Bc=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},km=new Bc,Fc=class{constructor(e){this.manager=e!==void 0?e:km,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var zo=class extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vo=class extends zo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ph=new bt,Jp=new W,jp=new W,bh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Jp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jp),jp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jp),t.updateMatrixWorld(),ph.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ph,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===ws||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rc=new W,sc=new ti,Jn=new W,Ho=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rc,sc,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,sc,Jn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(rc,sc,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,sc,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},er=new W,Qp=new qe,em=new qe,Yt=class extends Ho{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,t){return this.getViewBounds(e,Qp,em),t.subVectors(em,Qp)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_o*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ps=class extends Ho{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sh=class extends bh{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends zo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Sh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _s=-90,bs=1,Oc=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Yt(_s,bs,e,t);r.layers=this.layers,this.add(r);let s=new Yt(_s,bs,e,t);s.layers=this.layers,this.add(s);let o=new Yt(_s,bs,e,t);o.layers=this.layers,this.add(o);let a=new Yt(_s,bs,e,t);a.layers=this.layers,this.add(a);let c=new Yt(_s,bs,e,t);c.layers=this.layers,this.add(c);let l=new Yt(_s,bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ws)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},kc=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var qh="\\[\\]\\.:\\/",Ex=new RegExp("["+qh+"]","g"),Yh="[^"+qh+"]",Ax="[^"+qh.replace("\\.","")+"]",Tx=/((?:WC+[\/:])*)/.source.replace("WC",Yh),Cx=/(WCOD+)?/.source.replace("WCOD",Ax),Rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),Ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),Px=new RegExp("^"+Tx+Cx+Rx+Ix+"$"),Lx=["material","materials","bones","map"],Mh=class{constructor(e,t,i){let r=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ex,"")}static parseTrackName(e){let t=Px.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Lx.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Mh;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MM=new Float32Array(1);function Zh(n,e,t,i){let r=Dx(i);switch(t){case kh:return n*e;case Vh:return n*e/r.components*r.byteLength;case qc:return n*e/r.components*r.byteLength;case Vr:return n*e*2/r.components*r.byteLength;case Yc:return n*e*2/r.components*r.byteLength;case zh:return n*e*3/r.components*r.byteLength;case Ln:return n*e*4/r.components*r.byteLength;case Zc:return n*e*4/r.components*r.byteLength;case Yo:case Zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ko:case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $c:case jc:return Math.max(n,16)*Math.max(e,8)/4;case Kc:case Jc:return Math.max(n,8)*Math.max(e,8)/2;case Qc:case el:case nl:case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tl:case rl:case sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ll:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case hl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case dl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case pl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ml:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case gl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case _l:case bl:case Sl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ml:case wl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case El:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dx(n){switch(n){case an:case Uh:return{byteLength:1,components:1};case Ns:case Bh:case oi:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case Wn:case Gc:case Xn:return{byteLength:4,components:1};case Fh:case Oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function c0(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Vx(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Hx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Wx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Kx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$x=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Jx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ey=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ty=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ny=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ay=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,hy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,fy=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,dy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,py=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,my=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yy="gl_FragColor = linearToOutputTexel( gl_FragColor );",vy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_y=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,by=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Sy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,My=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ey=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ay=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ty=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ry=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Iy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Py=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ly=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ny=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Uy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,By=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Oy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ky=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,zy=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ky=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$y=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Jy=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,r1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,o1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,h1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,x1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,w1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,E1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,A1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,T1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,R1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,P1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,U1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,B1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,z1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Z1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,K1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,$1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ev=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,nv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ov=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,av=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,cv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,fv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,gv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_v=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ve={alphahash_fragment:Hx,alphahash_pars_fragment:Gx,alphamap_fragment:Wx,alphamap_pars_fragment:Xx,alphatest_fragment:qx,alphatest_pars_fragment:Yx,aomap_fragment:Zx,aomap_pars_fragment:Kx,batching_pars_vertex:$x,batching_vertex:Jx,begin_vertex:jx,beginnormal_vertex:Qx,bsdfs:ey,iridescence_fragment:ty,bumpmap_pars_fragment:ny,clipping_planes_fragment:iy,clipping_planes_pars_fragment:ry,clipping_planes_pars_vertex:sy,clipping_planes_vertex:oy,color_fragment:ay,color_pars_fragment:cy,color_pars_vertex:ly,color_vertex:uy,common:hy,cube_uv_reflection_fragment:fy,defaultnormal_vertex:dy,displacementmap_pars_vertex:py,displacementmap_vertex:my,emissivemap_fragment:gy,emissivemap_pars_fragment:xy,colorspace_fragment:yy,colorspace_pars_fragment:vy,envmap_fragment:_y,envmap_common_pars_fragment:by,envmap_pars_fragment:Sy,envmap_pars_vertex:My,envmap_physical_pars_fragment:Ny,envmap_vertex:wy,fog_vertex:Ey,fog_pars_vertex:Ay,fog_fragment:Ty,fog_pars_fragment:Cy,gradientmap_pars_fragment:Ry,lightmap_pars_fragment:Iy,lights_lambert_fragment:Py,lights_lambert_pars_fragment:Ly,lights_pars_begin:Dy,lights_toon_fragment:Uy,lights_toon_pars_fragment:By,lights_phong_fragment:Fy,lights_phong_pars_fragment:Oy,lights_physical_fragment:ky,lights_physical_pars_fragment:zy,lights_fragment_begin:Vy,lights_fragment_maps:Hy,lights_fragment_end:Gy,logdepthbuf_fragment:Wy,logdepthbuf_pars_fragment:Xy,logdepthbuf_pars_vertex:qy,logdepthbuf_vertex:Yy,map_fragment:Zy,map_pars_fragment:Ky,map_particle_fragment:$y,map_particle_pars_fragment:Jy,metalnessmap_fragment:jy,metalnessmap_pars_fragment:Qy,morphinstance_vertex:e1,morphcolor_vertex:t1,morphnormal_vertex:n1,morphtarget_pars_vertex:i1,morphtarget_vertex:r1,normal_fragment_begin:s1,normal_fragment_maps:o1,normal_pars_fragment:a1,normal_pars_vertex:c1,normal_vertex:l1,normalmap_pars_fragment:u1,clearcoat_normal_fragment_begin:h1,clearcoat_normal_fragment_maps:f1,clearcoat_pars_fragment:d1,iridescence_pars_fragment:p1,opaque_fragment:m1,packing:g1,premultiplied_alpha_fragment:x1,project_vertex:y1,dithering_fragment:v1,dithering_pars_fragment:_1,roughnessmap_fragment:b1,roughnessmap_pars_fragment:S1,shadowmap_pars_fragment:M1,shadowmap_pars_vertex:w1,shadowmap_vertex:E1,shadowmask_pars_fragment:A1,skinbase_vertex:T1,skinning_pars_vertex:C1,skinning_vertex:R1,skinnormal_vertex:I1,specularmap_fragment:P1,specularmap_pars_fragment:L1,tonemapping_fragment:D1,tonemapping_pars_fragment:N1,transmission_fragment:U1,transmission_pars_fragment:B1,uv_pars_fragment:F1,uv_pars_vertex:O1,uv_vertex:k1,worldpos_vertex:z1,background_vert:V1,background_frag:H1,backgroundCube_vert:G1,backgroundCube_frag:W1,cube_vert:X1,cube_frag:q1,depth_vert:Y1,depth_frag:Z1,distance_vert:K1,distance_frag:$1,equirect_vert:J1,equirect_frag:j1,linedashed_vert:Q1,linedashed_frag:ev,meshbasic_vert:tv,meshbasic_frag:nv,meshlambert_vert:iv,meshlambert_frag:rv,meshmatcap_vert:sv,meshmatcap_frag:ov,meshnormal_vert:av,meshnormal_frag:cv,meshphong_vert:lv,meshphong_frag:uv,meshphysical_vert:hv,meshphysical_frag:fv,meshtoon_vert:dv,meshtoon_frag:pv,points_vert:mv,points_frag:gv,shadow_vert:xv,shadow_frag:yv,sprite_vert:vv,sprite_frag:_v},pe={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},ci={basic:{uniforms:Kt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Kt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Kt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Kt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Kt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Kt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Kt([pe.points,pe.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Kt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Kt([pe.common,pe.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Kt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Kt([pe.sprite,pe.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:Kt([pe.common,pe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:Kt([pe.lights,pe.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};ci.physical={uniforms:Kt([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Rl={r:0,b:0,g:0},Gr=new _n,bv=new bt;function Sv(n,e,t,i,r,s){let o=new Fe(0),a=r===!0?0:1,c,l,h=null,d=0,u=null;function f(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let w=v.backgroundBlurriness>0;S=e.get(S,w)}return S}function g(v){let S=!1,w=f(v);w===null?m(o,a):w&&w.isColor&&(m(w,1),S=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,s):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,S){let w=f(S);w&&(w.isCubeTexture||w.mapping===Xo)?(l===void 0&&(l=new At(new ii(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:Hr(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(I,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),Gr.copy(S.backgroundRotation),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),l.material.uniforms.envMap.value=w,l.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bv.makeRotationFromEuler(Gr)),l.material.toneMapped=$e.getTransfer(w.colorSpace)!==st,(h!==w||d!==w.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=w,d=w.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new At(new Hn(2,2),new vt({name:"BackgroundMaterial",uniforms:Hr(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=$e.getTransfer(w.colorSpace)!==st,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=w,d=w.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,S){v.getRGB(Rl,Xh(n)),t.buffers.color.setClear(Rl.r,Rl.g,Rl.b,S,s)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:g,addToRenderList:x,dispose:p}}function Mv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,o=!1;function a(P,N,E,A,T){let L=!1,B=d(P,A,E,N);s!==B&&(s=B,l(s.object)),L=f(P,A,E,T),L&&g(P,A,E,T),T!==null&&e.update(T,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,w(P,N,E,A),T!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function d(P,N,E,A){let T=A.wireframe===!0,L=i[N.id];L===void 0&&(L={},i[N.id]=L);let B=P.isInstancedMesh===!0?P.id:0,K=L[B];K===void 0&&(K={},L[B]=K);let q=K[E.id];q===void 0&&(q={},K[E.id]=q);let J=q[T];return J===void 0&&(J=u(c()),q[T]=J),J}function u(P){let N=[],E=[],A=[];for(let T=0;T<t;T++)N[T]=0,E[T]=0,A[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:E,attributeDivisors:A,object:P,attributes:{},index:null}}function f(P,N,E,A){let T=s.attributes,L=N.attributes,B=0,K=E.getAttributes();for(let q in K)if(K[q].location>=0){let ee=T[q],ne=L[q];if(ne===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor)),ee===void 0||ee.attribute!==ne||ne&&ee.data!==ne.data)return!0;B++}return s.attributesNum!==B||s.index!==A}function g(P,N,E,A){let T={},L=N.attributes,B=0,K=E.getAttributes();for(let q in K)if(K[q].location>=0){let ee=L[q];ee===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor));let ne={};ne.attribute=ee,ee&&ee.data&&(ne.data=ee.data),T[q]=ne,B++}s.attributes=T,s.attributesNum=B,s.index=A}function x(){let P=s.newAttributes;for(let N=0,E=P.length;N<E;N++)P[N]=0}function m(P){p(P,0)}function p(P,N){let E=s.newAttributes,A=s.enabledAttributes,T=s.attributeDivisors;E[P]=1,A[P]===0&&(n.enableVertexAttribArray(P),A[P]=1),T[P]!==N&&(n.vertexAttribDivisor(P,N),T[P]=N)}function v(){let P=s.newAttributes,N=s.enabledAttributes;for(let E=0,A=N.length;E<A;E++)N[E]!==P[E]&&(n.disableVertexAttribArray(E),N[E]=0)}function S(P,N,E,A,T,L,B){B===!0?n.vertexAttribIPointer(P,N,E,T,L):n.vertexAttribPointer(P,N,E,A,T,L)}function w(P,N,E,A){x();let T=A.attributes,L=E.getAttributes(),B=N.defaultAttributeValues;for(let K in L){let q=L[K];if(q.location>=0){let J=T[K];if(J===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){let ee=J.normalized,ne=J.itemSize,ue=e.get(J);if(ue===void 0)continue;let G=ue.buffer,H=ue.type,F=ue.bytesPerElement,Z=H===n.INT||H===n.UNSIGNED_INT||J.gpuType===Gc;if(J.isInterleavedBufferAttribute){let te=J.data,he=te.stride,ae=J.offset;if(te.isInstancedInterleavedBuffer){for(let xe=0;xe<q.locationSize;xe++)p(q.location+xe,te.meshPerAttribute);P.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let xe=0;xe<q.locationSize;xe++)m(q.location+xe);n.bindBuffer(n.ARRAY_BUFFER,G);for(let xe=0;xe<q.locationSize;xe++)S(q.location+xe,ne/q.locationSize,H,ee,he*F,(ae+ne/q.locationSize*xe)*F,Z)}else{if(J.isInstancedBufferAttribute){for(let te=0;te<q.locationSize;te++)p(q.location+te,J.meshPerAttribute);P.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let te=0;te<q.locationSize;te++)m(q.location+te);n.bindBuffer(n.ARRAY_BUFFER,G);for(let te=0;te<q.locationSize;te++)S(q.location+te,ne/q.locationSize,H,ee,ne*F,ne/q.locationSize*te*F,Z)}}else if(B!==void 0){let ee=B[K];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(q.location,ee);break;case 3:n.vertexAttrib3fv(q.location,ee);break;case 4:n.vertexAttrib4fv(q.location,ee);break;default:n.vertexAttrib1fv(q.location,ee)}}}}v()}function I(){b();for(let P in i){let N=i[P];for(let E in N){let A=N[E];for(let T in A){let L=A[T];for(let B in L)h(L[B].object),delete L[B];delete A[T]}}delete i[P]}}function C(P){if(i[P.id]===void 0)return;let N=i[P.id];for(let E in N){let A=N[E];for(let T in A){let L=A[T];for(let B in L)h(L[B].object),delete L[B];delete A[T]}}delete i[P.id]}function D(P){for(let N in i){let E=i[N];for(let A in E){let T=E[A];if(T[P.id]===void 0)continue;let L=T[P.id];for(let B in L)h(L[B].object),delete L[B];delete T[P.id]}}}function y(P){for(let N in i){let E=i[N],A=P.isInstancedMesh===!0?P.id:0,T=E[A];if(T!==void 0){for(let L in T){let B=T[L];for(let K in B)h(B[K].object),delete B[K];delete T[L]}delete E[A],Object.keys(E).length===0&&delete i[N]}}}function b(){V(),o=!0,s!==r&&(s=r,l(s.object))}function V(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:b,resetDefaultState:V,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfObject:y,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function wv(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,d){d!==0&&(n.drawArraysInstanced(i,l,h,d),t.update(h,i,d))}function a(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,i,1)}function c(l,h,d,u){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ev(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(D){return!(D!==Ln&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let y=D===oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==an&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Xn&&!y)}function c(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ue("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:w,maxSamples:I,samples:C}}function Av(n){let e=this,t=null,i=0,r=!1,s=!1,o=new jn,a=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||r;return r=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let v=s?0:i,S=v*4,w=p.clippingState||null;c.value=w,w=h(g,u,S,f);for(let I=0;I!==S;++I)w[I]=t[I];p.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,w=f;S!==x;++S,w+=4)o.copy(d[S]).applyMatrix4(v,a),o.normal.toArray(m,w),m[w+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var hr=4,zm=[.125,.215,.35,.446,.526,.582],Xr=20,Tv=256,Qo=new Ps,Vm=new Fe,Kh=null,$h=0,Jh=0,jh=!1,Cv=new W,Pl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Cv}=s;Kh=this._renderer.getRenderTarget(),$h=this._renderer.getActiveCubeFace(),Jh=this._renderer.getActiveMipmapLevel(),jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Kh,$h,Jh),this._renderer.xr.enabled=jh,e.scissorTest=!1,Fs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cr||e.mapping===zr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kh=this._renderer.getRenderTarget(),$h=this._renderer.getActiveCubeFace(),Jh=this._renderer.getActiveMipmapLevel(),jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:oi,format:Ln,colorSpace:Fr,depthBuffer:!1},r=Hm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hm(e,t,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Rv(s)),this._blurMaterial=Pv(s,e,t),this._ggxMaterial=Iv(s,e,t)}return r}_compileMaterial(e){let t=new At(new St,e);this._renderer.compile(t,Qo)}_sceneToCubeUV(e,t,i,r,s){let c=new Yt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Vm),d.toneMapping=Gn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new At(new ii,new Pn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,p=!1,v=e.background;v?v.isColor&&(m.color.copy(v),e.background=null,p=!0):(m.color.copy(Vm),p=!0);for(let S=0;S<6;S++){let w=S%3;w===0?(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[S],s.y,s.z)):w===1?(c.up.set(0,0,l[S]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[S],s.z)):(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[S]));let I=this._cubeSize;Fs(r,w*I,S>2?I:0,I,I),d.setRenderTarget(r),p&&d.render(x,c),d.render(e,c)}d.toneMapping=f,d.autoClear=u,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===cr||e.mapping===zr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Fs(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Qo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){let r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,l=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-h*h),u=0+l*1.25,f=d*u,{_lodMax:g}=this,x=this._sizeLods[i],m=3*x*(i>g-hr?i-g+hr:0),p=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,Fs(s,m,p,3*x,2*x),r.setRenderTarget(s),r.render(a,Qo),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=g-i,Fs(e,m,p,3*x,2*x),r.setRenderTarget(e),r.render(a,Qo)}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Ne("blur direction must be either latitudinal or longitudinal!");let h=3,d=this._lodMeshes[r];d.material=l;let u=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Xr-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Xr;m>Xr&&Ue(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xr}`);let p=[],v=0;for(let D=0;D<Xr;++D){let y=D/x,b=Math.exp(-y*y/2);p.push(b),D===0?v+=b:D<m&&(v+=2*b)}for(let D=0;D<p.length;D++)p[D]=p[D]/v;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-i;let w=this._sizeLods[r],I=3*w*(r>S-hr?r-S+hr:0),C=4*(this._cubeSize-w);Fs(t,I,C,3*w,2*w),c.setRenderTarget(t),c.render(d,Qo)}};function Rv(n){let e=[],t=[],i=[],r=n,s=n-hr+1+zm.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>n-hr?c=zm[o-n+hr-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),S=new Float32Array(m*g*f),w=new Float32Array(p*g*f);for(let C=0;C<f;C++){let D=C%3*2/3-1,y=C>2?0:-1,b=[D,y,0,D+2/3,y,0,D+2/3,y+1,0,D,y,0,D+2/3,y+1,0,D,y+1,0];v.set(b,x*g*C),S.set(u,m*g*C);let V=[C,C,C,C,C,C];w.set(V,p*g*C)}let I=new St;I.setAttribute("position",new Qt(v,x)),I.setAttribute("uv",new Qt(S,m)),I.setAttribute("faceIndex",new Qt(w,p)),i.push(new At(I,null)),r>hr&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function Hm(n,e,t){let i=new vn(n,e,t);return i.texture.mapping=Xo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fs(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Iv(n,e,t){return new vt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Tv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Nl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Pv(n,e,t){let i=new Float32Array(Xr),r=new W(0,1,0);return new vt({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Gm(){return new vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Wm(){return new vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Nl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var Ll=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Lo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ii(5,5,5),s=new vt({name:"CubemapFromEquirect",uniforms:Hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:si});s.uniforms.tEquirect.value=t;let o=new At(r,s),a=t.minFilter;return t.minFilter===lr&&(t.minFilter=kt),new Oc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}};function Lv(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,f=!1){return u==null?null:f?o(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===zc||f===Vc)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new Ll(g.height);return x.fromEquirectangularTexture(n,u),e.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let f=u.mapping,g=f===zc||f===Vc,x=f===cr||f===zr;if(g||x){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Pl(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return g&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new Pl(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===zc?u.mapping=cr:f===Vc&&(u.mapping=zr),u}function c(u){let f=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function Dv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Eo("WebGLRenderer: "+i+" extension not supported."),r}}}function Nv(n,e,t,i){let r={},s=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete r[u.id];let f=s.get(u);f&&(e.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let f in u)e.update(u[f],n.ARRAY_BUFFER)}function l(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(g===void 0)return;if(f!==null){let v=f.array;x=f.version;for(let S=0,w=v.length;S<w;S+=3){let I=v[S+0],C=v[S+1],D=v[S+2];u.push(I,C,C,D,D,I)}}else{let v=g.array;x=g.version;for(let S=0,w=v.length/3-1;S<w;S+=3){let I=S+0,C=S+1,D=S+2;u.push(I,C,C,D,D,I)}}let m=new(g.count>=65535?Po:Io)(u,1);m.version=x;let p=s.get(d);p&&e.remove(p),s.set(d,m)}function h(d){let u=s.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Uv(n,e,t){let i;function r(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,f){n.drawElements(i,f,s,u*o),t.update(f,i,1)}function l(u,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,u*o,g),t.update(f,i,g))}function h(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function d(u,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,u,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Bv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Ne("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Fv(n,e,t){let i=new WeakMap,r=new yt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let b=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let w=a.attributes.position.count*S,I=1;w>e.maxTextureSize&&(I=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let C=new Float32Array(w*I*4*d),D=new Ao(C,w,I,d);D.type=Xn,D.needsUpdate=!0;let y=S*4;for(let V=0;V<d;V++){let P=m[V],N=p[V],E=v[V],A=w*I*4*V;for(let T=0;T<P.count;T++){let L=T*y;f===!0&&(r.fromBufferAttribute(P,T),C[A+L+0]=r.x,C[A+L+1]=r.y,C[A+L+2]=r.z,C[A+L+3]=0),g===!0&&(r.fromBufferAttribute(N,T),C[A+L+4]=r.x,C[A+L+5]=r.y,C[A+L+6]=r.z,C[A+L+7]=0),x===!0&&(r.fromBufferAttribute(E,T),C[A+L+8]=r.x,C[A+L+9]=r.y,C[A+L+10]=r.z,C[A+L+11]=E.itemSize===4?r.w:1)}}u={count:d,texture:D,size:new qe(w,I)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function Ov(n,e,t,i,r){let s=new WeakMap;function o(l){let h=r.render.frame,d=l.geometry,u=e.get(l,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var kv={[Th]:"LINEAR_TONE_MAPPING",[Ch]:"REINHARD_TONE_MAPPING",[Rh]:"CINEON_TONE_MAPPING",[Ih]:"ACES_FILMIC_TONE_MAPPING",[Lh]:"AGX_TONE_MAPPING",[Dh]:"NEUTRAL_TONE_MAPPING",[Ph]:"CUSTOM_TONE_MAPPING"};function zv(n,e,t,i,r){let s=new vn(e,t,{type:n,depthBuffer:i,stencilBuffer:r}),o=new vn(e,t,{type:oi,depthBuffer:!1,stencilBuffer:!1}),a=new St;a.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let c=new Ec({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new At(a,c),h=new Ps(-1,1,1,-1,0,1),d=null,u=null,f=!1,g,x=null,m=[],p=!1;this.setSize=function(v,S){s.setSize(v,S),o.setSize(v,S);for(let w=0;w<m.length;w++){let I=m[w];I.setSize&&I.setSize(v,S)}},this.setEffects=function(v){m=v,p=m.length>0&&m[0].isRenderPass===!0;let S=s.width,w=s.height;for(let I=0;I<m.length;I++){let C=m[I];C.setSize&&C.setSize(S,w)}},this.begin=function(v,S){if(f||v.toneMapping===Gn&&m.length===0)return!1;if(x=S,S!==null){let w=S.width,I=S.height;(s.width!==w||s.height!==I)&&this.setSize(w,I)}return p===!1&&v.setRenderTarget(s),g=v.toneMapping,v.toneMapping=Gn,!0},this.hasRenderPass=function(){return p},this.end=function(v,S){v.toneMapping=g,f=!0;let w=s,I=o;for(let C=0;C<m.length;C++){let D=m[C];if(D.enabled!==!1&&(D.render(v,I,w,S),D.needsSwap!==!1)){let y=w;w=I,I=y}}if(d!==v.outputColorSpace||u!==v.toneMapping){d=v.outputColorSpace,u=v.toneMapping,c.defines={},$e.getTransfer(d)===st&&(c.defines.SRGB_TRANSFER="");let C=kv[u];C&&(c.defines[C]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=w.texture,v.setRenderTarget(x),v.render(l,h),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),o.dispose(),a.dispose(),c.dispose()}}var l0=new en,tf=new rr(1,1),u0=new Ao,h0=new bc,f0=new Lo,Xm=[],qm=[],Ym=new Float32Array(16),Zm=new Float32Array(9),Km=new Float32Array(4);function ks(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Xm[r];if(s===void 0&&(s=new Float32Array(r),Xm[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function It(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Pt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ul(n,e){let t=qm[e];t===void 0&&(t=new Int32Array(e),qm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Vv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2fv(this.addr,e),Pt(t,e)}}function Gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;n.uniform3fv(this.addr,e),Pt(t,e)}}function Wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4fv(this.addr,e),Pt(t,e)}}function Xv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,i))return;Km.set(i),n.uniformMatrix2fv(this.addr,!1,Km),Pt(t,i)}}function qv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,i))return;Zm.set(i),n.uniformMatrix3fv(this.addr,!1,Zm),Pt(t,i)}}function Yv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,i))return;Ym.set(i),n.uniformMatrix4fv(this.addr,!1,Ym),Pt(t,i)}}function Zv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2iv(this.addr,e),Pt(t,e)}}function $v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3iv(this.addr,e),Pt(t,e)}}function Jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4iv(this.addr,e),Pt(t,e)}}function jv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2uiv(this.addr,e),Pt(t,e)}}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3uiv(this.addr,e),Pt(t,e)}}function t_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4uiv(this.addr,e),Pt(t,e)}}function n_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(tf.compareFunction=t.isReversedDepthBuffer()?Cl:Tl,s=tf):s=l0,t.setTexture2D(e||s,r)}function i_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||h0,r)}function r_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||f0,r)}function s_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||u0,r)}function o_(n){switch(n){case 5126:return Vv;case 35664:return Hv;case 35665:return Gv;case 35666:return Wv;case 35674:return Xv;case 35675:return qv;case 35676:return Yv;case 5124:case 35670:return Zv;case 35667:case 35671:return Kv;case 35668:case 35672:return $v;case 35669:case 35673:return Jv;case 5125:return jv;case 36294:return Qv;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return s_}}function a_(n,e){n.uniform1fv(this.addr,e)}function c_(n,e){let t=ks(e,this.size,2);n.uniform2fv(this.addr,t)}function l_(n,e){let t=ks(e,this.size,3);n.uniform3fv(this.addr,t)}function u_(n,e){let t=ks(e,this.size,4);n.uniform4fv(this.addr,t)}function h_(n,e){let t=ks(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function f_(n,e){let t=ks(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function d_(n,e){let t=ks(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function p_(n,e){n.uniform1iv(this.addr,e)}function m_(n,e){n.uniform2iv(this.addr,e)}function g_(n,e){n.uniform3iv(this.addr,e)}function x_(n,e){n.uniform4iv(this.addr,e)}function y_(n,e){n.uniform1uiv(this.addr,e)}function v_(n,e){n.uniform2uiv(this.addr,e)}function __(n,e){n.uniform3uiv(this.addr,e)}function b_(n,e){n.uniform4uiv(this.addr,e)}function S_(n,e,t){let i=this.cache,r=e.length,s=Ul(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Pt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=tf:o=l0;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function M_(n,e,t){let i=this.cache,r=e.length,s=Ul(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Pt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||h0,s[o])}function w_(n,e,t){let i=this.cache,r=e.length,s=Ul(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Pt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||f0,s[o])}function E_(n,e,t){let i=this.cache,r=e.length,s=Ul(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Pt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||u0,s[o])}function A_(n){switch(n){case 5126:return a_;case 35664:return c_;case 35665:return l_;case 35666:return u_;case 35674:return h_;case 35675:return f_;case 35676:return d_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return x_;case 5125:return y_;case 36294:return v_;case 36295:return __;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return E_}}var nf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=o_(t.type)}},rf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=A_(t.type)}},sf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Qh=/(\w+)(\])?(\[|\.)?/g;function $m(n,e){n.seq.push(e),n.map[e.id]=e}function T_(n,e,t){let i=n.name,r=i.length;for(Qh.lastIndex=0;;){let s=Qh.exec(i),o=Qh.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){$m(t,l===void 0?new nf(a,n,e):new rf(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new sf(a),$m(t,d)),t=d}}}var Os=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);T_(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Jm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var C_=37297,R_=0;function I_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var jm=new ze;function P_(n){$e._getMatrix(jm,$e.workingColorSpace,n);let e=`mat3( ${jm.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(n)){case Mo:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Qm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+I_(n.getShaderSource(e),a)}else return s}function L_(n,e){let t=P_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var D_={[Th]:"Linear",[Ch]:"Reinhard",[Rh]:"Cineon",[Ih]:"ACESFilmic",[Lh]:"AgX",[Dh]:"Neutral",[Ph]:"Custom"};function N_(n,e){let t=D_[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Il=new W;function U_(){$e.getLuminanceCoefficients(Il);let n=Il.x.toFixed(4),e=Il.y.toFixed(4),t=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function F_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function O_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ta(n){return n!==""}function e0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function t0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var k_=/^[ \t]*#include +<([\w\d./]+)>/gm;function of(n){return n.replace(k_,V_)}var z_=new Map;function V_(n,e){let t=Ve[e];if(t===void 0){let i=z_.get(e);if(i!==void 0)t=Ve[i],Ue('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return of(t)}var H_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n0(n){return n.replace(H_,G_)}function G_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function i0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var W_={[Go]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function X_(n){return W_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var q_={[cr]:"ENVMAP_TYPE_CUBE",[zr]:"ENVMAP_TYPE_CUBE",[Xo]:"ENVMAP_TYPE_CUBE_UV"};function Y_(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":q_[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Z_={[zr]:"ENVMAP_MODE_REFRACTION"};function K_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Z_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $_={[Wo]:"ENVMAP_BLENDING_MULTIPLY",[Sm]:"ENVMAP_BLENDING_MIX",[Mm]:"ENVMAP_BLENDING_ADD"};function J_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":$_[n.combine]||"ENVMAP_BLENDING_NONE"}function j_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Q_(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=X_(t),l=Y_(t),h=K_(t),d=J_(t),u=j_(t),f=B_(t),g=F_(s),x=r.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ta).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ta).join(`
`),p.length>0&&(p+=`
`)):(m=[i0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),p=[i0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Gn?N_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,L_("linearToOutputTexel",t.outputColorSpace),U_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),o=of(o),o=e0(o,t),o=t0(o,t),a=of(a),a=e0(a,t),a=t0(a,t),o=n0(o),a=n0(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=v+m+o,w=v+p+a,I=Jm(r,r.VERTEX_SHADER,S),C=Jm(r,r.FRAGMENT_SHADER,w);r.attachShader(x,I),r.attachShader(x,C),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function D(P){if(n.debug.checkShaderErrors){let N=r.getProgramInfoLog(x)||"",E=r.getShaderInfoLog(I)||"",A=r.getShaderInfoLog(C)||"",T=N.trim(),L=E.trim(),B=A.trim(),K=!0,q=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,I,C);else{let J=Qm(r,I,"vertex"),ee=Qm(r,C,"fragment");Ne("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+T+`
`+J+`
`+ee)}else T!==""?Ue("WebGLProgram: Program Info Log:",T):(L===""||B==="")&&(q=!1);q&&(P.diagnostics={runnable:K,programLog:T,vertexShader:{log:L,prefix:m},fragmentShader:{log:B,prefix:p}})}r.deleteShader(I),r.deleteShader(C),y=new Os(r,x),b=O_(r,x)}let y;this.getUniforms=function(){return y===void 0&&D(this),y};let b;this.getAttributes=function(){return b===void 0&&D(this),b};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=r.getProgramParameter(x,C_)),V},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=R_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=C,this}var eb=0,af=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new cf(e),t.set(e,i)),i}},cf=class{constructor(e){this.id=eb++,this.code=e,this.usedTimes=0}};function tb(n,e,t,i,r,s){let o=new To,a=new af,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function x(y,b,V,P,N){let E=P.fog,A=N.geometry,T=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,L=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,B=e.get(y.envMap||T,L),K=B&&B.mapping===Xo?B.image.height:null,q=f[y.type];y.precision!==null&&(u=i.getMaxPrecision(y.precision),u!==y.precision&&Ue("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let J=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,ee=J!==void 0?J.length:0,ne=0;A.morphAttributes.position!==void 0&&(ne=1),A.morphAttributes.normal!==void 0&&(ne=2),A.morphAttributes.color!==void 0&&(ne=3);let ue,G,H,F;if(q){let ot=ci[q];ue=ot.vertexShader,G=ot.fragmentShader}else ue=y.vertexShader,G=y.fragmentShader,a.update(y),H=a.getVertexShaderID(y),F=a.getFragmentShaderID(y);let Z=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),he=N.isInstancedMesh===!0,ae=N.isBatchedMesh===!0,xe=!!y.map,Ze=!!y.matcap,Be=!!B,Ke=!!y.aoMap,et=!!y.lightMap,Ce=!!y.bumpMap,We=!!y.normalMap,U=!!y.displacementMap,ht=!!y.emissiveMap,tt=!!y.metalnessMap,rt=!!y.roughnessMap,be=y.anisotropy>0,R=y.clearcoat>0,_=y.dispersion>0,k=y.iridescence>0,ie=y.sheen>0,re=y.transmission>0,Q=be&&!!y.anisotropyMap,Se=R&&!!y.clearcoatMap,fe=R&&!!y.clearcoatNormalMap,Le=R&&!!y.clearcoatRoughnessMap,De=k&&!!y.iridescenceMap,se=k&&!!y.iridescenceThicknessMap,ce=ie&&!!y.sheenColorMap,Me=ie&&!!y.sheenRoughnessMap,Ee=!!y.specularMap,ye=!!y.specularColorMap,He=!!y.specularIntensityMap,O=re&&!!y.transmissionMap,de=re&&!!y.thicknessMap,le=!!y.gradientMap,_e=!!y.alphaMap,oe=y.alphaTest>0,j=!!y.alphaHash,we=!!y.extensions,Oe=Gn;y.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Oe=n.toneMapping);let pt={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:ue,fragmentShader:G,defines:y.defines,customVertexShaderID:H,customFragmentShaderID:F,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:ae,batchingColor:ae&&N._colorsTexture!==null,instancing:he,instancingColor:he&&N.instanceColor!==null,instancingMorph:he&&N.morphTexture!==null,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Fr,alphaToCoverage:!!y.alphaToCoverage,map:xe,matcap:Ze,envMap:Be,envMapMode:Be&&B.mapping,envMapCubeUVHeight:K,aoMap:Ke,lightMap:et,bumpMap:Ce,normalMap:We,displacementMap:U,emissiveMap:ht,normalMapObjectSpace:We&&y.normalMapType===Am,normalMapTangentSpace:We&&y.normalMapType===Jo,metalnessMap:tt,roughnessMap:rt,anisotropy:be,anisotropyMap:Q,clearcoat:R,clearcoatMap:Se,clearcoatNormalMap:fe,clearcoatRoughnessMap:Le,dispersion:_,iridescence:k,iridescenceMap:De,iridescenceThicknessMap:se,sheen:ie,sheenColorMap:ce,sheenRoughnessMap:Me,specularMap:Ee,specularColorMap:ye,specularIntensityMap:He,transmission:re,transmissionMap:O,thicknessMap:de,gradientMap:le,opaque:y.transparent===!1&&y.blending===Ur&&y.alphaToCoverage===!1,alphaMap:_e,alphaTest:oe,alphaHash:j,combine:y.combine,mapUv:xe&&g(y.map.channel),aoMapUv:Ke&&g(y.aoMap.channel),lightMapUv:et&&g(y.lightMap.channel),bumpMapUv:Ce&&g(y.bumpMap.channel),normalMapUv:We&&g(y.normalMap.channel),displacementMapUv:U&&g(y.displacementMap.channel),emissiveMapUv:ht&&g(y.emissiveMap.channel),metalnessMapUv:tt&&g(y.metalnessMap.channel),roughnessMapUv:rt&&g(y.roughnessMap.channel),anisotropyMapUv:Q&&g(y.anisotropyMap.channel),clearcoatMapUv:Se&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:fe&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:se&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Me&&g(y.sheenRoughnessMap.channel),specularMapUv:Ee&&g(y.specularMap.channel),specularColorMapUv:ye&&g(y.specularColorMap.channel),specularIntensityMapUv:He&&g(y.specularIntensityMap.channel),transmissionMapUv:O&&g(y.transmissionMap.channel),thicknessMapUv:de&&g(y.thicknessMap.channel),alphaMapUv:_e&&g(y.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(We||be),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!A.attributes.uv&&(xe||_e),fog:!!E,useFog:y.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||A.attributes.normal===void 0&&We===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:N.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ne,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&V.length>0,shadowMapType:n.shadowMap.type,toneMapping:Oe,decodeVideoTexture:xe&&y.map.isVideoTexture===!0&&$e.getTransfer(y.map.colorSpace)===st,decodeVideoTextureEmissive:ht&&y.emissiveMap.isVideoTexture===!0&&$e.getTransfer(y.emissiveMap.colorSpace)===st,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===nn,flipSided:y.side===tn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:we&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&y.extensions.multiDraw===!0||ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt}function m(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let V in y.defines)b.push(V),b.push(y.defines[V]);return y.isRawShaderMaterial===!1&&(p(b,y),v(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function p(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function v(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),y.push(o.mask)}function S(y){let b=f[y.type],V;if(b){let P=ci[b];V=Om.clone(P.uniforms)}else V=y.uniforms;return V}function w(y,b){let V=h.get(b);return V!==void 0?++V.usedTimes:(V=new Q_(n,b,y,r),l.push(V),h.set(b,V)),V}function I(y){if(--y.usedTimes===0){let b=l.indexOf(y);l[b]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function C(y){a.remove(y)}function D(){a.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:S,acquireProgram:w,releaseProgram:I,releaseShaderCache:C,programs:l,dispose:D}}function nb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function ib(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function r0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function s0(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,x,m,p){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:p},n[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=g,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=p),e++,v}function c(u,f,g,x,m,p){let v=a(u,f,g,x,m,p);g.transmission>0?i.push(v):g.transparent===!0?r.push(v):t.push(v)}function l(u,f,g,x,m,p){let v=a(u,f,g,x,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?r.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||ib),i.length>1&&i.sort(f||r0),r.length>1&&r.sort(f||r0)}function d(){for(let u=e,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:d,sort:h}}function rb(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new s0,n.set(i,[o])):r>=s.length?(o=new s0,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function sb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Fe};break;case"SpotLight":t={position:new W,direction:new W,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function ob(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ab=0;function cb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function lb(n){let e=new sb,t=ob(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new W);let r=new W,s=new bt,o=new bt;function a(l){let h=0,d=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,S=0,w=0,I=0,C=0,D=0;l.sort(cb);for(let b=0,V=l.length;b<V;b++){let P=l[b],N=P.color,E=P.intensity,A=P.distance,T=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Vr?T=P.shadow.map.texture:T=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=N.r*E,d+=N.g*E,u+=N.b*E;else if(P.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(P.sh.coefficients[L],E);D++}else if(P.isDirectionalLight){let L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,K=t.get(P);K.shadowIntensity=B.intensity,K.shadowBias=B.bias,K.shadowNormalBias=B.normalBias,K.shadowRadius=B.radius,K.shadowMapSize=B.mapSize,i.directionalShadow[f]=K,i.directionalShadowMap[f]=T,i.directionalShadowMatrix[f]=P.shadow.matrix,v++}i.directional[f]=L,f++}else if(P.isSpotLight){let L=e.get(P);L.position.setFromMatrixPosition(P.matrixWorld),L.color.copy(N).multiplyScalar(E),L.distance=A,L.coneCos=Math.cos(P.angle),L.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),L.decay=P.decay,i.spot[x]=L;let B=P.shadow;if(P.map&&(i.spotLightMap[I]=P.map,I++,B.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[x]=B.matrix,P.castShadow){let K=t.get(P);K.shadowIntensity=B.intensity,K.shadowBias=B.bias,K.shadowNormalBias=B.normalBias,K.shadowRadius=B.radius,K.shadowMapSize=B.mapSize,i.spotShadow[x]=K,i.spotShadowMap[x]=T,w++}x++}else if(P.isRectAreaLight){let L=e.get(P);L.color.copy(N).multiplyScalar(E),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=L,m++}else if(P.isPointLight){let L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),L.distance=P.distance,L.decay=P.decay,P.castShadow){let B=P.shadow,K=t.get(P);K.shadowIntensity=B.intensity,K.shadowBias=B.bias,K.shadowNormalBias=B.normalBias,K.shadowRadius=B.radius,K.shadowMapSize=B.mapSize,K.shadowCameraNear=B.camera.near,K.shadowCameraFar=B.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=T,i.pointShadowMatrix[g]=P.shadow.matrix,S++}i.point[g]=L,g++}else if(P.isHemisphereLight){let L=e.get(P);L.skyColor.copy(P.color).multiplyScalar(E),L.groundColor.copy(P.groundColor).multiplyScalar(E),i.hemi[p]=L,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let y=i.hash;(y.directionalLength!==f||y.pointLength!==g||y.spotLength!==x||y.rectAreaLength!==m||y.hemiLength!==p||y.numDirectionalShadows!==v||y.numPointShadows!==S||y.numSpotShadows!==w||y.numSpotMaps!==I||y.numLightProbes!==D)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=w+I-C,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=D,y.directionalLength=f,y.pointLength=g,y.spotLength=x,y.rectAreaLength=m,y.hemiLength=p,y.numDirectionalShadows=v,y.numPointShadows=S,y.numSpotShadows=w,y.numSpotMaps=I,y.numLightProbes=D,i.version=ab++)}function c(l,h){let d=0,u=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let S=l[p];if(S.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),d++}else if(S.isSpotLight){let w=i.spot[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let w=i.rectArea[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let w=i.point[u];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){let w=i.hemi[x];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function o0(n){let e=new lb(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function ub(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new o0(n),e.set(r,[a])):s>=o.length?(a=new o0(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,db=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],pb=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],a0=new bt,ea=new W,ef=new W;function mb(n,e,t){let i=new Is,r=new qe,s=new qe,o=new yt,a=new Ac,c=new Tc,l={},h=t.maxTextureSize,d={[Ii]:tn,[tn]:Ii,[nn]:nn},u=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:hb,fragmentShader:fb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new St;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new At(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Go;let p=this.type;this.render=function(C,D,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===im&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Go);let b=n.getRenderTarget(),V=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(si),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let E=p!==this.type;E&&D.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(T=>T.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,T=C.length;A<T;A++){let L=C[A],B=L.shadow;if(B===void 0){Ue("WebGLShadowMap:",L,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let K=B.getFrameExtents();r.multiply(K),s.copy(B.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/K.x),r.x=s.x*K.x,B.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/K.y),r.y=s.y*K.y,B.mapSize.y=s.y));let q=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||E===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ds){if(L.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new vn(r.x,r.y,{format:Vr,type:oi,minFilter:kt,magFilter:kt,generateMipmaps:!1}),B.map.texture.name=L.name+".shadowMap",B.map.depthTexture=new rr(r.x,r.y,Xn),B.map.depthTexture.name=L.name+".shadowMapDepth",B.map.depthTexture.format=ei,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Bt,B.map.depthTexture.magFilter=Bt}else L.isPointLight?(B.map=new Ll(r.x),B.map.depthTexture=new wc(r.x,Wn)):(B.map=new vn(r.x,r.y),B.map.depthTexture=new rr(r.x,r.y,Wn)),B.map.depthTexture.name=L.name+".shadowMap",B.map.depthTexture.format=ei,this.type===Go?(B.map.depthTexture.compareFunction=q?Cl:Tl,B.map.depthTexture.minFilter=kt,B.map.depthTexture.magFilter=kt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Bt,B.map.depthTexture.magFilter=Bt);B.camera.updateProjectionMatrix()}let J=B.map.isWebGLCubeRenderTarget?6:1;for(let ee=0;ee<J;ee++){if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,ee),n.clear();else{ee===0&&(n.setRenderTarget(B.map),n.clear());let ne=B.getViewport(ee);o.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),N.viewport(o)}if(L.isPointLight){let ne=B.camera,ue=B.matrix,G=L.distance||ne.far;G!==ne.far&&(ne.far=G,ne.updateProjectionMatrix()),ea.setFromMatrixPosition(L.matrixWorld),ne.position.copy(ea),ef.copy(ne.position),ef.add(db[ee]),ne.up.copy(pb[ee]),ne.lookAt(ef),ne.updateMatrixWorld(),ue.makeTranslation(-ea.x,-ea.y,-ea.z),a0.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),B._frustum.setFromProjectionMatrix(a0,ne.coordinateSystem,ne.reversedDepth)}else B.updateMatrices(L);i=B.getFrustum(),w(D,y,B.camera,L,this.type)}B.isPointLightShadow!==!0&&this.type===Ds&&v(B,y),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,V,P)};function v(C,D){let y=e.update(x);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new vn(r.x,r.y,{format:Vr,type:oi})),u.uniforms.shadow_pass.value=C.map.depthTexture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(D,null,y,u,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(D,null,y,f,x,null)}function S(C,D,y,b){let V=null,P=y.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)V=P;else if(V=y.isPointLight===!0?c:a,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let N=V.uuid,E=D.uuid,A=l[N];A===void 0&&(A={},l[N]=A);let T=A[E];T===void 0&&(T=V.clone(),A[E]=T,D.addEventListener("dispose",I)),V=T}if(V.visible=D.visible,V.wireframe=D.wireframe,b===Ds?V.side=D.shadowSide!==null?D.shadowSide:D.side:V.side=D.shadowSide!==null?D.shadowSide:d[D.side],V.alphaMap=D.alphaMap,V.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,V.map=D.map,V.clipShadows=D.clipShadows,V.clippingPlanes=D.clippingPlanes,V.clipIntersection=D.clipIntersection,V.displacementMap=D.displacementMap,V.displacementScale=D.displacementScale,V.displacementBias=D.displacementBias,V.wireframeLinewidth=D.wireframeLinewidth,V.linewidth=D.linewidth,y.isPointLight===!0&&V.isMeshDistanceMaterial===!0){let N=n.properties.get(V);N.light=y}return V}function w(C,D,y,b,V){if(C.visible===!1)return;if(C.layers.test(D.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&V===Ds)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,C.matrixWorld);let E=e.update(C),A=C.material;if(Array.isArray(A)){let T=E.groups;for(let L=0,B=T.length;L<B;L++){let K=T[L],q=A[K.materialIndex];if(q&&q.visible){let J=S(C,q,b,V);C.onBeforeShadow(n,C,D,y,E,J,K),n.renderBufferDirect(y,null,E,J,C,K),C.onAfterShadow(n,C,D,y,E,J,K)}}}else if(A.visible){let T=S(C,A,b,V);C.onBeforeShadow(n,C,D,y,E,T,null),n.renderBufferDirect(y,null,E,T,C,null),C.onAfterShadow(n,C,D,y,E,T,null)}}let N=C.children;for(let E=0,A=N.length;E<A;E++)w(N[E],D,y,b,V)}function I(C){C.target.removeEventListener("dispose",I);for(let y in l){let b=l[y],V=C.target.uuid;V in b&&(b[V].dispose(),delete b[V])}}}function gb(n,e){function t(){let O=!1,de=new yt,le=null,_e=new yt(0,0,0,0);return{setMask:function(oe){le!==oe&&!O&&(n.colorMask(oe,oe,oe,oe),le=oe)},setLocked:function(oe){O=oe},setClear:function(oe,j,we,Oe,pt){pt===!0&&(oe*=Oe,j*=Oe,we*=Oe),de.set(oe,j,we,Oe),_e.equals(de)===!1&&(n.clearColor(oe,j,we,Oe),_e.copy(de))},reset:function(){O=!1,le=null,_e.set(-1,0,0,0)}}}function i(){let O=!1,de=!1,le=null,_e=null,oe=null;return{setReversed:function(j){if(de!==j){let we=e.get("EXT_clip_control");j?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),de=j;let Oe=oe;oe=null,this.setClear(Oe)}},getReversed:function(){return de},setTest:function(j){j?Z(n.DEPTH_TEST):te(n.DEPTH_TEST)},setMask:function(j){le!==j&&!O&&(n.depthMask(j),le=j)},setFunc:function(j){if(de&&(j=Bm[j]),_e!==j){switch(j){case lc:n.depthFunc(n.NEVER);break;case uc:n.depthFunc(n.ALWAYS);break;case hc:n.depthFunc(n.LESS);break;case Br:n.depthFunc(n.LEQUAL);break;case fc:n.depthFunc(n.EQUAL);break;case dc:n.depthFunc(n.GEQUAL);break;case pc:n.depthFunc(n.GREATER);break;case mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=j}},setLocked:function(j){O=j},setClear:function(j){oe!==j&&(oe=j,de&&(j=1-j),n.clearDepth(j))},reset:function(){O=!1,le=null,_e=null,oe=null,de=!1}}}function r(){let O=!1,de=null,le=null,_e=null,oe=null,j=null,we=null,Oe=null,pt=null;return{setTest:function(ot){O||(ot?Z(n.STENCIL_TEST):te(n.STENCIL_TEST))},setMask:function(ot){de!==ot&&!O&&(n.stencilMask(ot),de=ot)},setFunc:function(ot,pi,mi){(le!==ot||_e!==pi||oe!==mi)&&(n.stencilFunc(ot,pi,mi),le=ot,_e=pi,oe=mi)},setOp:function(ot,pi,mi){(j!==ot||we!==pi||Oe!==mi)&&(n.stencilOp(ot,pi,mi),j=ot,we=pi,Oe=mi)},setLocked:function(ot){O=ot},setClear:function(ot){pt!==ot&&(n.clearStencil(ot),pt=ot)},reset:function(){O=!1,de=null,le=null,_e=null,oe=null,j=null,we=null,Oe=null,pt=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,S=null,w=null,I=null,C=null,D=new Fe(0,0,0),y=0,b=!1,V=null,P=null,N=null,E=null,A=null,T=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,B=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(K)[1]),L=B>=1):K.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),L=B>=2);let q=null,J={},ee=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),ue=new yt().fromArray(ee),G=new yt().fromArray(ne);function H(O,de,le,_e){let oe=new Uint8Array(4),j=n.createTexture();n.bindTexture(O,j),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let we=0;we<le;we++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(de+we,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return j}let F={};F[n.TEXTURE_2D]=H(n.TEXTURE_2D,n.TEXTURE_2D,1),F[n.TEXTURE_CUBE_MAP]=H(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[n.TEXTURE_2D_ARRAY]=H(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),F[n.TEXTURE_3D]=H(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(n.DEPTH_TEST),o.setFunc(Br),Ce(!1),We(wh),Z(n.CULL_FACE),Ke(si);function Z(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function te(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function he(O,de){return d[O]!==de?(n.bindFramebuffer(O,de),d[O]=de,O===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=de),O===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=de),!0):!1}function ae(O,de){let le=f,_e=!1;if(O){le=u.get(de),le===void 0&&(le=[],u.set(de,le));let oe=O.textures;if(le.length!==oe.length||le[0]!==n.COLOR_ATTACHMENT0){for(let j=0,we=oe.length;j<we;j++)le[j]=n.COLOR_ATTACHMENT0+j;le.length=oe.length,_e=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,_e=!0);_e&&n.drawBuffers(le)}function xe(O){return g!==O?(n.useProgram(O),g=O,!0):!1}let Ze={[nr]:n.FUNC_ADD,[sm]:n.FUNC_SUBTRACT,[om]:n.FUNC_REVERSE_SUBTRACT};Ze[am]=n.MIN,Ze[cm]=n.MAX;let Be={[lm]:n.ZERO,[um]:n.ONE,[hm]:n.SRC_COLOR,[ac]:n.SRC_ALPHA,[xm]:n.SRC_ALPHA_SATURATE,[mm]:n.DST_COLOR,[dm]:n.DST_ALPHA,[fm]:n.ONE_MINUS_SRC_COLOR,[cc]:n.ONE_MINUS_SRC_ALPHA,[gm]:n.ONE_MINUS_DST_COLOR,[pm]:n.ONE_MINUS_DST_ALPHA,[ym]:n.CONSTANT_COLOR,[vm]:n.ONE_MINUS_CONSTANT_COLOR,[_m]:n.CONSTANT_ALPHA,[bm]:n.ONE_MINUS_CONSTANT_ALPHA};function Ke(O,de,le,_e,oe,j,we,Oe,pt,ot){if(O===si){x===!0&&(te(n.BLEND),x=!1);return}if(x===!1&&(Z(n.BLEND),x=!0),O!==rm){if(O!==m||ot!==b){if((p!==nr||w!==nr)&&(n.blendEquation(n.FUNC_ADD),p=nr,w=nr),ot)switch(O){case Ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kr:n.blendFunc(n.ONE,n.ONE);break;case Eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ah:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ne("WebGLState: Invalid blending: ",O);break}else switch(O){case Ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eh:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",O);break}v=null,S=null,I=null,C=null,D.set(0,0,0),y=0,m=O,b=ot}return}oe=oe||de,j=j||le,we=we||_e,(de!==p||oe!==w)&&(n.blendEquationSeparate(Ze[de],Ze[oe]),p=de,w=oe),(le!==v||_e!==S||j!==I||we!==C)&&(n.blendFuncSeparate(Be[le],Be[_e],Be[j],Be[we]),v=le,S=_e,I=j,C=we),(Oe.equals(D)===!1||pt!==y)&&(n.blendColor(Oe.r,Oe.g,Oe.b,pt),D.copy(Oe),y=pt),m=O,b=!1}function et(O,de){O.side===nn?te(n.CULL_FACE):Z(n.CULL_FACE);let le=O.side===tn;de&&(le=!le),Ce(le),O.blending===Ur&&O.transparent===!1?Ke(si):Ke(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let _e=O.stencilWrite;a.setTest(_e),_e&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ht(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):te(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(O){V!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),V=O)}function We(O){O!==tm?(Z(n.CULL_FACE),O!==P&&(O===wh?n.cullFace(n.BACK):O===nm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):te(n.CULL_FACE),P=O}function U(O){O!==N&&(L&&n.lineWidth(O),N=O)}function ht(O,de,le){O?(Z(n.POLYGON_OFFSET_FILL),(E!==de||A!==le)&&(E=de,A=le,o.getReversed()&&(de=-de),n.polygonOffset(de,le))):te(n.POLYGON_OFFSET_FILL)}function tt(O){O?Z(n.SCISSOR_TEST):te(n.SCISSOR_TEST)}function rt(O){O===void 0&&(O=n.TEXTURE0+T-1),q!==O&&(n.activeTexture(O),q=O)}function be(O,de,le){le===void 0&&(q===null?le=n.TEXTURE0+T-1:le=q);let _e=J[le];_e===void 0&&(_e={type:void 0,texture:void 0},J[le]=_e),(_e.type!==O||_e.texture!==de)&&(q!==le&&(n.activeTexture(le),q=le),n.bindTexture(O,de||F[O]),_e.type=O,_e.texture=de)}function R(){let O=J[q];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function ie(){try{n.texSubImage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function re(){try{n.texSubImage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function Se(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function fe(){try{n.texStorage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function Le(){try{n.texStorage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function De(){try{n.texImage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function se(){try{n.texImage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function ce(O){ue.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ue.copy(O))}function Me(O){G.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),G.copy(O))}function Ee(O,de){let le=l.get(de);le===void 0&&(le=new WeakMap,l.set(de,le));let _e=le.get(O);_e===void 0&&(_e=n.getUniformBlockIndex(de,O.name),le.set(O,_e))}function ye(O,de){let _e=l.get(de).get(O);c.get(de)!==_e&&(n.uniformBlockBinding(de,_e,O.__bindingPointIndex),c.set(de,_e))}function He(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},q=null,J={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,S=null,w=null,I=null,C=null,D=new Fe(0,0,0),y=0,b=!1,V=null,P=null,N=null,E=null,A=null,ue.set(0,0,n.canvas.width,n.canvas.height),G.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Z,disable:te,bindFramebuffer:he,drawBuffers:ae,useProgram:xe,setBlending:Ke,setMaterial:et,setFlipSided:Ce,setCullFace:We,setLineWidth:U,setPolygonOffset:ht,setScissorTest:tt,activeTexture:rt,bindTexture:be,unbindTexture:R,compressedTexImage2D:_,compressedTexImage3D:k,texImage2D:De,texImage3D:se,updateUBOMapping:Ee,uniformBlockBinding:ye,texStorage2D:fe,texStorage3D:Le,texSubImage2D:ie,texSubImage3D:re,compressedTexSubImage2D:Q,compressedTexSubImage3D:Se,scissor:ce,viewport:Me,reset:He}}function xb(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,_){return f?new OffscreenCanvas(R,_):wo("canvas")}function x(R,_,k){let ie=1,re=be(R);if((re.width>k||re.height>k)&&(ie=k/Math.max(re.width,re.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Q=Math.floor(ie*re.width),Se=Math.floor(ie*re.height);d===void 0&&(d=g(Q,Se));let fe=_?g(Q,Se):d;return fe.width=Q,fe.height=Se,fe.getContext("2d").drawImage(R,0,0,Q,Se),Ue("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Q+"x"+Se+")."),fe}else return"data"in R&&Ue("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(R,_,k,ie,re=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=_;if(_===n.RED&&(k===n.FLOAT&&(Q=n.R32F),k===n.HALF_FLOAT&&(Q=n.R16F),k===n.UNSIGNED_BYTE&&(Q=n.R8)),_===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.R8UI),k===n.UNSIGNED_SHORT&&(Q=n.R16UI),k===n.UNSIGNED_INT&&(Q=n.R32UI),k===n.BYTE&&(Q=n.R8I),k===n.SHORT&&(Q=n.R16I),k===n.INT&&(Q=n.R32I)),_===n.RG&&(k===n.FLOAT&&(Q=n.RG32F),k===n.HALF_FLOAT&&(Q=n.RG16F),k===n.UNSIGNED_BYTE&&(Q=n.RG8)),_===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.RG8UI),k===n.UNSIGNED_SHORT&&(Q=n.RG16UI),k===n.UNSIGNED_INT&&(Q=n.RG32UI),k===n.BYTE&&(Q=n.RG8I),k===n.SHORT&&(Q=n.RG16I),k===n.INT&&(Q=n.RG32I)),_===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),k===n.UNSIGNED_INT&&(Q=n.RGB32UI),k===n.BYTE&&(Q=n.RGB8I),k===n.SHORT&&(Q=n.RGB16I),k===n.INT&&(Q=n.RGB32I)),_===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),k===n.UNSIGNED_INT&&(Q=n.RGBA32UI),k===n.BYTE&&(Q=n.RGBA8I),k===n.SHORT&&(Q=n.RGBA16I),k===n.INT&&(Q=n.RGBA32I)),_===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),_===n.RGBA){let Se=re?Mo:$e.getTransfer(ie);k===n.FLOAT&&(Q=n.RGBA32F),k===n.HALF_FLOAT&&(Q=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Q=Se===st?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function w(R,_){let k;return R?_===null||_===Wn||_===Us?k=n.DEPTH24_STENCIL8:_===Xn?k=n.DEPTH32F_STENCIL8:_===Ns&&(k=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Wn||_===Us?k=n.DEPTH_COMPONENT24:_===Xn?k=n.DEPTH_COMPONENT32F:_===Ns&&(k=n.DEPTH_COMPONENT16),k}function I(R,_){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Bt&&R.minFilter!==kt?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function C(R){let _=R.target;_.removeEventListener("dispose",C),y(_),_.isVideoTexture&&h.delete(_)}function D(R){let _=R.target;_.removeEventListener("dispose",D),V(_)}function y(R){let _=i.get(R);if(_.__webglInit===void 0)return;let k=R.source,ie=u.get(k);if(ie){let re=ie[_.__cacheKey];re.usedTimes--,re.usedTimes===0&&b(R),Object.keys(ie).length===0&&u.delete(k)}i.remove(R)}function b(R){let _=i.get(R);n.deleteTexture(_.__webglTexture);let k=R.source,ie=u.get(k);delete ie[_.__cacheKey],o.memory.textures--}function V(R){let _=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(_.__webglFramebuffer[ie]))for(let re=0;re<_.__webglFramebuffer[ie].length;re++)n.deleteFramebuffer(_.__webglFramebuffer[ie][re]);else n.deleteFramebuffer(_.__webglFramebuffer[ie]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[ie])}else{if(Array.isArray(_.__webglFramebuffer))for(let ie=0;ie<_.__webglFramebuffer.length;ie++)n.deleteFramebuffer(_.__webglFramebuffer[ie]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ie=0;ie<_.__webglColorRenderbuffer.length;ie++)_.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[ie]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let k=R.textures;for(let ie=0,re=k.length;ie<re;ie++){let Q=i.get(k[ie]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(k[ie])}i.remove(R)}let P=0;function N(){P=0}function E(){let R=P;return R>=r.maxTextures&&Ue("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),P+=1,R}function A(R){let _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function T(R,_){let k=i.get(R);if(R.isVideoTexture&&tt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let ie=R.image;if(ie===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{F(k,R,_);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+_)}function L(R,_){let k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){F(k,R,_);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+_)}function B(R,_){let k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){F(k,R,_);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+_)}function K(R,_){let k=i.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&k.__version!==R.version){Z(k,R,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+_)}let q={[gc]:n.REPEAT,[Qn]:n.CLAMP_TO_EDGE,[xc]:n.MIRRORED_REPEAT},J={[Bt]:n.NEAREST,[wm]:n.NEAREST_MIPMAP_NEAREST,[qo]:n.NEAREST_MIPMAP_LINEAR,[kt]:n.LINEAR,[Hc]:n.LINEAR_MIPMAP_NEAREST,[lr]:n.LINEAR_MIPMAP_LINEAR},ee={[Tm]:n.NEVER,[Lm]:n.ALWAYS,[Cm]:n.LESS,[Tl]:n.LEQUAL,[Rm]:n.EQUAL,[Cl]:n.GEQUAL,[Im]:n.GREATER,[Pm]:n.NOTEQUAL};function ne(R,_){if(_.type===Xn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===kt||_.magFilter===Hc||_.magFilter===qo||_.magFilter===lr||_.minFilter===kt||_.minFilter===Hc||_.minFilter===qo||_.minFilter===lr)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,q[_.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,q[_.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,q[_.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,J[_.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,J[_.minFilter]),_.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ee[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Bt||_.minFilter!==qo&&_.minFilter!==lr||_.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ue(R,_){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",C));let ie=_.source,re=u.get(ie);re===void 0&&(re={},u.set(ie,re));let Q=A(_);if(Q!==R.__cacheKey){re[Q]===void 0&&(re[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),re[Q].usedTimes++;let Se=re[R.__cacheKey];Se!==void 0&&(re[R.__cacheKey].usedTimes--,Se.usedTimes===0&&b(_)),R.__cacheKey=Q,R.__webglTexture=re[Q].texture}return k}function G(R,_,k){return Math.floor(Math.floor(R/k)/_)}function H(R,_,k,ie){let Q=R.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,k,ie,_.data);else{Q.sort((se,ce)=>se.start-ce.start);let Se=0;for(let se=1;se<Q.length;se++){let ce=Q[Se],Me=Q[se],Ee=ce.start+ce.count,ye=G(Me.start,_.width,4),He=G(ce.start,_.width,4);Me.start<=Ee+1&&ye===He&&G(Me.start+Me.count-1,_.width,4)===ye?ce.count=Math.max(ce.count,Me.start+Me.count-ce.start):(++Se,Q[Se]=Me)}Q.length=Se+1;let fe=n.getParameter(n.UNPACK_ROW_LENGTH),Le=n.getParameter(n.UNPACK_SKIP_PIXELS),De=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let se=0,ce=Q.length;se<ce;se++){let Me=Q[se],Ee=Math.floor(Me.start/4),ye=Math.ceil(Me.count/4),He=Ee%_.width,O=Math.floor(Ee/_.width),de=ye,le=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,He),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,He,O,de,le,k,ie,_.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),n.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function F(R,_,k){let ie=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ie=n.TEXTURE_3D);let re=ue(R,_),Q=_.source;t.bindTexture(ie,R.__webglTexture,n.TEXTURE0+k);let Se=i.get(Q);if(Q.version!==Se.__version||re===!0){t.activeTexture(n.TEXTURE0+k);let fe=$e.getPrimaries($e.workingColorSpace),Le=_.colorSpace===Li?null:$e.getPrimaries(_.colorSpace),De=_.colorSpace===Li||fe===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let se=x(_.image,!1,r.maxTextureSize);se=rt(_,se);let ce=s.convert(_.format,_.colorSpace),Me=s.convert(_.type),Ee=S(_.internalFormat,ce,Me,_.colorSpace,_.isVideoTexture);ne(ie,_);let ye,He=_.mipmaps,O=_.isVideoTexture!==!0,de=Se.__version===void 0||re===!0,le=Q.dataReady,_e=I(_,se);if(_.isDepthTexture)Ee=w(_.format===ur,_.type),de&&(O?t.texStorage2D(n.TEXTURE_2D,1,Ee,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Ee,se.width,se.height,0,ce,Me,null));else if(_.isDataTexture)if(He.length>0){O&&de&&t.texStorage2D(n.TEXTURE_2D,_e,Ee,He[0].width,He[0].height);for(let oe=0,j=He.length;oe<j;oe++)ye=He[oe],O?le&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ye.width,ye.height,ce,Me,ye.data):t.texImage2D(n.TEXTURE_2D,oe,Ee,ye.width,ye.height,0,ce,Me,ye.data);_.generateMipmaps=!1}else O?(de&&t.texStorage2D(n.TEXTURE_2D,_e,Ee,se.width,se.height),le&&H(_,se,ce,Me)):t.texImage2D(n.TEXTURE_2D,0,Ee,se.width,se.height,0,ce,Me,se.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){O&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,Ee,He[0].width,He[0].height,se.depth);for(let oe=0,j=He.length;oe<j;oe++)if(ye=He[oe],_.format!==Ln)if(ce!==null)if(O){if(le)if(_.layerUpdates.size>0){let we=Zh(ye.width,ye.height,_.format,_.type);for(let Oe of _.layerUpdates){let pt=ye.data.subarray(Oe*we/ye.data.BYTES_PER_ELEMENT,(Oe+1)*we/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Oe,ye.width,ye.height,1,ce,pt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,ye.width,ye.height,se.depth,ce,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Ee,ye.width,ye.height,se.depth,0,ye.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,ye.width,ye.height,se.depth,ce,Me,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,Ee,ye.width,ye.height,se.depth,0,ce,Me,ye.data)}else{O&&de&&t.texStorage2D(n.TEXTURE_2D,_e,Ee,He[0].width,He[0].height);for(let oe=0,j=He.length;oe<j;oe++)ye=He[oe],_.format!==Ln?ce!==null?O?le&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,ye.width,ye.height,ce,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,Ee,ye.width,ye.height,0,ye.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?le&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ye.width,ye.height,ce,Me,ye.data):t.texImage2D(n.TEXTURE_2D,oe,Ee,ye.width,ye.height,0,ce,Me,ye.data)}else if(_.isDataArrayTexture)if(O){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,Ee,se.width,se.height,se.depth),le)if(_.layerUpdates.size>0){let oe=Zh(se.width,se.height,_.format,_.type);for(let j of _.layerUpdates){let we=se.data.subarray(j*oe/se.data.BYTES_PER_ELEMENT,(j+1)*oe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,se.width,se.height,1,ce,Me,we)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ce,Me,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ee,se.width,se.height,se.depth,0,ce,Me,se.data);else if(_.isData3DTexture)O?(de&&t.texStorage3D(n.TEXTURE_3D,_e,Ee,se.width,se.height,se.depth),le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ce,Me,se.data)):t.texImage3D(n.TEXTURE_3D,0,Ee,se.width,se.height,se.depth,0,ce,Me,se.data);else if(_.isFramebufferTexture){if(de)if(O)t.texStorage2D(n.TEXTURE_2D,_e,Ee,se.width,se.height);else{let oe=se.width,j=se.height;for(let we=0;we<_e;we++)t.texImage2D(n.TEXTURE_2D,we,Ee,oe,j,0,ce,Me,null),oe>>=1,j>>=1}}else if(He.length>0){if(O&&de){let oe=be(He[0]);t.texStorage2D(n.TEXTURE_2D,_e,Ee,oe.width,oe.height)}for(let oe=0,j=He.length;oe<j;oe++)ye=He[oe],O?le&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ce,Me,ye):t.texImage2D(n.TEXTURE_2D,oe,Ee,ce,Me,ye);_.generateMipmaps=!1}else if(O){if(de){let oe=be(se);t.texStorage2D(n.TEXTURE_2D,_e,Ee,oe.width,oe.height)}le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,Me,se)}else t.texImage2D(n.TEXTURE_2D,0,Ee,ce,Me,se);m(_)&&p(ie),Se.__version=Q.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function Z(R,_,k){if(_.image.length!==6)return;let ie=ue(R,_),re=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+k);let Q=i.get(re);if(re.version!==Q.__version||ie===!0){t.activeTexture(n.TEXTURE0+k);let Se=$e.getPrimaries($e.workingColorSpace),fe=_.colorSpace===Li?null:$e.getPrimaries(_.colorSpace),Le=_.colorSpace===Li||Se===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let De=_.isCompressedTexture||_.image[0].isCompressedTexture,se=_.image[0]&&_.image[0].isDataTexture,ce=[];for(let j=0;j<6;j++)!De&&!se?ce[j]=x(_.image[j],!0,r.maxCubemapSize):ce[j]=se?_.image[j].image:_.image[j],ce[j]=rt(_,ce[j]);let Me=ce[0],Ee=s.convert(_.format,_.colorSpace),ye=s.convert(_.type),He=S(_.internalFormat,Ee,ye,_.colorSpace),O=_.isVideoTexture!==!0,de=Q.__version===void 0||ie===!0,le=re.dataReady,_e=I(_,Me);ne(n.TEXTURE_CUBE_MAP,_);let oe;if(De){O&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,He,Me.width,Me.height);for(let j=0;j<6;j++){oe=ce[j].mipmaps;for(let we=0;we<oe.length;we++){let Oe=oe[we];_.format!==Ln?Ee!==null?O?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,0,0,Oe.width,Oe.height,Ee,Oe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,He,Oe.width,Oe.height,0,Oe.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,0,0,Oe.width,Oe.height,Ee,ye,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,He,Oe.width,Oe.height,0,Ee,ye,Oe.data)}}}else{if(oe=_.mipmaps,O&&de){oe.length>0&&_e++;let j=be(ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,He,j.width,j.height)}for(let j=0;j<6;j++)if(se){O?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ce[j].width,ce[j].height,Ee,ye,ce[j].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,He,ce[j].width,ce[j].height,0,Ee,ye,ce[j].data);for(let we=0;we<oe.length;we++){let pt=oe[we].image[j].image;O?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,0,0,pt.width,pt.height,Ee,ye,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,He,pt.width,pt.height,0,Ee,ye,pt.data)}}else{O?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ee,ye,ce[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,He,Ee,ye,ce[j]);for(let we=0;we<oe.length;we++){let Oe=oe[we];O?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,0,0,Ee,ye,Oe.image[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,He,Ee,ye,Oe.image[j])}}}m(_)&&p(n.TEXTURE_CUBE_MAP),Q.__version=re.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function te(R,_,k,ie,re,Q){let Se=s.convert(k.format,k.colorSpace),fe=s.convert(k.type),Le=S(k.internalFormat,Se,fe,k.colorSpace),De=i.get(_),se=i.get(k);if(se.__renderTarget=_,!De.__hasExternalTextures){let ce=Math.max(1,_.width>>Q),Me=Math.max(1,_.height>>Q);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,Q,Le,ce,Me,_.depth,0,Se,fe,null):t.texImage2D(re,Q,Le,ce,Me,0,Se,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ht(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,re,se.__webglTexture,0,U(_)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,re,se.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(R,_,k){if(n.bindRenderbuffer(n.RENDERBUFFER,R),_.depthBuffer){let ie=_.depthTexture,re=ie&&ie.isDepthTexture?ie.type:null,Q=w(_.stencilBuffer,re),Se=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ht(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,U(_),Q,_.width,_.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,U(_),Q,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Q,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,R)}else{let ie=_.textures;for(let re=0;re<ie.length;re++){let Q=ie[re],Se=s.convert(Q.format,Q.colorSpace),fe=s.convert(Q.type),Le=S(Q.internalFormat,Se,fe,Q.colorSpace);ht(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,U(_),Le,_.width,_.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,U(_),Le,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Le,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ae(R,_,k){let ie=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=i.get(_.depthTexture);if(re.__renderTarget=_,(!re.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),ie){if(re.__webglInit===void 0&&(re.__webglInit=!0,_.depthTexture.addEventListener("dispose",C)),re.__webglTexture===void 0){re.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),ne(n.TEXTURE_CUBE_MAP,_.depthTexture);let De=s.convert(_.depthTexture.format),se=s.convert(_.depthTexture.type),ce;_.depthTexture.format===ei?ce=n.DEPTH_COMPONENT24:_.depthTexture.format===ur&&(ce=n.DEPTH24_STENCIL8);for(let Me=0;Me<6;Me++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ce,_.width,_.height,0,De,se,null)}}else T(_.depthTexture,0);let Q=re.__webglTexture,Se=U(_),fe=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,Le=_.depthTexture.format===ur?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===ei)ht(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Le,fe,Q,0,Se):n.framebufferTexture2D(n.FRAMEBUFFER,Le,fe,Q,0);else if(_.depthTexture.format===ur)ht(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Le,fe,Q,0,Se):n.framebufferTexture2D(n.FRAMEBUFFER,Le,fe,Q,0);else throw new Error("Unknown depthTexture format")}function xe(R){let _=i.get(R),k=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){let ie=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ie){let re=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ie.removeEventListener("dispose",re)};ie.addEventListener("dispose",re),_.__depthDisposeCallback=re}_.__boundDepthTexture=ie}if(R.depthTexture&&!_.__autoAllocateDepthBuffer)if(k)for(let ie=0;ie<6;ie++)ae(_.__webglFramebuffer[ie],R,ie);else{let ie=R.texture.mipmaps;ie&&ie.length>0?ae(_.__webglFramebuffer[0],R,0):ae(_.__webglFramebuffer,R,0)}else if(k){_.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[ie]),_.__webglDepthbuffer[ie]===void 0)_.__webglDepthbuffer[ie]=n.createRenderbuffer(),he(_.__webglDepthbuffer[ie],R,!1);else{let re=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,Q)}}else{let ie=R.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),he(_.__webglDepthbuffer,R,!1);else{let re=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,Q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(R,_,k){let ie=i.get(R);_!==void 0&&te(ie.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&xe(R)}function Be(R){let _=R.texture,k=i.get(R),ie=i.get(_);R.addEventListener("dispose",D);let re=R.textures,Q=R.isWebGLCubeRenderTarget===!0,Se=re.length>1;if(Se||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=_.version,o.memory.textures++),Q){k.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[fe]=[];for(let Le=0;Le<_.mipmaps.length;Le++)k.__webglFramebuffer[fe][Le]=n.createFramebuffer()}else k.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let fe=0;fe<_.mipmaps.length;fe++)k.__webglFramebuffer[fe]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Se)for(let fe=0,Le=re.length;fe<Le;fe++){let De=i.get(re[fe]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&ht(R)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let fe=0;fe<re.length;fe++){let Le=re[fe];k.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[fe]);let De=s.convert(Le.format,Le.colorSpace),se=s.convert(Le.type),ce=S(Le.internalFormat,De,se,Le.colorSpace,R.isXRRenderTarget===!0),Me=U(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,ce,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,k.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),he(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),ne(n.TEXTURE_CUBE_MAP,_);for(let fe=0;fe<6;fe++)if(_.mipmaps&&_.mipmaps.length>0)for(let Le=0;Le<_.mipmaps.length;Le++)te(k.__webglFramebuffer[fe][Le],R,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Le);else te(k.__webglFramebuffer[fe],R,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(_)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let fe=0,Le=re.length;fe<Le;fe++){let De=re[fe],se=i.get(De),ce=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ce=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,se.__webglTexture),ne(ce,De),te(k.__webglFramebuffer,R,De,n.COLOR_ATTACHMENT0+fe,ce,0),m(De)&&p(ce)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(fe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,ie.__webglTexture),ne(fe,_),_.mipmaps&&_.mipmaps.length>0)for(let Le=0;Le<_.mipmaps.length;Le++)te(k.__webglFramebuffer[Le],R,_,n.COLOR_ATTACHMENT0,fe,Le);else te(k.__webglFramebuffer,R,_,n.COLOR_ATTACHMENT0,fe,0);m(_)&&p(fe),t.unbindTexture()}R.depthBuffer&&xe(R)}function Ke(R){let _=R.textures;for(let k=0,ie=_.length;k<ie;k++){let re=_[k];if(m(re)){let Q=v(R),Se=i.get(re).__webglTexture;t.bindTexture(Q,Se),p(Q),t.unbindTexture()}}}let et=[],Ce=[];function We(R){if(R.samples>0){if(ht(R)===!1){let _=R.textures,k=R.width,ie=R.height,re=n.COLOR_BUFFER_BIT,Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(R),fe=_.length>1;if(fe)for(let De=0;De<_.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let Le=R.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let De=0;De<_.length;De++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[De]);let se=i.get(_[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,k,ie,0,0,k,ie,re,n.NEAREST),c===!0&&(et.length=0,Ce.length=0,et.push(n.COLOR_ATTACHMENT0+De),R.depthBuffer&&R.resolveDepthBuffer===!1&&(et.push(Q),Ce.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ce)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let De=0;De<_.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Se.__webglColorRenderbuffer[De]);let se=i.get(_[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let _=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function U(R){return Math.min(r.maxSamples,R.samples)}function ht(R){let _=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function tt(R){let _=o.render.frame;h.get(R)!==_&&(h.set(R,_),R.update())}function rt(R,_){let k=R.colorSpace,ie=R.format,re=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Fr&&k!==Li&&($e.getTransfer(k)===st?(ie!==Ln||re!==an)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",k)),_}function be(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=E,this.resetTextureUnits=N,this.setTexture2D=T,this.setTexture2DArray=L,this.setTexture3D=B,this.setTextureCube=K,this.rebindTextures=Ze,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=te,this.useMultisampledRTT=ht,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function yb(n,e){function t(i,r=Li){let s,o=$e.getTransfer(r);if(i===an)return n.UNSIGNED_BYTE;if(i===Wc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Oh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Uh)return n.BYTE;if(i===Bh)return n.SHORT;if(i===Ns)return n.UNSIGNED_SHORT;if(i===Gc)return n.INT;if(i===Wn)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===oi)return n.HALF_FLOAT;if(i===kh)return n.ALPHA;if(i===zh)return n.RGB;if(i===Ln)return n.RGBA;if(i===ei)return n.DEPTH_COMPONENT;if(i===ur)return n.DEPTH_STENCIL;if(i===Vh)return n.RED;if(i===qc)return n.RED_INTEGER;if(i===Vr)return n.RG;if(i===Yc)return n.RG_INTEGER;if(i===Zc)return n.RGBA_INTEGER;if(i===Yo||i===Zo||i===Ko||i===$o)if(o===st)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Yo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Yo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ko)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$o)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kc||i===$c||i===Jc||i===jc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Kc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$c)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qc||i===el||i===tl||i===nl||i===il||i===rl||i===sl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Qc||i===el)return o===st?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===tl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===nl)return s.COMPRESSED_R11_EAC;if(i===il)return s.COMPRESSED_SIGNED_R11_EAC;if(i===rl)return s.COMPRESSED_RG11_EAC;if(i===sl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ol||i===al||i===cl||i===ll||i===ul||i===hl||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===yl||i===vl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ol)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===al)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ll)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ul)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ml)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_l||i===bl||i===Sl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===_l)return o===st?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ml||i===wl||i===El||i===Al)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ml)return s.COMPRESSED_RED_RGTC1_EXT;if(i===wl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===El)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Al)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var vb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_b=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,lf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new No(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new vt({vertexShader:vb,fragmentShader:_b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new Hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uf=class extends Pi{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new lf,p={},v=t.getContextAttributes(),S=null,w=null,I=[],C=[],D=new qe,y=null,b=new Yt;b.viewport=new yt;let V=new Yt;V.viewport=new yt;let P=[b,V],N=new kc,E=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let Z=I[F];return Z===void 0&&(Z=new Cs,I[F]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(F){let Z=I[F];return Z===void 0&&(Z=new Cs,I[F]=Z),Z.getGripSpace()},this.getHand=function(F){let Z=I[F];return Z===void 0&&(Z=new Cs,I[F]=Z),Z.getHandSpace()};function T(F){let Z=C.indexOf(F.inputSource);if(Z===-1)return;let te=I[Z];te!==void 0&&(te.update(F.inputSource,F.frame,l||o),te.dispatchEvent({type:F.type,data:F.inputSource}))}function L(){r.removeEventListener("select",T),r.removeEventListener("selectstart",T),r.removeEventListener("selectend",T),r.removeEventListener("squeeze",T),r.removeEventListener("squeezestart",T),r.removeEventListener("squeezeend",T),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",B);for(let F=0;F<I.length;F++){let Z=C[F];Z!==null&&(C[F]=null,I[F].disconnect(Z))}E=null,A=null,m.reset();for(let F in p)delete p[F];e.setRenderTarget(S),f=null,u=null,d=null,r=null,w=null,H.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){s=F,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(F){if(r=F,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",T),r.addEventListener("selectstart",T),r.addEventListener("selectend",T),r.addEventListener("squeeze",T),r.addEventListener("squeezestart",T),r.addEventListener("squeezeend",T),r.addEventListener("end",L),r.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(D),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,he=null,ae=null;v.depth&&(ae=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=v.stencil?ur:ei,he=v.stencil?Us:Wn);let xe={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(xe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new vn(u.textureWidth,u.textureHeight,{format:Ln,type:an,depthTexture:new rr(u.textureWidth,u.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let te={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,te),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new vn(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:an,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),H.setContext(r),H.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(F){for(let Z=0;Z<F.removed.length;Z++){let te=F.removed[Z],he=C.indexOf(te);he>=0&&(C[he]=null,I[he].disconnect(te))}for(let Z=0;Z<F.added.length;Z++){let te=F.added[Z],he=C.indexOf(te);if(he===-1){for(let xe=0;xe<I.length;xe++)if(xe>=C.length){C.push(te),he=xe;break}else if(C[xe]===null){C[xe]=te,he=xe;break}if(he===-1)break}let ae=I[he];ae&&ae.connect(te)}}let K=new W,q=new W;function J(F,Z,te){K.setFromMatrixPosition(Z.matrixWorld),q.setFromMatrixPosition(te.matrixWorld);let he=K.distanceTo(q),ae=Z.projectionMatrix.elements,xe=te.projectionMatrix.elements,Ze=ae[14]/(ae[10]-1),Be=ae[14]/(ae[10]+1),Ke=(ae[9]+1)/ae[5],et=(ae[9]-1)/ae[5],Ce=(ae[8]-1)/ae[0],We=(xe[8]+1)/xe[0],U=Ze*Ce,ht=Ze*We,tt=he/(-Ce+We),rt=tt*-Ce;if(Z.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(rt),F.translateZ(tt),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ae[10]===-1)F.projectionMatrix.copy(Z.projectionMatrix),F.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let be=Ze+tt,R=Be+tt,_=U-rt,k=ht+(he-rt),ie=Ke*Be/R*be,re=et*Be/R*be;F.projectionMatrix.makePerspective(_,k,ie,re,be,R),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function ee(F,Z){Z===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(Z.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(r===null)return;let Z=F.near,te=F.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(te=m.depthFar)),N.near=V.near=b.near=Z,N.far=V.far=b.far=te,(E!==N.near||A!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),E=N.near,A=N.far),N.layers.mask=F.layers.mask|6,b.layers.mask=N.layers.mask&-5,V.layers.mask=N.layers.mask&-3;let he=F.parent,ae=N.cameras;ee(N,he);for(let xe=0;xe<ae.length;xe++)ee(ae[xe],he);ae.length===2?J(N,b,V):N.projectionMatrix.copy(b.projectionMatrix),ne(F,N,he)};function ne(F,Z,te){te===null?F.matrix.copy(Z.matrixWorld):(F.matrix.copy(te.matrixWorld),F.matrix.invert(),F.matrix.multiply(Z.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(Z.projectionMatrix),F.projectionMatrixInverse.copy(Z.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=As*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(F){c=F,u!==null&&(u.fixedFoveation=F),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=F)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(F){return p[F]};let ue=null;function G(F,Z){if(h=Z.getViewerPose(l||o),g=Z,h!==null){let te=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let he=!1;te.length!==N.cameras.length&&(N.cameras.length=0,he=!0);for(let Be=0;Be<te.length;Be++){let Ke=te[Be],et=null;if(f!==null)et=f.getViewport(Ke);else{let We=d.getViewSubImage(u,Ke);et=We.viewport,Be===0&&(e.setRenderTargetTextures(w,We.colorTexture,We.depthStencilTexture),e.setRenderTarget(w))}let Ce=P[Be];Ce===void 0&&(Ce=new Yt,Ce.layers.enable(Be),Ce.viewport=new yt,P[Be]=Ce),Ce.matrix.fromArray(Ke.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Ke.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(et.x,et.y,et.width,et.height),Be===0&&(N.matrix.copy(Ce.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),he===!0&&N.cameras.push(Ce)}let ae=r.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Be=d.getDepthInformation(te[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,r.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let Be=0;Be<te.length;Be++){let Ke=te[Be].camera;if(Ke){let et=p[Ke];et||(et=new No,p[Ke]=et);let Ce=d.getCameraImage(Ke);et.sourceTexture=Ce}}}}for(let te=0;te<I.length;te++){let he=C[te],ae=I[te];he!==null&&ae!==void 0&&ae.update(he,Z,l||o)}ue&&ue(F,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}let H=new c0;H.setAnimationLoop(G),this.setAnimationLoop=function(F){ue=F},this.dispose=function(){}}},Wr=new _n,bb=new bt;function Sb(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Xh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,v,S,w){p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,w)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),S=v.envMap,w=v.envMapRotation;S&&(m.envMap.value=S,Wr.copy(w),Wr.x*=-1,Wr.y*=-1,Wr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Wr.y*=-1,Wr.z*=-1),m.envMapRotation.value.setFromMatrix4(bb.makeRotationFromEuler(Wr)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Mb(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,S){let w=S.program;i.uniformBlockBinding(v,w)}function l(v,S){let w=r[v.id];w===void 0&&(g(v),w=h(v),r[v.id]=w,v.addEventListener("dispose",m));let I=S.program;i.updateUBOMapping(v,I);let C=e.render.frame;s[v.id]!==C&&(u(v),s[v.id]=C)}function h(v){let S=d();v.__bindingPointIndex=S;let w=n.createBuffer(),I=v.__size,C=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,I,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,w),w}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return Ne("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let S=r[v.id],w=v.uniforms,I=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let C=0,D=w.length;C<D;C++){let y=Array.isArray(w[C])?w[C]:[w[C]];for(let b=0,V=y.length;b<V;b++){let P=y[b];if(f(P,C,b,I)===!0){let N=P.__offset,E=Array.isArray(P.value)?P.value:[P.value],A=0;for(let T=0;T<E.length;T++){let L=E[T],B=x(L);typeof L=="number"||typeof L=="boolean"?(P.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,N+A,P.__data)):L.isMatrix3?(P.__data[0]=L.elements[0],P.__data[1]=L.elements[1],P.__data[2]=L.elements[2],P.__data[3]=0,P.__data[4]=L.elements[3],P.__data[5]=L.elements[4],P.__data[6]=L.elements[5],P.__data[7]=0,P.__data[8]=L.elements[6],P.__data[9]=L.elements[7],P.__data[10]=L.elements[8],P.__data[11]=0):(L.toArray(P.__data,A),A+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,S,w,I){let C=v.value,D=S+"_"+w;if(I[D]===void 0)return typeof C=="number"||typeof C=="boolean"?I[D]=C:I[D]=C.clone(),!0;{let y=I[D];if(typeof C=="number"||typeof C=="boolean"){if(y!==C)return I[D]=C,!0}else if(y.equals(C)===!1)return y.copy(C),!0}return!1}function g(v){let S=v.uniforms,w=0,I=16;for(let D=0,y=S.length;D<y;D++){let b=Array.isArray(S[D])?S[D]:[S[D]];for(let V=0,P=b.length;V<P;V++){let N=b[V],E=Array.isArray(N.value)?N.value:[N.value];for(let A=0,T=E.length;A<T;A++){let L=E[A],B=x(L),K=w%I,q=K%B.boundary,J=K+q;w+=q,J!==0&&I-J<B.storage&&(w+=I-J),N.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=w,w+=B.storage}}}let C=w%I;return C>0&&(w+=I-C),v.__size=w,v.__cache={},this}function x(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ue("WebGLRenderer: Unsupported uniform value type.",v),S}function m(v){let S=v.target;S.removeEventListener("dispose",m);let w=o.indexOf(S.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(let v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var wb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function Eb(){return ai===null&&(ai=new Mc(wb,16,16,Vr,oi),ai.name="DFG_LUT",ai.minFilter=kt,ai.magFilter=kt,ai.wrapS=Qn,ai.wrapT=Qn,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var Dl=class{constructor(e={}){let{canvas:t=Dm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=an}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=f,m=new Set([Zc,Yc,qc]),p=new Set([an,Wn,Ns,Us,Wc,Xc]),v=new Uint32Array(4),S=new Int32Array(4),w=null,I=null,C=[],D=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,V=!1;this._outputColorSpace=jt;let P=0,N=0,E=null,A=-1,T=null,L=new yt,B=new yt,K=null,q=new Fe(0),J=0,ee=t.width,ne=t.height,ue=1,G=null,H=null,F=new yt(0,0,ee,ne),Z=new yt(0,0,ee,ne),te=!1,he=new Is,ae=!1,xe=!1,Ze=new bt,Be=new W,Ke=new yt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function We(){return E===null?ue:1}let U=i;function ht(M,z){return t.getContext(M,z)}try{let M={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",pt,!1),U===null){let z="webgl2";if(U=ht(z,M),U===null)throw ht(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw Ne("WebGLRenderer: "+M.message),M}let tt,rt,be,R,_,k,ie,re,Q,Se,fe,Le,De,se,ce,Me,Ee,ye,He,O,de,le,_e;function oe(){tt=new Dv(U),tt.init(),de=new yb(U,tt),rt=new Ev(U,tt,e,de),be=new gb(U,tt),rt.reversedDepthBuffer&&u&&be.buffers.depth.setReversed(!0),R=new Bv(U),_=new nb,k=new xb(U,tt,be,_,rt,de,R),ie=new Lv(b),re=new Vx(U),le=new Mv(U,re),Q=new Nv(U,re,R,le),Se=new Ov(U,Q,re,le,R),ye=new Fv(U,rt,k),ce=new Av(_),fe=new tb(b,ie,tt,rt,le,ce),Le=new Sb(b,_),De=new rb,se=new ub(tt),Ee=new Sv(b,ie,be,Se,g,c),Me=new mb(b,Se,rt),_e=new Mb(U,R,rt,be),He=new wv(U,tt,R),O=new Uv(U,tt,R),R.programs=fe.programs,b.capabilities=rt,b.extensions=tt,b.properties=_,b.renderLists=De,b.shadowMap=Me,b.state=be,b.info=R}oe(),x!==an&&(y=new zv(x,t.width,t.height,r,s));let j=new uf(b,U);this.xr=j,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=tt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=tt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(M){M!==void 0&&(ue=M,this.setSize(ee,ne,!1))},this.getSize=function(M){return M.set(ee,ne)},this.setSize=function(M,z,$=!0){if(j.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=M,ne=z,t.width=Math.floor(M*ue),t.height=Math.floor(z*ue),$===!0&&(t.style.width=M+"px",t.style.height=z+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,M,z)},this.getDrawingBufferSize=function(M){return M.set(ee*ue,ne*ue).floor()},this.setDrawingBufferSize=function(M,z,$){ee=M,ne=z,ue=$,t.width=Math.floor(M*$),t.height=Math.floor(z*$),this.setViewport(0,0,M,z)},this.setEffects=function(M){if(x===an){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let z=0;z<M.length;z++)if(M[z].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(L)},this.getViewport=function(M){return M.copy(F)},this.setViewport=function(M,z,$,Y){M.isVector4?F.set(M.x,M.y,M.z,M.w):F.set(M,z,$,Y),be.viewport(L.copy(F).multiplyScalar(ue).round())},this.getScissor=function(M){return M.copy(Z)},this.setScissor=function(M,z,$,Y){M.isVector4?Z.set(M.x,M.y,M.z,M.w):Z.set(M,z,$,Y),be.scissor(B.copy(Z).multiplyScalar(ue).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(M){be.setScissorTest(te=M)},this.setOpaqueSort=function(M){G=M},this.setTransparentSort=function(M){H=M},this.getClearColor=function(M){return M.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(M=!0,z=!0,$=!0){let Y=0;if(M){let X=!1;if(E!==null){let me=E.texture.format;X=m.has(me)}if(X){let me=E.texture.type,ve=p.has(me),ge=Ee.getClearColor(),Ae=Ee.getClearAlpha(),Re=ge.r,ke=ge.g,Ge=ge.b;ve?(v[0]=Re,v[1]=ke,v[2]=Ge,v[3]=Ae,U.clearBufferuiv(U.COLOR,0,v)):(S[0]=Re,S[1]=ke,S[2]=Ge,S[3]=Ae,U.clearBufferiv(U.COLOR,0,S))}else Y|=U.COLOR_BUFFER_BIT}z&&(Y|=U.DEPTH_BUFFER_BIT),$&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",pt,!1),Ee.dispose(),De.dispose(),se.dispose(),_.dispose(),ie.dispose(),Se.dispose(),le.dispose(),_e.dispose(),fe.dispose(),j.dispose(),j.removeEventListener("sessionstart",xf),j.removeEventListener("sessionend",yf),xr.stop()};function we(M){M.preventDefault(),Gh("WebGLRenderer: Context Lost."),V=!0}function Oe(){Gh("WebGLRenderer: Context Restored."),V=!1;let M=R.autoReset,z=Me.enabled,$=Me.autoUpdate,Y=Me.needsUpdate,X=Me.type;oe(),R.autoReset=M,Me.enabled=z,Me.autoUpdate=$,Me.needsUpdate=Y,Me.type=X}function pt(M){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ot(M){let z=M.target;z.removeEventListener("dispose",ot),pi(z)}function pi(M){mi(M),_.remove(M)}function mi(M){let z=_.get(M).programs;z!==void 0&&(z.forEach(function($){fe.releaseProgram($)}),M.isShaderMaterial&&fe.releaseShaderCache(M))}this.renderBufferDirect=function(M,z,$,Y,X,me){z===null&&(z=et);let ve=X.isMesh&&X.matrixWorld.determinant()<0,ge=N0(M,z,$,Y,X);be.setMaterial(Y,ve);let Ae=$.index,Re=1;if(Y.wireframe===!0){if(Ae=Q.getWireframeAttribute($),Ae===void 0)return;Re=2}let ke=$.drawRange,Ge=$.attributes.position,Ie=ke.start*Re,ct=(ke.start+ke.count)*Re;me!==null&&(Ie=Math.max(Ie,me.start*Re),ct=Math.min(ct,(me.start+me.count)*Re)),Ae!==null?(Ie=Math.max(Ie,0),ct=Math.min(ct,Ae.count)):Ge!=null&&(Ie=Math.max(Ie,0),ct=Math.min(ct,Ge.count));let wt=ct-Ie;if(wt<0||wt===1/0)return;le.setup(X,Y,ge,$,Ae);let _t,lt=He;if(Ae!==null&&(_t=re.get(Ae),lt=O,lt.setIndex(_t)),X.isMesh)Y.wireframe===!0?(be.setLineWidth(Y.wireframeLinewidth*We()),lt.setMode(U.LINES)):lt.setMode(U.TRIANGLES);else if(X.isLine){let zt=Y.linewidth;zt===void 0&&(zt=1),be.setLineWidth(zt*We()),X.isLineSegments?lt.setMode(U.LINES):X.isLineLoop?lt.setMode(U.LINE_LOOP):lt.setMode(U.LINE_STRIP)}else X.isPoints?lt.setMode(U.POINTS):X.isSprite&&lt.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Eo("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))lt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let zt=X._multiDrawStarts,Te=X._multiDrawCounts,ln=X._multiDrawCount,nt=Ae?re.get(Ae).bytesPerElement:1,Dn=_.get(Y).currentProgram.getUniforms();for(let Zn=0;Zn<ln;Zn++)Dn.setValue(U,"_gl_DrawID",Zn),lt.render(zt[Zn]/nt,Te[Zn])}else if(X.isInstancedMesh)lt.renderInstances(Ie,wt,X.count);else if($.isInstancedBufferGeometry){let zt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Te=Math.min($.instanceCount,zt);lt.renderInstances(Ie,wt,Te)}else lt.render(Ie,wt)};function gf(M,z,$){M.transparent===!0&&M.side===nn&&M.forceSinglePass===!1?(M.side=tn,M.needsUpdate=!0,sa(M,z,$),M.side=Ii,M.needsUpdate=!0,sa(M,z,$),M.side=nn):sa(M,z,$)}this.compile=function(M,z,$=null){$===null&&($=M),I=se.get($),I.init(z),D.push(I),$.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(I.pushLight(X),X.castShadow&&I.pushShadow(X))}),M!==$&&M.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(I.pushLight(X),X.castShadow&&I.pushShadow(X))}),I.setupLights();let Y=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let me=X.material;if(me)if(Array.isArray(me))for(let ve=0;ve<me.length;ve++){let ge=me[ve];gf(ge,$,X),Y.add(ge)}else gf(me,$,X),Y.add(me)}),I=D.pop(),Y},this.compileAsync=function(M,z,$=null){let Y=this.compile(M,z,$);return new Promise(X=>{function me(){if(Y.forEach(function(ve){_.get(ve).currentProgram.isReady()&&Y.delete(ve)}),Y.size===0){X(M);return}setTimeout(me,10)}tt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Xl=null;function D0(M){Xl&&Xl(M)}function xf(){xr.stop()}function yf(){xr.start()}let xr=new c0;xr.setAnimationLoop(D0),typeof self<"u"&&xr.setContext(self),this.setAnimationLoop=function(M){Xl=M,j.setAnimationLoop(M),M===null?xr.stop():xr.start()},j.addEventListener("sessionstart",xf),j.addEventListener("sessionend",yf),this.render=function(M,z){if(z!==void 0&&z.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;let $=j.enabled===!0&&j.isPresenting===!0,Y=y!==null&&(E===null||$)&&y.begin(b,E);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(z),z=j.getCamera()),M.isScene===!0&&M.onBeforeRender(b,M,z,E),I=se.get(M,D.length),I.init(z),D.push(I),Ze.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),he.setFromProjectionMatrix(Ze,Vn,z.reversedDepth),xe=this.localClippingEnabled,ae=ce.init(this.clippingPlanes,xe),w=De.get(M,C.length),w.init(),C.push(w),j.enabled===!0&&j.isPresenting===!0){let ve=b.xr.getDepthSensingMesh();ve!==null&&ql(ve,z,-1/0,b.sortObjects)}ql(M,z,0,b.sortObjects),w.finish(),b.sortObjects===!0&&w.sort(G,H),Ce=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Ce&&Ee.addToRenderList(w,M),this.info.render.frame++,ae===!0&&ce.beginShadows();let X=I.state.shadowsArray;if(Me.render(X,M,z),ae===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Y&&y.hasRenderPass())===!1){let ve=w.opaque,ge=w.transmissive;if(I.setupLights(),z.isArrayCamera){let Ae=z.cameras;if(ge.length>0)for(let Re=0,ke=Ae.length;Re<ke;Re++){let Ge=Ae[Re];_f(ve,ge,M,Ge)}Ce&&Ee.render(M);for(let Re=0,ke=Ae.length;Re<ke;Re++){let Ge=Ae[Re];vf(w,M,Ge,Ge.viewport)}}else ge.length>0&&_f(ve,ge,M,z),Ce&&Ee.render(M),vf(w,M,z)}E!==null&&N===0&&(k.updateMultisampleRenderTarget(E),k.updateRenderTargetMipmap(E)),Y&&y.end(b),M.isScene===!0&&M.onAfterRender(b,M,z),le.resetDefaultState(),A=-1,T=null,D.pop(),D.length>0?(I=D[D.length-1],ae===!0&&ce.setGlobalState(b.clippingPlanes,I.state.camera)):I=null,C.pop(),C.length>0?w=C[C.length-1]:w=null};function ql(M,z,$,Y){if(M.visible===!1)return;if(M.layers.test(z.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(z);else if(M.isLight)I.pushLight(M),M.castShadow&&I.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||he.intersectsSprite(M)){Y&&Ke.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ze);let ve=Se.update(M),ge=M.material;ge.visible&&w.push(M,ve,ge,$,Ke.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||he.intersectsObject(M))){let ve=Se.update(M),ge=M.material;if(Y&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ke.copy(M.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ke.copy(ve.boundingSphere.center)),Ke.applyMatrix4(M.matrixWorld).applyMatrix4(Ze)),Array.isArray(ge)){let Ae=ve.groups;for(let Re=0,ke=Ae.length;Re<ke;Re++){let Ge=Ae[Re],Ie=ge[Ge.materialIndex];Ie&&Ie.visible&&w.push(M,ve,Ie,$,Ke.z,Ge)}}else ge.visible&&w.push(M,ve,ge,$,Ke.z,null)}}let me=M.children;for(let ve=0,ge=me.length;ve<ge;ve++)ql(me[ve],z,$,Y)}function vf(M,z,$,Y){let{opaque:X,transmissive:me,transparent:ve}=M;I.setupLightsView($),ae===!0&&ce.setGlobalState(b.clippingPlanes,$),Y&&be.viewport(L.copy(Y)),X.length>0&&ra(X,z,$),me.length>0&&ra(me,z,$),ve.length>0&&ra(ve,z,$),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function _f(M,z,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[Y.id]===void 0){let Ie=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[Y.id]=new vn(1,1,{generateMipmaps:!0,type:Ie?oi:an,minFilter:lr,samples:Math.max(4,rt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let me=I.state.transmissionRenderTarget[Y.id],ve=Y.viewport||L;me.setSize(ve.z*b.transmissionResolutionScale,ve.w*b.transmissionResolutionScale);let ge=b.getRenderTarget(),Ae=b.getActiveCubeFace(),Re=b.getActiveMipmapLevel();b.setRenderTarget(me),b.getClearColor(q),J=b.getClearAlpha(),J<1&&b.setClearColor(16777215,.5),b.clear(),Ce&&Ee.render($);let ke=b.toneMapping;b.toneMapping=Gn;let Ge=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),I.setupLightsView(Y),ae===!0&&ce.setGlobalState(b.clippingPlanes,Y),ra(M,$,Y),k.updateMultisampleRenderTarget(me),k.updateRenderTargetMipmap(me),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let ct=0,wt=z.length;ct<wt;ct++){let _t=z[ct],{object:lt,geometry:zt,material:Te,group:ln}=_t;if(Te.side===nn&&lt.layers.test(Y.layers)){let nt=Te.side;Te.side=tn,Te.needsUpdate=!0,bf(lt,$,Y,zt,Te,ln),Te.side=nt,Te.needsUpdate=!0,Ie=!0}}Ie===!0&&(k.updateMultisampleRenderTarget(me),k.updateRenderTargetMipmap(me))}b.setRenderTarget(ge,Ae,Re),b.setClearColor(q,J),Ge!==void 0&&(Y.viewport=Ge),b.toneMapping=ke}function ra(M,z,$){let Y=z.isScene===!0?z.overrideMaterial:null;for(let X=0,me=M.length;X<me;X++){let ve=M[X],{object:ge,geometry:Ae,group:Re}=ve,ke=ve.material;ke.allowOverride===!0&&Y!==null&&(ke=Y),ge.layers.test($.layers)&&bf(ge,z,$,Ae,ke,Re)}}function bf(M,z,$,Y,X,me){M.onBeforeRender(b,z,$,Y,X,me),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(b,z,$,Y,M,me),X.transparent===!0&&X.side===nn&&X.forceSinglePass===!1?(X.side=tn,X.needsUpdate=!0,b.renderBufferDirect($,z,Y,X,M,me),X.side=Ii,X.needsUpdate=!0,b.renderBufferDirect($,z,Y,X,M,me),X.side=nn):b.renderBufferDirect($,z,Y,X,M,me),M.onAfterRender(b,z,$,Y,X,me)}function sa(M,z,$){z.isScene!==!0&&(z=et);let Y=_.get(M),X=I.state.lights,me=I.state.shadowsArray,ve=X.state.version,ge=fe.getParameters(M,X.state,me,z,$),Ae=fe.getProgramCacheKey(ge),Re=Y.programs;Y.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let ke=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;Y.envMap=ie.get(M.envMap||Y.environment,ke),Y.envMapRotation=Y.environment!==null&&M.envMap===null?z.environmentRotation:M.envMapRotation,Re===void 0&&(M.addEventListener("dispose",ot),Re=new Map,Y.programs=Re);let Ge=Re.get(Ae);if(Ge!==void 0){if(Y.currentProgram===Ge&&Y.lightsStateVersion===ve)return Mf(M,ge),Ge}else ge.uniforms=fe.getUniforms(M),M.onBeforeCompile(ge,b),Ge=fe.acquireProgram(ge,Ae),Re.set(Ae,Ge),Y.uniforms=ge.uniforms;let Ie=Y.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ie.clippingPlanes=ce.uniform),Mf(M,ge),Y.needsLights=B0(M),Y.lightsStateVersion=ve,Y.needsLights&&(Ie.ambientLightColor.value=X.state.ambient,Ie.lightProbe.value=X.state.probe,Ie.directionalLights.value=X.state.directional,Ie.directionalLightShadows.value=X.state.directionalShadow,Ie.spotLights.value=X.state.spot,Ie.spotLightShadows.value=X.state.spotShadow,Ie.rectAreaLights.value=X.state.rectArea,Ie.ltc_1.value=X.state.rectAreaLTC1,Ie.ltc_2.value=X.state.rectAreaLTC2,Ie.pointLights.value=X.state.point,Ie.pointLightShadows.value=X.state.pointShadow,Ie.hemisphereLights.value=X.state.hemi,Ie.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ie.spotLightMatrix.value=X.state.spotLightMatrix,Ie.spotLightMap.value=X.state.spotLightMap,Ie.pointShadowMatrix.value=X.state.pointShadowMatrix),Y.currentProgram=Ge,Y.uniformsList=null,Ge}function Sf(M){if(M.uniformsList===null){let z=M.currentProgram.getUniforms();M.uniformsList=Os.seqWithValue(z.seq,M.uniforms)}return M.uniformsList}function Mf(M,z){let $=_.get(M);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function N0(M,z,$,Y,X){z.isScene!==!0&&(z=et),k.resetTextureUnits();let me=z.fog,ve=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,ge=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Fr,Ae=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Re=ie.get(Y.envMap||ve,Ae),ke=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ge=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ie=!!$.morphAttributes.position,ct=!!$.morphAttributes.normal,wt=!!$.morphAttributes.color,_t=Gn;Y.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(_t=b.toneMapping);let lt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,zt=lt!==void 0?lt.length:0,Te=_.get(Y),ln=I.state.lights;if(ae===!0&&(xe===!0||M!==T)){let Lt=M===T&&Y.id===A;ce.setState(Y,M,Lt)}let nt=!1;Y.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==ln.state.version||Te.outputColorSpace!==ge||X.isBatchedMesh&&Te.batching===!1||!X.isBatchedMesh&&Te.batching===!0||X.isBatchedMesh&&Te.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Te.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Te.instancing===!1||!X.isInstancedMesh&&Te.instancing===!0||X.isSkinnedMesh&&Te.skinning===!1||!X.isSkinnedMesh&&Te.skinning===!0||X.isInstancedMesh&&Te.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Te.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Te.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Te.instancingMorph===!1&&X.morphTexture!==null||Te.envMap!==Re||Y.fog===!0&&Te.fog!==me||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ce.numPlanes||Te.numIntersection!==ce.numIntersection)||Te.vertexAlphas!==ke||Te.vertexTangents!==Ge||Te.morphTargets!==Ie||Te.morphNormals!==ct||Te.morphColors!==wt||Te.toneMapping!==_t||Te.morphTargetsCount!==zt)&&(nt=!0):(nt=!0,Te.__version=Y.version);let Dn=Te.currentProgram;nt===!0&&(Dn=sa(Y,z,X));let Zn=!1,yr=!1,jr=!1,ft=Dn.getUniforms(),Ot=Te.uniforms;if(be.useProgram(Dn.program)&&(Zn=!0,yr=!0,jr=!0),Y.id!==A&&(A=Y.id,yr=!0),Zn||T!==M){be.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ft.setValue(U,"projectionMatrix",M.projectionMatrix),ft.setValue(U,"viewMatrix",M.matrixWorldInverse);let zi=ft.map.cameraPosition;zi!==void 0&&zi.setValue(U,Be.setFromMatrixPosition(M.matrixWorld)),rt.logarithmicDepthBuffer&&ft.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ft.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),T!==M&&(T=M,yr=!0,jr=!0)}if(Te.needsLights&&(ln.state.directionalShadowMap.length>0&&ft.setValue(U,"directionalShadowMap",ln.state.directionalShadowMap,k),ln.state.spotShadowMap.length>0&&ft.setValue(U,"spotShadowMap",ln.state.spotShadowMap,k),ln.state.pointShadowMap.length>0&&ft.setValue(U,"pointShadowMap",ln.state.pointShadowMap,k)),X.isSkinnedMesh){ft.setOptional(U,X,"bindMatrix"),ft.setOptional(U,X,"bindMatrixInverse");let Lt=X.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ft.setValue(U,"boneTexture",Lt.boneTexture,k))}X.isBatchedMesh&&(ft.setOptional(U,X,"batchingTexture"),ft.setValue(U,"batchingTexture",X._matricesTexture,k),ft.setOptional(U,X,"batchingIdTexture"),ft.setValue(U,"batchingIdTexture",X._indirectTexture,k),ft.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&ft.setValue(U,"batchingColorTexture",X._colorsTexture,k));let ki=$.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&ye.update(X,$,Dn),(yr||Te.receiveShadow!==X.receiveShadow)&&(Te.receiveShadow=X.receiveShadow,ft.setValue(U,"receiveShadow",X.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(Ot.envMapIntensity.value=z.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=Eb()),yr&&(ft.setValue(U,"toneMappingExposure",b.toneMappingExposure),Te.needsLights&&U0(Ot,jr),me&&Y.fog===!0&&Le.refreshFogUniforms(Ot,me),Le.refreshMaterialUniforms(Ot,Y,ue,ne,I.state.transmissionRenderTarget[M.id]),Os.upload(U,Sf(Te),Ot,k)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Os.upload(U,Sf(Te),Ot,k),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ft.setValue(U,"center",X.center),ft.setValue(U,"modelViewMatrix",X.modelViewMatrix),ft.setValue(U,"normalMatrix",X.normalMatrix),ft.setValue(U,"modelMatrix",X.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Lt=Y.uniformsGroups;for(let zi=0,Qr=Lt.length;zi<Qr;zi++){let wf=Lt[zi];_e.update(wf,Dn),_e.bind(wf,Dn)}}return Dn}function U0(M,z){M.ambientLightColor.needsUpdate=z,M.lightProbe.needsUpdate=z,M.directionalLights.needsUpdate=z,M.directionalLightShadows.needsUpdate=z,M.pointLights.needsUpdate=z,M.pointLightShadows.needsUpdate=z,M.spotLights.needsUpdate=z,M.spotLightShadows.needsUpdate=z,M.rectAreaLights.needsUpdate=z,M.hemisphereLights.needsUpdate=z}function B0(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(M,z,$){let Y=_.get(M);Y.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),_.get(M.texture).__webglTexture=z,_.get(M.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,z){let $=_.get(M);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0};let F0=U.createFramebuffer();this.setRenderTarget=function(M,z=0,$=0){E=M,P=z,N=$;let Y=null,X=!1,me=!1;if(M){let ge=_.get(M);if(ge.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(U.FRAMEBUFFER,ge.__webglFramebuffer),L.copy(M.viewport),B.copy(M.scissor),K=M.scissorTest,be.viewport(L),be.scissor(B),be.setScissorTest(K),A=-1;return}else if(ge.__webglFramebuffer===void 0)k.setupRenderTarget(M);else if(ge.__hasExternalTextures)k.rebindTextures(M,_.get(M.texture).__webglTexture,_.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ke=M.depthTexture;if(ge.__boundDepthTexture!==ke){if(ke!==null&&_.has(ke)&&(M.width!==ke.image.width||M.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(M)}}let Ae=M.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(me=!0);let Re=_.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Re[z])?Y=Re[z][$]:Y=Re[z],X=!0):M.samples>0&&k.useMultisampledRTT(M)===!1?Y=_.get(M).__webglMultisampledFramebuffer:Array.isArray(Re)?Y=Re[$]:Y=Re,L.copy(M.viewport),B.copy(M.scissor),K=M.scissorTest}else L.copy(F).multiplyScalar(ue).floor(),B.copy(Z).multiplyScalar(ue).floor(),K=te;if($!==0&&(Y=F0),be.bindFramebuffer(U.FRAMEBUFFER,Y)&&be.drawBuffers(M,Y),be.viewport(L),be.scissor(B),be.setScissorTest(K),X){let ge=_.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,ge.__webglTexture,$)}else if(me){let ge=z;for(let Ae=0;Ae<M.textures.length;Ae++){let Re=_.get(M.textures[Ae]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ae,Re.__webglTexture,$,ge)}}else if(M!==null&&$!==0){let ge=_.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ge.__webglTexture,$)}A=-1},this.readRenderTargetPixels=function(M,z,$,Y,X,me,ve,ge=0){if(!(M&&M.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=_.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ve!==void 0&&(Ae=Ae[ve]),Ae){be.bindFramebuffer(U.FRAMEBUFFER,Ae);try{let Re=M.textures[ge],ke=Re.format,Ge=Re.type;if(M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ge),!rt.textureFormatReadable(ke)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Ge)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=M.width-Y&&$>=0&&$<=M.height-X&&U.readPixels(z,$,Y,X,de.convert(ke),de.convert(Ge),me)}finally{let Re=E!==null?_.get(E).__webglFramebuffer:null;be.bindFramebuffer(U.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(M,z,$,Y,X,me,ve,ge=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=_.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ve!==void 0&&(Ae=Ae[ve]),Ae)if(z>=0&&z<=M.width-Y&&$>=0&&$<=M.height-X){be.bindFramebuffer(U.FRAMEBUFFER,Ae);let Re=M.textures[ge],ke=Re.format,Ge=Re.type;if(M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ge),!rt.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ie),U.bufferData(U.PIXEL_PACK_BUFFER,me.byteLength,U.STREAM_READ),U.readPixels(z,$,Y,X,de.convert(ke),de.convert(Ge),0);let ct=E!==null?_.get(E).__webglFramebuffer:null;be.bindFramebuffer(U.FRAMEBUFFER,ct);let wt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Um(U,wt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ie),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,me),U.deleteBuffer(Ie),U.deleteSync(wt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,z=null,$=0){let Y=Math.pow(2,-$),X=Math.floor(M.image.width*Y),me=Math.floor(M.image.height*Y),ve=z!==null?z.x:0,ge=z!==null?z.y:0;k.setTexture2D(M,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,ve,ge,X,me),be.unbindTexture()};let O0=U.createFramebuffer(),k0=U.createFramebuffer();this.copyTextureToTexture=function(M,z,$=null,Y=null,X=0,me=0){let ve,ge,Ae,Re,ke,Ge,Ie,ct,wt,_t=M.isCompressedTexture?M.mipmaps[me]:M.image;if($!==null)ve=$.max.x-$.min.x,ge=$.max.y-$.min.y,Ae=$.isBox3?$.max.z-$.min.z:1,Re=$.min.x,ke=$.min.y,Ge=$.isBox3?$.min.z:0;else{let Ot=Math.pow(2,-X);ve=Math.floor(_t.width*Ot),ge=Math.floor(_t.height*Ot),M.isDataArrayTexture?Ae=_t.depth:M.isData3DTexture?Ae=Math.floor(_t.depth*Ot):Ae=1,Re=0,ke=0,Ge=0}Y!==null?(Ie=Y.x,ct=Y.y,wt=Y.z):(Ie=0,ct=0,wt=0);let lt=de.convert(z.format),zt=de.convert(z.type),Te;z.isData3DTexture?(k.setTexture3D(z,0),Te=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(k.setTexture2DArray(z,0),Te=U.TEXTURE_2D_ARRAY):(k.setTexture2D(z,0),Te=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let ln=U.getParameter(U.UNPACK_ROW_LENGTH),nt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Dn=U.getParameter(U.UNPACK_SKIP_PIXELS),Zn=U.getParameter(U.UNPACK_SKIP_ROWS),yr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,_t.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_t.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Re),U.pixelStorei(U.UNPACK_SKIP_ROWS,ke),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ge);let jr=M.isDataArrayTexture||M.isData3DTexture,ft=z.isDataArrayTexture||z.isData3DTexture;if(M.isDepthTexture){let Ot=_.get(M),ki=_.get(z),Lt=_.get(Ot.__renderTarget),zi=_.get(ki.__renderTarget);be.bindFramebuffer(U.READ_FRAMEBUFFER,Lt.__webglFramebuffer),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,zi.__webglFramebuffer);for(let Qr=0;Qr<Ae;Qr++)jr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_.get(M).__webglTexture,X,Ge+Qr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_.get(z).__webglTexture,me,wt+Qr)),U.blitFramebuffer(Re,ke,ve,ge,Ie,ct,ve,ge,U.DEPTH_BUFFER_BIT,U.NEAREST);be.bindFramebuffer(U.READ_FRAMEBUFFER,null),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||_.has(M)){let Ot=_.get(M),ki=_.get(z);be.bindFramebuffer(U.READ_FRAMEBUFFER,O0),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,k0);for(let Lt=0;Lt<Ae;Lt++)jr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ot.__webglTexture,X,Ge+Lt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ot.__webglTexture,X),ft?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ki.__webglTexture,me,wt+Lt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ki.__webglTexture,me),X!==0?U.blitFramebuffer(Re,ke,ve,ge,Ie,ct,ve,ge,U.COLOR_BUFFER_BIT,U.NEAREST):ft?U.copyTexSubImage3D(Te,me,Ie,ct,wt+Lt,Re,ke,ve,ge):U.copyTexSubImage2D(Te,me,Ie,ct,Re,ke,ve,ge);be.bindFramebuffer(U.READ_FRAMEBUFFER,null),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ft?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Te,me,Ie,ct,wt,ve,ge,Ae,lt,zt,_t.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Te,me,Ie,ct,wt,ve,ge,Ae,lt,_t.data):U.texSubImage3D(Te,me,Ie,ct,wt,ve,ge,Ae,lt,zt,_t):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,me,Ie,ct,ve,ge,lt,zt,_t.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,me,Ie,ct,_t.width,_t.height,lt,_t.data):U.texSubImage2D(U.TEXTURE_2D,me,Ie,ct,ve,ge,lt,zt,_t);U.pixelStorei(U.UNPACK_ROW_LENGTH,ln),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,nt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Dn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Zn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,yr),me===0&&z.generateMipmaps&&U.generateMipmap(Te),be.unbindTexture()},this.initRenderTarget=function(M){_.get(M).__webglFramebuffer===void 0&&k.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?k.setTextureCube(M,0):M.isData3DTexture?k.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?k.setTexture2DArray(M,0):k.setTexture2D(M,0),be.unbindTexture()},this.resetState=function(){P=0,N=0,E=null,be.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};function zs(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new St,l=0;for(let h=0;h<n.length;++h){let d=n[h],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=n[u].attributes.position.count}c.setIndex(d)}for(let h in s){let d=p0(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);let g=p0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function p0(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new Qt(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let d=c/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){let x=h.getComponent(u,g);a.setComponent(u+d,g,x)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var m0=`<svg width="660" height="300" viewBox="0 0 660 300" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M116.214 5.31161C114.559 18.2955 113.099 33.3943 111.834 50.6078C110.569 67.8214 109.595 85.8218 108.914 104.609C108.33 123.298 108.038 141.446 108.038 159.053C108.038 171.447 108.281 184.382 108.768 197.857C109.352 211.235 110.082 223.776 110.958 235.481C111.834 247.186 112.807 256.58 113.878 263.662C110.763 264.843 106.383 266.367 100.738 268.236C95.1902 270.105 90.7129 271.728 87.3063 273.105C86.2357 272.515 85.311 271.876 84.5324 271.187C83.7537 270.499 82.8777 269.613 81.9044 268.531C83.6564 257.22 85.165 243.99 86.4303 228.842C87.793 213.694 88.815 197.611 89.4963 180.595C90.2749 163.578 90.6643 146.561 90.6643 129.544C90.6643 116.068 90.3723 102.101 89.7883 87.6415C89.3016 73.1822 88.5716 59.2638 87.5983 45.8864C86.625 32.4106 85.5057 20.4595 84.2404 10.033C88.9123 7.96741 93.8762 6.04933 99.1321 4.2788C104.388 2.50826 108.719 1.08199 112.126 0C112.807 0.590179 113.586 1.47545 114.462 2.6558C115.435 3.83616 116.019 4.72143 116.214 5.31161ZM172.715 62.5589C175.343 68.1656 177.338 74.9527 178.701 82.9201C180.161 90.8875 180.891 98.3631 180.891 105.347C180.891 116.265 179.236 127.724 175.927 139.725C172.617 151.627 167.556 162.742 160.743 173.07C154.027 183.398 145.462 191.808 135.047 198.3C124.633 204.694 112.369 207.89 98.2561 207.89C83.2671 207.89 70.8086 205.874 60.8808 201.841C50.953 197.808 43.0692 192.398 37.2293 185.611C31.4867 178.824 27.3988 171.25 24.9655 162.889C22.6296 154.528 21.4616 145.971 21.4616 137.217C21.4616 130.528 21.8022 123.397 22.4836 115.823C23.1649 108.249 23.5055 100.921 23.5055 93.8384C23.5055 89.2153 22.0456 85.4775 19.1256 82.625C16.2057 79.6741 9.83048 77.8544 0 77.1659V69.7886C8.85716 68.805 16.887 67.4771 24.0895 65.8049C31.2921 64.1327 37.0833 62.2147 41.4632 60.0507C43.7992 61.0343 45.7945 62.9524 47.4491 65.8049C49.2011 68.6574 50.077 74.2641 50.077 82.625C50.077 90.1006 49.6877 98.1664 48.9091 106.822C48.2277 115.478 47.8871 123.397 47.8871 130.577C47.8871 141.79 49.5417 151.922 52.851 160.971C56.1603 169.922 61.8541 177.054 69.9327 182.365C78.1085 187.578 89.4963 190.185 104.096 190.185C114.997 190.185 124.292 187.037 131.981 180.742C139.768 174.447 145.705 166.086 149.793 155.66C153.978 145.233 156.071 133.971 156.071 121.872C156.071 113.413 154.66 104.757 151.837 95.904C149.014 86.953 144.878 80.2643 139.427 75.838C142.931 73.3789 147.311 70.5755 152.567 67.4279C157.92 64.2803 162.398 61.7228 165.999 59.7556C167.264 60.3458 168.335 60.8376 169.211 61.231C170.184 61.6245 171.352 62.0671 172.715 62.5589Z" fill="#3B82F6"/>
<path d="M582.857 220.227L529.336 78.8105H557.143L596.312 189.103L632.193 78.8105H660L581.362 300H553.555L582.857 220.227Z" fill="#3B82F6"/>
<path d="M474.812 229.896C457.67 229.896 442.819 225.867 430.261 217.809L433.55 191.218C446.308 201.291 459.464 206.327 473.018 206.327C480.194 206.327 485.776 204.816 489.763 201.794C493.949 198.773 496.042 194.341 496.042 188.499C496.042 184.067 495.045 180.441 493.052 177.621C491.258 174.8 488.168 172.081 483.783 169.462C479.397 166.843 472.62 163.418 463.45 159.188C452.686 154.152 444.813 148.411 439.829 141.964C434.846 135.518 432.354 127.158 432.354 116.884C432.354 104.797 436.54 94.9263 444.912 87.2713C453.284 79.6163 464.547 75.7888 478.699 75.7888C493.052 75.7888 505.61 79.0119 516.374 85.4582L513.085 109.934C507.703 106.308 502.62 103.689 497.836 102.078C493.052 100.265 487.371 99.3581 480.792 99.3581C473.816 99.3581 468.334 100.869 464.347 103.891C460.361 106.912 458.367 111.143 458.367 116.582C458.367 122.021 460.062 126.151 463.45 128.971C467.038 131.791 473.915 135.518 484.082 140.151C498.234 146.598 508.201 153.145 513.982 159.792C519.762 166.239 522.653 174.8 522.653 185.477C522.653 199.377 518.367 210.255 509.796 218.112C501.224 225.968 489.563 229.896 474.812 229.896Z" fill="#3B82F6"/>
<path d="M293.019 15.3545H346.839C368.766 15.3545 385.809 21.1965 397.969 32.8805C410.328 44.5644 416.507 61.5867 416.507 83.9474C416.507 106.308 410.328 123.431 397.969 135.317C385.809 147.001 368.766 152.843 346.839 152.843H320.527V226.875H293.019V15.3545ZM344.447 127.46C373.55 127.46 388.102 112.956 388.102 83.9474C388.102 54.939 373.55 40.4347 344.447 40.4347H320.527V127.46H344.447Z" fill="#3B82F6"/>
</svg>
`;function g0(){let n=[],e=[],t=[],i=[[],[],[]],r=new Fe;function s(h,d){let u=n.length/3;return n.push(...h),r.set(d),e.push(r.r,r.g,r.b),d===li&&i[0].push(u),d===Zr&&i[1].push(u),d===hf&&i[2].push(u),u}function o(h,d,u=!1){let f,g;for(let[x,m,p=d]of h){let v=s(x,p),S=s(m,p);f!==void 0&&(u?t.push(f,g,v,g,S,v):t.push(f,v,g,g,v,S)),f=v,g=S}}function a(h,d,u,f){let g=s(d,u),x=h.map(m=>s(m,u));x.forEach((m,p)=>{let v=x[(p+1)%x.length];f?t.push(g,v,m):t.push(g,m,v)})}function c(h,d,u){let f=new St;f.setAttribute("position",new Qe(n,3)),f.setAttribute("color",new Qe(e,3)),f.setIndex(t),f.computeVertexNormals();let g=new At(f,u);return g.name=d,h.add(g),g}function l(h){let d=h.geometry.getAttribute("color"),u="azure";return f=>{if(f===u)return;u=f;let g=x0.get(f)??x0.get("azure");i.forEach((x,m)=>{r.setHex(g[m]);for(let p of x)d.setXYZ(p,r.r,r.g,r.b)}),d.needsUpdate=!0}}return{strip:o,cap:a,finish:c,paintHull:l}}function qr([n,e,t,i,r,s=0],[o,a],c){return[c*(e+o*i),t+a*r+s*o,n]}function Yr(n,e,t,i=1,r=1582916){let s=i<0;if(t.forEach((o,a)=>{let c=t[(a+1)%t.length];n.strip(e.map(l=>[qr(l,o,i),qr(l,c,i)]),o[2],s)}),r)for(let o of[e[0],e.at(-1)])n.cap(t.map(a=>qr(o,a,i)),qr(o,[0,0],i),r,o===e[0]===s)}var Di=14739701,Hs=12242928,Vs=9546188,li=1199346,Zr=862359,hf=16736533,Ni=4544888,rn=1911366,qn=528164,Bl=2026239,Tb=14811135,x0=new Map([["azure",[li,Zr,hf]],["solar",[16405260,8724760,16768854]],["mint",[44686,22625,9437146]],["nova",[8665087,4263831,16744365]],["coral",[16738444,10231639,16768145]]]);function Cb(n,e){Yr(n,[[-2.2,0,-.085,.075,.052],[-2.02,0,-.075,.225,.092],[-1.43,0,-.055,.367,.159],[-.82,0,-.034,.524,.215],[-.18,0,-.025,.626,.256],[.5,0,-.044,.607,.264],[.82,0,-.068,.536,.252],[1.56,0,-.22,.387,.161]],[[-.57,1,li],[.57,1,Di],[.82,.79,Hs],[1,.25,Vs],[1,.07,qn],[.95,-.08,Zr],[.82,-.6,rn],[.53,-1,Ni],[-.53,-1,rn],[-.82,-.6,Zr],[-.95,-.08,qn],[-1,.07,Vs],[-1,.25,Hs],[-.82,.79,Di]],1,Ni),Yr(n,[[1.548,0,-.215,.359,.114],[1.592,0,-.215,.332,.093]],[[-.83,1,rn],[.83,1,Ni],[1,.075,rn],[.68,-1,Vs],[-.68,-1,rn],[-1,.075,Ni]],1,qn);for(let t of[-1,1])e.strip([[[t*.022,-.173,1.594],[t*.022,-.221,1.594]],[[t*.284,-.183,1.594],[t*.233,-.231,1.594]]],Bl,t>0)}function Rb(){let n=new DOMParser().parseFromString(m0,"image/svg+xml"),e=new Path2D(n.querySelector("path").getAttribute("d")),t=document.createElement("canvas");t.width=579,t.height=285*3;let i=t.getContext("2d");i.scale(3,3),i.translate(6,6),i.fillStyle="white",i.fill(e,"nonzero");let r=new Do(t),s=new Pn({alphaMap:r,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),o=.243/.74,a=.658,c=a*Math.hypot(1,o),l=a*.77*t.width/t.height,h=new At(new Hn(l,c),s);return h.name="Psy deck mark",h.rotation.x=-Math.atan2(1,o),h.position.set(0,.184-o*.37+.002,1.19),h}function Ib(n,e){let t=new St,i=[],r=[],s=[[-1.61,.038,.075,.026],[-1.34,.197,.113,.128],[-.95,.308,.151,.246],[-.58,.359,.2,.311],[-.28,.372,.215,.343],[-.03,.366,.22,.344],[.26,.332,.22,.284],[.55,.262,.214,.168],[.737,.151,.203,.067],[.819,.057,.19,.017]],o=20;s.forEach(([c,l,h,d],u)=>{for(let f=0;f<=o;f++){let g=Math.PI*(f/o-.5),x=i.length/3;if(i.push(l*Math.sin(g),h+d*Math.cos(g),c),f&&u){let m=x-o-1;r.push(m-1,x-1,m,m,x-1,x)}}}),t.setAttribute("position",new Qe(i,3)),t.setIndex(r),t.computeVertexNormals();let a=new At(t,new vt({vertexShader:`
      varying vec3 n, v;
      void main() {
        vec4 p = modelViewMatrix * vec4(position, 1.);
        n = normalMatrix * normal;
        v = -p.xyz;
        gl_Position = projectionMatrix * p;
      }`,fragmentShader:`
      varying vec3 n, v;
      void main() {
        vec3 N = normalize(n), V = normalize(v);
        vec3 r = reflect(-V, N);
        float fresnel = pow(1. - clamp(dot(N, V), 0., 1.), 3.);
        vec3 shade = mix(vec3(.001,.008,.036), vec3(.004,.19,.42),
          smoothstep(.26, 1., r.y) * (.55 - .43 * r.x));
        float glint = r.x - r.z * .38;
        float streak = smoothstep(.875,.985,1. - abs(glint + .42));
        float line = smoothstep(.945,.99,1. - abs(glint + .64));
        shade += vec3(.54,.91,1.) * (
          .56 * fresnel + .12 * smoothstep(.92,.995, r.y) +
          (streak + line * .68) * smoothstep(.36,.84,r.y));
        gl_FragColor = vec4(shade, 1.);
        #include <colorspace_fragment>
      }`}));a.name="Polarized canopy",n.add(a),Yr(e,s.map(([c,l,h])=>[c,0,h-.032,l+.056,.044]),[[-.89,1,qn],[.89,1,Di],[1,.27,Hs],[.96,-1,rn],[-.96,-1,Hs],[-1,.27,Di]])}function Pb(n,e,t){Yr(n,[[-1.47,.33,-.046,.043,.039],[-.5,.596,-.076,.31,.102],[.46,.713,-.135,.46,.145],[1.205,.734,-.194,.39,.116]],[[-.93,1,Ni],[.93,1,li],[1,.41,rn],[.84,-1,qn],[-.84,-1,rn],[-1,.41,qn]],t);let i=[[-1.34,.491,-.046,.06,.044],[-.91,.663,-.036,.164,.092],[-.23,.83,-.035,.298,.195],[.38,.927,-.05,.393,.292],[.77,.97,-.06,.446,.342],[1.34,.995,-.067,.456,.346],[1.724,1,-.08,.403,.298],[1.79,1,-.08,.38,.269]];Yr(n,i,[[-.59,1,Di],[-.21,1.064,li],[.212,1.064,Di],[.29,1.05,li],[.37,1.038,Di],[.59,1,Di],[.88,.76,Hs],[1,.34,Vs],[1,.056,qn],[.983,-.078,li],[.842,-.725,Zr],[.599,-1,rn],[-.599,-1,Ni],[-.842,-.725,rn],[-.983,-.078,qn],[-1,.056,Vs],[-1,.34,Ni],[-.88,.76,Hs]],t);let r=(c,l)=>{let h=(l-.77)/.57,d=i[4].map((f,g)=>jo.lerp(f,i[5][g],h)),u=qr(d,[c,1-(c-.59)*.24/.29],t);return u[1]+=.005,u};for(let c=0;c<4;c++){let l=.801+.133*c;n.strip([[r(.61,l),r(.854,l+.042)],[r(.61,l+.073),r(.854,l+.115)]],rn,t<0)}let s=[[-.64,.802,-.045,.058,.054,.018],[.047,1.065,-.046,.135,.085,.018],[.75,1.29,-.035,.201,.114,.034],[1.26,1.432,.04,.197,.132,.11],[1.8,1.559,.117,.18,.115,.158],[2.124,1.723,.386,.076,.062,.076],[2.2,1.767,.495,.032,.033,.027]];Yr(n,s,[[-1,.3,rn],[-.51,.84,li],[-.14,1,Di],[.65,1,li],[1,.26,Zr],[.87,-.61,Ni],[.55,-1,rn],[-.55,-1,qn],[-1,-.38,qn]],t,li),n.strip([.34,.66].map(c=>{let l=s[4].map((h,d)=>jo.lerp(h,s[5][d],c));return l[2]+=.005,[qr(l,[-.14,1],t),qr(l,[.65,1],t)]}),hf,t<0);let o=[[-.643,1],[.643,1],[1,.507],[1,-.436],[.603,-1],[-.603,-1],[-1,-.436],[-1,.507]];function a(c,l,h,d,u,f){Yr(c,[[l,1,-.08,.381*h,.27*h],[d,1,-.08,.381*u,.27*u]],o.map(g=>[...g,f]),t,null)}a(n,1.79,1,1.878,.974,rn),a(n,1.878,.974,1.915,.967,Vs),a(n,1.915,.967,2.023,.892,Ni),a(n,2.023,.892,2.05,.832,rn),a(n,2.05,.832,2.05,.711,qn),a(e,2.05,.711,2.05,.598,Bl),a(n,2.05,.598,2.013,.542,Zr),a(e,2.013,.542,2.013,.456,44287),e.cap(o.map(([c,l])=>[t*(1+c*.174),-.08+l*.123,2.013]),[t,-.08,2.013],Tb,t>0)}function Lb(n){let e=[],t=[],i=[];function r(a,c,l,h,d,u,f,g){let x=e.length/3,m=new Fe(u);for(let p=-4;p<=4;p++){let v=p/4;if(e.push(a+v*h,-.08+l*d,c),t.push(m.r,m.g,m.b,f*(1-v*v)**3),g&&p>-4){let S=x+p+4;i.push(S-10,S-1,S,S-10,S,S-9)}}}for(let a of[-1,1]){for(let c=-4;c<=4;c++){let l=c/4;r(a,0,l,.675,.466,56319,.49*(1-l*l)**3,c>-4)}r(a,0,0,.245,0,Bl,0,!1),r(a,.1,0,.269,0,7536639,.94,!0),r(a,.196,0,.31,0,Bl,.907,!0),r(a,.535,0,.223,0,112639,.436,!0),r(a,1,0,.132,0,2461183,0,!0)}let s=new St;s.setAttribute("position",new Qe(e,3)),s.setAttribute("color",new Qe(t,4)),s.setIndex(i);let o=new At(s,new Pn({transparent:!0,vertexColors:!0,depthWrite:!1,blending:kr,toneMapped:!1,side:nn}));return o.material.forceSinglePass=!0,o.name="Ion exhaust",o.position.z=2.058,n.add(o),(a,c,l=0)=>{let h=jo.clamp(c,0,1),d=Math.sin(a*29)*.053+Math.sin(a*47)*.026;o.scale.z=(.138+h*1.37+l*1.6)*(1+d),o.material.opacity=Math.min(1,.637+h*.34+d+l*.21),o.material.color.setRGB(1+l*24,1+l*.5,1)}}function y0(){let n=new yn;n.name="Sky Relay";let e=g0(),t=g0();Cb(e,t),Ib(n,e),n.add(Rb());for(let r of[-1,1])Pb(e,t,r);let i=e.finish(n,"Ceramic fairings",new Fo({vertexColors:!0,specular:2373205,shininess:38}));return t.finish(n,"Running lights",new Pn({vertexColors:!0,toneMapped:!1})),n.userData.update=Lb(n),n.userData.setSkin=e.paintHull(i),n.userData.update(0,0),n}var Fl=5.25,Ol=3.6,kl=36,Db=n=>new Fe(n),ff=n=>new Pn({color:n}),df=n=>new Bo({color:n,metalness:.15,roughness:.43}),sn=(n,e,t,i=0,r=0,s=0)=>{let o=new At(n,e);return o.position.set(i,r,s),t.add(o),o};function _0(){let n=1822321;return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}var b0=`
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
float fbm(vec2 p){return noise(p)*.56+noise(2.07*p)*.27+noise(4.1*p)*.12+noise(8.6*p)*.05;}
`;function Nb(n){let e=new vt({depthWrite:!1,depthTest:!1,uniforms:{time:{value:0},aspect:{value:1},horizon:{value:.58},menu:{value:1},rush:{value:0}},vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 coord;uniform float time,aspect,horizon,menu,rush;
   ${b0}
   void main(){
     vec2 p=coord;
     float y=p.y-horizon;
     vec3 sky=mix(vec3(.83,.96,1.),vec3(.26,.66,.985),smoothstep(-.04,.18,y));
     sky=mix(sky,vec3(.126,.306,.81),smoothstep(.06,.44,y));
     sky=mix(sky,vec3(.16,.22,.68),.28*(1.-p.x));
     if(rush>0.){
       vec3 dusk=mix(vec3(1.,.73,.56),vec3(.48,.22,.76),smoothstep(-.025,.18,y));
       sky=mix(dusk,vec3(.041,.07,.35),smoothstep(.07,.37,y));
       sky+=vec3(.26,.075,.04)*smoothstep(.48,.93,p.x)*exp(-abs(y-.09)*8.);
     }
     vec2 star=(p+vec2(time*.0005,0.))*vec2(aspect,1.)*80.;
     sky+=step(.975,hash(floor(star)))*smoothstep(.065,0.,length(fract(star)-.5))*.5*smoothstep(.08,.25,y);
     vec2 focal=vec2(mix(.73,.69,menu),horizon+.225);
     vec2 q=(p-focal)*vec2(aspect,1.)/min(.196,.195*aspect);
     float r=length(q);
     vec2 u=mat2(.946,-.324,.324,.946)*q;
     float ring=length(u*vec2(1.,5.6));
     sky+=.11*vec3(.64,.8,1.)*exp(-abs(1.-r)*2.5);
     if(r<=1.){
       vec3 n=vec3(u,sqrt(1.-r*r));
       float l=max(0.,dot(n,normalize(vec3(.84,.8,.28))));
       float gas=fbm(vec2(u.x*1.5,u.y*22.5+sin(u.x*1.8)*.32));
       vec3 planet=mix(vec3(.19,.36,.88),vec3(.89,.98,1.),l*.84+gas*.25);
       if(rush>0.)planet=mix(vec3(.14,.08,.61),vec3(1.,.67,.45),l*.78+gas*.34);
       planet+=.24*pow(1.-n.z,1.4);
       sky=mix(sky,planet,.85*smoothstep(-.02,.12,y));
     }
     if((r>1.||u.y<0.) && ring>1.19 && ring<2.06){
       float bands=(.5+.5*sin(ring*140.))*.18+.75;
       float rings=step(1.24,ring)*step(ring,1.61)*.7+step(1.65,ring)*step(ring,1.73)*.6+step(1.79,ring)*step(ring,1.81)+step(1.85,ring)*step(ring,2.04)*.25;
       sky=mix(sky,vec3(.99,.975,.93),rings*bands*smoothstep(.015,.145,y));
     }
     vec2 w=vec2(p.x*aspect*7.+time*.012,y*27.);
     float clouds=fbm(w+fbm(w*.41)*2.55);
     float bank=smoothstep(.25,.69,clouds-y*2.1+.17);
     vec3 cloud=mix(vec3(.98,.998,1.),mix(vec3(1.,.8,.62),vec3(.42,.28,.77),smoothstep(.02,.31,y)),rush);
     sky=mix(sky,cloud,.89*bank*smoothstep(-.08,.045,y));
     float sun=length((p-vec2(.89,horizon+.069))*vec2(aspect,1.));
     sky+=vec3(1.,.83,.41)*(.25*exp(-sun*6.)+.6*smoothstep(.034,.032,sun));
     gl_FragColor=vec4(sky,1.);
   }`}),t=sn(new Hn(2,2),e,n);return t.frustumCulled=!1,t.renderOrder=-100,e.uniforms}function Ub(n){let e=new vt({uniforms:{travel:{value:0},time:{value:0},rush:{value:0}},vertexShader:"varying vec3 world; void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}",fragmentShader:`varying vec3 world;uniform float travel,time,rush;
   ${b0}
   void main(){
    vec2 xz=vec2(world.x,world.z-travel);float d=length(world-cameraPosition);
    float swell=noise(xz*vec2(.21,.69)+time*.29);
    float chop=noise(xz*vec2(.45,3.5)+time*.4+2.6*swell);
    vec3 col=mix(vec3(.018,.29,.71),vec3(.045,.82,.94),.8*swell+chop*.34);
    col=mix(col,vec3(.72,.97,1.),smoothstep(.82,.88,chop*.78+swell*.27)*.8);
    float reflection=max(0.,1.-abs(normalize(world-cameraPosition).x-.55+.18*(swell-.55))*8.);
    col+=vec3(.76,.89,.95)*reflection*chop;
    if(rush>0.){
      col=mix(vec3(.04,.09,.43),vec3(.27,.41,.85),swell*.63+chop*.52);
      col+=vec3(1.,.5,.11)*reflection*chop;
      col+=vec3(.8,.49,.76)*smoothstep(.79,.9,chop*.78+swell*.27);
    }
    float x=abs(xz.x);
    if(x<8.){
      col=mix(col,mix(vec3(.052,.257,.61),vec3(.075,.025,.28),rush),.43);
      float line=min(abs(x-2.625),abs(x-7.875));
      col+=vec3(.45,.88,1.)*(1.-smoothstep(.025,.115,line))*(.4+step(.37,fract(xz.y/6.))*.42);
      col+=vec3(.27,.67,.99)*smoothstep(7.63,7.9,x);
      col+=vec3(.047,.11,.18)*(1.-smoothstep(.025,.09,abs(fract(xz.y/8.)-.5)));
    }
    col=mix(col,mix(vec3(.76,.94,1.),vec3(.93,.64,.78),rush),smoothstep(12.,140.,d));
    gl_FragColor=vec4(col,1.);
   }`}),t=sn(new Hn(1100,700),e,n,0,0,-280);return t.rotation.x=-Math.PI/2,e.uniforms}function Bb(n){let e=_0(),t=[];function i(f,g,x,m){let p=Db(m).multiplyScalar(.87+e()*.18);t.push(...f,...g,...x,p.r,p.g,p.b)}for(let f of[-1,1])for(let g=0;g<37;g++){let x=-e()*350,m=g>=19,p=m?15+e()*22:3+e()*7,v=f*(p+(m?34+e()*60:12+e()*23)),S=m?11+e()*29:2+e()*11,w=[],I=(e()-.5)*.6,C=8,D=Array.from({length:C},()=>.8+e()*.36);for(let[y,b]of[[1.22,-.1],[1,.08],[.72,.61],[.66,.72],[.21,1]])w.push(D.map((V,P)=>{let N=2*Math.PI*P/C;return[v+p*(Math.cos(N)*y*V+b*I),b*S*(.89+e()*.22),x+p*Math.sin(N)*V*y]}));for(let y=0;y<C;y++){let b=(y+1)%C;for(let V=0;V<4;V++){let P=w[V],N=w[V+1],E=m?["#729dd6","#6184bc","#a4d5ec","#d3efff"][V]:["#faebca",y<3?"#396590":"#35527a","#24b4a6",y%2?"#85d89a":"#73caa0"][V];i(P[y],N[y],N[b],E),i(P[y],N[b],P[b],E)}i(w[4][y],[v+I*p,S*1.1,x],w[4][b],m?"#e3f6ff":"#99efa2")}}let r=[],s=[];for(let f=0;f<t.length;f+=12){r.push(...t.slice(f,f+9));for(let g=0;g<3;g++)s.push(...t.slice(f+9,f+12))}let o=new St;o.setAttribute("position",new Qe(r,3)),o.setAttribute("color",new Qe(s,3)),o.computeVertexNormals();let a=new Oo({side:nn,vertexColors:!0,flatShading:!0}),c=[];for(let f of[-350,0,350]){let g=new yn;g.userData.offset=f,g.add(new At(o,a)),n.add(g),c.push(g)}let l=[],h=[],d=[],u=[];for(let f of[-1,1])for(let g=0;g<44;g++){let x=f*8.55,m=-g*350/44,p=g%4===0;l.push(new Or(.28,.48,.66,8).translate(x,.22,m)),h.push(new Or(.15,.29,p?4:.85,8).translate(x,p?2.44:.9,m)),u.push(new Or(.16,.18,.26,8).translate(x,p?4.47:1.35,m)),p&&(d.push(new ii(.08,2.95,.74).translate(x,2.78,m+.35)),h.push(new ii(.1,.28,.75).translate(x,3.5,m+.35)))}for(let[f,g]of[[l,2112105],[h,15989759],[d,1532154],[u,16740389]]){let x=zs(f),m=df(g);for(let p of c)p.add(new At(x,m))}return{groups:c,land:a}}function Fb(n){let e=new yn;n.add(e);let t=df(2639233),i=df(15399167),r=ff(7995383),s=ff(16777215),o=ff(16748852);sn(new ri(2.73,.206,8,64),t,e),sn(new ri(2.48,.083,8,64),r,e,0,0,.035),sn(new ri(2.377,.024,6,64),s,e);let a=[],c=[],l=[];for(let d=0;d<8;d++){let u=d*Math.PI/4;a.push(new ri(2.73,.232,8,12,.605).rotateZ(u+.09)),c.push(new ri(2.73,.234,8,4,.051).rotateZ(u+.015)),l.push(new ri(2.73,.238,8,4,.057).rotateZ(u+.61))}sn(zs(a),i,e),sn(zs(l),o,e),sn(zs(c),r,e);let h=sn(new Uo(2.4,3.31,64),new vt({uniforms:{tint:{value:new Fe(.06,.88,1)}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec3 p;uniform vec3 tint;void main(){gl_FragColor=vec4(tint,.33*exp(-4.5*abs(length(p.xy)-2.5)));}",transparent:!0,blending:kr,depthWrite:!1}),e);return e.userData={glow:s,energy:r,wash:h,white:i},e}function Ob(n,e){let t=new yn,i=new vt({transparent:!0,depthWrite:!1,vertexShader:`varying float rim,scan;
   void main(){
     vec4 p=modelViewMatrix*vec4(position,1.);
     rim=1.-abs(dot(normalize(-p.xyz),normalize(normalMatrix*normal)));
     scan=position.y*10.+position.z*1.85;
     gl_Position=projectionMatrix*p;
   }`,fragmentShader:`varying float rim,scan;
   void main(){
     float line=smoothstep(.6,.96,fract(scan));
     vec3 ink=mix(vec3(.54,.11,.93),vec3(1.,.56,.91),line);
     gl_FragColor=vec4(mix(ink,vec3(1.,.92,1.),rim*rim),.34+.28*line+.35*rim);
   }`});for(let o of["Ceramic fairings","Polarized canopy"])sn(e.getObjectByName(o).geometry,i,t);let r=new Pn({color:16763642,transparent:!0,opacity:.88,depthWrite:!1});sn(e.getObjectByName("Running lights").geometry,r,t);let s=[];for(let o of[-1,1])for(let a of[.89,1.1])s.push(new ii(.38,.074,.05).rotateZ(o*.46).translate(o*.16,a,0));return sn(zs(s),r,t),t.scale.setScalar(.8),n.add(t),t}function v0(n){let e=[],t=[],i=[],r=_0();for(let o=0;o<n;o++){let a=(o+r())*2*Math.PI/n,c=r(),l=r();for(let d=0;d<4;d++)e.push(a,c,l);t.push(-1,0,1,0,-1,1,1,1);let h=4*o;i.push(h,h+1,h+2,h+1,h+3,h+2)}let s=new St;return s.setAttribute("position",new Qe(e,3)),s.setAttribute("uv",new Qe(t,2)),s.setIndex(i),s}function kb(n){let e={transparent:!0,side:nn,depthWrite:!1,fragmentShader:"varying vec4 ink;void main(){gl_FragColor=ink;}"},t=sn(v0(48),new vt({...e,uniforms:{burst:{value:0},boost:{value:0}},vertexShader:`uniform float burst,boost;varying vec4 ink;
   void main(){
     float t=1.-burst;
     float s=position.z;
     vec2 dir=vec2(cos(position.x),sin(position.x));
     float d=1.34+position.y*.84+t*(1.21+2.1*s);
     vec2 p=dir*(d+uv.y*(.17+.58*s)*burst);
     p+=vec2(dir.y,-dir.x)*uv.x*(.018+.054*s)*burst*(.1+.9*uv.y);
     p.y-=t*t*.89;
     vec3 tint=mix(vec3(.3,1.,1.),vec3(1.,.78,.24),step(.77-boost*.62,position.y));
     ink=vec4(mix(tint,vec3(1.),uv.y*.94),burst*(.32+.68*uv.y));
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,t*(1.3+position.y),1.);
   }`}),n),i=sn(v0(70),new vt({...e,depthTest:!1,uniforms:{time:{value:0},boost:{value:0},combo:{value:0},horizon:{value:.56}},vertexShader:`uniform float time,boost,combo,horizon;varying vec4 ink;
   void main(){
     vec2 dir=vec2(cos(position.x),sin(position.x));
     float s=position.z;
     float t=fract(time*(.85+s)+position.y);
     float radius=.48+.83*t*t-boost*.19;
     float length=(.06+.18*s+.38*boost)*t;
     vec2 p=dir*(radius+uv.y*length);
     p+=vec2(dir.y,-dir.x)*uv.x*(.001+.004*s)*uv.y*t;
     p.y+=2.*horizon-1.;
     float opacity=(.08+.14*combo+.49*boost)*t*uv.y;
     ink=vec4(mix(vec3(.42,.96,1.),vec3(1.,.92,.64),boost),opacity);
     gl_Position=vec4(p,0.,1.);
   }`}),n);for(let r of[i,t])r.frustumCulled=!1,r.material.forceSinglePass=!0;return i.renderOrder=5,{wind:i,sparks:t}}function S0(n){let e=new Dl({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"});e.outputColorSpace=jt;let t=new Ro,i=new Yt(54,1,.14,520);t.fog=new Co(12115962,.014),t.add(new Vo(14938111,9285374,1.95));let r=new Ls(16775138,2.35);r.position.set(8,15,-4),t.add(r);let s=new Ls(14939647,1.05);s.position.set(-6,3,8),t.add(s);let o=Nb(t),a=Ub(t),c=Bb(t),l=y0();t.add(l);let h=Ob(t,l),{wind:d,sparks:u}=kb(t),f=Array.from({length:Math.ceil(150/kl)+1},()=>Fb(t)),g=sn(new Hn(5,8),new vt({vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.015,.12,.32,.42*max(0.,1.-length(p)*2.4));}",transparent:!0,depthWrite:!1}),t);g.rotation.x=-Math.PI/2;let x=0,m=0,p=1,v=0;return function({dt:w,travel:I,position:C,turn:D,course:y,active:b,hit:V,gateIndex:P,firstGate:N=0,speed:E=0,reduced:A=!1,route:T=null,ghostLane:L=null,boost:B=0,combo:K=0,skin:q="azure",burst:J=0}){let ee=n.clientWidth,ne=n.clientHeight;if(ee!==x||ne!==m){if(x=ee,m=ne,!x||!m)return;e.setPixelRatio(Math.min(devicePixelRatio||1,1.65,1920/x)),e.setSize(x,m,!1)}let ue=x/m,G=ue<1.04,H=!!T,F=b&&!A?on(B,0,1):0;A||(v+=w),p+=(+!b-p)*(A?1:1-Math.exp(-w*5));let Z=b?I*kl:0,te=(C-1)*Fl,he=9.1+Math.max(0,1.6-ue)*5.35-p*(G?1.85:.36);i.aspect=ue,i.fov=52+on((1.38-ue)*30,0,24)+E*3+F*4;let ae=.092+(1-p)*.035;i.position.set(te*.58,6.92+Math.max(0,1.45-ue)*3,he),i.rotation.set(-ae,0,0),i.setViewOffset(x,m,G?0:-x*.175*p,G?-m*.115*p:0,x,m),i.updateProjectionMatrix();let xe=.5+.5*Math.tan(ae)/Math.tan(i.fov*Math.PI/360)+(G?-.115*p:0);o.aspect.value=ue,o.time.value=v,o.horizon.value=xe,o.menu.value=p,a.time.value=v,a.travel.value=Z,o.rush.value=a.rush.value=Number(H),t.fog.color.setHex(H?15703483:12115962),c.land.color.setHex(H?13211380:16777215);for(let Ce of c.groups)Ce.position.z=Ce.userData.offset+Z%350;let Ze=A?0:Math.sin(v*2.3)*.075;if(l.position.set(te,Ol+Ze,0),l.rotation.set(.025+Ze*.075,-D*.095,-D*.36),l.userData.setSkin(q),l.userData.update(A?0:v,E,F),g.position.set(te,.028,.5),h.visible=H&&b&&Number.isFinite(L),h.visible&&h.position.set((L-1)*Fl,Ol+.11,-6),d.visible=b&&!A&&E>0&&(H||F>0),d.visible){let Ce=d.material.uniforms;Ce.time.value=v,Ce.boost.value=F,Ce.combo.value=on(K/8,0,1),Ce.horizon.value=xe}if(u.visible=b&&!A&&J>0&&P>N,u.visible){let Ce=H?T[P-1]:Vt(y,P-1);u.position.set((Ce-1)*Fl,Ol,0),u.material.uniforms.burst.value=on(J,0,1),u.material.uniforms.boost.value=F}let Be=b?Math.max(N,P-1):0,Ke=Math.round((I-P)*100),et=H&&b&&Vi(Ke);for(let Ce=0;Ce<f.length;Ce++){let We=Be+Ce,U=f[Ce],ht=b?(We+1-I)*kl:13+We*kl;if(U.visible=We<(H?T.length:Kn)&&ht>-3.8&&ht<150,!U.visible)continue;U.position.set(((H?T[We]:Vt(y,We))-1)*Fl,Ol+.37*p,-ht);let tt=We<P,rt=et&&We===P,{energy:be,wash:R,white:_}=U.userData;be.color.setHex(tt?V?8716226:16734296:rt?16757009:We===P?61423:9685759),_.color.setHex(rt?16763960:15399167),R.visible=We===P,rt?R.material.uniforms.tint.value.setRGB(1,.54,.04):R.material.uniforms.tint.value.setRGB(.06,.88,1)}e.render(t,i)}}var Pe=n=>document.getElementById(n),Ye=(n,e)=>{Pe(n).textContent=e},Mt=(n,e)=>Pe(n).addEventListener("click",e),pf="sky-relay:last:stg:"+1579,M0=matchMedia("(prefers-reduced-motion: reduce)"),Vl=["rushLobby","rushResult","badRush","studioPanel","gameShelf","hangarPanel","miniGame"],zb={...Object.fromEntries(Vl.map(n=>[n,n])),team:"team",menu:"welcome",run:"hud",paused:"pauseMenu",wallet:"wallet",result:"result",failed:"failed"},at,E0,Rt=fn[0],cn=null,Ft,it,ia,fr=!1,fi=0,pr=1,Bi=1,dr=0,ui=0,Ws,hi=!1,Sn,Kr,Gs=!1,na=!1,Mn=()=>!!it?.context.cid,Xs=!1,ut,Tt=!1,mr=0,$r=0,Oi=jf({show:di,home:()=>gr(),tone:wn,canBoost:()=>at==="run"&&Tt&&!ui,launch(){Ft?.close(),cn=it=Ft=Sn=ut=null,Tt=!0,pr=Bi=1,mr=$r=dr=fi=0,hi=!1,ui=2.09,Ye("countdown","3"),Ye("hit",""),Pe("hit").className="",di("run"),wn(480),document.hidden&&Zs()}}),Ui=Oi.rush,Yn=()=>Tt?Ui.count:ut?ut.count:it?.receipts.length||0,qs=Np({course:()=>Rt,selectCourse:n=>{Rt=fn.find(e=>e.code===n)},display:()=>{di("team"),Pe("log").hidden=!0},flyLeg:(n,e,t)=>{ut={role:e,moves:t,count:e*4},Pe("log").hidden=!1,zl(n)},home:()=>gr()});Mt("duo",qs.lobby);var A0=n=>String(n).padStart(2,"0"),Vb=Array.from({length:Kn},()=>Pe("lights").appendChild(document.createElement("span")));function di(n){Xs&&!["gameShelf","miniGame","failed"].includes(n)&&(n="failed"),at=n,n==="run"||n==="paused"||(Tt=!1);let t=Vl.includes(n);Pe("platformNav").hidden=!(n==="menu"||t&&n!=="miniGame"),Pe("rushHUD").hidden=Pe("rushFoot").hidden=Pe("boostKey").hidden=!Tt,Pe("log").hidden=t||Tt||n==="team"||n==="failed",document.body.dataset.view=n,document.body.classList.toggle("racing",Tt),document.querySelectorAll("#platformNav button").forEach(i=>{i.classList.toggle("current",{games:"gameShelf",studio:"studioPanel",hangar:"hangarPanel"}[i.id]===n)}),Pe("stage").dataset.phase=n;for(let[i,r]of Object.entries(zb))Pe(r).hidden=i!==n;n==="run"&&document.activeElement?.blur()}function Hl(n){Ft?.close(),qs.reset(),Ye("reason",n),di("failed")}function wn(n,e=.12,t=0){if(!Kr||!Gs)return;let i=Kr.currentTime+t,r=Kr.createOscillator(),s=Kr.createGain();s.gain.setValueAtTime(1e-4,i),s.gain.exponentialRampToValueAtTime(.08,i+.01),s.gain.exponentialRampToValueAtTime(1e-4,i+e),r.frequency.value=n,r.connect(s).connect(Kr.destination),r.start(i),r.stop(i+e)}Mt("audio",async()=>{try{Kr??=new AudioContext,await Kr.resume(),Gs=!Gs,Pe("audio").querySelector("use").setAttribute("href",Gs?"#sound":"#silent"),Pe("audio").setAttribute("aria-pressed",String(Gs)),Pe("audio").setAttribute("aria-label",Gs?"Mute sound":"Enable sound"),wn(660)}catch{Pe("audio").hidden=!0}});Pe("fullscreen").hidden=!document.fullscreenEnabled;Mt("fullscreen",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Pe("fullscreen").hidden=!0}});function Gl(n){let e=(fn.indexOf(Rt)+n+fn.length)%fn.length;Rt=fn[e],Ye("routeName",A0(e+1)+" / "+Rt.name),wn(400+e*70)}function Jr(n){return Vt(ut?ut.moves:it.receipts[n].moves,n)===Vt(Rt.code,n)}function Ys(){Vb.forEach((n,e)=>{n.className=e<Yn()?Jr(e)?"hit":"miss":""}),Ye("logLabel",ut?ut.role?"Wing":"Captain":Sn?"Settled":Mn()?"Psy Staging":Yn()?"Signed locally":"Local session")}function gr(n=!0){if(n&&location.hash)try{history.replaceState(null,"",location.pathname+location.search)}catch{}Oi.reset(),Tt=!1,mr=$r=0,qs.reset(),ut=null,Pe("log").hidden=!1,Ft?.close(),Ft=it=Sn=null,fr=!1,dr=0,pr=Bi=1,Gl(0),Ys(),Pe("recover").hidden=!ia,di("menu")}function T0(){Ye("score",fi+" / "+Kn),Ye("nextRing","Ring "+A0(Yn()+1)),Ye("direction",gi(Vt(Rt.code,Yn())))}function zl(n){Tt=!1,mr=$r=0,ut||(Ft.bind(n),it={context:n,publicKey:Ft.publicKey,routeKey:Ft.routeKey,receipts:[]}),Sn=null,pr=Bi=1,dr=ut?.count||0,fi=ut?Array.from({length:ut.count},(e,t)=>Number(Jr(t))).reduce((e,t)=>e+t,0):0,hi=!1,ui=2.09,Ye("hudCourse",ut?ut.role?"Wing \xB7 5\u20138":"Captain \xB7 1\u20134":Rt.name),Ye("countdown","3"),Ye("hit",""),Pe("hit").className="",T0(),Ys(),di("run"),wn(440),document.hidden&&Zs()}function C0(){try{Ft?.close(),Ft=Uu(),zl(Zf(Rt.code))}catch(n){Hl(n.message)}}function mf(){Ft?.close(),cn=it=Sn=null,fr=!1,Ys(),Ye("progress","Contract "+1579+" \xB7 Two wallet transactions"),Pe("open").disabled=!1579,Ye("open","Connect wallet"),Pe("getWallet").hidden=!!window.psy,di("wallet")}Mt("open",async()=>{if(Pe("open").disabled)return;Pe("open").disabled=Pe("back").disabled=!0;let n=e=>Ye("progress",e);try{if(!cn)n("Connect your Staging account in Psy Wallet\u2026"),cn=await Tr(),Ft=Uu(),n("Pilot "+cn.uid+" \xB7 "+Rt.name+" \xB7 Contract "+1579),Ye("open","Open session");else if(fr){n("Checking the session on Staging\u2026");let e=await gp(1579,cn.uid,Rt.code,Ft.publicKey,Ft.routeKey);if(fr=!1,!e){n("No matching session yet. Check Psy Wallet activity before opening a new one."),Ye("open","Open session");return}zl(e.context)}else{let{context:e}=await xp(1579,cn,Rt.code,Ft.publicKey,Ft.routeKey,n);fr=!1,zl(e)}}catch(e){fr||=!!e.pending,n(e.message),fr||(cn=null,Ft?.close()),Ye("open",fr?"Check session":"Connect wallet")}finally{Pe("open").disabled=Pe("back").disabled=!1}});function R0(n=!1){if(!fo(it))return Hl("Could not verify all eight signatures. This run cannot settle.");na=n,fi=An(Rt.code,it.receipts.at(-1).moves);let e=!1;if(Mn()&&!n){ia=it;try{localStorage.setItem(pf,JSON.stringify(it)),e=!0}catch{try{localStorage.removeItem(pf)}catch{}}}Ys(),Pe("goRush").hidden=Mn(),Ye("finishLabel",Rt.name+(Mn()?" \xB7 Staging \xB7 Round "+it.context.round:" \xB7 Practice")),Ye("finishTitle",fi===Kn?"Perfect flight":fi+" of 8 rings"),Pe("breakdown").replaceChildren(...it.receipts.map((t,i)=>{let r=document.createElement("span");return r.textContent=Jr(i)?"\u2713":"\xD7",r.className=Jr(i)?"hit":"",r.title="Ring "+(i+1)+" \xB7 "+gi(Vt(t.moves,i))+" \xB7 "+(Jr(i)?"Hit":"Miss"),r.setAttribute("aria-label",r.title),r})),Ye("report",Mn()?"Eight signatures verified. Settle before checkpoint "+(it.context.deadline+1)+" with pilot "+it.context.uid+".":"Eight moves signed and verified on this device. Start a new Staging flight to record a score on Psy."),Ye("outcome",Mn()?n?"Check the saved round on Staging. No wallet needed for this check.":e?"Replay saved in this browser.":"Storage unavailable. Export your replay before leaving.":""),Pe("settle").hidden=!1,Ye("settle",Mn()?n?"Check run":"Settle run":"Psy Staging"),Ye("again","Fly again"),Pe("again").className="outline",di("result")}Mt("settle",async()=>{if(!Mn())return mf();if(Pe("settle").disabled)return;Pe("settle").disabled=Pe("again").disabled=Pe("home").disabled=!0;let n=e=>Ye("outcome",e);try{if(na){if(n("Reading the saved round on Staging\u2026"),Sn=await bp(it),na=!1,!Sn){n("Round open. Check wallet activity before signing."),Ye("settle","Settle run");return}}else{if(!cn&&(n("Connect the wallet that opened this round\u2026"),cn=await Tr(),cn.uid!==it.context.uid))throw Error("Reconnect pilot "+it.context.uid+".");Sn=await Sp(cn,it,n)}Ye("report","Settled on Psy Staging \xB7 "+fi+"/8 rings \xB7 Best "+Sn.best+"/8"),n("Confirmed state at checkpoint "+Sn.cp+" \xB7 "+Sn.finished+" settled"),Pe("settle").hidden=!0,Pe("again").className="primary",Ys(),wn(880,.22)}catch(e){n(e.message),na||=!!e.pending,Ye("settle",na?"Check status":"Retry settlement"),e.pending||(cn=null)}finally{Pe("settle").disabled=Pe("again").disabled=Pe("home").disabled=!1}});Mt("download",()=>{let n=URL.createObjectURL(new Blob([JSON.stringify(it,null,2)+`
`],{type:"application/json"})),e=document.createElement("a");e.href=n,e.download="sky-relay-"+(Mn()?it.context.uid+"-"+it.context.round:"practice")+".json",e.click(),setTimeout(()=>URL.revokeObjectURL(n),3e3)});Mt("recover",()=>{ia&&(it=ia,Rt=fn.find(n=>n.code===it.context.course),cn=null,R0(!0))});Mt("prev",()=>Gl(-1));Mt("next",()=>Gl(1));Mt("fly",C0);Mt("online",mf);Mt("back",gr);Mt("home",gr);Mt("again",()=>Mn()?mf():C0());Mt("retry",()=>location.reload());function Wl(n){if(at!=="run")return;let e=on(pr+n,0,2);e!==pr&&wn(240+e*50,.075),pr=e}function Zs(){at==="run"&&(Ye("pauseMode",Tt?"Rush \xB7 "+Yn()+" / 16":Rt.name+" \xB7 "+Yn()+" / 8"),Ye("pauseHelp",Tt?"Steer with arrows or tap either side. Press Space or tap Boost once when the ring turns gold.":ut?"Your partner needs this leg. Ending the run discards your key.":Mn()?"The Staging deadline still applies. Ending now discards your signing key.":"Use the arrow keys or tap either side to switch lanes. Aim for the center of each ring."),di("paused"))}function I0(){at==="paused"&&(Ws=performance.now(),di("run"))}Mt("pauseBtn",Zs);Mt("resume",I0);Mt("quit",()=>Tt?Ui.leave():gr());Mt("left",()=>Wl(-1));Mt("right",()=>Wl(1));Pe("sea").addEventListener("pointerdown",n=>{n.button===0&&Wl(n.clientX<innerWidth/2?-1:1)});document.addEventListener("visibilitychange",()=>{document.hidden&&Zs(),Ws=performance.now()});document.addEventListener("keydown",n=>{if(Pe("inspector").open||n.ctrlKey||n.altKey||n.metaKey||n.repeat||n.target.matches?.("input, textarea, select")||n.target.isContentEditable)return;let e=n.code;if(at==="miniGame")return;if(e==="Escape"&&Vl.includes(at)){gr();return}if(Tt&&at==="run"&&e==="Space"){n.preventDefault(),Ui.boost();return}if(at!=="run"&&at!=="menu"&&at!=="paused")return;let t=["KeyA","ArrowLeft"].includes(e)?-1:["KeyD","ArrowRight"].includes(e)?1:0;if(t)at==="menu"&&Gl(t),at==="run"&&Wl(t);else if(e==="KeyP"||e==="Escape"||e==="Space"&&n.target.tagName!=="BUTTON")if(at==="run")Zs();else if(at==="paused")I0();else return;else return;n.preventDefault()});Mt("log",()=>{if(Zs(),ut){Ye("sessionInfo","Duo relay \xB7 "+(ut.role?"Wing":"Captain")+" \xB7 "+Rt.name),Pe("records").replaceChildren(...Array.from({length:ut.count},(n,e)=>{let t=document.createElement("li");return t.textContent=gi(Vt(ut.moves,e))+" \xB7 "+(Jr(e)?"Hit":"Miss"),t})),Ye("chainInfo","Each pilot reviews the result before signing. Both signatures are required."),Pe("inspector").showModal();return}Ye("sessionInfo",Mn()?"Contract "+1579+" \xB7 Pilot "+it.context.uid+" \xB7 Round "+it.context.round+" \xB7 Deadline "+it.context.deadline:"Each ring signs the lane history so far with a temporary key. Practice stays on this device."),Pe("records").replaceChildren(...(it?.receipts||[]).map((n,e)=>{let t=document.createElement("li");return t.textContent=gi(Vt(n.moves,e))+" \xB7 "+(Jr(e)?"Hit":"Miss")+" \xB7 Signed "+n.signature[7].toString(16).padStart(8,"0")+"\u2026",t})),Ye("chainInfo",Sn?"Confirmed on Psy Staging at checkpoint "+Sn.cp+".":Mn()?"Local signatures only. Settlement has not been verified here.":"On Staging, approve the session once and confirm the completed flight in your wallet."),Pe("inspector").showModal()});Mt("exitLog",()=>Pe("inspector").close());function w0(n){Ye("hit",n),Pe("hit").className="",Pe("hit").offsetWidth,Pe("hit").className="flash"}function Hb(){if(Tt){let i=Ui.gate(Bi);hi=i.hit,hi&&(mr=1),i.charged&&($r=1),Tt&&(w0(i.msg),wn(hi?(i.charged?850:450)+i.combo*14:150,.14));return}let n=Yn(),e=Vt(Rt.code,n),t=da(Bi,e);if(ut)ut.moves+=t*4**n,ut.count++;else{let i=Ft.record(t);if(!Bu(it.context,it.publicKey,i,it.routeKey))throw Error("Invalid move signature.");it.receipts.push(i)}if(hi=e===t,hi&&(fi++,mr=1),Ys(),wn(hi?440*2**(fi/12):155,.19),ut&&Yn()===(ut.role+1)*4){wn(880,.2,.15),qs.finishLeg(ut.moves),ut=null;return}if(Yn()===Kn){fi===Kn&&(wn(880,.2,.15),wn(1320,.3,.3)),R0();return}T0(),w0(hi?"+1":"Miss")}function P0(n){if(requestAnimationFrame(P0),Xs||at==="failed"||at==="gameShelf"||document.hidden||at!=="run"&&n-Ws<(M0.matches?160:40))return;let e=on((n-Ws)/1e3,0,.13);if(Ws=n,at==="run"){if($r=Math.max(0,$r-e/.65),mr=Math.max(0,mr-e/.45),Bi+=on(pr-Bi,-4*e,4*e),ui>0){let r=Math.ceil(ui/.7);ui=Math.max(0,ui-e);let s=Math.ceil(ui/.7);s!==r&&(Ye("countdown",s||""),wn(s?440:880))}else if(dr+=e/(Tt?Ui.beat:Rt.beat),dr>=Yn()+1)try{Hb()}catch(r){return Hl(r.message)}}Tt&&at==="run"&&Ui.tick(dr,ui>0);let t=at==="run"||at==="paused",i=["rushLobby","studioPanel","rushResult"].includes(at);E0({route:Tt||i?Ui.lanes:null,ghostLane:Tt?Ui.ghostAt(dr):null,combo:Tt?Ui.combo:0,skin:Oi.skin,burst:t?mr:0,boost:Tt?$r:0,dt:at==="paused"?0:e,travel:dr,position:t?Bi:1,turn:t?on(pr-Bi,-1,1):0,course:Rt.code,active:t,hit:hi,gateIndex:t?Yn():0,firstGate:t&&ut?.role?4:0,speed:t&&!ui?1:0,reduced:M0.matches})}try{let n=JSON.parse(localStorage.getItem(pf));n?.context?.cid===1579&&fo(n)&&(ia=n)}catch{}gr(!1);window.addEventListener("pageshow",()=>Oi.refresh(at));window.addEventListener("storage",n=>{(!n.key||n.key.startsWith("psy-arcade:")||n.key.startsWith("sky-relay:rush:"))&&Oi.refresh(at)});window.addEventListener("hashchange",()=>{if(Xs){Oi.route(location.hash)||Oi.route("#games");return}at!=="menu"&&!Vl.includes(at)||Oi.route(location.hash)||(gr(!1),qs.launch())});function L0(){Xs=!0,document.body.classList.add("noGraphics"),Ye("reason","Sky Relay needs WebGL 2. Enable graphics acceleration and reload, or choose a 2D game."),["gameShelf","miniGame"].includes(at)||Hl(Pe("reason").textContent)}try{E0=S0(Pe("sea"))}catch{L0()}!Oi.route(location.hash)&&!Xs&&qs.launch();Xs||(Pe("sea").addEventListener("webglcontextlost",L0),Ws=performance.now(),requestAnimationFrame(P0));})();
/*! Bundled license information:

@noble/hashes/esm/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/utils.js:
@noble/curves/esm/abstract/modular.js:
@noble/curves/esm/abstract/curve.js:
@noble/curves/esm/abstract/weierstrass.js:
@noble/curves/esm/_shortw_utils.js:
@noble/curves/esm/secp256k1.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
