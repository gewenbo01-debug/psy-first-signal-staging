(()=>{var Hl={pulse:["#3b236f","#8345de",'<path d="M17 44h12l5-9 5 18 7-28 6 19h12" stroke="#ffdb70" stroke-width="4"/><circle cx="40" cy="40" r="28" stroke="#80ffe5" stroke-width="3" stroke-dasharray="96 15"/><circle cx="62" cy="22" r="5" fill="white"/>'],dock:["#0e459d","#1c9cef",'<circle cx="40" cy="40" r="22" stroke="#c9f7ff" stroke-width="8" stroke-dasharray="36 10" transform="rotate(-17 40 40)"/><circle cx="40" cy="40" r="13" stroke="#72ffdb" stroke-width="3"/><path d="M40 9v13M9 40h13m36 0h13M40 58v13" stroke="#ffbb64" stroke-width="4"/><circle cx="40" cy="40" r="5" fill="white"/>'],maze:["#234392","#5865df",'<path d="M16 60V16h18v15h13V16h17v48H33V51H16m17-20H16m48 2H50v17" stroke="#dfecff" stroke-width="5"/><path d="M24 67V40h17v9" stroke="#75ffdb" stroke-width="3" stroke-dasharray="3 5"/><path fill="#ffe276" d="m41 43 4 9 9 1-7 6 2 8-8-4-8 4 2-8-7-6 9-1z"/>'],lander:["#082553","#5651bf",'<path d="m11 65 16-3 13 4 18-7 13 4" stroke="#adcaff" stroke-width="4"/><path d="m36 44 4 16 5-16" fill="#ffbd50"/><path d="m26 29 9-13h10l9 13v15H26z" fill="#ecf6ff"/><path d="M32 28h16v8H32z" fill="#2379e6"/><path d="m28 42-8 12h-5m37-12 8 12h5" stroke="white" stroke-width="3.5"/>'],hanoi:["#4140ad","#9461f6",'<path d="M40 12v48" stroke="#f3e4ff" stroke-width="5"/><path d="M15 57h50" stroke="#83f7f6" stroke-width="10"/><path d="M23 42h34" stroke="white" stroke-width="10"/><path d="M30 27h20" stroke="#ffce75" stroke-width="10"/>'],cargo:["#af4677","#fe8960",'<path fill="#ffddb2" d="M15 28 40 15l25 13-25 14z"/><path fill="#ffece4" d="M15 28v26l25 13V42z"/><path fill="#fcbd59" d="M65 28v26L40 67V42z"/><path stroke="#a35051" stroke-width="5" d="m27 22 26 14v10"/>'],power:["#005a74","#16bca1",'<path d="M17 18h15m16 44h15M17 18v37h8m39 8V26H54" stroke="#96fbf0" stroke-width="3"/><circle cx="17" cy="18" r="5" fill="white"/><circle cx="63" cy="62" r="5" fill="white"/><path fill="#ffde74" d="M44 12 22 45h16l-3 23 23-34H42z"/>'],pixels:["#1e3082","#3949bf",'<path d="M35 16h10v10h10v10h10v9H55v10H45v10H35V55H25V45H15v-9h10V26h10z" fill="#9ff5ff"/><path fill="white" d="M35 26h10v10h10v9H45v10H35V45H25v-9h10z"/><path d="M15 16h8v8h-8zm42 40h8v8h-8z" fill="#ffdd6f"/>'],pairs:["#452185","#b379ff",'<rect x="15" y="17" width="32" height="41" rx="6" transform="rotate(-12 31 37)" fill="#e0cfff"/><rect x="33" y="22" width="32" height="41" rx="6" transform="rotate(10 49 42)" fill="#ffcd86" stroke="#703ebf" stroke-width="3"/><path d="m50 31 3 8 8 2-7 5 1 8-7-5-8 3 3-8-5-6 8 1z" fill="#fff"/>'],echo:["#13408d","#338def",'<path d="M40 17v46M20 28v24m40-25v26M10 36v8m60-8v8" stroke="#aae7ff" stroke-width="5"/><path d="M30 23v34m20-34v34" stroke="#ffde7b" stroke-width="5"/>'],relay:["#091858","#703dba",'<g transform="rotate(-20 40 40)"><rect x="22" y="17" width="36" height="48" rx="7" stroke="#faf7ff" stroke-width="4"/><path d="M34 11h12" stroke="white" stroke-width="4"/><path d="M31 54h18M31 43h18" stroke="#79ffcd" stroke-width="7"/><path d="M31 32h18" stroke="#fcdd74" stroke-width="7"/></g>'],mint:["#74dec5","#aaffed",'<g transform="rotate(-12 40 40)"><path d="M40 4 69 53 50 49 40 71 30 49 11 53z" fill="#176077"/><path d="M40 4 64 48 48 41 40 63 32 41 16 48z" fill="#f6fffe"/><path d="M40 12 48 41 40 62 32 41z" fill="#16ccab"/><path d="m40 18 4 15-4 4-4-4z" fill="#034482"/></g>']};function Gl(n){let[e,t,i]=Object.hasOwn(Hl,n)?Hl[n]:Hl.pulse,r="ink-"+n,s=document.createElementNS("http://www.w3.org/2000/svg","svg");return s.setAttribute("aria-hidden","true"),s.setAttribute("viewBox","0 0 80 80"),s.innerHTML='<defs><linearGradient id="'+r+'" x2=".7" y2="1"><stop stop-color="'+e+'"/><stop offset="1" stop-color="'+t+'"/></linearGradient></defs>'+(n==="mint"?"":'<rect width="80" height="80" rx="17" fill="url(#'+r+')"/><path d="m0 55 80-44v12L0 67z" fill="#ffffff0e"/>')+'<g stroke-linejoin="round" stroke-linecap="round" fill="none">'+i+"</g>",s}var gf=[];var na=[2e3,1850,1700,1550,1400],Wl=n=>n>=72&&n<=96;function y0(n){if(n===null)return 0;if(!Number.isInteger(n)||n<0||n>100)throw Error("Invalid pulse position.");return Math.max(0,100-3*Math.max(0,Math.abs(n-84)-3))}function xf({root:n,finish:e,exit:t,exitLabel:i="All games"}){let r=document.createElement("section");r.id="pulseLab",r.setAttribute("aria-labelledby","pulseTitle"),r.innerHTML=`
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
    </div>`,n.append(r);let s=E=>r.querySelector(E),o=s("#pulseAction"),a=s(".plPad"),c=s("#plCue"),l=s("#plIndex"),u=s("#plArc"),d=s("#plNeedle"),h=s("#pulseFeedback"),f=s("#pulseScore");s("#pulseExit").textContent=i;let m=na.map(()=>s(".plHistory").appendChild(document.createElement("li"))),x=new AbortController,g={signal:x.signal},p,y,M,w,I,T;function L(E){w=E,u.setAttribute("stroke-dasharray",E+" 100"),d.setAttribute("transform","rotate("+(135+2.7*E)+" 150 110)");let A=Wl(E)?"gold":E<72?"early":"late";r.dataset.window!==A&&(r.dataset.window=A,c.textContent=A==="gold"?"Tap!":A==="late"?"Late":"Wait",a.textContent=A==="gold"?"Tap now":"Tap")}function v(){M=0,r.dataset.phase="play",r.dataset.window="closed",l.textContent="PULSE "+(I+1)+"/5",L(0)}function b(E){let A=y0(E),R=E===null?"Missed":A===100?"Perfect":Wl(E)?"Gold":E<72?"Early":"Late",D=m[I++];if(D.textContent=A,D.dataset.hit=Wl(E)?"gold":"other",D.setAttribute("aria-label","Pulse "+I+", "+R+", "+A+" points"),T+=A,f.textContent=T,r.dataset.window="closed",h.textContent=R+" \xB7 +"+A,M=0,I<na.length){r.dataset.phase="gap",c.textContent="+"+A,a.textContent="Next pulse\u2026";return}r.dataset.phase="done",cancelAnimationFrame(p),l.textContent="FINAL",c.textContent=T,a.textContent="Try again";let{best:N,record:Z,saved:F}=e(T),V=Z?"New best":"Best "+N;h.textContent=T+"/500 \xB7 "+(F?V:"Not saved")}function G(E){x.signal.aborted||(document.hidden||(M+=y===null?0:Math.min(100,E-y),y=E,r.dataset.phase==="gap"?M>=600&&v():M>=na[I]?b(null):L(Math.floor(100*M/na[I]))),r.dataset.phase!=="done"&&(p=requestAnimationFrame(G)))}function P(){let E=r.dataset.phase;if(E==="play")return b(w);if(E!=="gap"){I=T=0,f.textContent="0",y=null;for(let A of m)A.textContent="\u2013",A.removeAttribute("aria-label"),delete A.dataset.hit;h.textContent="Watch for gold",v(),p=requestAnimationFrame(G)}}function U(){x.abort(),cancelAnimationFrame(p),r.remove()}r.dataset.phase="ready",l.textContent="PULSE 1/5";for(let E of m)E.textContent="\u2013";return L(0),c.textContent="Ready",a.textContent="Start pulses",matchMedia("(prefers-reduced-motion: reduce)").matches&&(s("#pulseHelp").textContent="Tap or press Space when you see \u201CTap!\u201D in gold. Aim for five perfect pulses."),o.addEventListener("click",P,g),o.addEventListener("keydown",E=>{E.code!=="Space"&&E.code!=="Enter"||(E.preventDefault(),E.stopPropagation(),E.repeat||P())},g),document.addEventListener("visibilitychange",()=>{y=null},g),s("#pulseExit").addEventListener("click",()=>{U(),t()},g),o.focus({preventScroll:!0}),U}var ia=[{id:"pulse",title:"Pulse Lab",genre:"Timing",crew:"66",pitch:"Time five taps. Chase a perfect 500.",max:500,mount:xf},...gf],_f=[["dock","Docking Window","Timing","Catch three moving clamps."],["maze","Moonwalk","Puzzle","Steer a rover through the rocks."],["lander","Soft Landing","Strategy","Spend your fuel on a gentle landing."],["hanoi","Orbital Crane","Strategy","Rebuild the stack on the far pad."],["cargo","Cargo Manifest","Puzzle","Match the cargo to the weight limit."],["power","Power Grid","Puzzle","Light five connected modules."],["pixels","Pixel Telescope","Puzzle","Decode the hidden star map."],["pairs","Crew Quarters","Memory","Reunite three pairs of astronauts."],["echo","Echo Array","Memory","Repeat the beacon sequence."],["relay","Last Relay","Strategy","Outplay Ghost for the final cell."]].map(([n,e,t,i],r)=>({id:n,title:e,genre:t,pitch:i,crew:r<4?"Psychonaut":r<7?"66":"Ghost"})),Mn=[...ia,..._f],v0={Psychonaut:"psychonaut",66:"66",Ghost:"ghost"};function b0(n){let e=new Set(["games","studio","hangar","rush","mint","two-pilots","relay-link","home","flight"]);for(let t of n){if(typeof t.id!="string"||!/^[a-z][a-z0-9-]{0,30}$/.test(t.id)||e.has(t.id)||!Object.hasOwn(v0,t.crew)||![t.title,t.genre,t.pitch].every(i=>typeof i=="string"&&i.trim()))throw Error("Invalid or duplicate arcade entry "+t.id);if(!_f.includes(t)&&(typeof t.mount!="function"||!Number.isSafeInteger(t.max)||t.max<1))throw Error("Missing game rules for "+t.id);e.add(t.id)}return n}b0(Mn);var ra=[{id:"azure",name:"Azure",color:"#4687ff",requirement:"Original flight colors."},{id:"solar",name:"Solar",color:"#ff9045",requirement:"Earn bronze in Rush."},{id:"mint",name:"Mint",color:"#57f4cc",requirement:"Finish 3 different games in the library."},{id:"nova",name:"Nova",color:"#b090ff",requirement:"Earn gold in Rush."}],Jr="psy-arcade:",yf=n=>Jr+"cleared:v1:"+n,vf=n=>Jr+"best:v1:"+n;function bf(n){let e=new Map;function t(f){if(e.has(f))return e.get(f);try{return(n??globalThis.localStorage).getItem(f)}catch{return null}}function i(f,m){try{return(n??globalThis.localStorage).setItem(f,String(m)),e.delete(f),!0}catch{return e.set(f,String(m)),!1}}function r(f){let m=Number(t(vf(f.id)));return Number.isSafeInteger(m)&&m>=0&&m<=f.max?m:0}function s(f,m){if(!Number.isSafeInteger(m)||m<0||m>f.max)throw Error("Score outside this game\u2019s range.");let x=r(f),g=Math.max(x,m),p=i(vf(f.id),g),y=i(yf(f.id),"1")&&p;return{best:g,record:m>x,saved:y}}let o=f=>t(yf(f))==="1",a=f=>f.filter(m=>o(m.id)).length;function c(f){if(!f)return!0;let m=["Bronze","Silver","Gold"].indexOf(f)+1;if(!m)throw Error("Invalid medal.");return i(Jr+"rush-medal:v1",Math.max(m,l()))}function l(){let f=Number(t(Jr+"rush-medal:v1"));return[1,2,3].includes(f)?f:0}function u(f,m){return f==="azure"||f==="solar"&&l()>=1||f==="nova"&&l()===3||f==="mint"&&a(m)>=3}function d(f){let m=t(Jr+"paint:v1");return u(m,f)?m:"azure"}function h(f,m){if(!u(f,m))throw Error("This paint is locked.");return i(Jr+"paint:v1",f)}return{read:t,write:i,finish:s,best:r,cleared:o,count:a,award:c,available:u,current:d,equip:h}}var S0=[2,1.7,1.45,1.25],Xl="#rush=",ql="1";function Dt(n,e="Invalid Rush challenge link."){if(!n)throw Error(e)}var Ys=(n,e)=>Number.isInteger(n)&&n>=0&&n<=e;function Yl(n){return Dt(Ys(n,15),"Invalid Rush ring."),S0[Math.floor(n/4)]}function ki(n){return Number.isInteger(n)&&n>=72&&n<=96}function sa(n=Date.now()){let e=n instanceof Date?n.getTime():n;Dt(Number.isFinite(e),"Invalid UTC date.");let t=new Date(e);return Dt(Ys(t.getUTCFullYear(),9999),"Invalid UTC date."),t.toISOString().slice(0,10)}function Mf(n){let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return e>>>0}function Sf(n){return n^=n<<13,n^=n>>>17,n^=n<<5,n>>>0}function $r(n=sa()){Dt(typeof n=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(n),"Invalid UTC date.");let e=Date.parse(n+"T00:00:00Z");Dt(sa(e)===n,"Invalid UTC date.");let t=Sf(Mf(n)||1),i=o=>(t=Sf(t))%o,r=e/864e5&1?0:2,s=[1,r,1,2-r];for(;s.length<16;){let o=[0,1,2];for(let a=2;a>0;a--){let c=i(a+1);[o[a],o[c]]=[o[c],o[a]]}if(o.splice(i(4),0,i(3)),o[0]===s.at(-1)&&(o[0]===o[1]||o[0]===s.at(-2))){let a=o.findIndex(c=>c!==o[0]);[o[0],o[a]]=[o[a],o[0]]}s.push(...o)}return{day:n,lanes:s}}function wf(n){Dt(Array.isArray(n)&&n.length===16,"A Rush course needs 16 rings.");for(let e of n)Dt(Ys(e,2),"Invalid Rush lane.")}function oa(n){return wf(n),{day:null,lanes:[...n]}}function aa(n){return wf(n?.lanes),n.day===null?"c"+n.lanes.join(""):(Dt(typeof n.day=="string"&&$r(n.day).lanes.every((e,t)=>e===n.lanes[t]),"Daily course has changed."),"d"+n.day)}function Zs(n){return"sky-relay:rush:v"+ql+":"+aa(n)}function jr(n,e){aa(n),Dt(Array.isArray(e)&&e.length<=16,"Invalid Rush moves.");let t=0,i=0,r=0,s=0,o=0,a=[];for(let[l,u]of e.entries()){Dt(u&&Ys(u.lane,2)&&(u.boost===null||Ys(u.boost,100)),"Invalid Rush move.");let{lane:d,boost:h}=u;d!==n.lanes[l]?r=0:(i++,h!==null&&!ki(h)?(t+=50,r=0):(t+=100+Math.min(r,4)*10,h!==null&&(o++,t+=100),r++,s=Math.max(s,r))),a.push(t)}let c=null;return e.length===16&&(t>=2800?c="Gold":t>=2e3?c="Silver":t>=1200&&(c="Bronze")),{points:t,hits:i,combo:r,bestCombo:s,perfect:o,medal:c,splits:a}}var Ef=n=>Mf(n).toString(16).padStart(8,"0");function gr(n,e=null){let t=ql+"."+aa(n);return e!==null&&(Dt(Array.isArray(e)&&e.length===16,"Finish all 16 rings before sharing a score."),jr(n,e),t+="."+e.map(({lane:i,boost:r})=>(i*102+(r===null?0:r+1)).toString(36).padStart(2,"0")).join("")),Xl+t+"."+Ef(t)}function Zl(n){Dt(typeof n=="string"&&n.startsWith(Xl)&&n.length<=67);let e=n.slice(Xl.length).split(".");Dt(e.length===3||e.length===4);let t=e.pop(),[i,r,s]=e;Dt(i===ql&&Ef(e.join("."))===t);let o;/^c[012]{16}$/.test(r)?o=oa([...r.slice(1)].map(Number)):(Dt(r.startsWith("d")),o=$r(r.slice(1)));let a=null;return s!==void 0&&(Dt(/^[a-z0-9]{32}$/.test(s)),a=s.match(/../g).map(c=>{let l=parseInt(c,36);Dt(l<306);let u=l%102;return{lane:Math.floor(l/102),boost:u?u-1:null}})),Dt(gr(o,a)===n),{course:o,moves:a}}function Af(n){aa(n);let e="1110111011001110";return n.lanes.map((t,i)=>({lane:e[i]==="1"?t:(t+1)%3,boost:null}))}var un=[{name:"Azure Bay",code:18065,beat:2.65},{name:"Twin Peaks",code:25625,beat:2.35},{name:"Halo Run",code:25185,beat:2.1},{name:"Blue Shift",code:33929,beat:1.85}],Yn=8,Vt=(n,e)=>Math.floor(n/4**e)%4;function wn(n,e,t=Yn){if(!un.some(r=>r.code===n)||!Number.isInteger(t)||t<1||t>Yn||!Number.isInteger(e)||e<0||e>=4**t)throw Error("Invalid route.");let i=0;for(let r=0;r<t;r++){let s=Vt(e,r);if(s>2)throw Error("Invalid lane.");s===Vt(n,r)&&i++}return i}var pi=n=>["Left","Center","Right"][n],Tf=n=>({cid:0,uid:0,round:1,course:n,deadline:0}),on=(n,e,t)=>Math.min(t,Math.max(e,n));function ca(n,e){let t=on(Math.round(n),0,2);return Math.abs(e-n)<=.36?e:t===e?n<e?e-1:e+1:t}var pt=n=>document.getElementById(n),xt=(n,e)=>{pt(n).textContent=e},hn=(n,e)=>pt(n).addEventListener("click",e),Rf=n=>String(n).padStart(2,"0"),la="sky-relay:studio:v1",M0=n=>location.origin+location.pathname+n,w0=n=>[[1200,"bronze"],[2e3,"silver"],[2800,"gold"],[3740,"a flawless run"]].find(([e])=>n<e),E0=n=>n>0?"+"+n:String(n),A0=["\u2190","\u25CF","\u2192"];function Cf(n,e,t){n.replaceChildren();let i=t?8:16;for(let r=0;r<16;r+=i){let s=document.createElement("div");s.style.setProperty("--n",i);let o=[];for(let l=0;l<i;l++){let u=r+l,d=e[u],h=document.createElement(t?"button":"span");h.style.setProperty("--lane",d);let f=document.createElement("b");f.textContent=A0[d];let m=document.createElement("em");m.textContent=Rf(u+1),h.append(f,m),h.setAttribute("aria-label","Ring "+(u+1)+" \xB7 "+pi(d)),t&&(h.onclick=()=>t(u)),s.append(h),o.push((l+.5)*100/i+","+(16+34*d))}let a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.setAttribute("viewBox","0 0 100 100"),a.setAttribute("preserveAspectRatio","none"),a.setAttribute("aria-hidden","true");let c=document.createElementNS(a.namespaceURI,"polyline");c.setAttribute("points",o.join(" ")),c.setAttribute("vector-effect","non-scaling-stroke"),a.append(c),s.append(a),n.append(s)}}function If({profile:n,screen:e,launch:t,tone:i,canBoost:r}){let s,o,a,c,l=[],u,d=null,h=0,f,m=[],x=!1,g=!1,p=!1,y=!1,M=!1;function w(F){try{return Zl(n.read(F))}catch{return null}}function I(F){let V=w(Zs(F));return!V?.moves||Zs(V.course)!==Zs(F)?null:{moves:V.moves,points:jr(F,V.moves).points}}function T(){a=o||I(s)?.moves,M=!!(!a&&s.day),M&&(a=Af(s)),c=a?jr(s,a):null}function L(F=$r(),V=null){s=F,x=!1,o=V,T();let K=s.day===sa();e("rushLobby",K&&!o?"#rush":gr(s,o)),xt("rushDate",(s.day?s.day+" UTC":"Custom track")+"  /  16 rings"),xt("rushTitle",o?"Ghost race":K?"Daily Rush":s.day?"Past Rush":"Custom Rush"),Cf(pt("routeView"),s.lanes);let Q=I(s);xt("ghostInfo",M?"Beat the training ghost \xB7 "+c.points+" pts for Solar paint":c?(o?"Friend\u2019s ghost":"Your best ghost")+" \xB7 "+c.points+" pts"+(o&&Q?"  /  Your best "+Q.points:""):"First target \xB7 1200 pts for bronze and Solar paint"),pt("rushStart").focus({preventScroll:!0})}function v(F){if(F==="#rush")return L();try{let V=Zl(F);L(V.course,V.moves)}catch{s=null,e("badRush","#rush")}}function b(F=!1){g=F,x=!1,T(),l=[],u=jr(s,[]),y=!0,pt("rushBar").replaceChildren(...Array.from({length:16},()=>document.createElement("i"))),t(),G(),P(0,!0)}function G(){let F=l.length;xt("hudCourse","Speed "+(Math.floor(F/4)+1)+" / 4"),xt("score",String(u.points)),xt("combo",u.combo>1?u.combo+" streak":u.hits+(u.hits===1?" hit":" hits")),xt("nextRing","Ring "+Rf(F+1)),xt("direction",pi(s.lanes[F]));let V=u.points-(c?.splits[F-1]||0);xt("delta",c?(o?"Ghost ":M?"Pilot ":"Best ")+E0(V):""),xt("rushStep",F+" / "+16),d=null,h=0,p=!1,xt("boostLabel","Boost"),pt("boost").dataset.window="wait",pt("boost").style.setProperty("--progress","0%")}function P(F,V){if(!y)return;h=on(Math.round((F-l.length)*100),0,100);let K=!V&&ki(h);pt("boost").disabled=V||d!==null,pt("boost").style.setProperty("--progress",h+"%"),d===null&&K!==p&&(p=K,K&&i(780,.055),pt("boost").dataset.window=K?"gold":"wait",xt("boostLabel",K?"Boost now":"Boost"))}function U(){if(!y||!r()||d!==null||pt("boost").disabled)return;d=h;let F=ki(d);pt("boost").dataset.window=F?"locked":"off",pt("boost").disabled=!0,xt("boostLabel",F?"Locked":d<72?"Too early":"Too late"),i(F?1080:180,.12)}function E(F){let V=l.length,K=s.lanes[V],Q=ca(F,K);l.push({lane:Q,boost:d});let he=u.points;u=jr(s,l);let Y=Q===K,ie=Y&&d!==null&&ki(d);pt("rushBar").children[V].className=Y?ie?"charged":"hit":"miss";let H=u.points-he,te=Y?(ie?"Boost  ":H===50?"Off beat  ":"")+"+"+H:"Miss";return V===15?A():G(),{hit:Y,charged:ie,msg:te,combo:u.combo}}function A(){y=!1;let F=I(s),V=!F||u.points>F.points,K=!V||n.write(Zs(s),gr(s,l)),Q=n.available("solar",[]),he=n.available("nova",[]),Y=n.award(u.medal)&&K,ie=!he&&u.medal==="Gold"?Q?"Nova":"Solar and Nova":!Q&&u.medal?"Solar":"";e("rushResult"),xt("rushRank",(u.medal||"Rush")+(V?" \xB7 Personal best":" \xB7 Flight complete")),xt("rushPoints",u.points),xt("rushStats",u.hits+"/16 hits  \xB7  "+u.perfect+(u.perfect===1?" boost":" boosts")+"  \xB7  Best streak "+u.bestCombo),pt("rushSplits").replaceChildren(...l.map(({lane:de,boost:fe},ve)=>{let We=document.createElement("span"),Fe=de===s.lanes[ve];return We.className=Fe?fe===null?"hit":ki(fe)?"charged":"early":"miss",We.textContent=Fe?We.className==="charged"?"\u2726":We.className==="early"?"!":"\u2713":"\xD7",We.title="Ring "+(ve+1)+" \xB7 "+pi(de)+" \xB7 "+(u.splits[ve]-(u.splits[ve-1]||0))+" pts",We.setAttribute("aria-label",We.title),We}));let H=c?u.points-c.points:0,te=w0(u.points),ne=te?te[0]-u.points+" more points for "+te[1]+".":"All 16 boosts. Perfect score!";xt("gap",c?(H===0?"Level with":H>0?"You beat":"You trail")+(o?" your friend":M?" the training ghost":" your best")+(H?" by "+Math.abs(H)+" pts.":".")+" "+ne:ne),xt("rushTip",Y?ie?ie+" paint unlocked. Equip it in the Hangar.":u.hits<14?"Skip the boost on hard turns. Hitting the ring keeps your streak alive.":u.perfect<16?"Press Boost as the ring turns gold for 100 extra points.":"Challenge a friend or build a harder track.":"Storage unavailable. Save the challenge link before leaving."),pt("rushShare").hidden=!0,pt("rematch").focus({preventScroll:!0}),i(660,.13),i(880,.18,.12),i(1320,.28,.24)}async function R(F,V){let K=pt(F+"URL");K.value=M0(V),pt(F+"Share").hidden=!1,xt(F+"Copied",""),K.scrollIntoView({block:"nearest"});try{await navigator.clipboard.writeText(K.value),xt(F+"Copied","Link copied. Send it to a friend.")}catch{K.select(),xt(F+"Copied","Copy the selected link to share.")}}function D(){Cf(pt("studioGrid"),f.lanes,V=>{let K=[...f.lanes];K[V]=(K[V]+1)%3,N(K),pt("studioGrid").querySelectorAll("button")[V].focus({preventScroll:!0}),i(350+K[V]*120)}),pt("trackShare").hidden=!0,pt("loadTrack").hidden=!w(la),pt("undo").disabled=!m.length;let F=f.lanes.filter((V,K)=>Math.abs(V-(K?f.lanes[K-1]:1))===2).length;xt("studioNote",F+" double shifts  \xB7  "+(F<2?"Gentle":F<5?"Technical":"Expert"))}function N(F){m.push(f),m.length>50&&m.shift(),f=oa(F),D()}function Z(F){x=!0,f=oa((F||f||w(la)?.course||$r()).lanes),m=[],e("studioPanel","#studio"),D()}hn("rushStart",()=>b()),hn("rematch",()=>b(g)),hn("rushEdit",()=>Z(s)),hn("remixTrack",()=>Z(s)),hn("challenge",()=>R("rush",gr(s,l))),hn("boost",U),hn("copyTrack",()=>R("track",gr(f))),hn("testTrack",()=>{s=f,o=null,b(!0)}),hn("shuffle",()=>N(Array.from(crypto.getRandomValues(new Uint8Array(16)),F=>F%3))),hn("undo",()=>{m.length&&(f=m.pop(),D())}),hn("loadTrack",()=>{let F=w(la);F&&N(F.course.lanes)}),hn("saveTrack",()=>xt("studioNote",n.write(la,gr(f))?"Track saved on this device.":"Storage unavailable. Copy the track link to keep it."));for(let F of["trackURL","rushURL"])hn(F,()=>pt(F).select());return{lobby:L,open:v,studio:Z,boost:U,gate:E,tick:P,returnToRace:()=>L(s,o),reset(){y=!1,x=!1,s=o=a=null},leave(){y=!1,g?Z(s):L(s,o)},get count(){return l.length},get beat(){return Yl(l.length)},get combo(){return u?.combo||0},get lanes(){return x?f.lanes:s?.lanes},todayBest(){return I($r())?.points},ghostAt(F){if(!y||!a)return null;let V=l.length,K=V?a[V-1].lane:1,Q=a[V].lane,he=on((F-V)*Yl(V)/.53,0,1);return K+(Q-K)*he*he*(3-2*he)}}}var Et=n=>document.getElementById(n),Qr=(n,e)=>document.querySelectorAll(n).forEach(t=>t.addEventListener("click",e)),fn=(n,e)=>Object.assign(document.createElement(n),{textContent:e}),T0=()=>location.pathname.includes("/jam/")?new URL("../",location.href):new URL("https://gewenbo01-debug.github.io/psy-first-signal-staging/");function Pf({show:n,home:e,launch:t,tone:i,canBoost:r}){let s=bf(),o,a="All",c=s.current(Mn),l=T0(),u=If({profile:s,screen:d,launch:t,tone:i,canBoost:r});function d(p,y){if(typeof o=="function"&&o(),o=null,Et("miniGame").replaceChildren(),y!==void 0)try{history.replaceState(null,"",location.pathname+location.search+y)}catch{}n(p),Et(p).scrollTop=0,Et(p).setAttribute("tabindex","-1"),Et(p).focus({preventScroll:!0})}function h(p,y=x){d("miniGame","#"+p.id);try{o=p.mount({root:Et("miniGame"),exit:y,exitLabel:y===x?"All games":"Back to Rush",finish:M=>s.finish(p,M)})}catch{let M=fn("button","Back to games");M.className="primary",M.onclick=x,Et("miniGame").replaceChildren(fn("p","The game stopped. Try another game or reload."),M)}}function f(){d("hangarPanel","#hangar"),c=s.current(Mn);let p=y=>s.available(y,Mn);Et("paintMeta").textContent=ra.filter(y=>p(y.id)).length+" / "+ra.length+" paints unlocked",Et("paintStatus").textContent="Local progress \xB7 "+s.count(Mn)+" different games finished.",Et("paints").replaceChildren(...ra.map(y=>{let M=fn("button",""),w=fn("i","");w.style.setProperty("--paint",y.color);let I=fn("strong",y.name),T=fn("span",p(y.id)?y.id===c?"Equipped":"Equip":y.requirement);return M.disabled=!p(y.id),M.setAttribute("aria-pressed",String(y.id===c)),M.append(w,I,T),M.onclick=()=>{let L=s.equip(y.id,Mn);f(),Et("paintStatus").textContent=y.name+" equipped."+(L?"":" Storage unavailable. This tab only."),Et("paints").querySelector("[aria-pressed=true]")?.focus({preventScroll:!0}),i(670)},M}))}function m(){Et("shelfMint").textContent=s.available("mint",Mn)?"Unlocked \xB7 Equip in Hangar \u2192":s.count(Mn)+" / 3 games finished \xB7 View paints \u2192",Et("shelfRace").textContent=u.todayBest()?"Today\u2019s best \xB7 "+u.todayBest()+" pts \u2192":"Take on Daily Rush \u2192";let p=Mn.filter(y=>a==="All"||(a==="Finished"?s.cleared(y.id):y.genre===a));Et("totalGames").textContent=p.length+" "+(p.length===1?"game":"games");for(let y of Et("categories").children)y.setAttribute("aria-pressed",String(a===y.textContent));Et("catalog").replaceChildren(...p.map(y=>{let M=document.createElement(y.mount?"button":"a");y.mount?M.onclick=()=>h(y):M.href=new URL("arcade/#"+y.id,l).href,M.dataset.game=y.id;let w=Gl(y.id),I=fn("span",""),T=s.cleared(y.id),L=y.genre+(T?y.mount?"  \xB7  Best "+s.best(y):"  \xB7  Cleared":"  \xB7  "+y.crew);return I.append(fn("small",L),fn("strong",y.title),fn("span",y.pitch)),M.append(w,I,fn("b","\u2197")),M})),p.length||Et("catalog").append(fn("p","Finish a game to see it here. Try Pulse Lab for a five-tap warmup."))}function x(){d("gameShelf","#games"),m()}Et("categories").replaceChildren(...["All",...new Set(Mn.map(p=>p.genre)),"Finished"].map(p=>{let y=fn("button",p);return y.onclick=()=>{a=p,m()},y})),document.querySelector(".gear").append(Gl("mint")),Et("firstFlight").href=l.href,Et("weekly").href=new URL("arcade/?view=weekly",l).href,Qr("[data-home]",e),Qr("[data-library]",x),Qr("[data-hangar]",f),Qr("[data-rush]",()=>u.lobby()),Qr("#studio",()=>u.studio()),Qr("#trainBoost",()=>h(ia.find(p=>p.id==="pulse"),u.returnToRace));function g(p){if(p==="#games")x();else if(p==="#studio")u.studio();else if(p==="#hangar")f();else if(p==="#rush"||p.startsWith("#rush="))u.open(p);else{let y=ia.find(M=>"#"+M.id===p);if(y)h(y);else return!1}return!0}return{rush:u,route:g,get skin(){return c},reset(){u.reset(),typeof o=="function"&&o(),o=null;let p=u.todayBest();Et("dailyGoal").textContent=p?"Daily best \xB7 "+p+" pts":"Daily challenge \xB7 16 rings",c=s.current(Mn)},refresh(p){p==="gameShelf"&&m(),p==="hangarPanel"&&f(),p==="menu"&&this.reset()}}}var xr=typeof globalThis=="object"&&"crypto"in globalThis?globalThis.crypto:void 0;function _r(n){return n instanceof Uint8Array||ArrayBuffer.isView(n)&&n.constructor.name==="Uint8Array"}function Js(n){if(!Number.isSafeInteger(n)||n<0)throw new Error("positive integer expected, got "+n)}function Ln(n,...e){if(!_r(n))throw new Error("Uint8Array expected");if(e.length>0&&!e.includes(n.length))throw new Error("Uint8Array expected of length "+e+", got length="+n.length)}function ua(n){if(typeof n!="function"||typeof n.create!="function")throw new Error("Hash should be wrapped by utils.createHasher");Js(n.outputLen),Js(n.blockLen)}function ts(n,e=!0){if(n.destroyed)throw new Error("Hash instance has been destroyed");if(e&&n.finished)throw new Error("Hash#digest() has already been called")}function Df(n,e){Ln(n);let t=e.outputLen;if(n.length<t)throw new Error("digestInto() expects output buffer of length at least "+t)}function yr(...n){for(let e=0;e<n.length;e++)n[e].fill(0)}function ha(n){return new DataView(n.buffer,n.byteOffset,n.byteLength)}function Dn(n,e){return n<<32-e|n>>>e}var Nf=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",C0=Array.from({length:256},(n,e)=>e.toString(16).padStart(2,"0"));function En(n){if(Ln(n),Nf)return n.toHex();let e="";for(let t=0;t<n.length;t++)e+=C0[n[t]];return e}var mi={_0:48,_9:57,A:65,F:70,a:97,f:102};function Lf(n){if(n>=mi._0&&n<=mi._9)return n-mi._0;if(n>=mi.A&&n<=mi.F)return n-(mi.A-10);if(n>=mi.a&&n<=mi.f)return n-(mi.a-10)}function gi(n){if(typeof n!="string")throw new Error("hex string expected, got "+typeof n);if(Nf)return Uint8Array.fromHex(n);let e=n.length,t=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let i=new Uint8Array(t);for(let r=0,s=0;r<t;r++,s+=2){let o=Lf(n.charCodeAt(s)),a=Lf(n.charCodeAt(s+1));if(o===void 0||a===void 0){let c=n[s]+n[s+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+s)}i[r]=o*16+a}return i}function fa(n){if(typeof n!="string")throw new Error("string expected");return new Uint8Array(new TextEncoder().encode(n))}function $s(n){return typeof n=="string"&&(n=fa(n)),Ln(n),n}function Nn(...n){let e=0;for(let i=0;i<n.length;i++){let r=n[i];Ln(r),e+=r.length}let t=new Uint8Array(e);for(let i=0,r=0;i<n.length;i++){let s=n[i];t.set(s,r),r+=s.length}return t}var es=class{};function Uf(n){let e=i=>n().update($s(i)).digest(),t=n();return e.outputLen=t.outputLen,e.blockLen=t.blockLen,e.create=()=>n(),e}function da(n=32){if(xr&&typeof xr.getRandomValues=="function")return xr.getRandomValues(new Uint8Array(n));if(xr&&typeof xr.randomBytes=="function")return Uint8Array.from(xr.randomBytes(n));throw new Error("crypto.getRandomValues must be defined")}function R0(n,e,t,i){if(typeof n.setBigUint64=="function")return n.setBigUint64(e,t,i);let r=BigInt(32),s=BigInt(4294967295),o=Number(t>>r&s),a=Number(t&s),c=i?4:0,l=i?0:4;n.setUint32(e+c,o,i),n.setUint32(e+l,a,i)}function Bf(n,e,t){return n&e^~n&t}function Ff(n,e,t){return n&e^n&t^e&t}var pa=class extends es{constructor(e,t,i,r){super(),this.finished=!1,this.length=0,this.pos=0,this.destroyed=!1,this.blockLen=e,this.outputLen=t,this.padOffset=i,this.isLE=r,this.buffer=new Uint8Array(e),this.view=ha(this.buffer)}update(e){ts(this),e=$s(e),Ln(e);let{view:t,buffer:i,blockLen:r}=this,s=e.length;for(let o=0;o<s;){let a=Math.min(r-this.pos,s-o);if(a===r){let c=ha(e);for(;r<=s-o;o+=r)this.process(c,o);continue}i.set(e.subarray(o,o+a),this.pos),this.pos+=a,o+=a,this.pos===r&&(this.process(t,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){ts(this),Df(e,this),this.finished=!0;let{buffer:t,view:i,blockLen:r,isLE:s}=this,{pos:o}=this;t[o++]=128,yr(this.buffer.subarray(o)),this.padOffset>r-o&&(this.process(i,0),o=0);for(let d=o;d<r;d++)t[d]=0;R0(i,r-8,BigInt(this.length*8),s),this.process(i,0);let a=ha(e),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen should be aligned to 32bit");let l=c/4,u=this.get();if(l>u.length)throw new Error("_sha2: outputLen bigger than state");for(let d=0;d<l;d++)a.setUint32(4*d,u[d],s)}digest(){let{buffer:e,outputLen:t}=this;this.digestInto(e);let i=e.slice(0,t);return this.destroy(),i}_cloneInto(e){e||(e=new this.constructor),e.set(...this.get());let{blockLen:t,buffer:i,length:r,finished:s,destroyed:o,pos:a}=this;return e.destroyed=o,e.finished=s,e.length=r,e.pos=a,r%t&&e.buffer.set(i),e}clone(){return this._cloneInto()}},xi=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var I0=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),zi=new Uint32Array(64),Kl=class extends pa{constructor(e=32){super(64,e,8,!1),this.A=xi[0]|0,this.B=xi[1]|0,this.C=xi[2]|0,this.D=xi[3]|0,this.E=xi[4]|0,this.F=xi[5]|0,this.G=xi[6]|0,this.H=xi[7]|0}get(){let{A:e,B:t,C:i,D:r,E:s,F:o,G:a,H:c}=this;return[e,t,i,r,s,o,a,c]}set(e,t,i,r,s,o,a,c){this.A=e|0,this.B=t|0,this.C=i|0,this.D=r|0,this.E=s|0,this.F=o|0,this.G=a|0,this.H=c|0}process(e,t){for(let d=0;d<16;d++,t+=4)zi[d]=e.getUint32(t,!1);for(let d=16;d<64;d++){let h=zi[d-15],f=zi[d-2],m=Dn(h,7)^Dn(h,18)^h>>>3,x=Dn(f,17)^Dn(f,19)^f>>>10;zi[d]=x+zi[d-7]+m+zi[d-16]|0}let{A:i,B:r,C:s,D:o,E:a,F:c,G:l,H:u}=this;for(let d=0;d<64;d++){let h=Dn(a,6)^Dn(a,11)^Dn(a,25),f=u+h+Bf(a,c,l)+I0[d]+zi[d]|0,x=(Dn(i,2)^Dn(i,13)^Dn(i,22))+Ff(i,r,s)|0;u=l,l=c,c=a,a=o+f|0,o=s,s=r,r=i,i=f+x|0}i=i+this.A|0,r=r+this.B|0,s=s+this.C|0,o=o+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,u=u+this.H|0,this.set(i,r,s,o,a,c,l,u)}roundClean(){yr(zi)}destroy(){this.set(0,0,0,0,0,0,0,0),yr(this.buffer)}};var Of=Uf(()=>new Kl);var ma=class extends es{constructor(e,t){super(),this.finished=!1,this.destroyed=!1,ua(e);let i=$s(t);if(this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("Expected instance of class which extends utils.Hash");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let r=this.blockLen,s=new Uint8Array(r);s.set(i.length>r?e.create().update(i).digest():i);for(let o=0;o<s.length;o++)s[o]^=54;this.iHash.update(s),this.oHash=e.create();for(let o=0;o<s.length;o++)s[o]^=106;this.oHash.update(s),yr(s)}update(e){return ts(this),this.iHash.update(e),this}digestInto(e){ts(this),Ln(e,this.outputLen),this.finished=!0,this.iHash.digestInto(e),this.oHash.update(e),this.oHash.digestInto(e),this.destroy()}digest(){let e=new Uint8Array(this.oHash.outputLen);return this.digestInto(e),e}_cloneInto(e){e||(e=Object.create(Object.getPrototypeOf(this),{}));let{oHash:t,iHash:i,finished:r,destroyed:s,blockLen:o,outputLen:a}=this;return e=e,e.finished=r,e.destroyed=s,e.blockLen=o,e.outputLen=a,e.oHash=t._cloneInto(e.oHash),e.iHash=i._cloneInto(e.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Jl=(n,e,t)=>new ma(n,e).update(t).digest();Jl.create=(n,e)=>new ma(n,e);var Ql=BigInt(0),jl=BigInt(1);function js(n,e=""){if(typeof n!="boolean"){let t=e&&`"${e}"`;throw new Error(t+"expected boolean, got type="+typeof n)}return n}function Vi(n,e,t=""){let i=_r(n),r=n?.length,s=e!==void 0;if(!i||s&&r!==e){let o=t&&`"${t}" `,a=s?` of length ${e}`:"",c=i?`length=${r}`:`type=${typeof n}`;throw new Error(o+"expected Uint8Array"+a+", got "+c)}return n}function Qs(n){let e=n.toString(16);return e.length&1?"0"+e:e}function kf(n){if(typeof n!="string")throw new Error("hex string expected, got "+typeof n);return n===""?Ql:BigInt("0x"+n)}function ns(n){return kf(En(n))}function eu(n){return Ln(n),kf(En(Uint8Array.from(n).reverse()))}function ga(n,e){return gi(n.toString(16).padStart(e*2,"0"))}function tu(n,e){return ga(n,e).reverse()}function Ht(n,e,t){let i;if(typeof e=="string")try{i=gi(e)}catch(s){throw new Error(n+" must be hex string or Uint8Array, cause: "+s)}else if(_r(e))i=Uint8Array.from(e);else throw new Error(n+" must be hex string or Uint8Array");let r=i.length;if(typeof t=="number"&&r!==t)throw new Error(n+" of length "+t+" expected, got "+r);return i}var $l=n=>typeof n=="bigint"&&Ql<=n;function zf(n,e,t){return $l(n)&&$l(e)&&$l(t)&&e<=n&&n<t}function Vf(n,e,t,i){if(!zf(e,t,i))throw new Error("expected valid "+n+": "+t+" <= n < "+i+", got "+e)}function xa(n){let e;for(e=0;n>Ql;n>>=jl,e+=1);return e}var Hi=n=>(jl<<BigInt(n))-jl;function Hf(n,e,t){if(typeof n!="number"||n<2)throw new Error("hashLen must be a number");if(typeof e!="number"||e<2)throw new Error("qByteLen must be a number");if(typeof t!="function")throw new Error("hmacFn must be a function");let i=f=>new Uint8Array(f),r=f=>Uint8Array.of(f),s=i(n),o=i(n),a=0,c=()=>{s.fill(1),o.fill(0),a=0},l=(...f)=>t(o,s,...f),u=(f=i(0))=>{o=l(r(0),f),s=l(),f.length!==0&&(o=l(r(1),f),s=l())},d=()=>{if(a++>=1e3)throw new Error("drbg: tried 1000 values");let f=0,m=[];for(;f<e;){s=l();let x=s.slice();m.push(x),f+=s.length}return Nn(...m)};return(f,m)=>{c(),u(f);let x;for(;!(x=m(d()));)u();return c(),x}}function eo(n,e,t={}){if(!n||typeof n!="object")throw new Error("expected valid options object");function i(r,s,o){let a=n[r];if(o&&a===void 0)return;let c=typeof a;if(c!==s||a===null)throw new Error(`param "${r}" is invalid: expected ${s}, got ${c}`)}Object.entries(e).forEach(([r,s])=>i(r,s,!1)),Object.entries(t).forEach(([r,s])=>i(r,s,!0))}function nu(n){let e=new WeakMap;return(t,...i)=>{let r=e.get(t);if(r!==void 0)return r;let s=n(t,...i);return e.set(t,s),s}}var Jt=BigInt(0),Gt=BigInt(1),vr=BigInt(2),Xf=BigInt(3),qf=BigInt(4),Yf=BigInt(5),P0=BigInt(7),Zf=BigInt(8),L0=BigInt(9),Kf=BigInt(16);function An(n,e){let t=n%e;return t>=Jt?t:e+t}function dn(n,e,t){let i=n;for(;e-- >Jt;)i*=i,i%=t;return i}function Gf(n,e){if(n===Jt)throw new Error("invert: expected non-zero number");if(e<=Jt)throw new Error("invert: expected positive modulus, got "+e);let t=An(n,e),i=e,r=Jt,s=Gt,o=Gt,a=Jt;for(;t!==Jt;){let l=i/t,u=i%t,d=r-o*l,h=s-a*l;i=t,t=u,r=o,s=a,o=d,a=h}if(i!==Gt)throw new Error("invert: does not exist");return An(r,e)}function iu(n,e,t){if(!n.eql(n.sqr(e),t))throw new Error("Cannot find square root")}function Jf(n,e){let t=(n.ORDER+Gt)/qf,i=n.pow(e,t);return iu(n,i,e),i}function D0(n,e){let t=(n.ORDER-Yf)/Zf,i=n.mul(e,vr),r=n.pow(i,t),s=n.mul(e,r),o=n.mul(n.mul(s,vr),r),a=n.mul(s,n.sub(o,n.ONE));return iu(n,a,e),a}function N0(n){let e=Gi(n),t=$f(n),i=t(e,e.neg(e.ONE)),r=t(e,i),s=t(e,e.neg(i)),o=(n+P0)/Kf;return(a,c)=>{let l=a.pow(c,o),u=a.mul(l,i),d=a.mul(l,r),h=a.mul(l,s),f=a.eql(a.sqr(u),c),m=a.eql(a.sqr(d),c);l=a.cmov(l,u,f),u=a.cmov(h,d,m);let x=a.eql(a.sqr(u),c),g=a.cmov(l,u,x);return iu(a,g,c),g}}function $f(n){if(n<Xf)throw new Error("sqrt is not defined for small field");let e=n-Gt,t=0;for(;e%vr===Jt;)e/=vr,t++;let i=vr,r=Gi(n);for(;Wf(r,i)===1;)if(i++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(t===1)return Jf;let s=r.pow(i,e),o=(e+Gt)/vr;return function(c,l){if(c.is0(l))return l;if(Wf(c,l)!==1)throw new Error("Cannot find square root");let u=t,d=c.mul(c.ONE,s),h=c.pow(l,e),f=c.pow(l,o);for(;!c.eql(h,c.ONE);){if(c.is0(h))return c.ZERO;let m=1,x=c.sqr(h);for(;!c.eql(x,c.ONE);)if(m++,x=c.sqr(x),m===u)throw new Error("Cannot find square root");let g=Gt<<BigInt(u-m-1),p=c.pow(d,g);u=m,d=c.sqr(p),h=c.mul(h,d),f=c.mul(f,p)}return f}}function U0(n){return n%qf===Xf?Jf:n%Zf===Yf?D0:n%Kf===L0?N0(n):$f(n)}var B0=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function ru(n){let e={ORDER:"bigint",MASK:"bigint",BYTES:"number",BITS:"number"},t=B0.reduce((i,r)=>(i[r]="function",i),e);return eo(n,t),n}function F0(n,e,t){if(t<Jt)throw new Error("invalid exponent, negatives unsupported");if(t===Jt)return n.ONE;if(t===Gt)return e;let i=n.ONE,r=e;for(;t>Jt;)t&Gt&&(i=n.mul(i,r)),r=n.sqr(r),t>>=Gt;return i}function _a(n,e,t=!1){let i=new Array(e.length).fill(t?n.ZERO:void 0),r=e.reduce((o,a,c)=>n.is0(a)?o:(i[c]=o,n.mul(o,a)),n.ONE),s=n.inv(r);return e.reduceRight((o,a,c)=>n.is0(a)?o:(i[c]=n.mul(o,i[c]),n.mul(o,a)),s),i}function Wf(n,e){let t=(n.ORDER-Gt)/vr,i=n.pow(e,t),r=n.eql(i,n.ONE),s=n.eql(i,n.ZERO),o=n.eql(i,n.neg(n.ONE));if(!r&&!s&&!o)throw new Error("invalid Legendre symbol result");return r?1:s?0:-1}function ya(n,e){e!==void 0&&Js(e);let t=e!==void 0?e:n.toString(2).length,i=Math.ceil(t/8);return{nBitLength:t,nByteLength:i}}function Gi(n,e,t=!1,i={}){if(n<=Jt)throw new Error("invalid field: expected ORDER > 0, got "+n);let r,s,o=!1,a;if(typeof e=="object"&&e!=null){if(i.sqrt||t)throw new Error("cannot specify opts in two arguments");let h=e;h.BITS&&(r=h.BITS),h.sqrt&&(s=h.sqrt),typeof h.isLE=="boolean"&&(t=h.isLE),typeof h.modFromBytes=="boolean"&&(o=h.modFromBytes),a=h.allowedLengths}else typeof e=="number"&&(r=e),i.sqrt&&(s=i.sqrt);let{nBitLength:c,nByteLength:l}=ya(n,r);if(l>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");let u,d=Object.freeze({ORDER:n,isLE:t,BITS:c,BYTES:l,MASK:Hi(c),ZERO:Jt,ONE:Gt,allowedLengths:a,create:h=>An(h,n),isValid:h=>{if(typeof h!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof h);return Jt<=h&&h<n},is0:h=>h===Jt,isValidNot0:h=>!d.is0(h)&&d.isValid(h),isOdd:h=>(h&Gt)===Gt,neg:h=>An(-h,n),eql:(h,f)=>h===f,sqr:h=>An(h*h,n),add:(h,f)=>An(h+f,n),sub:(h,f)=>An(h-f,n),mul:(h,f)=>An(h*f,n),pow:(h,f)=>F0(d,h,f),div:(h,f)=>An(h*Gf(f,n),n),sqrN:h=>h*h,addN:(h,f)=>h+f,subN:(h,f)=>h-f,mulN:(h,f)=>h*f,inv:h=>Gf(h,n),sqrt:s||(h=>(u||(u=U0(n)),u(d,h))),toBytes:h=>t?tu(h,l):ga(h,l),fromBytes:(h,f=!0)=>{if(a){if(!a.includes(h.length)||h.length>l)throw new Error("Field.fromBytes: expected "+a+" bytes, got "+h.length);let x=new Uint8Array(l);x.set(h,t?0:x.length-h.length),h=x}if(h.length!==l)throw new Error("Field.fromBytes: expected "+l+" bytes, got "+h.length);let m=t?eu(h):ns(h);if(o&&(m=An(m,n)),!f&&!d.isValid(m))throw new Error("invalid field element: outside of range 0..ORDER");return m},invertBatch:h=>_a(d,h),cmov:(h,f,m)=>m?f:h});return Object.freeze(d)}function jf(n){if(typeof n!="bigint")throw new Error("field order must be bigint");let e=n.toString(2).length;return Math.ceil(e/8)}function su(n){let e=jf(n);return e+Math.ceil(e/2)}function ou(n,e,t=!1){let i=n.length,r=jf(e),s=su(e);if(i<16||i<s||i>1024)throw new Error("expected "+s+"-1024 bytes of input, got "+i);let o=t?eu(n):ns(n),a=An(o,e-Gt)+Gt;return t?tu(a,r):ga(a,r)}var is=BigInt(0),br=BigInt(1);function to(n,e){let t=e.negate();return n?t:e}function ba(n,e){let t=_a(n.Fp,e.map(i=>i.Z));return e.map((i,r)=>n.fromAffine(i.toAffine(t[r])))}function nd(n,e){if(!Number.isSafeInteger(n)||n<=0||n>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+n)}function au(n,e){nd(n,e);let t=Math.ceil(e/n)+1,i=2**(n-1),r=2**n,s=Hi(n),o=BigInt(n);return{windows:t,windowSize:i,mask:s,maxNumber:r,shiftBy:o}}function Qf(n,e,t){let{windowSize:i,mask:r,maxNumber:s,shiftBy:o}=t,a=Number(n&r),c=n>>o;a>i&&(a-=s,c+=br);let l=e*i,u=l+Math.abs(a)-1,d=a===0,h=a<0,f=e%2!==0;return{nextN:c,offset:u,isZero:d,isNeg:h,isNegF:f,offsetF:l}}function O0(n,e){if(!Array.isArray(n))throw new Error("array expected");n.forEach((t,i)=>{if(!(t instanceof e))throw new Error("invalid point at index "+i)})}function k0(n,e){if(!Array.isArray(n))throw new Error("array of scalars expected");n.forEach((t,i)=>{if(!e.isValid(t))throw new Error("invalid scalar at index "+i)})}var cu=new WeakMap,id=new WeakMap;function lu(n){return id.get(n)||1}function ed(n){if(n!==is)throw new Error("invalid wNAF")}var va=class{constructor(e,t){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=t}_unsafeLadder(e,t,i=this.ZERO){let r=e;for(;t>is;)t&br&&(i=i.add(r)),r=r.double(),t>>=br;return i}precomputeWindow(e,t){let{windows:i,windowSize:r}=au(t,this.bits),s=[],o=e,a=o;for(let c=0;c<i;c++){a=o,s.push(a);for(let l=1;l<r;l++)a=a.add(o),s.push(a);o=a.double()}return s}wNAF(e,t,i){if(!this.Fn.isValid(i))throw new Error("invalid scalar");let r=this.ZERO,s=this.BASE,o=au(e,this.bits);for(let a=0;a<o.windows;a++){let{nextN:c,offset:l,isZero:u,isNeg:d,isNegF:h,offsetF:f}=Qf(i,a,o);i=c,u?s=s.add(to(h,t[f])):r=r.add(to(d,t[l]))}return ed(i),{p:r,f:s}}wNAFUnsafe(e,t,i,r=this.ZERO){let s=au(e,this.bits);for(let o=0;o<s.windows&&i!==is;o++){let{nextN:a,offset:c,isZero:l,isNeg:u}=Qf(i,o,s);if(i=a,!l){let d=t[c];r=r.add(u?d.negate():d)}}return ed(i),r}getPrecomputes(e,t,i){let r=cu.get(t);return r||(r=this.precomputeWindow(t,e),e!==1&&(typeof i=="function"&&(r=i(r)),cu.set(t,r))),r}cached(e,t,i){let r=lu(e);return this.wNAF(r,this.getPrecomputes(r,e,i),t)}unsafe(e,t,i,r){let s=lu(e);return s===1?this._unsafeLadder(e,t,r):this.wNAFUnsafe(s,this.getPrecomputes(s,e,i),t,r)}createCache(e,t){nd(t,this.bits),id.set(e,t),cu.delete(e)}hasCache(e){return lu(e)!==1}};function rd(n,e,t,i){let r=e,s=n.ZERO,o=n.ZERO;for(;t>is||i>is;)t&br&&(s=s.add(r)),i&br&&(o=o.add(r)),r=r.double(),t>>=br,i>>=br;return{p1:s,p2:o}}function sd(n,e,t,i){O0(t,n),k0(i,e);let r=t.length,s=i.length;if(r!==s)throw new Error("arrays of points and scalars must have equal length");let o=n.ZERO,a=xa(BigInt(r)),c=1;a>12?c=a-3:a>4?c=a-2:a>0&&(c=2);let l=Hi(c),u=new Array(Number(l)+1).fill(o),d=Math.floor((e.BITS-1)/c)*c,h=o;for(let f=d;f>=0;f-=c){u.fill(o);for(let x=0;x<s;x++){let g=i[x],p=Number(g>>BigInt(f)&l);u[p]=u[p].add(t[x])}let m=o;for(let x=u.length-1,g=o;x>0;x--)g=g.add(u[x]),m=m.add(g);if(h=h.add(m),f!==0)for(let x=0;x<c;x++)h=h.double()}return h}function td(n,e,t){if(e){if(e.ORDER!==n)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return ru(e),e}else return Gi(n,{isLE:t})}function od(n,e,t={},i){if(i===void 0&&(i=n==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${n} CURVE object`);for(let c of["p","n","h"]){let l=e[c];if(!(typeof l=="bigint"&&l>is))throw new Error(`CURVE.${c} must be positive bigint`)}let r=td(e.p,t.Fp,i),s=td(e.n,t.Fn,i),a=["Gx","Gy","a",n==="weierstrass"?"b":"d"];for(let c of a)if(!r.isValid(e[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:r,Fn:s}}var ad=(n,e)=>(n+(n>=0?e:-e)/cd)/e;function z0(n,e,t){let[[i,r],[s,o]]=e,a=ad(o*n,t),c=ad(-r*n,t),l=n-a*i-c*s,u=-a*r-c*o,d=l<yi,h=u<yi;d&&(l=-l),h&&(u=-u);let f=Hi(Math.ceil(xa(t)/2))+ss;if(l<yi||l>=f||u<yi||u>=f)throw new Error("splitScalar (endomorphism): failed, k="+n);return{k1neg:d,k1:l,k2neg:h,k2:u}}function hu(n){if(!["compact","recovered","der"].includes(n))throw new Error('Signature format must be "compact", "recovered", or "der"');return n}function uu(n,e){let t={};for(let i of Object.keys(e))t[i]=n[i]===void 0?e[i]:n[i];return js(t.lowS,"lowS"),js(t.prehash,"prehash"),t.format!==void 0&&hu(t.format),t}var fu=class extends Error{constructor(e=""){super(e)}},_i={Err:fu,_tlv:{encode:(n,e)=>{let{Err:t}=_i;if(n<0||n>256)throw new t("tlv.encode: wrong tag");if(e.length&1)throw new t("tlv.encode: unpadded data");let i=e.length/2,r=Qs(i);if(r.length/2&128)throw new t("tlv.encode: long form length too big");let s=i>127?Qs(r.length/2|128):"";return Qs(n)+s+r+e},decode(n,e){let{Err:t}=_i,i=0;if(n<0||n>256)throw new t("tlv.encode: wrong tag");if(e.length<2||e[i++]!==n)throw new t("tlv.decode: wrong tlv");let r=e[i++],s=!!(r&128),o=0;if(!s)o=r;else{let c=r&127;if(!c)throw new t("tlv.decode(long): indefinite length not supported");if(c>4)throw new t("tlv.decode(long): byte length is too big");let l=e.subarray(i,i+c);if(l.length!==c)throw new t("tlv.decode: length bytes not complete");if(l[0]===0)throw new t("tlv.decode(long): zero leftmost byte");for(let u of l)o=o<<8|u;if(i+=c,o<128)throw new t("tlv.decode(long): not minimal encoding")}let a=e.subarray(i,i+o);if(a.length!==o)throw new t("tlv.decode: wrong value length");return{v:a,l:e.subarray(i+o)}}},_int:{encode(n){let{Err:e}=_i;if(n<yi)throw new e("integer: negative integers are not allowed");let t=Qs(n);if(Number.parseInt(t[0],16)&8&&(t="00"+t),t.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return t},decode(n){let{Err:e}=_i;if(n[0]&128)throw new e("invalid signature integer: negative");if(n[0]===0&&!(n[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return ns(n)}},toSig(n){let{Err:e,_int:t,_tlv:i}=_i,r=Ht("signature",n),{v:s,l:o}=i.decode(48,r);if(o.length)throw new e("invalid signature: left bytes after parsing");let{v:a,l:c}=i.decode(2,s),{v:l,l:u}=i.decode(2,c);if(u.length)throw new e("invalid signature: left bytes after parsing");return{r:t.decode(a),s:t.decode(l)}},hexFromSig(n){let{_tlv:e,_int:t}=_i,i=e.encode(2,t.encode(n.r)),r=e.encode(2,t.encode(n.s)),s=i+r;return e.encode(48,s)}},yi=BigInt(0),ss=BigInt(1),cd=BigInt(2),Sa=BigInt(3),V0=BigInt(4);function rs(n,e){let{BYTES:t}=n,i;if(typeof e=="bigint")i=e;else{let r=Ht("private key",e);try{i=n.fromBytes(r)}catch{throw new Error(`invalid private key: expected ui8a of size ${t}, got ${typeof e}`)}}if(!n.isValidNot0(i))throw new Error("invalid private key: out of range [1..N-1]");return i}function H0(n,e={}){let t=od("weierstrass",n,e),{Fp:i,Fn:r}=t,s=t.CURVE,{h:o,n:a}=s;eo(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",wrapPrivateKey:"boolean"});let{endo:c}=e;if(c&&(!i.is0(s.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=ud(i,r);function u(){if(!i.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function d(U,E,A){let{x:R,y:D}=E.toAffine(),N=i.toBytes(R);if(js(A,"isCompressed"),A){u();let Z=!i.isOdd(D);return Nn(ld(Z),N)}else return Nn(Uint8Array.of(4),N,i.toBytes(D))}function h(U){Vi(U,void 0,"Point");let{publicKey:E,publicKeyUncompressed:A}=l,R=U.length,D=U[0],N=U.subarray(1);if(R===E&&(D===2||D===3)){let Z=i.fromBytes(N);if(!i.isValid(Z))throw new Error("bad point: is not on curve, wrong x");let F=x(Z),V;try{V=i.sqrt(F)}catch(he){let Y=he instanceof Error?": "+he.message:"";throw new Error("bad point: is not on curve, sqrt error"+Y)}u();let K=i.isOdd(V);return(D&1)===1!==K&&(V=i.neg(V)),{x:Z,y:V}}else if(R===A&&D===4){let Z=i.BYTES,F=i.fromBytes(N.subarray(0,Z)),V=i.fromBytes(N.subarray(Z,Z*2));if(!g(F,V))throw new Error("bad point: is not on curve");return{x:F,y:V}}else throw new Error(`bad point: got length ${R}, expected compressed=${E} or uncompressed=${A}`)}let f=e.toBytes||d,m=e.fromBytes||h;function x(U){let E=i.sqr(U),A=i.mul(E,U);return i.add(i.add(A,i.mul(U,s.a)),s.b)}function g(U,E){let A=i.sqr(E),R=x(U);return i.eql(A,R)}if(!g(s.Gx,s.Gy))throw new Error("bad curve params: generator point");let p=i.mul(i.pow(s.a,Sa),V0),y=i.mul(i.sqr(s.b),BigInt(27));if(i.is0(i.add(p,y)))throw new Error("bad curve params: a or b");function M(U,E,A=!1){if(!i.isValid(E)||A&&i.is0(E))throw new Error(`bad point coordinate ${U}`);return E}function w(U){if(!(U instanceof b))throw new Error("ProjectivePoint expected")}function I(U){if(!c||!c.basises)throw new Error("no endo");return z0(U,c.basises,r.ORDER)}let T=nu((U,E)=>{let{X:A,Y:R,Z:D}=U;if(i.eql(D,i.ONE))return{x:A,y:R};let N=U.is0();E==null&&(E=N?i.ONE:i.inv(D));let Z=i.mul(A,E),F=i.mul(R,E),V=i.mul(D,E);if(N)return{x:i.ZERO,y:i.ZERO};if(!i.eql(V,i.ONE))throw new Error("invZ was invalid");return{x:Z,y:F}}),L=nu(U=>{if(U.is0()){if(e.allowInfinityPoint&&!i.is0(U.Y))return;throw new Error("bad point: ZERO")}let{x:E,y:A}=U.toAffine();if(!i.isValid(E)||!i.isValid(A))throw new Error("bad point: x or y not field elements");if(!g(E,A))throw new Error("bad point: equation left != right");if(!U.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function v(U,E,A,R,D){return A=new b(i.mul(A.X,U),A.Y,A.Z),E=to(R,E),A=to(D,A),E.add(A)}class b{constructor(E,A,R){this.X=M("x",E),this.Y=M("y",A,!0),this.Z=M("z",R),Object.freeze(this)}static CURVE(){return s}static fromAffine(E){let{x:A,y:R}=E||{};if(!E||!i.isValid(A)||!i.isValid(R))throw new Error("invalid affine point");if(E instanceof b)throw new Error("projective point not allowed");return i.is0(A)&&i.is0(R)?b.ZERO:new b(A,R,i.ONE)}static fromBytes(E){let A=b.fromAffine(m(Vi(E,void 0,"point")));return A.assertValidity(),A}static fromHex(E){return b.fromBytes(Ht("pointHex",E))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(E=8,A=!0){return P.createCache(this,E),A||this.multiply(Sa),this}assertValidity(){L(this)}hasEvenY(){let{y:E}=this.toAffine();if(!i.isOdd)throw new Error("Field doesn't support isOdd");return!i.isOdd(E)}equals(E){w(E);let{X:A,Y:R,Z:D}=this,{X:N,Y:Z,Z:F}=E,V=i.eql(i.mul(A,F),i.mul(N,D)),K=i.eql(i.mul(R,F),i.mul(Z,D));return V&&K}negate(){return new b(this.X,i.neg(this.Y),this.Z)}double(){let{a:E,b:A}=s,R=i.mul(A,Sa),{X:D,Y:N,Z}=this,F=i.ZERO,V=i.ZERO,K=i.ZERO,Q=i.mul(D,D),he=i.mul(N,N),Y=i.mul(Z,Z),ie=i.mul(D,N);return ie=i.add(ie,ie),K=i.mul(D,Z),K=i.add(K,K),F=i.mul(E,K),V=i.mul(R,Y),V=i.add(F,V),F=i.sub(he,V),V=i.add(he,V),V=i.mul(F,V),F=i.mul(ie,F),K=i.mul(R,K),Y=i.mul(E,Y),ie=i.sub(Q,Y),ie=i.mul(E,ie),ie=i.add(ie,K),K=i.add(Q,Q),Q=i.add(K,Q),Q=i.add(Q,Y),Q=i.mul(Q,ie),V=i.add(V,Q),Y=i.mul(N,Z),Y=i.add(Y,Y),Q=i.mul(Y,ie),F=i.sub(F,Q),K=i.mul(Y,he),K=i.add(K,K),K=i.add(K,K),new b(F,V,K)}add(E){w(E);let{X:A,Y:R,Z:D}=this,{X:N,Y:Z,Z:F}=E,V=i.ZERO,K=i.ZERO,Q=i.ZERO,he=s.a,Y=i.mul(s.b,Sa),ie=i.mul(A,N),H=i.mul(R,Z),te=i.mul(D,F),ne=i.add(A,R),de=i.add(N,Z);ne=i.mul(ne,de),de=i.add(ie,H),ne=i.sub(ne,de),de=i.add(A,D);let fe=i.add(N,F);return de=i.mul(de,fe),fe=i.add(ie,te),de=i.sub(de,fe),fe=i.add(R,D),V=i.add(Z,F),fe=i.mul(fe,V),V=i.add(H,te),fe=i.sub(fe,V),Q=i.mul(he,de),V=i.mul(Y,te),Q=i.add(V,Q),V=i.sub(H,Q),Q=i.add(H,Q),K=i.mul(V,Q),H=i.add(ie,ie),H=i.add(H,ie),te=i.mul(he,te),de=i.mul(Y,de),H=i.add(H,te),te=i.sub(ie,te),te=i.mul(he,te),de=i.add(de,te),ie=i.mul(H,de),K=i.add(K,ie),ie=i.mul(fe,de),V=i.mul(ne,V),V=i.sub(V,ie),ie=i.mul(ne,H),Q=i.mul(fe,Q),Q=i.add(Q,ie),new b(V,K,Q)}subtract(E){return this.add(E.negate())}is0(){return this.equals(b.ZERO)}multiply(E){let{endo:A}=e;if(!r.isValidNot0(E))throw new Error("invalid scalar: out of range");let R,D,N=Z=>P.cached(this,Z,F=>ba(b,F));if(A){let{k1neg:Z,k1:F,k2neg:V,k2:K}=I(E),{p:Q,f:he}=N(F),{p:Y,f:ie}=N(K);D=he.add(ie),R=v(A.beta,Q,Y,Z,V)}else{let{p:Z,f:F}=N(E);R=Z,D=F}return ba(b,[R,D])[0]}multiplyUnsafe(E){let{endo:A}=e,R=this;if(!r.isValid(E))throw new Error("invalid scalar: out of range");if(E===yi||R.is0())return b.ZERO;if(E===ss)return R;if(P.hasCache(this))return this.multiply(E);if(A){let{k1neg:D,k1:N,k2neg:Z,k2:F}=I(E),{p1:V,p2:K}=rd(b,R,N,F);return v(A.beta,V,K,D,Z)}else return P.unsafe(R,E)}multiplyAndAddUnsafe(E,A,R){let D=this.multiplyUnsafe(A).add(E.multiplyUnsafe(R));return D.is0()?void 0:D}toAffine(E){return T(this,E)}isTorsionFree(){let{isTorsionFree:E}=e;return o===ss?!0:E?E(b,this):P.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:E}=e;return o===ss?this:E?E(b,this):this.multiplyUnsafe(o)}isSmallOrder(){return this.multiplyUnsafe(o).is0()}toBytes(E=!0){return js(E,"isCompressed"),this.assertValidity(),f(b,this,E)}toHex(E=!0){return En(this.toBytes(E))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}get px(){return this.X}get py(){return this.X}get pz(){return this.Z}toRawBytes(E=!0){return this.toBytes(E)}_setWindowSize(E){this.precompute(E)}static normalizeZ(E){return ba(b,E)}static msm(E,A){return sd(b,r,E,A)}static fromPrivateKey(E){return b.BASE.multiply(rs(r,E))}}b.BASE=new b(s.Gx,s.Gy,i.ONE),b.ZERO=new b(i.ZERO,i.ONE,i.ZERO),b.Fp=i,b.Fn=r;let G=r.BITS,P=new va(b,e.endo?Math.ceil(G/2):G);return b.BASE.precompute(8),b}function ld(n){return Uint8Array.of(n?2:3)}function ud(n,e){return{secretKey:e.BYTES,publicKey:1+n.BYTES,publicKeyUncompressed:1+2*n.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function G0(n,e={}){let{Fn:t}=n,i=e.randomBytes||da,r=Object.assign(ud(n.Fp,t),{seed:su(t.ORDER)});function s(f){try{return!!rs(t,f)}catch{return!1}}function o(f,m){let{publicKey:x,publicKeyUncompressed:g}=r;try{let p=f.length;return m===!0&&p!==x||m===!1&&p!==g?!1:!!n.fromBytes(f)}catch{return!1}}function a(f=i(r.seed)){return ou(Vi(f,r.seed,"seed"),t.ORDER)}function c(f,m=!0){return n.BASE.multiply(rs(t,f)).toBytes(m)}function l(f){let m=a(f);return{secretKey:m,publicKey:c(m)}}function u(f){if(typeof f=="bigint")return!1;if(f instanceof n)return!0;let{secretKey:m,publicKey:x,publicKeyUncompressed:g}=r;if(t.allowedLengths||m===x)return;let p=Ht("key",f).length;return p===x||p===g}function d(f,m,x=!0){if(u(f)===!0)throw new Error("first arg must be private key");if(u(m)===!1)throw new Error("second arg must be public key");let g=rs(t,f);return n.fromHex(m).multiply(g).toBytes(x)}return Object.freeze({getPublicKey:c,getSharedSecret:d,keygen:l,Point:n,utils:{isValidSecretKey:s,isValidPublicKey:o,randomSecretKey:a,isValidPrivateKey:s,randomPrivateKey:a,normPrivateKeyToScalar:f=>rs(t,f),precompute(f=8,m=n.BASE){return m.precompute(f,!1)}},lengths:r})}function W0(n,e,t={}){ua(e),eo(t,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let i=t.randomBytes||da,r=t.hmac||((A,...R)=>Jl(e,A,Nn(...R))),{Fp:s,Fn:o}=n,{ORDER:a,BITS:c}=o,{keygen:l,getPublicKey:u,getSharedSecret:d,utils:h,lengths:f}=G0(n,t),m={prehash:!1,lowS:typeof t.lowS=="boolean"?t.lowS:!1,format:void 0,extraEntropy:!1},x="compact";function g(A){let R=a>>ss;return A>R}function p(A,R){if(!o.isValidNot0(R))throw new Error(`invalid signature ${A}: out of range 1..Point.Fn.ORDER`);return R}function y(A,R){hu(R);let D=f.signature,N=R==="compact"?D:R==="recovered"?D+1:void 0;return Vi(A,N,`${R} signature`)}class M{constructor(R,D,N){this.r=p("r",R),this.s=p("s",D),N!=null&&(this.recovery=N),Object.freeze(this)}static fromBytes(R,D=x){y(R,D);let N;if(D==="der"){let{r:K,s:Q}=_i.toSig(Vi(R));return new M(K,Q)}D==="recovered"&&(N=R[0],D="compact",R=R.subarray(1));let Z=o.BYTES,F=R.subarray(0,Z),V=R.subarray(Z,Z*2);return new M(o.fromBytes(F),o.fromBytes(V),N)}static fromHex(R,D){return this.fromBytes(gi(R),D)}addRecoveryBit(R){return new M(this.r,this.s,R)}recoverPublicKey(R){let D=s.ORDER,{r:N,s:Z,recovery:F}=this;if(F==null||![0,1,2,3].includes(F))throw new Error("recovery id invalid");if(a*cd<D&&F>1)throw new Error("recovery id is ambiguous for h>1 curve");let K=F===2||F===3?N+a:N;if(!s.isValid(K))throw new Error("recovery id 2 or 3 invalid");let Q=s.toBytes(K),he=n.fromBytes(Nn(ld((F&1)===0),Q)),Y=o.inv(K),ie=I(Ht("msgHash",R)),H=o.create(-ie*Y),te=o.create(Z*Y),ne=n.BASE.multiplyUnsafe(H).add(he.multiplyUnsafe(te));if(ne.is0())throw new Error("point at infinify");return ne.assertValidity(),ne}hasHighS(){return g(this.s)}toBytes(R=x){if(hu(R),R==="der")return gi(_i.hexFromSig(this));let D=o.toBytes(this.r),N=o.toBytes(this.s);if(R==="recovered"){if(this.recovery==null)throw new Error("recovery bit must be present");return Nn(Uint8Array.of(this.recovery),D,N)}return Nn(D,N)}toHex(R){return En(this.toBytes(R))}assertValidity(){}static fromCompact(R){return M.fromBytes(Ht("sig",R),"compact")}static fromDER(R){return M.fromBytes(Ht("sig",R),"der")}normalizeS(){return this.hasHighS()?new M(this.r,o.neg(this.s),this.recovery):this}toDERRawBytes(){return this.toBytes("der")}toDERHex(){return En(this.toBytes("der"))}toCompactRawBytes(){return this.toBytes("compact")}toCompactHex(){return En(this.toBytes("compact"))}}let w=t.bits2int||function(R){if(R.length>8192)throw new Error("input is too large");let D=ns(R),N=R.length*8-c;return N>0?D>>BigInt(N):D},I=t.bits2int_modN||function(R){return o.create(w(R))},T=Hi(c);function L(A){return Vf("num < 2^"+c,A,yi,T),o.toBytes(A)}function v(A,R){return Vi(A,void 0,"message"),R?Vi(e(A),void 0,"prehashed message"):A}function b(A,R,D){if(["recovered","canonical"].some(H=>H in D))throw new Error("sign() legacy options not supported");let{lowS:N,prehash:Z,extraEntropy:F}=uu(D,m);A=v(A,Z);let V=I(A),K=rs(o,R),Q=[L(K),L(V)];if(F!=null&&F!==!1){let H=F===!0?i(f.secretKey):F;Q.push(Ht("extraEntropy",H))}let he=Nn(...Q),Y=V;function ie(H){let te=w(H);if(!o.isValidNot0(te))return;let ne=o.inv(te),de=n.BASE.multiply(te).toAffine(),fe=o.create(de.x);if(fe===yi)return;let ve=o.create(ne*o.create(Y+fe*K));if(ve===yi)return;let We=(de.x===fe?0:2)|Number(de.y&ss),Fe=ve;return N&&g(ve)&&(Fe=o.neg(ve),We^=1),new M(fe,Fe,We)}return{seed:he,k2sig:ie}}function G(A,R,D={}){A=Ht("message",A);let{seed:N,k2sig:Z}=b(A,R,D);return Hf(e.outputLen,o.BYTES,r)(N,Z)}function P(A){let R,D=typeof A=="string"||_r(A),N=!D&&A!==null&&typeof A=="object"&&typeof A.r=="bigint"&&typeof A.s=="bigint";if(!D&&!N)throw new Error("invalid signature, expected Uint8Array, hex string or Signature instance");if(N)R=new M(A.r,A.s);else if(D){try{R=M.fromBytes(Ht("sig",A),"der")}catch(Z){if(!(Z instanceof _i.Err))throw Z}if(!R)try{R=M.fromBytes(Ht("sig",A),"compact")}catch{return!1}}return R||!1}function U(A,R,D,N={}){let{lowS:Z,prehash:F,format:V}=uu(N,m);if(D=Ht("publicKey",D),R=v(Ht("message",R),F),"strict"in N)throw new Error("options.strict was renamed to lowS");let K=V===void 0?P(A):M.fromBytes(Ht("sig",A),V);if(K===!1)return!1;try{let Q=n.fromBytes(D);if(Z&&K.hasHighS())return!1;let{r:he,s:Y}=K,ie=I(R),H=o.inv(Y),te=o.create(ie*H),ne=o.create(he*H),de=n.BASE.multiplyUnsafe(te).add(Q.multiplyUnsafe(ne));return de.is0()?!1:o.create(de.x)===he}catch{return!1}}function E(A,R,D={}){let{prehash:N}=uu(D,m);return R=v(R,N),M.fromBytes(A,"recovered").recoverPublicKey(R).toBytes()}return Object.freeze({keygen:l,getPublicKey:u,getSharedSecret:d,utils:h,lengths:f,Point:n,sign:G,verify:U,recoverPublicKey:E,Signature:M,hash:e})}function X0(n){let e={a:n.a,b:n.b,p:n.Fp.ORDER,n:n.n,h:n.h,Gx:n.Gx,Gy:n.Gy},t=n.Fp,i=n.allowedPrivateKeyLengths?Array.from(new Set(n.allowedPrivateKeyLengths.map(o=>Math.ceil(o/2)))):void 0,r=Gi(e.n,{BITS:n.nBitLength,allowedLengths:i,modFromBytes:n.wrapPrivateKey}),s={Fp:t,Fn:r,allowInfinityPoint:n.allowInfinityPoint,endo:n.endo,isTorsionFree:n.isTorsionFree,clearCofactor:n.clearCofactor,fromBytes:n.fromBytes,toBytes:n.toBytes};return{CURVE:e,curveOpts:s}}function q0(n){let{CURVE:e,curveOpts:t}=X0(n),i={hmac:n.hmac,randomBytes:n.randomBytes,lowS:n.lowS,bits2int:n.bits2int,bits2int_modN:n.bits2int_modN};return{CURVE:e,curveOpts:t,hash:n.hash,ecdsaOpts:i}}function Y0(n,e){let t=e.Point;return Object.assign({},e,{ProjectivePoint:t,CURVE:Object.assign({},n,ya(t.Fn.ORDER,t.Fn.BITS))})}function hd(n){let{CURVE:e,curveOpts:t,hash:i,ecdsaOpts:r}=q0(n),s=H0(e,t),o=W0(s,i,r);return Y0(n,o)}function fd(n,e){let t=i=>hd({...n,hash:i});return{...t(e),create:t}}var pu={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},Z0={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]};var dd=BigInt(2);function K0(n){let e=pu.p,t=BigInt(3),i=BigInt(6),r=BigInt(11),s=BigInt(22),o=BigInt(23),a=BigInt(44),c=BigInt(88),l=n*n*n%e,u=l*l*n%e,d=dn(u,t,e)*u%e,h=dn(d,t,e)*u%e,f=dn(h,dd,e)*l%e,m=dn(f,r,e)*f%e,x=dn(m,s,e)*m%e,g=dn(x,a,e)*x%e,p=dn(g,c,e)*g%e,y=dn(p,a,e)*x%e,M=dn(y,t,e)*u%e,w=dn(M,o,e)*m%e,I=dn(w,i,e)*l%e,T=dn(I,dd,e);if(!du.eql(du.sqr(T),n))throw new Error("Cannot find square root");return T}var du=Gi(pu.p,{sqrt:K0}),Un=fd({...pu,Fp:du,lowS:!0,endo:Z0},Of);function dt(n){for(var e=[],t=0,i=n.length;t<i;t++)e[t]=BigInt(n[t]);return e}var no=dt(["0xb585f766f2144405","0x7746a55f43921ad7","0xb2fb0d31cee799b4","0xf6760a4803427d7","0xe10d666650f4e012","0x8cae14cb07d09bf1","0xd438539c95f63e9f","0xef781c7ce35b4c3d","0xcdc4a239b0c44426","0x277fa208bf337bff","0xe17653a29da578a1","0xc54302f225db2c76","0xac6c9c2b4418dd61","0xe0888eb1e8a01286","0x813dbe952b98904e","0xcc3033609c9cf175","0x72cebc82a59c0f82","0x8150d8525753e741","0xb1122c74b268d66e","0x7c6ddd482375aa2","0xa4dd6f1ef49fb6af","0xd33b0d5b4f7ccfe5","0xc523112247209124","0x464804200134c32d","0xcd09dea180de4f2c","0xadb069225c93e4e6","0xbf01209b8a7c8534","0xb1eb37d319913823","0xdadf943b8d3e5a0d","0x6d15f3cb7a3520ba","0xf07af62b134ef181","0x568355076c6b0de6","0x31ca4bf93cab68b8","0xfbad37a125735ba","0x9d3a9caaf1ac9e0a","0x4f265810f020c095","0x6a84c9524e81a8bc","0x68ba410537925c79","0x422604631b34b07a","0x28e3a001f62f8290","0x3adfdccb8f734d41","0x73503e539baec66a","0xe8c1fd0142d9849c","0xe204ac13660546c5","0x8e2bb3ea97a40c53","0xac2800d1bf56548c","0x9494dca005d180d0","0xf36e1d066383ef53","0x8aa35b97a0e03c04","0xcf42a59addbd1f0c","0xa43ace89f8fdbd79","0x37585d8c243870c","0x4ab94ee3e26596fe","0xcee3abbb50d57b23","0xac91a7101a5ec55b","0x9173aa8462280d2d","0xaec1ca46ccb95105","0x57b2f2845db61e4a","0x95704158500c90c6","0x66e023b0e6c9df5f","0x315f63f4fec360ba","0xf3009795713abcf1","0xf4decc3fb00765ee","0x32620ac918682d50","0x49717d63a5fc742e","0x153516f22014ea2d","0xcc316380a2761fe4","0x2e49b3f7076d203d","0x44ac3e9bf0a2dc89","0x49d1e388d8e35c","0x53ec867cb39989fa","0xd2c9bcc8d65f5a62","0xc0cc930ee8540455","0x40651e0872505e8","0x168973b2ebafbe6c","0x9c7eecb3b40581c2","0x389473bcdfca97a2","0xb1cb0b3abe9753ad","0x41afceccffdb18e6","0x7bf841e237ccd6c9","0x6082a3f101fb888","0x8c1a39196f4163cc","0xb56664760c1c9476","0x2a02ac020d1eb5a3","0x6a9d48e8aa83605d","0x8a0d2f5c4c9c51b2","0x75fc65575b284ad4","0xadaedf7d1ce2a8dd","0x235bc889cc83968e","0xa8c30cf1781738f5","0x546b2a846753bcf8","0x9b68e8c06c04bd25","0x3fdf80794ebb443b","0x92ca132a9bec5a45","0x76133eecfd9bd1ff","0x3fb0fd5381054812","0xf15925978dbd52ff","0x2ee289ac37f0e879","0xd8af8654e9a2e659","0x8595bbd7f34c5e8a","0x206ddbf781e47b2","0xe101a767854a2f97","0xf4d4f0a01072c996","0x197aec2894aab642","0x8d0c3911220db49b","0xa62a8bad609227ca","0x1e4813a7e7b9cbce","0x6b547528731244eb","0xd08e48512bfea84e","0xb2920c88d3885857","0x1f0cd5d7a309fcc2","0x99a0ea0842fdb4fb","0xc227210554b6c53d","0x70e5269708f6f3a9","0xbe8f71c8c98bb3bd","0xf96fb39adc4baaf6","0x7f9a7555c60fc6c7","0xccaa5446d71fe6a5"]),pd=dt(["0x19","0x3d999c961b7c63b0","0x814e82efcd172529","0x2421e5d236704588","0x887af7d4dd482328","0xa5e9c291f6119b27","0xbdc52b2676a4b4aa","0x64832009d29bcf57","0x9c4155174a552cc","0x463f9ee03d290810","0xc810936e64982542","0x43b1c289f7bc3ac","0x94877900674181c3","0xc6c67cc37a2a2bbd","0xd667c2055387940f","0xba63a63e94b5ff0","0x99460cc41b8f079f","0x7ff02375ed524bb3","0xea0870b47a8caf0e","0xabcad82633b7bc9d","0x3b8d135261052241","0xfb4515f5e5b0d539","0x3ee8011c2b37f77c","0x19","0x673655aae8be5a8b","0xd510fe714f39fa10","0x2c68a099b51c9e73","0xa667bfa9aa96999d","0x4d67e72f063e2108","0xf84dde3e6acda179","0x40f9cc8c08f80981","0x5ead032050097142","0x6591b02092d671bb","0xe18c71963dd1b7","0x8a21bcd24a14218a","0xadef3740e71c726","0xa37bf67c6f986559","0xc6b16f7ed4fa1b00","0x6a065da88d8bfc3c","0x4cabc0916844b46f","0x407faac0f02e78d1","0x7a786d9cf0852cf","0x42433fb6949a629a","0x891682a147ce43b0","0x26cfd58e7b003b55","0x2bbf0ed7b657acb3","0x19","0x202800f4addbdc87","0xe4b5bdb1cc3504ff","0xbe32b32a825596e7","0x8e0f68c5dc223b9a","0x58022d9e1c256ce3","0x584d29227aa073ac","0x8b9352ad04bef9e7","0xaead42a3f445ecbf","0x3c667a1d833a3cca","0xda6f61838efa1ffe","0xe8f749470bd7c446","0x481ac7746b159c67","0xe367de32f108e278","0x73f260087ad28bec","0x5cfc82216bc1bdca","0xcaccc870a2663a0e","0xdb69cd7b4298c45d","0x7bc9e0c57243e62d","0x3cc51c5d368693ae","0x366b4e8cc068895b","0x2bd18715cdabbca4","0xa752061c4f33b8cf","0x19","0xc5b85bab9e5b3869","0x45245258aec51cf7","0x16e6b8e68b931830","0xe2ae0f051418112c","0x470e26a0093a65b","0x6bef71973a8146ed","0x119265be51812daf","0xb0be7356254bea2e","0x8584defff7589bd7","0x3c5fe4aeb1fb52ba","0x9e7cd88acf543a5e","0xb22d2432b72d5098","0x9e18a487f44d2fe4","0x4b39e14ce22abd3c","0x9e77fde2eb315e0d","0xca5e0385fe67014d","0xc2cb99bf1b6bddb","0x99ec1cd2a4460bfe","0x8577a815a2ff843f","0x7d80a6b4fd6518a5","0xeb6c67123eab62cb","0x8f7851650eca21a5","0x19","0x179be4bba87f0a8c","0xacf63d95d8887355","0x6696670196b0074f","0xd99ddf1fe75085f9","0xc2597881fef0283b","0xcf48395ee6c54f14","0x15226a8e4cd8d3b6","0xc053297389af5d3b","0x2c08893f0d1580e2","0xed3cbcff6fcc5ba","0xc82f510ecf81f6d0","0x11ba9a1b81718c2a","0x9f7d798a3323410c","0xa821855c8c1cf5e5","0x535e8d6fac0031b2","0x404e7c751b634320","0xa729353f6e55d354","0x4db97d92e58bb831","0xb53926c27897bf7d","0x965040d52fe115c5","0x9565fa41ebd31fd7","0xaae4438c877ea8f4","0x19","0x94b06183acb715cc","0x500392ed0d431137","0x861cc95ad5c86323","0x5830a443f86c4ac","0x3b68225874a20a7c","0x10b3309838e236fb","0x9b77fc8bcd559e2c","0xbdecf5e0cb9cb213","0x30276f1221ace5fa","0x7935dd342764a144","0xeac6db520bb03708","0x37f4e36af6073c6e","0x4edc0918210800e9","0xc44998e99eae4188","0x9f4310d05d068338","0x9ec7fe4350680f29","0xc5b2c1fdc0b50874","0xa01920c5ef8b2ebe","0x59fa6f8bd91d58ba","0x8bfc9eb89b515a82","0xbe86a7a2555ae775","0xcbb8bbaa3810babf","0x19","0x7186a80551025f8f","0x622247557e9b5371","0xc4cbe326d1ad9742","0x55f1523ac6a23ea2","0xa13dfe77a3d52f53","0xe30750b6301c0452","0x8bd488070a3a32b","0xcd800caef5b72ae3","0x83329c90f04233ce","0xb5b99e6664a0a3ee","0x6b0731849e200a7f","0x577f9a9e7ee3f9c2","0x88c522b949ace7b1","0x82f07007c8b72106","0x8283d37c6675b50e","0x98b074d9bbac1123","0x75c56fb7758317c1","0xfed24e206052bc72","0x26d7c3d1bc07dae5","0xf88c5e441e28dbb4","0x4fe27f9f96615270","0x514d4ba49c2b14fe","0x19","0xec3fabc192b01799","0x382b38cee8ee5375","0x3bfb6c3f0e616572","0x514abd0cf6c7bc86","0x47521b1361dcc546","0x178093843f863d14","0xad1003c5d28918e7","0x738450e42495bc81","0xaf947c59af5e4047","0x4653fb0685084ef2","0x57fde2062ae35bf","0xf02a3ac068ee110b","0xa3630dafb8ae2d7","0xce0dc874eaf9b55c","0x9a95f6cff5b55c7e","0x626d76abfed00c7b","0xa0c1cf1251c204ad","0xdaebd3006321052c","0x3d4bd48b625a8065","0x7f1e584e071f6ed2","0x720574f0501caed3","0xe3260ba93d23540a","0x19","0xe376678d843ce55e","0x66f3860d7514e7fc","0x7817f3dfff8b4ffa","0x3929624a9def725b","0x126ca37f215a80a","0xfce2f5d02762a303","0x1bc927375febbad7","0x85b481e5243f60bf","0x2d3c5f42a39c91a0","0x811719919351ae8","0xf669de0add993131","0xab1cbd41d8c1e335","0x9322ed4c0bc2df01","0x51c3c0983d4284e5","0x94178e291145c231","0xfd0f1a973d6b2085","0xd427ad96e2b39719","0x8a52437fecaac06b","0xdc20ee4b8c4c9a80","0xa2c98e9549da2100","0x1603fe12613db5b6","0xe174929433c5505","0x19","0x7de38bae084da92d","0x5b848442237e8a9b","0xf6c705da84d57310","0x31e6a4bdb6a49017","0x889489706e5c5c0f","0xe4a205459692a1b","0xbac3fa75ee26f299","0x5f5894f4057d755e","0xb0dc3ecd724bb076","0x5e34d8554a6452ba","0x4f78fd8c1fdcc5f","0x3d4eab2b8ef5f796","0xcfff421583896e22","0x4143cb32d39ac3d9","0x22365051b78a5b65","0x6f7fd010d027c9b6","0xd9dd36fba77522ab","0xa44cf1cb33e37165","0x3fc83d3038c86417","0xc4588d418e88d270","0xce1320f10ab80fe2","0xdb5eadbbec18de5d","0x19","0x4dd19c38779512ea","0xdb79ba02704620e9","0x92a29a3675a5d2be","0xd5177029fe495166","0xd32b3298a13330c1","0x251c4a3eb2c5f8fd","0xe1c48b26e0d98825","0x3301d3362a4ffccb","0x9bb6c88de8cd178","0xdc05b676564f538a","0x60192d883e473fee","0x1183dfce7c454afd","0x21cea4aa3d3ed949","0xfce6f70303f2304","0x19557d34b55551be","0x4c56f689afc5bbc9","0xa1e920844334f944","0xbad66d423d2ec861","0xf318c785dc9e0479","0x99e2032e765ddd81","0x400ccc9906d66f45","0xe1197454db2e0dd9","0x19","0x16b9774801ac44a0","0x3cb8411e786d3c8e","0xa86e9cf505072491","0x178928152e109ae","0x5317b905a6e1ab7b","0xda20b3be7f53d59f","0xcb97dedecebee9ad","0x4bd545218c59f58d","0x77dc8d856c05a44a","0x87948589e4f243fd","0x7e5217af969952c2","0x84d1ecc4d53d2ff1","0xd8af8b9ceb4e11b6","0x335856bb527b52f4","0xc756f17fb59be595","0xc0654e4ea5553a78","0x9e9a46b61f2ea942","0x14fc8b5b3b809127","0xd7009f0f103be413","0x3e0ee7b7a9fb4601","0xa74e888922085ed7","0xe80a7cde3d4ac526","0x19","0xbc58987d06a84e4d","0xb5d420244c9cae3","0xa3c4711b938c02c0","0x3aace640a3e03990","0x865a0f3249aacd8a","0x8d00b2a7dbed06c7","0x6eacb905beb7e2f8","0x45322b216ec3ec7","0xeb9de00d594828e6","0x88c5f20df9e5c26","0xf555f4112b19781f","0x238aa6daa612186d","0x9137a5c630bad4b4","0xc7db3817870c5eda","0x217e4f04e5718dc9","0xcae814e2817bd99d","0xe3292e7ab770a8ba","0x7bb36ef70b6b9482","0x3c7835fb85bca2d3","0xfe2cdf8ee3c25e86","0x61b3915ad7274b20","0xeab75ca7c918e4ef","0x19","0xa8cedbff1813d3a7","0x50dcaee0fd27d164","0xf1cb02417e23bd82","0xfaf322786e2abe8b","0x937a4315beb5d9b6","0x1b18992921a11d85","0x7d66c4368b3c497b","0xe7946317a6b4e99","0xbe4430134182978b","0x3771e82493ab262d","0xa671690d8095ce82","0xd6e15ffc055e154e","0xec67881f381a32bf","0xfbb1196092bf409c","0xdc9d2e07830ba226","0x698ef3245ff7988","0x194fae2974f8b576","0x7a5d9bea6ca4910e","0x7aebfea95ccdd1c9","0xf9bd38a67d5f0e86","0xfa65539de65492d8","0xf0dfcbe7653ff787","0x19","0xb035585f6e929d9d","0xba1579c7e219b954","0xcb201cf846db4ba3","0x287bf9177372cf45","0xa350e4f61147d0a6","0xd5d0ecfb50bcff99","0x2e166aa6c776ed21","0xe1e66c991990e282","0x662b329b01e7bb38","0x8aa674b36144d9a9","0xcbabf78f97f95e65","0xbd87ad390420258","0xad8617bca9e33c8","0xc00ad377a1e2666","0xac6fc58b3f0518f","0xc0cc8a892cc4173","0xc210accb117bc21","0xb73630dbb46ca18","0xc8be4920cbd4a54","0xbfe877a21be1690","0xae790559b0ded81","0xbf50db2f8d6ce31","0x19","0xeec24b15a06b53fe","0xc8a7aa07c5633533","0xefe9c6fa4311ad51","0xb9173f13977109a1","0x69ce43c9cc94aedc","0xecf623c9cd118815","0x28625def198c33c7","0xccfc5f7de5c3636a","0xf5e6c40f1621c299","0xcec0e58c34cb64b1","0xa868ea113387939f","0xcf29427ff7c58","0xbd9b3cf49eec8","0xd1dc8aa81fb26","0xbc792d5c394ef","0xd2ae0b2266453","0xd413f12c496c1","0xc84128cfed618","0xdb5ebd48fc0d4","0xd1b77326dcb90","0xbeb0ccc145421","0xd10e5b22b11d1","0x19","0xd8dddbdc5ce4ef45","0xacfc51de8131458c","0x146bb3c0fe499ac0","0x9e65309f15943903","0x80d0ad980773aa70","0xf97817d4ddbf0607","0xe4626620a75ba276","0xdfdc7fd6fc74f66","0xf464864ad6f2bb93","0x2d55e52a5d44414","0xdd8de62487c40925","0xe24c99adad8","0xcf389ed4bc8","0xe580cbf6966","0xcde5fd7e04f","0xe63628041b3","0xe7e81a87361","0xdabe78f6d98","0xefb14cac554","0xe5574743b10","0xd05709f42c1","0xe4690c96af1","0x19","0xc15acf44759545a3","0xcbfdcf39869719d4","0x33f62042e2f80225","0x2599c5ead81d8fa3","0xb306cb6c1d7c8d0","0x658c80d3df3729b1","0xe8d1b2b21b41429c","0xa1b67f09d4b3ccb8","0xe1adf8b84437180","0xd593a5e584af47b","0xa023d94c56e151c7","0xf7157bc98","0xe3006d948","0xfa65811e6","0xe0d127e2f","0xfc18bfe53","0xfd002d901","0xeed6461d8","0x1068562754","0xfa0236f50","0xe3af13ee1","0xfa460f6d1","0x19","0x49026cc3a4afc5a6","0xe06dff00ab25b91b","0xab38c561e8850ff","0x92c3c8275e105eeb","0xb65256e546889bd0","0x3c0468236ea142f6","0xee61766b889e18f2","0xa206f41b12c30415","0x2fe9d756c9f12d1","0xe9633210630cbf12","0x1ffea9fe85a0b0b1","0x11131738","0xf56d588","0x11050f86","0xf848f4f","0x111527d3","0x114369a1","0x106f2f38","0x11e2ca94","0x110a29f0","0xfa9f5c1","0x10f625d1","0x19","0x81d1ae8cc50240f3","0xf4c77a079a4607d7","0xed446b2315e3efc1","0xb0a6b70915178c3","0xb11ff3e089f15d9a","0x1d4dba0b7ae9cc18","0x65d74e2f43b48d05","0xa2df8c6b8ae0804a","0xa4e6f0a8c33348a6","0xc0a26efc7be5669b","0xa6b6582c547d0d60","0x11f718","0x10b6c8","0x134a96","0x10cf7f","0x124d03","0x13f8a1","0x117c58","0x132c94","0x134fc0","0x10a091","0x128961","0x19","0x84afc741f1c13213","0x2f8f43734fc906f3","0xde682d72da0a02d9","0xbb005236adb9ef2","0x5bdf35c10a8b5624","0x739a8a343950010","0x52f515f44785cfbc","0xcbaf4e5d82856c60","0xac9ea09074e3e150","0x8f0fa011a2035fb0","0x1a37905d8450904a","0x1300","0x1750","0x114e","0x131f","0x167b","0x1371","0x1230","0x182c","0x1368","0xf31","0x15c9","0x19","0x3abeb80def61cc85","0x9d19c9dd4eac4133","0x75a652d9641a985","0x9daf69ae1b67e667","0x364f71da77920a18","0x50bd769f745c95b1","0xf223d1180dbbf3fc","0x2f885e584e04aa99","0xb69a0fa70aea684a","0x9584acaa6e062a0","0xbc051640145b19b","0x14","0x22","0x12","0x27","0xd","0xd","0x1c","0x2","0x10","0x29","0xf"]),mu=[dt(["0x19","0x14","0x22","0x12","0x27","0xd","0xd","0x1c","0x2","0x10","0x29","0xf"]),dt(["0xf","0x11","0x14","0x22","0x12","0x27","0xd","0xd","0x1c","0x2","0x10","0x29"]),dt(["0x29","0xf","0x11","0x14","0x22","0x12","0x27","0xd","0xd","0x1c","0x2","0x10"]),dt(["0x10","0x29","0xf","0x11","0x14","0x22","0x12","0x27","0xd","0xd","0x1c","0x2"]),dt(["0x2","0x10","0x29","0xf","0x11","0x14","0x22","0x12","0x27","0xd","0xd","0x1c"]),dt(["0x1c","0x2","0x10","0x29","0xf","0x11","0x14","0x22","0x12","0x27","0xd","0xd"]),dt(["0xd","0x1c","0x2","0x10","0x29","0xf","0x11","0x14","0x22","0x12","0x27","0xd"]),dt(["0xd","0xd","0x1c","0x2","0x10","0x29","0xf","0x11","0x14","0x22","0x12","0x27"]),dt(["0x27","0xd","0xd","0x1c","0x2","0x10","0x29","0xf","0x11","0x14","0x22","0x12"]),dt(["0x12","0x27","0xd","0xd","0x1c","0x2","0x10","0x29","0xf","0x11","0x14","0x22"]),dt(["0x22","0x12","0x27","0xd","0xd","0x1c","0x2","0x10","0x29","0xf","0x11","0x14"]),dt(["0x14","0x22","0x12","0x27","0xd","0xd","0x1c","0x2","0x10","0x29","0xf","0x11"])],J0=[dt(["0x19","0x78566230aa7cc5d0","0xdbf23e50005e7f24","0xb4a02c5c826d523e","0x466d8f66a8f9fed5","0x68da2264f65ec3e","0xb59f9ff0ac6d5d78","0xcfb03c902d447551","0x2044ce14eaf8f5d9","0xfb9373c8481e0f0d","0x72af70cdcb99214f","0xe3ef40eacc6ff78d"]),dt(["0xf","0x817bd8a7869ed1b5","0x819f2c14a8366b1f","0x7a5cf5b7b922e946","0x727eca45c8d7bb71","0x605a82c52b5ad2f1","0x59ccc4d5184bc93a","0x66c8bab2096cfd38","0xeb4c0ce280c3e935","0x17f9202c16676b2f","0x9b6e5164ed35d878","0x6fadc9347faeee81"]),dt(["0x29","0xd267254bea1097f4","0x2dc10fce3233f443","0xfa9db0de2d852e7a","0xde2a0516f8c9d943","0xe6fdf23648931b99","0x3743057c07a5dbfa","0xa6fdb8ebccc51667","0x2c4916605e3dea58","0xe95c10ae32e05085","0x97f9b7d2cfc2ade5","0x9b6e5164ed35d878"]),dt(["0x10","0x60c33ebd1e023f0a","0xdb6945a20d277091","0x383dd77e07998487","0xe04ea1957ad8305c","0xd499fcbf63fbd266","0x462269e4b04620a5","0x63c9679d8572a867","0x81c44e9699915693","0x62ecbe05e02433fc","0xe95c10ae32e05085","0x17f9202c16676b2f"]),dt(["0x2","0xa89ef32ae1462322","0x77c1a153e73659e8","0x2aec981be4b62ed5","0xb70fb5f2b4f1f85f","0x7c66d474cd2087cb","0x39302966be7df654","0xb827c807875511c0","0xa4daffb3ffd0e78f","0x81c44e9699915693","0x2c4916605e3dea58","0xeb4c0ce280c3e935"]),dt(["0x1c","0x6250f5f176d483e7","0xaad1255d46e78f07","0x8a00c7c83c762584","0xc734f3829ed30b0c","0xb1a0132288b1619b","0x88685b4f0798dfd1","0xfc02e869e21b72f8","0xb827c807875511c0","0x63c9679d8572a867","0xa6fdb8ebccc51667","0x66c8bab2096cfd38"]),dt(["0xd","0xe16a6c1dee3ba347","0x13d316e45539aef4","0x577e0472764f061d","0x226a4dcf5db3316d","0x3373035a3ca3dac6","0x441f3a3747b5adb7","0x88685b4f0798dfd1","0x39302966be7df654","0x462269e4b04620a5","0x3743057c07a5dbfa","0x59ccc4d5184bc93a"]),dt(["0xd","0xec9730136b7c2c05","0xe1ecc5c21eec0646","0x956d3c8b5528e064","0x6df1d31fa84398f4","0xf4898a1a3554ee49","0x3373035a3ca3dac6","0xb1a0132288b1619b","0x7c66d474cd2087cb","0xd499fcbf63fbd266","0xe6fdf23648931b99","0x605a82c52b5ad2f1"]),dt(["0x27","0x3cf7c3a39d94c236","0x9e62c7d7b000cb0b","0xe202be7ad7265af6","0x82178371fa5fff69","0x6df1d31fa84398f4","0x226a4dcf5db3316d","0xc734f3829ed30b0c","0xb70fb5f2b4f1f85f","0xe04ea1957ad8305c","0xde2a0516f8c9d943","0x727eca45c8d7bb71"]),dt(["0x12","0xb4707207455f57e3","0x8e1de42b665c6706","0xee7b04568203481","0xe202be7ad7265af6","0x956d3c8b5528e064","0x577e0472764f061d","0x8a00c7c83c762584","0x2aec981be4b62ed5","0x383dd77e07998487","0xfa9db0de2d852e7a","0x7a5cf5b7b922e946"]),dt(["0x22","0xaadb39e83e76a9e0","0xcd9bf0bd292c5fda","0x8e1de42b665c6706","0x9e62c7d7b000cb0b","0xe1ecc5c21eec0646","0x13d316e45539aef4","0xaad1255d46e78f07","0x77c1a153e73659e8","0xdb6945a20d277091","0x2dc10fce3233f443","0x819f2c14a8366b1f"]),dt(["0x14","0x32f8ae916e567d39","0xaadb39e83e76a9e0","0xb4707207455f57e3","0x3cf7c3a39d94c236","0xec9730136b7c2c05","0xe16a6c1dee3ba347","0x6250f5f176d483e7","0xa89ef32ae1462322","0x60c33ebd1e023f0a","0xd267254bea1097f4","0x817bd8a7869ed1b5"])],$0=(function(){function n(t){this.zero=BigInt(0),this.one=BigInt(1),this.prime=t}var e=n.prototype;return e.e=function(i){return typeof i=="bigint"?i%this.prime:BigInt(i)%this.prime},e.add=function(i,r){return(i+r)%this.prime},e.sub=function(i,r){return(this.prime+i-r)%this.prime},e.mul=function(i,r){return i*r%this.prime},e.square=function(i){return i*i%this.prime},e.div=function(i,r){return i/r%this.prime},n})(),Ma=8;var j0=BigInt("18446744069414584321"),Tn=BigInt(0),ht=new $0(j0),io=function(e){return ht.mul(e,ht.square(ht.mul(e,ht.square(e))))},vi=12,ro=8,md=22,gu=function(e){if(e.length!=12)throw new Error("Invalid state size (must be 12)");for(var t=e.map(function(l,u){return ht.add(l,no[u])}),i=function(u){t=t.map(function(d){return io(d)}),t=t.map(function(d,h){return ht.add(d,no[(u+1)*vi+h])}),t=t.map(function(d,h){return t.reduce(function(f,m,x){return ht.add(f,ht.mul(mu[x][h],m))},ht.zero)})},r=0;r<ro/2-1;r++)i(r);t=t.map(function(l){return io(l)}),t=t.map(function(l,u){return ht.add(l,no[(ro/2-1+1)*vi+u])}),t=t.map(function(l,u){return t.reduce(function(d,h,f){return ht.add(d,ht.mul(J0[f][u],h))},ht.zero)});for(var s=function(u){t[0]=io(t[0]),t[0]=ht.add(t[0],no[(ro/2+1)*vi+u]);for(var d=t.reduce(function(f,m,x){return ht.add(f,ht.mul(pd[(vi*2-1)*u+x],m))},ht.zero),h=1;h<vi;h++)t[h]=ht.add(t[h],ht.mul(t[0],pd[(vi*2-1)*u+vi+h-1]));t[0]=d},o=0;o<md;o++)s(o);for(var a=function(u){t=t.map(function(d){return io(d)}),t=t.map(function(d,h){return ht.add(d,no[(ro/2+1)*vi+md+u*vi+h])}),t=t.map(function(d,h){return t.reduce(function(f,m,x){return ht.add(f,ht.mul(mu[x][h],m))},ht.zero)})},c=0;c<ro/2-1;c++)a(c);return t=t.map(function(l){return io(l)}),t=t.map(function(l,u){return t.reduce(function(d,h,f){return ht.add(d,ht.mul(mu[f][u],h))},ht.zero)}),t};function Q0(n,e){for(var t=n.map(function(p){return ht.e(p)}),i=t.length,r=[Tn,Tn,Tn,Tn,Tn,Tn,Tn,Tn,Tn,Tn,Tn,Tn],s=Math.floor(i/Ma),o=0;o<s;o++){r[0]=t[o*8+0],r[1]=t[o*8+1],r[2]=t[o*8+2],r[3]=t[o*8+3],r[4]=t[o*8+4],r[5]=t[o*8+5],r[6]=t[o*8+6],r[7]=t[o*8+7];var a=gu(r);r[0]=a[0],r[1]=a[1],r[2]=a[2],r[3]=a[3],r[4]=a[4],r[5]=a[5],r[6]=a[6],r[7]=a[7],r[8]=a[8],r[9]=a[9],r[10]=a[10],r[11]=a[11]}var c=s*Ma,l=i-c;if(l>0&&l<r.length){for(var u=0;u<l;u++)r[u]=t[c+u];var d=gu(r);r[0]=d[0],r[1]=d[1],r[2]=d[2],r[3]=d[3],r[4]=d[4],r[5]=d[5],r[6]=d[6],r[7]=d[7],r[8]=d[8],r[9]=d[9],r[10]=d[10],r[11]=d[11]}if(e===4)return[r[0],r[1],r[2],r[3]];for(var h=[],f=Math.ceil(e/Ma),m=0,x=0;x<f;x++){for(var g=0;g<Ma&&m<e;g++)h.push(r[g]),m++;r=gu(r)}return h}function eg(n){var e=Q0(n,4);return[e[0],e[1],e[2],e[3]]}function Zn(n,e){return eg([n[0],n[1],n[2],n[3],e[0],e[1],e[2],e[3]])}var wa="0000000000000000";function gd(n){var e=wa+n[0].toString(16),t=wa+n[1].toString(16),i=wa+n[2].toString(16),r=wa+n[3].toString(16);return"0x"+r.substring(r.length-16)+i.substring(i.length-16)+t.substring(t.length-16)+e.substring(e.length-16)}function xd(n){if(!Number.isInteger(n)||n<0||n>65535)throw new RangeError("Expected 16-bit moves");let e=[n&15,n>>4&15,n>>8&15,n>>12],t=60-e[0]-e[1]-e[2]-e[3];return[...e,t&15,t>>4]}function xu(n,e,t,i){for(let r=t;r<i;r++)n=Zn(n,[BigInt(e),BigInt(r),1n,7n]);return n}function _d(n){return n.reduce((e,t)=>Zn(e,t),[0n,0n,0n,0n]).map(String)}function yd(){let n=crypto.getRandomValues(new Uint32Array(24)),e=s=>Array.from(n.subarray(s*4,s*4+4),BigInt);function t(){n?.fill(0),n=null}function i(s){if(!n)throw new Error("One-time key is closed");let o=xd(s);try{return o.flatMap((a,c)=>xu(e(c),c,0,a).map(String))}finally{t()}}let r=_d(Array.from({length:6},(s,o)=>xu(e(o),o,0,15)));return Object.freeze({pk:Object.freeze(r),record:i,close:t})}function vd(n,e){if(!Array.isArray(n)||n.length!==e)throw new TypeError("Invalid length");return Array.from(n,t=>{if(typeof t!="string"||!/^(0|[1-9][0-9]{0,19})$/.test(t))throw new TypeError("Invalid decimal");let i=BigInt(t);if(i>=0xffffffff00000001n)throw new RangeError("Invalid Goldilocks felt");return i})}var Wi=n=>vd(n,4);function bd(n,e,t){try{let i=xd(e);Wi(n);let r=vd(t,24),s=i.map((o,a)=>xu(r.slice(a*4,a*4+4),a,o,15));return _d(s).every((o,a)=>o===n[a])}catch{return!1}}var wd={prehash:!1,lowS:!0},so=0,Ea=1;function Nt(n,e="Malformed duo packet."){if(!n)throw new Error(e)}function oo(n,...e){Nt(n&&typeof n=="object"&&!Array.isArray(n)&&Object.keys(n).length===e.length&&e.every(t=>Object.hasOwn(n,t)))}function vu(n,e){Nt(Array.isArray(n)&&n.length===e&&Object.keys(n).length===e);for(let t=0;t<e;t++)Nt(Object.hasOwn(n,t))}var Sd=n=>Number.isInteger(n)&&n>=0&&n<2**32;function Ed(n){oo(n,"cid","uid","round","course","nonce");let{cid:e,uid:t,round:i,course:r,nonce:s}=n,o=e===0&&t===0&&i===1,a=Number.isSafeInteger(e)&&e>0&&Number.isInteger(t)&&t>0&&t<2**24&&Sd(i)&&i>0;Nt((o||a)&&un.some(c=>c.code===r),"Invalid duo round."),vu(s,4),Nt(s.every(Sd)&&s.some(Boolean),"Invalid duo nonce.")}function Ad(n){oo(n,"key","routeKey"),Nt(typeof n.key=="string"&&/^0[23][0-9a-f]{64}$/.test(n.key)),vu(n.routeKey,4),Nt(Wi(n.routeKey).some(Boolean))}var _u=({cid:n,uid:e,round:t,course:i,nonce:r})=>[n,e,t,i,r],Td=(n,{key:e,routeKey:t})=>[n,e,t],Cd=({context:n,captain:e,firstMoves:t})=>[_u(n),Td(so,e),t],Rd=n=>En(Un.hash(fa(JSON.stringify(n)))),Id=n=>Rd(["SkyRelay/duo/handoff/v1",...Cd(n)]);function Sr({handoff:n,wing:e,moves:t}){return Rd(["SkyRelay/duo/finish/v1",...Cd(n),n.signature,Td(Ea,e),t])}function Pd(n){let e=[n&15,n>>4&15,n>>8&15,n>>12],t=60-e[0]-e[1]-e[2]-e[3];return[...e,t&15,t>>4]}function Ld({cid:n,uid:e,round:t,course:i,nonce:r}){return Zn([n,e,t,i].map(BigInt),r.map(BigInt))}function yu(n,e,t,i,r,s){for(let o=r;o<s;o++)n=Zn(n,[BigInt(o+i*16+t*128),e[0],e[1],e[2]]);return n}function Dd(n){let e=[0n,0n,0n,0n];for(let t=0;t<6;t++)e=Zn(e,n(t));return e.map(String)}function Nd(n,e,t){Nt(typeof t=="string"&&/^[0-9a-f]{128}$/.test(t)&&Un.verify(t,e,n,{...wd,format:"compact"}),"Invalid pilot signature.")}function bu(n){oo(n,"context","captain","firstMoves","signature"),Ed(n.context),Ad(n.captain),wn(n.context.course,n.firstMoves,4),Nd(n.captain.key,Id(n),n.signature)}function Ud({handoff:n,wing:e,moves:t}){let{captain:i,context:r,firstMoves:s}=n;Ad(e),Nt(i.key!==e.key&&i.routeKey.some((o,a)=>o!==e.routeKey[a]),"Captain and wing need separate keys."),wn(r.course,t),Nt((t&255)===s,"The first four gates changed.")}function Md(n,e,t,i,r,s){oo(e,"signature","routeSignature"),Nd(n.key,s,e.signature),vu(e.routeSignature,24);let o=Pd(r),a=Dd(c=>{let l=Wi(e.routeSignature.slice(c*4,c*4+4));return yu(l,i,t,c,o[c],15)});Nt(a.every((c,l)=>c===n.routeKey[l]),"Invalid route signature.")}function Su(n,e){oo(n,"handoff","wing","moves","wingSeal",...e?["captainSeal"]:[]),bu(n.handoff),Ud(n);let t=Sr(n),i=Ld(n.handoff.context);Md(n.wing,n.wingSeal,Ea,i,n.moves,t),e&&Md(n.handoff.captain,n.captainSeal,so,i,n.moves,t)}function Mu(n){try{return n(),!0}catch{return!1}}var wu=n=>Mu(()=>bu(n)),Aa=n=>Mu(()=>Su(n,!1)),bi=n=>Mu(()=>Su(n,!0));function Bd(n,e){Nt(e===so||e===Ea,"Unknown pilot role.");let t=structuredClone(n);Ed(t);let i=Ld(t),r=Un.utils.randomSecretKey(),s=crypto.getRandomValues(new Uint32Array(24)),o=p=>Array.from(s.subarray(4*p,4*p+4),BigInt),a=Dd(p=>yu(o(p),i,e,p,0,15)),c=Object.freeze({key:En(Un.getPublicKey(r,!0)),routeKey:Object.freeze(a)}),l;function u(){r?.fill(0),s?.fill(0),r=s=null}function d(p){Nt(r,"Pilot closed."),Nt(e===p,"Wrong pilot role.")}function h(p){return Un.sign(p,r,wd).toHex("compact")}function f(p){try{let y=h(Sr(p)),M=Pd(p.moves).flatMap((w,I)=>yu(o(I),i,e,I,0,w).map(String));return{signature:y,routeSignature:M}}finally{u()}}function m(p){d(so),Nt(!l,"Handoff already issued."),wn(t.course,p,4);let y={context:t,captain:c,firstMoves:p};return l=h(Id(y)),structuredClone({...y,signature:l})}function x(p,y){d(Ea);let M=structuredClone(p);bu(M),Nt(JSON.stringify(_u(t))===JSON.stringify(_u(M.context)),"Handoff belongs to a different round.");let w={handoff:M,wing:c,moves:y};return Ud(w),{...w,wingSeal:f(w)}}function g(p){d(so),Nt(l,"Issue a handoff first.");let y=structuredClone(p);return Su(y,!1),Nt(y.handoff.signature===l&&y.handoff.captain.key===c.key,"The response belongs to another handoff."),{...y,captainSeal:f(y)}}return Object.freeze({pilot:c,handoff:m,finish:x,approve:g,close:u})}var Ta=Object.freeze([18065,25625,25185,33929]),ao=8,Eu=4294967295,kd={prehash:!1,lowS:!0};function Xi(n,e,t){return Number.isInteger(n)&&n>=e&&n<t}function zd({cid:n,uid:e,round:t,course:i,deadline:r}){let s=n===0&&e===0&&t===1&&r===0,o=Xi(n,1,2**53)&&Xi(e,1,2**24)&&Xi(t,1,2**32)&&Xi(r,1,2**32);if(!s&&!o||!Ta.includes(i))throw new RangeError("Invalid Sky Relay round");return{cid:n,uid:e,round:t,course:i,deadline:r}}function Vd({cid:n,uid:e,round:t,course:i,deadline:r},s,o,a){let c=Zn([BigInt(n),BigInt(e),BigInt(t),BigInt(i)],[BigInt(r),BigInt(s),BigInt(o),1n]),l=Zn(c,Wi(a));return gi(gd(l).slice(2))}var Hd=n=>(n^7)*4;function Fd(n){let e=new DataView(n.buffer,n.byteOffset,n.byteLength);return Array.from({length:16},(t,i)=>e.getUint32(Hd(i)))}function Od(n){if(!Array.isArray(n)||n.length!==16)throw new TypeError("Expected 16 limbs");let e=new Uint8Array(64),t=new DataView(e.buffer);for(let i=0;i<16;i++){let r=n[i];if(!Xi(r,0,Eu))throw new RangeError("Invalid Psy limb");t.setUint32(Hd(i),r)}return e}function Au(){let n,e,t,i=0,r=0;do n?.fill(0),n=Un.utils.randomSecretKey(),e=Fd(Un.getPublicKey(n,!1).subarray(1));while(e.includes(Eu));let s=yd();function o(){n?.fill(0),n=null,s.close()}function a(l){if(!n)throw new Error("Session closed");if(t)throw new Error("Session already bound");t=zd(l)}function c(l){if(!n)throw new Error("Session closed");if(!t)throw new Error("Bind the session before recording a move");if(!Xi(l,0,3))throw new RangeError("Invalid lane");let u=r+l*4**i,d=Vd(t,i+1,u,s.pk),h;do{let m=Un.sign(d,n,{...kd,extraEntropy:!0});h=Fd(m.toBytes("compact"))}while(h.includes(Eu));r=u,i++;let f={count:i,moves:r,signature:h};if(i===ao)try{f.routeSignature=s.record(r)}finally{o()}return f}return Object.freeze({publicKey:Object.freeze(e),routeKey:s.pk,bind:a,record:c,close:o})}function Tu(n,e,t,i){try{let{count:r,moves:s,signature:o}=t;if(!Xi(r,1,ao+1)||!Xi(s,0,4**r))return!1;for(let l=s;l;l>>=2)if((l&3)===3)return!1;let a=Uint8Array.of(4,...Od(e)),c=Vd(zd(n),r,s,i);return Un.verify(Od(o),c,a,{...kd,format:"compact"})?r===ao?bd(i,s,t.routeSignature):!Object.hasOwn(t,"routeSignature"):!1}catch{return!1}}function co(n){let{context:e,publicKey:t,routeKey:i,receipts:r}=n??{};if(!Array.isArray(r)||r.length!==ao)return!1;let s=0;for(let o=0;o<ao;o++){let a=r[o];if(a?.count!==o+1||!Tu(e,t,a,i)||a.moves%4**o!==s)return!1;s=a.moves}return!0}var Gd="https://coordinator-stg.psy-protocol.xyz",Iu=[0,1].map(n=>`https://realm${n}-stg.psy-protocol.xyz`),lo=4294967295,Wd=n=>Number.isInteger(n)&&n>0&&n<2**24,os=(n,e)=>n.every((t,i)=>t===e[i]),tg=n=>new Promise(e=>setTimeout(e,n));async function Xd(n,e,t){let i;try{return await Promise.race([n,new Promise((r,s)=>{i=setTimeout(()=>s(t),e)})])}finally{clearTimeout(i)}}function Pu(){let n=globalThis.window?.psy;if(!n?.request)throw Error("Install Psy Wallet and reload this page.");return n}function ng(n){try{let e=n?.coordinator_configs?.flatMap(t=>t.rpc_url);return e?.length>0&&e.every(t=>new URL(t).origin===Gd)&&(n.realm_configs??[]).every(t=>[t.rpc_url].flat().every(i=>Iu.includes(new URL(i).origin)))}catch{return!1}}async function ig(n,e){let t=await n.request({method:"psy_getNetworkConfig"});if(!ng(t))throw Error("Switch Psy Wallet to Staging and reconnect.");let i=await n.request({method:"psy_getUserId",params:[e]}),r=Number(i);if(!["number","bigint","string"].includes(typeof i)||!/^\d+$/.test(String(i))||!Wd(r))throw Error("Register a pilot on Psy Staging first.");let s=n.accounts?await n.accounts():await n.request({method:"psy_accounts",params:[]});if(n!==Pu()||!Array.isArray(s)||s[0]!==e)throw Error("Wallet account changed. Reconnect your pilot.");return r}async function qd(n,e){let t=!1,i=()=>{t=!0},r=o=>{o?.[0]!==e&&i()},s=n.on&&n.removeListener;s&&(n.on("chainChanged",i),n.on("accountsChanged",r));try{let o=await Xd(ig(n,e),12e3,Error("Unlock Psy Wallet and reconnect."));if(t)throw Error("Wallet changed. Reconnect your pilot.");return o}finally{s&&(n.removeListener("chainChanged",i),n.removeListener("accountsChanged",r))}}async function Mr(){let n=Pu(),e=await n.requestAccounts(),t=Array.isArray(e)&&e[0];if(!t||typeof t!="string")throw Error("Wallet connection declined.");return{address:t,uid:await qd(n,t)}}async function Cu(n,e,t){try{let i=await fetch(n,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:"psy_"+e,params:t}),signal:AbortSignal.timeout(12e3)});if(!i.ok)throw Error();let{result:r,error:s}=await i.json();if(s||r==null)throw Error();return r}catch{throw Error("Could not read Psy Staging. Try again.")}}function rg(n,e){if(typeof n!="string"||!/^[0-9a-f]{64}$/i.test(n))throw Error("Invalid Staging leaf.");return n.match(/.{16}/g).reverse().map(t=>{let i=BigInt("0x"+t);if(e){if(i>=0xffffffff00000001n)throw Error("Invalid Staging route key.");return i.toString()}if(i>lo)throw Error("Invalid Staging word.");return Number(i)})}async function Lu(n,e,t,i,r){if(!Number.isSafeInteger(n)||n<=0||!Wd(e))throw Error("Invalid contract or pilot ID.");let[s,...o]=await Promise.all([Cu(Gd,"get_latest_checkpoint_id",[]),...Iu.map(u=>Cu(u,"check_user_id_in_realm",[e]))]),a=r??s;if(!Number.isSafeInteger(s)||!Number.isSafeInteger(a)||a<=0||a>s)throw Error("Invalid Staging checkpoint.");if(o.filter(u=>u===!0).length!==1)throw Error("Could not locate this Staging pilot.");let c=Iu[o.indexOf(!0)],l=await Promise.all(Array.from({length:t},async(u,d)=>rg(await Cu(c,"get_user_contract_state_tree_leaf_hash",[a,e,n,d]),d>=i)));return{cp:a,leaves:l}}async function Du(n,e){let{cp:t,leaves:i}=await Lu(n,e,7,6),r=i[6],s=i.slice(0,6).flat(),[o,a,c,l,u,d,h,f,...m]=s,x=r.some(p=>p!=="0");if(l===0?s.some(Boolean)||x:l>2||!o||!Ta.includes(a)||!c||c>t+90||!x||!m.some(Boolean)||m.includes(lo)||u>65535||u&u>>1&21845||h>8||d>h||f>o||l===2&&!f)throw Error("Unexpected Sky Relay state on Staging.");return{cp:t,round:o,course:a,deadline:c,status:l,moves:u,hits:d,best:h,finished:f,publicKey:m,routeKey:r}}function Ra(n){for(let e=0;n&&e<6;e++)if(typeof n=="string"){let t=n.trim().replace(/^0x/i,"");if(/^[a-f\d]{64}$/i.test(t))return t.toLowerCase();try{n=JSON.parse(n)}catch{return null}}else n=n.content_hash??n.tx_hash??n.txHash??n.sendTxHash??n.transaction_hash??n.hash??n.result;return null}function as(n,e="Confirmation pending. Check Psy Wallet activity."){return Object.assign(Error(e),{pending:!0,hash:n})}var Ia=new Map,Yd=(n,e)=>`sky-relay:stg:${n}:${e}`;function uo(n){if(Ia.has(n))return Ia.get(n);try{return JSON.parse(window.localStorage.getItem(n))}catch{return null}}function Nu(n,e,t,i){let r=uo(Yd(n,e)+":"+t);if(r?.id===i)throw as(Ra(r.hash))}function Ca(n,e){try{e?window.localStorage.setItem(n,JSON.stringify(e)):window.localStorage.removeItem(n),Ia.delete(n)}catch{Ia.set(n,e)}}var Ru=new Set;async function sg(n,e){let t=()=>as(null,"Another tab is handling this pilot. Check Psy Wallet activity.");if(Ru.has(n))throw t();Ru.add(n);try{let i=globalThis.navigator?.locks;return i?await i.request(n,{ifAvailable:!0},r=>{if(!r)throw t();return e()}):await e()}finally{Ru.delete(n)}}async function og(n,e,t,i,r){Ca(i,{id:r,hash:null});let s;try{s=await n.sendTransaction(e,t)}catch(a){let c=String(a?.message||a),l=Number(a?.code)===4001||/^(?:(?:user|wallet|request|transaction) )?(?:reject(?:ed)?|declined|cancelled|canceled|denied)\b/i.test(c),u=/^failed to send request to wallet|^insufficient (?:funds|balance|gas)|^wallet not found/i.test(c);if(!Ra(a)&&(l||u))throw uo(i)?.id===r&&Ca(i,null),Error(l?"Cancelled in Psy Wallet.":c);s=a}let o=Ra(s);if(!o&&s?.success===!1)throw uo(i)?.id===r&&Ca(i,null),Error(s.message||"Psy Wallet could not submit this transaction.");return o&&uo(i)?.id===r&&Ca(i,{id:r,hash:o}),o}function Pa(n,{uid:e,address:t},i,r,s,o=()=>{},a=Du){let c=Yd(n,e),l=c+":"+i;return sg(c,async()=>{o("Checking the round on Psy Staging\u2026");let u=uo(l),d=u?.id===r,h=d?Ra(u.hash):null,f=await a(n,e).catch(w=>{throw d?as(h):w}),{confirmed:m,inputs:x,check:g}=s(f);if(m)return{...m,hash:h};if(d)throw as(h);let p=Pu();if(!p.sendTransaction)throw Error("Update Psy Wallet to sign transactions.");if(await qd(p,t)!==e)throw Error("Pilot ID changed. Reconnect your wallet.");Nu(n,e,i,r);let y={contract_id:BigInt(n),method_name:i,inputs:x.map(BigInt)};o((i.startsWith("settle")?"Confirm your score":"Approve the session")+" in Psy Wallet. Proof generation can take several minutes."),h=await Xd(og(p,t,y,l,r),24e4,as(null)),o("Waiting for Staging confirmation. This can take several minutes.");let M=Date.now()+18e4;for(let w=0;w<72&&Date.now()<M;w++){w&&await tg(2500);let I=await a(n,e).catch(()=>null);if(!I||I.cp<f.cp)continue;let T=g(I);if(T)return{...T,hash:h}}throw as(h)})}function Zd(n,e,t,i,r){let s=Array.isArray(i)?[...i]:[],o=Wi(r).map(String);if(o.every(u=>u==="0"))throw Error("Empty route key.");if(!Ta.includes(t)||s.length!==16||!s.some(Boolean)||s.some(u=>!Number.isInteger(u)||u<0||u>=lo))throw Error("Invalid course or session key.");function a(u){let{cp:d,round:h,deadline:f}=u;if(u.status!==1||u.course!==t||!os(s,u.publicKey)||!os(o,u.routeKey))throw Error("Another round is active. Start with a fresh session key.");if(d>f)throw Error("Session expired. Start a new round.");return{cp:d,context:{cid:n,uid:e,round:h,course:t,deadline:f}}}let c=[...s,...o].join(",");function l(u){if(os(s,u.publicKey)||os(o,u.routeKey))return{confirmed:a(u)};if(u.round===lo||u.cp>lo-90)throw Error("Staging round limit reached.");return{inputs:[u.round,t,...s,...o],check(d){if(d.round<=u.round)return null;if(d.round!==u.round+1)throw Error("A later round replaced this session.");return a(d)}}}return{id:c,plan:l}}async function Kd(n,e,t,i,r){let{id:s,plan:o}=Zd(n,e,t,i,r),{confirmed:a}=o(await Du(n,e));return a||(Nu(n,e,"open_session",s),null)}async function Jd(n,e,t,i,r,s){let{id:o,plan:a}=Zd(n,e.uid,t,i,r);return Pa(n,e,"open_session",o,a,s)}function $d(n){if(!co(n)||!n.context.cid)throw Error("Could not verify the signed Staging replay.");let{cid:e,uid:t,round:i,course:r,deadline:s}=n.context,{moves:o,routeSignature:a}=n.receipts[7];return{cid:e,uid:t,round:i,course:r,deadline:s,moves:o,publicKey:[...n.publicKey],routeKey:[...n.routeKey],routeSignature:[...a]}}function jd(n,e){let{round:t,course:i,deadline:r,publicKey:s,routeKey:o,moves:a}=n;if(e.round!==t||e.course!==i||e.deadline!==r||!os(s,e.publicKey)||!os(o,e.routeKey))throw Error("This replay does not match the current round.");if(e.status===2){if(e.moves!==a)throw Error("Different moves already settled this round.");let{cp:c,hits:l,best:u,finished:d}=e;if(l!==wn(i,a))throw Error("The confirmed score differs from the replay.");return{cp:c,hits:l,best:u,finished:d}}if(e.cp>r)throw Error("Session expired. Start a new round.");return null}var Qd=n=>[n.round,n.course,n.deadline,...n.publicKey,...n.routeKey].join(",");async function ep(n){let e=$d(n),t=jd(e,await Du(e.cid,e.uid));return t||Nu(e.cid,e.uid,"settle",Qd(e)),t}async function tp(n,e,t){let i=$d(e),{cid:r,uid:s,round:o,moves:a,routeSignature:c}=i;if(s!==n.uid)throw Error("Reconnect the pilot who opened this round.");let l=[o,a,...c],u=d=>jd(i,d);return Pa(r,n,"settle",Qd(i),d=>({confirmed:u(d),inputs:l,check:u}),t)}var ip=180,np=4294967295,Da=(n,e)=>n.every((t,i)=>t===e[i]),La=n=>n.every(e=>e==="0"),rp=n=>un.some(e=>e.code===n);async function Bu(n,e,t){let{cp:i,leaves:r}=await Lu(n,e,5,3,t),[[s,o,a,c],[l,u,d,h],f,m,x]=r;if(c===0?r.slice(0,3).flat().some(Boolean)||!La(m)||!La(x):c>2||!s||!rp(o)||!a||a>i+ip||!f.some(Boolean)||La(m)||La(x)||Da(m,x)||l>65535||l&l>>1&21845||u>d||d>8||h>s||c===2&&!h)throw Error("Unexpected Duo state on Psy Staging.");return{cp:i,round:s,course:o,deadline:a,status:c,moves:l,hits:u,best:d,finished:h,nonce:f,captain:m,wing:x}}function sp({cp:n,round:e}){if(e===np||n>np-ip)throw Error("Staging round limit reached.")}async function op(n,e,t){if(!rp(t))throw Error("Unknown Duo course.");let i=e?.uid,r=await Bu(n,i);sp(r);let s=new Uint32Array(4);do crypto.getRandomValues(s);while(!s.some(Boolean));return{cid:n,uid:i,round:r.round+1,course:t,nonce:[...s]}}function ap(n){if(!bi(n))throw Error("Could not verify both pilots\u2019 signatures.");let{cid:e,uid:t,round:i,course:r,nonce:s}=n.handoff.context;if(!e||!t)throw Error("Practice flights cannot be checked or settled on Staging.");return{cid:e,uid:t,round:i,course:r,nonce:[...s],moves:n.moves,captain:[...n.handoff.captain.routeKey],wing:[...n.wing.routeKey],sigA:[...n.captainSeal.routeSignature],sigB:[...n.wingSeal.routeSignature]}}function Uu(n,e){let{cp:t,round:i,deadline:r,status:s,hits:o,best:a,finished:c}=e;if(i+1===n.round)return sp(e),{state:"ready",cp:t,deadline:0,hits:0,best:a,finished:c};if(i!==n.round||e.course!==n.course||!Da(e.nonce,n.nonce)||!Da(e.captain,n.captain)||!Da(e.wing,n.wing))throw Error("This Duo replay does not match the current round.");if(s===2){if(e.moves!==n.moves||o!==wn(n.course,n.moves))throw Error("The settled Duo result differs from this replay.");return{state:"settled",cp:t,deadline:r,hits:o,best:a,finished:c}}if(t>r)throw Error("Duo session expired. Start a new round.");return{state:"open",cp:t,deadline:r,hits:0,best:a,finished:c}}async function cp(n){let e=ap(n);return Uu(e,await Bu(e.cid,e.uid))}function lp(n,e,t,i){let r=ap(e);if(n?.uid!==r.uid||!n.address)throw Error("Reconnect the captain\u2019s Psy Wallet.");let s=t==="open_duo",o=[r.course,...r.nonce,...r.captain,...r.wing],a=[r.round,...o].join(","),c=s?[r.round-1,...o]:[r.round,r.moves,...r.sigA,...r.sigB],l=u=>u.state==="settled"||s&&u.state==="open";return Pa(r.cid,n,t,a,u=>{let d=Uu(r,u);if(l(d))return{confirmed:d};if(!s&&d.state==="ready")throw Error("Open the Duo session before settling.");return{inputs:c,check(h){let f=Uu(r,h);return l(f)?f:null}}},i,Bu)}async function up(n,e,t){return lp(n,e,"open_duo",t)}async function hp(n,e,t){return lp(n,e,"settle_duo",t)}var Ke=n=>document.getElementById(n),Wt=(n,e)=>{Ke(n).textContent=e},Fu="sky-relay:duo:v1:"+1580,fp=Fu+":captain",Na="#relay=",ag="sky-relay:exchange:v1",wr=n=>{Ke(n).hidden=!1},cg=n=>Sr(n).slice(0,10).toUpperCase().replace(/^(.{5})/,"$1 ");function lg(n){let e=btoa(JSON.stringify(n)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");return location.origin+location.pathname+Na+e}function ug(n){let e=n.trim();if(e.length>12e3)throw Error("This relay is too large.");if(e.startsWith("{"))return JSON.parse(e);let t=e.indexOf(Na);if(t<0)throw Error("Missing relay link.");let i=e.slice(t+Na.length);if(!/^[A-Za-z0-9_-]+$/.test(i))throw Error("Invalid relay link.");return JSON.parse(atob(i.replaceAll("-","+").replaceAll("_","/")))}function dp({course:n,selectCourse:e,display:t,flyLeg:i,home:r}){let s="off",o=null,a,c,l,u,d,h,f=0,m=0,x,g=!1,p="check",y,M,w;try{w=new BroadcastChannel(ag)}catch{}let I=[...Ke("team").querySelectorAll(".teamButtons button,.teamLinks a,.teamLinks button")],T=(Y,ie=!1)=>{Wt("duoNotice",Y),Ke("duoNotice").classList.toggle("error",ie)};function L(Y,ie){Ke(Y).addEventListener("click",async()=>{if(!g)try{await ie()}catch(H){T(H.message,!0)}})}function v(){a?.close(),a=c=l=u=d=h=void 0,o=null,f=m=0,s="off",p="check",Ke("packet").value=Ke("incoming").value="",Ke("otherTab").removeAttribute("href")}function b(Y,ie,H,te){s=Y,t(),Ke("team").scrollTop=0,Wt("duoLabel","Duo  /  "+n().name+(h?.cid?"  \xB7  Staging":"")),Wt("duoTitle",ie),Wt("duoHelp",H);for(let ne of I)ne.hidden=!te.includes(ne.id);for(let ne of["inbox","outbox","match"])Ke(ne).hidden=!0;Ke("teamStrip").hidden=Y==="invalid"||Y==="leave",Ke("incoming").value="",Wt("copyPacket","Copy link"),T(""),Wt("duoScore",m?wn(n().code,f,m)+" / "+m:"4 + 4"),Ke("duoGates").replaceChildren(...Array.from({length:8},(ne,de)=>{let fe=document.createElement("span"),ve=de<m,We=Vt(f,de),Fe=ve&&We===Vt(n().code,de);return fe.className=ve?Fe?"hit":"miss":"",fe.textContent=ve?["\u2190","\u25CF","\u2192"][We]:de+1,ve&&(fe.title="Ring "+(de+1)+" \xB7 "+(Fe?"Hit":"Miss")),fe})),Ke("duoTitle").focus({preventScroll:!0})}function G(Y){wr("inbox"),Wt("receiveLabel",Y)}function P(Y,ie){wr("outbox"),Wt("sendLabel",ie),Ke("packet").value=lg(Y)}function U(Y){wr("match"),Wt("matchCode",cg(Y))}function E(){v(),Ke("lead").firstChild.textContent="Fly first ",b("lobby","Fly together","Take the first four rings. Send a link to your wing for the last four, then both sign the same flight.",["lead","duoLive","importDuo","fileDuo","exampleDuo"]),T("Practice needs no wallet. On Staging, only the captain pays test PSY."),y&&wr("reviewDuo"),M&&wr("reviewLiveDuo"),Ke("duoLive").hidden=!1580}function A(Y){g=Y;for(let ie of Ke("team").querySelectorAll("button"))ie.disabled=Y}function R(Y,ie){h=Y,o=ie,a=Bd(Y,ie),f=ie?l.firstMoves:0,m=ie?4:0,s="fly",i(Y,ie,f)}L("lead",()=>R(s==="ready"?h:{cid:0,uid:0,round:1,course:n().code,nonce:[...crypto.getRandomValues(new Uint32Array(4))]},0)),L("duoLive",async()=>{A(!0);try{if(!window.psy?.request){wr("duoWallet"),T("Install Psy Wallet for Staging and reload. You can still practice with Fly first.",!0);return}T("Connect the captain\u2019s Staging wallet. No transaction yet."),c=await Mr(),h=await op(1580,c,n().code),b("ready","Captain ready","Both pilots sign the flight first. Then you open the round and settle it in two wallet transactions. Opening replaces any unfinished Duo round.",["lead","duoDone"]),Ke("lead").firstChild.textContent="Fly rings 1\u20134 ",T("Pilot "+h.uid+" \xB7 Contract "+h.cid+" \xB7 Round "+h.round)}finally{A(!1)}});function D(){b("half","Pass the flight","Sign your four moves to create a link. Keep this tab open until your wing sends a reply.",["pass"])}function N(){f=l.firstMoves,m=4,b("wait","Over to your wing","Send your invite. Keep this tab open and paste the signed reply here. Two tabs in this browser can exchange it automatically.",["otherTab"]),P(l,"1 \xB7 Share this invite"),G("2 \xB7 Paste the signed reply"),Ke("otherTab").href=Ke("packet").value}L("pass",()=>{if(l=a.handoff(f),!wu(l))throw Error("The handoff signature failed.");N()}),L("join",()=>R(l.context,1));function Z(){b("wingReview","Your four are in","Check the eight moves. Sign once to send the combined route back to the captain. A dot means center.",["signWing"])}function F(){b("reply","Signed by wing","Return this link to the captain. Compare your match codes before the captain co-signs.",["duoDone"]),P(u,"Share your signed reply"),U(u),G("Optional \xB7 Paste the final link")}L("signWing",()=>{if(u=a.finish(l,f),!Aa(u))throw Error("Could not verify your signature.");F(),w?.postMessage(u)});function V(){f=u.moves,m=8,b("review","Confirm both legs","Your wing signed these eight moves. Compare the code with your partner before you co-sign. You can sign only once.",["signCaptain","switchPartner"]),U(u)}L("switchPartner",()=>{u=null,N()});function K(Y,ie=!1){if(!bi(Y))throw Error("These two signatures do not match.");d=Y,h=Y.handoff.context,e(h.course),m=8,f=Y.moves;let H=h.cid>0,te=!0;if(ie){H?M=Y:y=Y;try{localStorage.setItem(H?fp:Fu,JSON.stringify(Y))}catch{te=!1}}b("signed","Flight co-signed",H?"Both signatures verified. Check Staging before the captain submits this round.":"Both signatures verified on this device. Share the final link or export the signed replay. This is a practice flight.",["duoExport","another","duoDone"]),U(Y),P(Y,"Final link \xB7 both signatures"),H&&(h.cid===1580?(p="check",Wt("duoSubmit","Check Staging"),wr("duoSubmit"),T("Contract "+h.cid+" \xB7 Captain "+h.uid+" \xB7 Round "+h.round)):T("Contract ID differs from this deployment. Export only.",!0)),te||T("Browser storage is unavailable. Export before leaving.",!0)}L("signCaptain",()=>{let Y=a.approve(u);K(Y,!0),w?.postMessage(Y)}),L("duoExport",()=>{let Y=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)+`
`],{type:"application/json"})),ie=document.createElement("a");ie.href=Y,ie.download="sky-relay-duo-"+Sr(d).slice(0,10)+".json",ie.click(),setTimeout(()=>URL.revokeObjectURL(Y),3e3)}),L("duoSubmit",async()=>{if(!d||!bi(d)||!h.cid||h.cid!==1580)throw Error("Check this flight\u2019s signatures and contract first.");A(!0);try{let Y;if(p==="check")T("Reading this round on Psy Staging\u2026"),Y=await cp(d);else{if(c??=await Mr(),c.uid!==h.uid)throw Error("Only captain "+h.uid+" can submit this result.");Y=await(p==="ready"?up:hp)(c,d,ie=>T(ie))}p=Y.state,p==="settled"?(Ke("duoSubmit").hidden=!0,Wt("duoTitle","Flight settled"),Wt("duoHelp","Psy Staging verified both route signatures. Share the final link for a read-only check."),T("Verified at checkpoint "+Y.cp+" \xB7 Best "+Y.best+"/8")):p==="open"?(Wt("duoSubmit","Settle flight"),T("Round open \xB7 Settle by checkpoint "+Y.deadline+" \xB7 Wallet fee in test PSY.")):(Wt("duoSubmit","Open round"),T("Pilot "+h.uid+" \xB7 Opening replaces any unfinished round. Two approvals cost test PSY."))}catch(Y){throw c=void 0,p="check",Wt("duoSubmit","Check Staging"),Y}finally{A(!1)}});function Q(Y){if(s==="wait"){if(!Aa(Y)||Y.handoff.signature!==l.signature||Y.handoff.captain.key!==a.pilot.key)throw Error("This reply is invalid or belongs to another relay.");u=Y,V();return}if(s==="reply"){if(!bi(Y)||Sr(Y)!==Sr(u))throw Error("This final link does not match your flight.");K(Y);return}if(wu(Y)){if(Y.context.cid&&Y.context.cid!==1580)throw Error("Unknown contract.");v(),l=Y,h=l.context,e(h.course),f=l.firstMoves,m=4,b("invite","You\u2019re the wing","The captain signed the first four moves. Fly the last four and review the combined result. You won\u2019t need a wallet.",["join","duoDone"]),T(h.cid?"Staging \xB7 Captain "+h.uid+" \xB7 Contract "+h.cid:"Practice \xB7 Captain signature verified")}else if(bi(Y))v(),K(Y);else if(Aa(Y))v(),u=Y,h=Y.handoff.context,e(h.course),f=Y.moves,m=8,b("forward","Return to captain","The captain must paste this reply into the original tab. Only that tab has the signing key.",["duoDone"]),P(Y,"Signed reply"),U(Y),w?.postMessage(Y);else throw Error("Signature or route mismatch.")}function he(Y,ie=!1){try{Q(ug(Y))}catch{ie&&(v(),b("invalid","Invalid relay","Ask your partner for the complete link. No wallet action was requested.",["duoDone","importDuo"])),T("Unable to verify this relay. Check the link and flight.",!0)}}w&&(w.onmessage=({data:Y})=>{if(!(g||!["wait","reply"].includes(s))&&Y?.handoff?.signature===l?.signature)try{Q(Y)}catch{}}),L("copyPacket",async()=>{try{await navigator.clipboard.writeText(Ke("packet").value),Wt("copyPacket","Copied")}catch{Ke("packet").select(),T("Copy the selected link and send it to your partner.")}}),Ke("packet").addEventListener("click",Y=>Y.target.select()),L("readPacket",()=>he(Ke("incoming").value)),Ke("incoming").addEventListener("keydown",Y=>{Y.key==="Enter"&&Ke("readPacket").click()}),L("importDuo",()=>{G("Paste an invite or a co-signed result"),Ke("incoming").focus()}),L("fileDuo",()=>Ke("fileField").click()),Ke("fileField").addEventListener("change",async()=>{let Y=Ke("fileField").files[0];if(Ke("fileField").value="",!Y||s!=="lobby")return;if(Y.size>12e3)return T("Replay file is too large.",!0);let ie=await Y.text();s==="lobby"&&he(ie)}),L("reviewLiveDuo",()=>{M&&K(M)}),L("reviewDuo",()=>{y&&K(y)}),L("another",E),L("duoDone",r),L("duoExit",()=>{["wait","half","wingReview","review"].includes(s)?(x=s,b("leave","Leave this relay?","Leaving discards your private signing key. You won\u2019t be able to finish this flight.",["stayPair","leavePair"])):r()}),L("stayPair",()=>({wait:N,half:D,wingReview:Z,review:V})[x]()),L("leavePair",r);try{let Y=JSON.parse(localStorage.getItem(Fu));bi(Y)&&!Y.handoff.context.cid&&(y=Y);let ie=JSON.parse(localStorage.getItem(fp));bi(ie)&&ie.handoff.context.cid===1580&&(M=ie)}catch{}return{reset:v,lobby:E,launch(){if(location.hash==="#two-pilots"){try{history.replaceState(null,"",location.href.split("#")[0])}catch{}E()}else if(location.hash.startsWith(Na)){let Y=location.hash;try{history.replaceState(null,"",location.href.split("#")[0])}catch{}he(Y,!0)}},finishLeg(Y){f=Y,m=o?8:4,o?Z():D()}}}var Np=0,mh=1,Up=2;var ko=1,Bp=2,Ps=3,Ci=0,tn=1,nn=2,ii=0,Pr=1,Ur=2,gh=3,xh=4,Fp=5;var Qi=100,Op=101,kp=102,zp=103,Vp=104,Hp=200,Gp=201,Wp=202,Xp=203,nc=204,ic=205,qp=206,Yp=207,Zp=208,Kp=209,Jp=210,$p=211,jp=212,Qp=213,em=214,rc=0,sc=1,oc=2,Lr=3,ac=4,cc=5,lc=6,uc=7,zo=0,tm=1,nm=2,Vn=0,_h=1,yh=2,vh=3,bh=4,Sh=5,Mh=6,wh=7;var Eh=300,sr=301,Br=302,Uc=303,Bc=304,Vo=306,hc=1e3,$n=1001,fc=1002,Bt=1003,im=1004;var Ho=1005;var kt=1006,Fc=1007;var or=1008;var an=1009,Ah=1010,Th=1011,Ls=1012,Oc=1013,Hn=1014,Gn=1015,ri=1016,kc=1017,zc=1018,Ds=1020,Ch=35902,Rh=35899,Ih=1021,Ph=1022,In=1023,jn=1026,ar=1027,Lh=1028,Vc=1029,Fr=1030,Hc=1031;var Gc=1033,Go=33776,Wo=33777,Xo=33778,qo=33779,Wc=35840,Xc=35841,qc=35842,Yc=35843,Zc=36196,Kc=37492,Jc=37496,$c=37488,jc=37489,Qc=37490,el=37491,tl=37808,nl=37809,il=37810,rl=37811,sl=37812,ol=37813,al=37814,cl=37815,ll=37816,ul=37817,hl=37818,fl=37819,dl=37820,pl=37821,ml=36492,gl=36494,xl=36495,_l=36283,yl=36284,vl=36285,bl=36286;var _o=2300,dc=2301,tc=2302,oh=2303,ah=2400,ch=2401,lh=2402;var rm=3200;var Yo=0,sm=1,Ii="",jt="srgb",Dr="srgb-linear",yo="linear",it="srgb";var Ir=7680;var uh=519,om=512,am=513,cm=514,Sl=515,lm=516,um=517,Ml=518,hm=519,hh=35044;var Dh="300 es",kn=2e3,Ss=2001;function hg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function vo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fm(){let n=vo("canvas");return n.style.display="block",n}var pp={},Ms=null;function Nh(...n){let e="THREE."+n.shift();Ms?Ms("log",e,...n):console.log(e,...n)}function dm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=dm(n);let e="THREE."+n.shift();if(Ms)Ms("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ne(...n){n=dm(n);let e="THREE."+n.shift();if(Ms)Ms("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function bo(...n){let e=n.join(" ");e in pp||(pp[e]=!0,Ue(...n))}function pm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var mm={[rc]:sc,[oc]:lc,[ac]:uc,[Lr]:cc,[sc]:rc,[lc]:oc,[uc]:ac,[cc]:Lr},Ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mp=1234567,go=Math.PI/180,ws=180/Math.PI;function Ns(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function Xe(n,e,t){return Math.max(e,Math.min(t,n))}function Uh(n,e){return(n%e+e)%e}function dg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function pg(n,e,t){return n!==e?(t-n)/(e-n):0}function xo(n,e,t){return(1-t)*n+t*e}function mg(n,e,t,i){return xo(n,e,1-Math.exp(-t*i))}function gg(n,e=1){return e-Math.abs(Uh(n,e*2)-e)}function xg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function _g(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function yg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function vg(n,e){return n+Math.random()*(e-n)}function bg(n){return n*(.5-Math.random())}function Sg(n){n!==void 0&&(mp=n);let e=mp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mg(n){return n*go}function wg(n){return n*ws}function Eg(n){return(n&n-1)===0&&n!==0}function Ag(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Tg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cg(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),d=s((e-i)/2),h=o((e-i)/2),f=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*d,c*h,a*l);break;case"YZY":n.set(c*h,a*u,c*d,a*l);break;case"ZXZ":n.set(c*d,c*h,a*u,a*l);break;case"XZX":n.set(a*u,c*m,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*m,a*l);break;case"ZYZ":n.set(c*m,c*f,a*u,a*l);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function vs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Zo={DEG2RAD:go,RAD2DEG:ws,generateUUID:Ns,clamp:Xe,euclideanModulo:Uh,mapLinear:dg,inverseLerp:pg,lerp:xo,damp:mg,pingpong:gg,smoothstep:xg,smootherstep:_g,randInt:yg,randFloat:vg,randFloatSpread:bg,seededRandom:Sg,degToRad:Mg,radToDeg:wg,isPowerOfTwo:Eg,ceilPowerOfTwo:Ag,floorPowerOfTwo:Tg,setQuaternionFromProperEuler:Cg,normalize:$t,denormalize:vs},qe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],h=s[o+0],f=s[o+1],m=s[o+2],x=s[o+3];if(d!==x||c!==h||l!==f||u!==m){let g=c*h+l*f+u*m+d*x;g<0&&(h=-h,f=-f,m=-m,x=-x,g=-g);let p=1-a;if(g<.9995){let y=Math.acos(g),M=Math.sin(y);p=Math.sin(p*y)/M,a=Math.sin(a*y)/M,c=c*p+h*a,l=l*p+f*a,u=u*p+m*a,d=d*p+x*a}else{c=c*p+h*a,l=l*p+f*a,u=u*p+m*a,d=d*p+x*a;let y=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=y,l*=y,u*=y,d*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[o],h=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+u*d+c*f-l*h,e[t+1]=c*m+u*h+l*d-a*f,e[t+2]=l*m+u*f+a*h-c*d,e[t+3]=u*m-a*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),d=a(s/2),h=c(i/2),f=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=h*u*d+l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d+h*f*m;break;case"YZX":this._x=h*u*d+l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d-h*f*m;break;case"XZY":this._x=h*u*d-l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d+h*f*m;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ou.copy(this).projectOnVector(e),this.sub(Ou)}reflect(e){return this.sub(Ou.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ou=new W,gp=new Qn,ze=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],f=i[5],m=i[8],x=r[0],g=r[3],p=r[6],y=r[1],M=r[4],w=r[7],I=r[2],T=r[5],L=r[8];return s[0]=o*x+a*y+c*I,s[3]=o*g+a*M+c*T,s[6]=o*p+a*w+c*L,s[1]=l*x+u*y+d*I,s[4]=l*g+u*M+d*T,s[7]=l*p+u*w+d*L,s[2]=h*x+f*y+m*I,s[5]=h*g+f*M+m*T,s[8]=h*p+f*w+m*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*s,f=l*s-o*c,m=t*d+i*h+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(r*l-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=h*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ku.makeScale(e,t)),this}rotate(e){return this.premultiply(ku.makeRotation(-e)),this}translate(e,t){return this.premultiply(ku.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ku=new ze,xp=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_p=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rg(){let n={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===it&&(r.r=Ti(r.r),r.g=Ti(r.g),r.b=Ti(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===it&&(r.r=bs(r.r),r.g=bs(r.g),r.b=bs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ii?yo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return bo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return bo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Dr]:{primaries:e,whitePoint:i,transfer:yo,toXYZ:xp,fromXYZ:_p,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:i,transfer:it,toXYZ:xp,fromXYZ:_p,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),n}var Ze=Rg();function Ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function bs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var cs,pc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{cs===void 0&&(cs=vo("canvas")),cs.width=e.width,cs.height=e.height;let r=cs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=cs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ti(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ti(t[i]/255)*255):t[i]=Ti(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ig=0,Es=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(zu(r[o].image)):s.push(zu(r[o]))}else s=zu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function zu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Pg=0,Vu=new W,en=class n extends Ri{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=$n,r=$n,s=kt,o=or,a=In,c=an,l=n.DEFAULT_ANISOTROPY,u=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Ns(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vu).x}get height(){return this.source.getSize(Vu).y}get depth(){return this.source.getSize(Vu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hc:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hc:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Eh;en.DEFAULT_ANISOTROPY=1;var _t=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,w=(f+1)/2,I=(p+1)/2,T=(u+h)/4,L=(d+x)/4,v=(m+g)/4;return M>w&&M>I?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=T/i,s=L/i):w>I?w<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),i=T/r,s=v/r):I<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),i=L/s,r=v/s),this.set(i,r,s,t),this}let y=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(d-x)/y,this.z=(h-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends Ri{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:i.depth},s=new en(r),o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Es(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends mc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},So=class extends en{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends en{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bt=class n{constructor(e,t,i,r,s,o,a,c,l,u,d,h,f,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,d,h,f,m,x,g)}set(e,t,i,r,s,o,a,c,l,u,d,h,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ls.setFromMatrixColumn(e,0).length(),s=1/ls.setFromMatrixColumn(e,1).length(),o=1/ls.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,m=a*u,x=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+m*l,t[5]=h-x*l,t[9]=-a*c,t[2]=x-h*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,m=l*u,x=l*d;t[0]=h+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=x+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,m=l*u,x=l*d;t[0]=h-x*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,f=o*d,m=a*u,x=a*d;t[0]=c*u,t[4]=m*l-f,t[8]=h*l+x,t[1]=c*d,t[5]=x*l+h,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=x-h*d,t[8]=m*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+m,t[10]=h-x*d}else if(e.order==="XZY"){let h=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+x,t[5]=o*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lg,e,Dg)}lookAt(e,t,i){let r=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),qi.crossVectors(i,pn),qi.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),qi.crossVectors(i,pn)),qi.normalize(),Ua.crossVectors(pn,qi),r[0]=qi.x,r[4]=Ua.x,r[8]=pn.x,r[1]=qi.y,r[5]=Ua.y,r[9]=pn.y,r[2]=qi.z,r[6]=Ua.z,r[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],y=i[3],M=i[7],w=i[11],I=i[15],T=r[0],L=r[4],v=r[8],b=r[12],G=r[1],P=r[5],U=r[9],E=r[13],A=r[2],R=r[6],D=r[10],N=r[14],Z=r[3],F=r[7],V=r[11],K=r[15];return s[0]=o*T+a*G+c*A+l*Z,s[4]=o*L+a*P+c*R+l*F,s[8]=o*v+a*U+c*D+l*V,s[12]=o*b+a*E+c*N+l*K,s[1]=u*T+d*G+h*A+f*Z,s[5]=u*L+d*P+h*R+f*F,s[9]=u*v+d*U+h*D+f*V,s[13]=u*b+d*E+h*N+f*K,s[2]=m*T+x*G+g*A+p*Z,s[6]=m*L+x*P+g*R+p*F,s[10]=m*v+x*U+g*D+p*V,s[14]=m*b+x*E+g*N+p*K,s[3]=y*T+M*G+w*A+I*Z,s[7]=y*L+M*P+w*R+I*F,s[11]=y*v+M*U+w*D+I*V,s[15]=y*b+M*E+w*N+I*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15],y=c*f-l*h,M=a*f-l*d,w=a*h-c*d,I=o*f-l*u,T=o*h-c*u,L=o*d-a*u;return t*(x*y-g*M+p*w)-i*(m*y-g*I+p*T)+r*(m*M-x*I+p*L)-s*(m*w-x*T+g*L)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=t*a-i*o,M=t*c-r*o,w=t*l-s*o,I=i*c-r*a,T=i*l-s*a,L=r*l-s*c,v=u*x-d*m,b=u*g-h*m,G=u*p-f*m,P=d*g-h*x,U=d*p-f*x,E=h*p-f*g,A=y*E-M*U+w*P+I*G-T*b+L*v;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=(a*E-c*U+l*P)*R,e[1]=(r*U-i*E-s*P)*R,e[2]=(x*L-g*T+p*I)*R,e[3]=(h*T-d*L-f*I)*R,e[4]=(c*G-o*E-l*b)*R,e[5]=(t*E-r*G+s*b)*R,e[6]=(g*w-m*L-p*M)*R,e[7]=(u*L-h*w+f*M)*R,e[8]=(o*U-a*G+l*v)*R,e[9]=(i*G-t*U-s*v)*R,e[10]=(m*T-x*w+p*y)*R,e[11]=(d*w-u*T-f*y)*R,e[12]=(a*b-o*P-c*v)*R,e[13]=(t*P-i*b+r*v)*R,e[14]=(x*M-m*I-g*y)*R,e[15]=(u*I-d*M+h*y)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,d=a+a,h=s*l,f=s*u,m=s*d,x=o*u,g=o*d,p=a*d,y=c*l,M=c*u,w=c*d,I=i.x,T=i.y,L=i.z;return r[0]=(1-(x+p))*I,r[1]=(f+w)*I,r[2]=(m-M)*I,r[3]=0,r[4]=(f-w)*T,r[5]=(1-(h+p))*T,r[6]=(g+y)*T,r[7]=0,r[8]=(m+M)*L,r[9]=(g-y)*L,r[10]=(1-(h+x))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinant();if(s===0)return i.set(1,1,1),t.identity(),this;let o=ls.set(r[0],r[1],r[2]).length(),a=ls.set(r[4],r[5],r[6]).length(),c=ls.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Bn.copy(this);let l=1/o,u=1/a,d=1/c;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,t.setFromRotationMatrix(Bn),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=kn,c=!1){let l=this.elements,u=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r),m,x;if(c)m=s/(o-s),x=o*s/(o-s);else if(a===kn)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ss)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=kn,c=!1){let l=this.elements,u=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),f=-(i+r)/(i-r),m,x;if(c)m=1/(o-s),x=o/(o-s);else if(a===kn)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ss)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ls=new W,Bn=new bt,Lg=new W(0,0,0),Dg=new W(1,1,1),qi=new W,Ua=new W,pn=new W,yp=new bt,vp=new Qn,_n=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vp.setFromEuler(this),this.setFromQuaternion(vp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ng=0,bp=new W,us=new Qn,Si=new bt,Ba=new W,ho=new W,Ug=new W,Bg=new Qn,Sp=new W(1,0,0),Mp=new W(0,1,0),wp=new W(0,0,1),Ep={type:"added"},Fg={type:"removed"},hs={type:"childadded",child:null},Hu={type:"childremoved",child:null},Zt=class n extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new _n,i=new Qn,r=new W(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new ze}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(Sp,e)}rotateY(e){return this.rotateOnAxis(Mp,e)}rotateZ(e){return this.rotateOnAxis(wp,e)}translateOnAxis(e,t){return bp.copy(e).applyQuaternion(this.quaternion),this.position.add(bp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sp,e)}translateY(e){return this.translateOnAxis(Mp,e)}translateZ(e){return this.translateOnAxis(wp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ba.copy(e):Ba.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(ho,Ba,this.up):Si.lookAt(Ba,ho,this.up),this.quaternion.setFromRotationMatrix(Si),r&&(Si.extractRotation(r.matrixWorld),us.setFromRotationMatrix(Si),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ep),hs.child=e,this.dispatchEvent(hs),hs.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fg),Hu.child=e,this.dispatchEvent(Hu),Hu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ep),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,e,Ug),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,Bg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Zt.DEFAULT_UP=new W(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Og={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&h>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Og)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new gn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function Gu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ze.workingColorSpace){if(e=Uh(e,1),t=Xe(t,0,1),i=Xe(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Gu(o,s,e+1/3),this.g=Gu(o,s,e),this.b=Gu(o,s,e-1/3)}return Ze.colorSpaceToWorking(this,r),this}setStyle(e,t=jt){function i(s){s!==void 0&&parseFloat(s)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let i=gm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return Ze.workingToColorSpace(qt.copy(this),e),Math.round(Xe(qt.r*255,0,255))*65536+Math.round(Xe(qt.g*255,0,255))*256+Math.round(Xe(qt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(qt.copy(this),t);let i=qt.r,r=qt.g,s=qt.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=jt){Ze.workingToColorSpace(qt.copy(this),e);let t=qt.r,i=qt.g,r=qt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Fa);let i=xo(Yi.h,Fa.h,t),r=xo(Yi.s,Fa.s,t),s=xo(Yi.l,Fa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Be;Be.NAMES=gm;var wo=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Eo=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new W,Mi=new W,Wu=new W,wi=new W,fs=new W,ds=new W,Ap=new W,Xu=new W,qu=new W,Yu=new W,Zu=new _t,Ku=new _t,Ju=new _t,ji=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Fn.subVectors(e,t),r.cross(Fn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Fn.subVectors(r,t),Mi.subVectors(i,t),Wu.subVectors(e,t);let o=Fn.dot(Fn),a=Fn.dot(Mi),c=Fn.dot(Wu),l=Mi.dot(Mi),u=Mi.dot(Wu),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(l*c-a*u)*h,m=(o*u-a*c)*h;return s.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,wi.x),c.addScaledVector(o,wi.y),c.addScaledVector(a,wi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Zu.setScalar(0),Ku.setScalar(0),Ju.setScalar(0),Zu.fromBufferAttribute(e,t),Ku.fromBufferAttribute(e,i),Ju.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Zu,s.x),o.addScaledVector(Ku,s.y),o.addScaledVector(Ju,s.z),o}static isFrontFacing(e,t,i,r){return Fn.subVectors(i,t),Mi.subVectors(e,t),Fn.cross(Mi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Fn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;fs.subVectors(r,i),ds.subVectors(s,i),Xu.subVectors(e,i);let c=fs.dot(Xu),l=ds.dot(Xu);if(c<=0&&l<=0)return t.copy(i);qu.subVectors(e,r);let u=fs.dot(qu),d=ds.dot(qu);if(u>=0&&d<=u)return t.copy(r);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(fs,o);Yu.subVectors(e,s);let f=fs.dot(Yu),m=ds.dot(Yu);if(m>=0&&f<=m)return t.copy(s);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(ds,a);let g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return Ap.subVectors(s,r),a=(d-u)/(d-u+(f-m)),t.copy(r).addScaledVector(Ap,a);let p=1/(g+x+h);return o=x*p,a=h*p,t.copy(i).addScaledVector(fs,o).addScaledVector(ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},er=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,On):On.fromBufferAttribute(s,o),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oa.copy(i.boundingBox)),Oa.applyMatrix4(e.matrixWorld),this.union(Oa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fo),ka.subVectors(this.max,fo),ps.subVectors(e.a,fo),ms.subVectors(e.b,fo),gs.subVectors(e.c,fo),Zi.subVectors(ms,ps),Ki.subVectors(gs,ms),Ar.subVectors(ps,gs);let t=[0,-Zi.z,Zi.y,0,-Ki.z,Ki.y,0,-Ar.z,Ar.y,Zi.z,0,-Zi.x,Ki.z,0,-Ki.x,Ar.z,0,-Ar.x,-Zi.y,Zi.x,0,-Ki.y,Ki.x,0,-Ar.y,Ar.x,0];return!$u(t,ps,ms,gs,ka)||(t=[1,0,0,0,1,0,0,0,1],!$u(t,ps,ms,gs,ka))?!1:(za.crossVectors(Zi,Ki),t=[za.x,za.y,za.z],$u(t,ps,ms,gs,ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new W,new W,new W,new W,new W,new W,new W,new W],On=new W,Oa=new er,ps=new W,ms=new W,gs=new W,Zi=new W,Ki=new W,Ar=new W,fo=new W,ka=new W,za=new W,Tr=new W;function $u(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Tr.fromArray(n,s);let a=r.x*Math.abs(Tr.x)+r.y*Math.abs(Tr.y)+r.z*Math.abs(Tr.z),c=e.dot(Tr),l=t.dot(Tr),u=i.dot(Tr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Ct=new W,Va=new qe,kg=0,Qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hh,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Va.fromBufferAttribute(this,t),Va.applyMatrix3(e),this.setXY(t,Va.x,Va.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=$t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vs(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vs(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vs(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),r=$t(r,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hh&&(e.usage=this.usage),e}};var Ao=class extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var To=class extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Je=class extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},zg=new er,po=new W,ju=new W,Ts=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):zg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(po,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ju.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(ju)),this.expandByPoint(po.copy(e.center).sub(ju))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vg=0,Cn=new bt,Qu=new Zt,xs=new W,mn=new er,mo=new er,Ut=new W,St=class n extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hg(e)?To:Ao)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,i){return Cn.makeTranslation(e,t,i),this.applyMatrix4(Cn),this}scale(e,t,i){return Cn.makeScale(e,t,i),this.applyMatrix4(Cn),this}lookAt(e){return Qu.lookAt(e),Qu.updateMatrix(),this.applyMatrix4(Qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];mo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(mn.min,mo.min),mn.expandByPoint(Ut),Ut.addVectors(mn.max,mo.max),mn.expandByPoint(Ut)):(mn.expandByPoint(mo.min),mn.expandByPoint(mo.max))}mn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ut.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ut));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ut.fromBufferAttribute(a,l),c&&(xs.fromBufferAttribute(e,l),Ut.add(xs)),r=Math.max(r,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let v=0;v<i.count;v++)a[v]=new W,c[v]=new W;let l=new W,u=new W,d=new W,h=new qe,f=new qe,m=new qe,x=new W,g=new W;function p(v,b,G){l.fromBufferAttribute(i,v),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,G),h.fromBufferAttribute(s,v),f.fromBufferAttribute(s,b),m.fromBufferAttribute(s,G),u.sub(l),d.sub(l),f.sub(h),m.sub(h);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(P),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(P),a[v].add(x),a[b].add(x),a[G].add(x),c[v].add(g),c[b].add(g),c[G].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let v=0,b=y.length;v<b;++v){let G=y[v],P=G.start,U=G.count;for(let E=P,A=P+U;E<A;E+=3)p(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let M=new W,w=new W,I=new W,T=new W;function L(v){I.fromBufferAttribute(r,v),T.copy(I);let b=a[v];M.copy(b),M.sub(I.multiplyScalar(I.dot(b))).normalize(),w.crossVectors(T,b);let P=w.dot(c[v])<0?-1:1;o.setXYZW(v,M.x,M.y,M.z,P)}for(let v=0,b=y.length;v<b;++v){let G=y[v],P=G.start,U=G.count;for(let E=P,A=P+U;E<A;E+=3)L(e.getX(E+0)),L(e.getX(E+1)),L(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let r=new W,s=new W,o=new W,a=new W,c=new W,l=new W,u=new W,d=new W;if(e)for(let h=0,f=e.count;h<f;h+=3){let m=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let p=0;p<u;p++)h[m++]=l[f++]}return new Qt(h,u,d)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hg=0,ei=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=Pr,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Pr&&(i.blending=this.blending),this.side!==Ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nc&&(i.blendSrc=this.blendSrc),this.blendDst!==ic&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Lr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ai=new W,eh=new W,Ha=new W,Ji=new W,th=new W,Ga=new W,nh=new W,xc=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){eh.copy(e).add(t).multiplyScalar(.5),Ha.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(eh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ha),a=Ji.dot(this.direction),c=-Ji.dot(Ha),l=Ji.lengthSq(),u=Math.abs(1-o*o),d,h,f,m;if(u>0)if(d=o*c-a,h=o*a-c,m=s*u,d>=0)if(h>=-m)if(h<=m){let x=1/u;d*=x,h*=x,f=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h<=-m?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l):h<=m?(d=0,h=Math.min(Math.max(-s,-c),s),f=h*(h+2*c)+l):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(eh).addScaledVector(Ha,h),f}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let i=Ai.dot(this.direction),r=Ai.dot(Ai)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,i,r,s){th.subVectors(t,e),Ga.subVectors(i,e),nh.crossVectors(th,Ga);let o=this.direction.dot(nh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,e);let c=a*this.direction.dot(Ga.crossVectors(Ji,Ga));if(c<0)return null;let l=a*this.direction.dot(th.cross(Ji));if(l<0||c+l>o)return null;let u=-a*Ji.dot(nh);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tp=new bt,Cr=new xc,Wa=new Ts,Cp=new W,Xa=new W,qa=new W,Ya=new W,ih=new W,Za=new W,Rp=new W,Ka=new W,At=class extends Zt{constructor(e=new St,t=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Za.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],d=s[c];u!==0&&(ih.fromBufferAttribute(d,e),o?Za.addScaledVector(ih,u):Za.addScaledVector(ih.sub(t),u))}t.add(Za)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wa.copy(i.boundingSphere),Wa.applyMatrix4(s),Cr.copy(e.ray).recast(e.near),!(Wa.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(Wa,Cp)===null||Cr.origin.distanceToSquared(Cp)>(e.far-e.near)**2))&&(Tp.copy(s).invert(),Cr.copy(e.ray).applyMatrix4(Tp),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let w=y,I=M;w<I;w+=3){let T=a.getX(w),L=a.getX(w+1),v=a.getX(w+2);r=Ja(this,p,e,i,l,u,d,T,L,v),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),M=a.getX(g+1),w=a.getX(g+2);r=Ja(this,o,e,i,l,u,d,y,M,w),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let w=y,I=M;w<I;w+=3){let T=w,L=w+1,v=w+2;r=Ja(this,p,e,i,l,u,d,T,L,v),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=g,M=g+1,w=g+2;r=Ja(this,o,e,i,l,u,d,y,M,w),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Gg(n,e,t,i,r,s,o,a){let c;if(e.side===tn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Ci,a),c===null)return null;Ka.copy(a),Ka.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ka);return l<t.near||l>t.far?null:{distance:l,point:Ka.clone(),object:n}}function Ja(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Xa),n.getVertexPosition(c,qa),n.getVertexPosition(l,Ya);let u=Gg(n,e,t,i,Xa,qa,Ya,Rp);if(u){let d=new W;ji.getBarycoord(Rp,Xa,qa,Ya,d),r&&(u.uv=ji.getInterpolatedAttribute(r,a,c,l,d,new qe)),s&&(u.uv1=ji.getInterpolatedAttribute(s,a,c,l,d,new qe)),o&&(u.normal=ji.getInterpolatedAttribute(o,a,c,l,d,new W),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new W,materialIndex:0};ji.getNormal(Xa,qa,Ya,h.normal),u.face=h,u.barycoord=d}return u}var _c=class extends en{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Bt,u=Bt,d,h){super(null,o,a,c,l,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rh=new W,Wg=new W,Xg=new ze,Jn=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=rh.subVectors(i,t).cross(Wg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(rh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Xg.getNormalMatrix(e),r=this.coplanarPoint(rh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rr=new Ts,qg=new qe(.5,.5),$a=new W,Cs=class{constructor(e=new Jn,t=new Jn,i=new Jn,r=new Jn,s=new Jn,o=new Jn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=kn,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],d=s[5],h=s[6],f=s[7],m=s[8],x=s[9],g=s[10],p=s[11],y=s[12],M=s[13],w=s[14],I=s[15];if(r[0].setComponents(l-o,f-u,p-m,I-y).normalize(),r[1].setComponents(l+o,f+u,p+m,I+y).normalize(),r[2].setComponents(l+a,f+d,p+x,I+M).normalize(),r[3].setComponents(l-a,f-d,p-x,I-M).normalize(),i)r[4].setComponents(c,h,g,w).normalize(),r[5].setComponents(l-c,f-h,p-g,I-w).normalize();else if(r[4].setComponents(l-c,f-h,p-g,I-w).normalize(),t===kn)r[5].setComponents(l+c,f+h,p+g,I+w).normalize();else if(t===Ss)r[5].setComponents(c,h,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(e){Rr.center.set(0,0,0);let t=qg.distanceTo(e.center);return Rr.radius=.7071067811865476+t,Rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if($a.x=r.normal.x>0?e.max.x:e.min.x,$a.y=r.normal.y>0?e.max.y:e.min.y,$a.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Co=class extends en{constructor(e=[],t=sr,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ro=class extends en{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},tr=class extends en{constructor(e,t,i=Hn,r,s,o,a=Bt,c=Bt,l,u=jn,d=1){if(u!==jn&&u!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yc=class extends tr{constructor(e,t=Hn,i=sr,r,s,o=Bt,a=Bt,c,l=jn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Io=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ti=class n extends St{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(d,2));function m(x,g,p,y,M,w,I,T,L,v,b){let G=w/L,P=I/v,U=w/2,E=I/2,A=T/2,R=L+1,D=v+1,N=0,Z=0,F=new W;for(let V=0;V<D;V++){let K=V*P-E;for(let Q=0;Q<R;Q++){let he=Q*G-U;F[x]=he*y,F[g]=K*M,F[p]=A,l.push(F.x,F.y,F.z),F[x]=0,F[g]=0,F[p]=T>0?1:-1,u.push(F.x,F.y,F.z),d.push(Q/L),d.push(1-V/v),N+=1}}for(let V=0;V<v;V++)for(let K=0;K<L;K++){let Q=h+K+R*V,he=h+K+R*(V+1),Y=h+(K+1)+R*(V+1),ie=h+(K+1)+R*V;c.push(Q,he,ie),c.push(he,Y,ie),Z+=6}a.addGroup(f,Z,b),f+=Z,h+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Nr=class n extends St{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],f=[],m=0,x=[],g=i/2,p=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Je(d,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(f,2));function y(){let w=new W,I=new W,T=0,L=(t-e)/i;for(let v=0;v<=s;v++){let b=[],G=v/s,P=G*(t-e)+e;for(let U=0;U<=r;U++){let E=U/r,A=E*c+a,R=Math.sin(A),D=Math.cos(A);I.x=P*R,I.y=-G*i+g,I.z=P*D,d.push(I.x,I.y,I.z),w.set(R,L,D).normalize(),h.push(w.x,w.y,w.z),f.push(E,1-G),b.push(m++)}x.push(b)}for(let v=0;v<r;v++)for(let b=0;b<s;b++){let G=x[b][v],P=x[b+1][v],U=x[b+1][v+1],E=x[b][v+1];(e>0||b!==0)&&(u.push(G,P,E),T+=3),(t>0||b!==s-1)&&(u.push(P,U,E),T+=3)}l.addGroup(p,T,0),p+=T}function M(w){let I=m,T=new qe,L=new W,v=0,b=w===!0?e:t,G=w===!0?1:-1;for(let U=1;U<=r;U++)d.push(0,g*G,0),h.push(0,G,0),f.push(.5,.5),m++;let P=m;for(let U=0;U<=r;U++){let A=U/r*c+a,R=Math.cos(A),D=Math.sin(A);L.x=b*D,L.y=g*G,L.z=b*R,d.push(L.x,L.y,L.z),h.push(0,G,0),T.x=R*.5+.5,T.y=D*.5*G+.5,f.push(T.x,T.y),m++}for(let U=0;U<r;U++){let E=I+U,A=P+U;w===!0?u.push(A,A+1,E):u.push(A+1,A,E),v+=3}l.addGroup(p,v,w===!0?1:2),p+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var zn=class n extends St{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,d=e/a,h=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let y=p*h-o;for(let M=0;M<l;M++){let w=M*d-s;m.push(w,-y,0),x.push(0,0,1),g.push(M/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let M=y+l*p,w=y+l*(p+1),I=y+1+l*(p+1),T=y+1+l*p;f.push(M,w,T),f.push(w,I,T)}this.setIndex(f),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Po=class n extends St{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],u=[],d=e,h=(t-e)/r,f=new W,m=new qe;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){let p=s+g/i*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}d+=h}for(let x=0;x<r;x++){let g=x*(i+1);for(let p=0;p<i;p++){let y=p+g,M=y,w=y+i+1,I=y+i+2,T=y+1;a.push(M,w,T),a.push(w,I,T)}}this.setIndex(a),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ni=class n extends St{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let c=[],l=[],u=[],d=[],h=new W,f=new W,m=new W;for(let x=0;x<=i;x++){let g=o+x/i*a;for(let p=0;p<=r;p++){let y=p/r*s;f.x=(e+t*Math.cos(g))*Math.cos(y),f.y=(e+t*Math.cos(g))*Math.sin(y),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),m.subVectors(f,h).normalize(),u.push(m.x,m.y,m.z),d.push(p/r),d.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=r;g++){let p=(r+1)*x+g-1,y=(r+1)*(x-1)+g-1,M=(r+1)*(x-1)+g,w=(r+1)*x+g;c.push(p,y,w),c.push(y,M,w)}this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};function Or(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Kt(n){let e={};for(let t=0;t<n.length;t++){let i=Or(n[t]);for(let r in i)e[r]=i[r]}return e}function Yg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Bh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var xm={clone:Or,merge:Kt},Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=Kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Or(e.uniforms),this.uniformsGroups=Yg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},vc=class extends yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Lo=class extends ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Do=class extends ei{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Be(16777215),this.specular=new Be(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var No=class extends ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bc=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sc=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ja(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}var nr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mc=class extends nr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ah,endingEnd:ah}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ch:s=e,a=2*t-i;break;case lh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ch:o=e,c=2*i-t;break;case lh:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),x=m*m,g=x*m,p=-h*g+2*h*x-h*m,y=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*m+1,M=(-1-f)*g+(1.5+f)*x+.5*m,w=f*g-f*x;for(let I=0;I!==a;++I)s[I]=p*o[u+I]+y*o[l+I]+M*o[c+I]+w*o[d+I];return s}},wc=class extends nr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*d+o[c+h]*u;return s}},Ec=class extends nr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ac=class extends nr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.settings||this.DefaultSettings_,d=u.inTangents,h=u.outTangents;if(!d||!h){let x=(i-t)/(r-t),g=1-x;for(let p=0;p!==a;++p)s[p]=o[l+p]*g+o[c+p]*x;return s}let f=a*2,m=e-1;for(let x=0;x!==a;++x){let g=o[l+x],p=o[c+x],y=m*f+x*2,M=h[y],w=h[y+1],I=e*f+x*2,T=d[I],L=d[I+1],v=(i-t)/(r-t),b,G,P,U,E;for(let A=0;A<8;A++){b=v*v,G=b*v,P=1-v,U=P*P,E=U*P;let D=E*t+3*U*v*M+3*P*b*T+G*r-i;if(Math.abs(D)<1e-10)break;let N=3*U*(M-t)+6*P*v*(T-M)+3*b*(r-T);if(Math.abs(N)<1e-10)break;v=v-D/N,v=Math.max(0,Math.min(1,v))}s[x]=E*g+3*U*v*w+3*P*b*L+G*p}return s}},yn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ja(t,this.TimeBufferType),this.values=ja(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ja(e.times,Array),values:ja(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ac(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case _o:t=this.InterpolantFactoryMethodDiscrete;break;case dc:t=this.InterpolantFactoryMethodLinear;break;case tc:t=this.InterpolantFactoryMethodSmooth;break;case oh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return dc;case this.InterpolantFactoryMethodSmooth:return tc;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Ne("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ne("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&fg(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Ne("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===tc,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*i,h=d-i,f=d+i;for(let m=0;m!==i;++m){let x=t[d+m];if(x!==t[h+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=dc;var ir=class extends yn{constructor(e,t,i){super(e,t,i)}};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=_o;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}};Tc.prototype.ValueTypeName="color";var Cc=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}};Cc.prototype.ValueTypeName="number";var Rc=class extends nr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Qn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Uo=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Rc(this.times,this.values,this.getValueSize(),e)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var rr=class extends yn{constructor(e,t,i){super(e,t,i)}};rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=_o;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}};Ic.prototype.ValueTypeName="vector";var Pc=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_m=new Pc,Lc=class{constructor(e){this.manager=e!==void 0?e:_m,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bo=class extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fo=class extends Bo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sh=new bt,Ip=new W,Pp=new W,fh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ip.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ip),Pp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pp),t.updateMatrixWorld(),sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Ss||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qa=new W,ec=new Qn,Kn=new W,Oo=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qa,ec,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qa,ec,Kn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Qa,ec,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qa,ec,Kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$i=new W,Lp=new qe,Dp=new qe,Yt=class extends Oo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Lp,Dp),t.subVectors(Dp,Lp)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(go*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Rs=class extends Oo{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dh=class extends fh{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends Bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new dh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _s=-90,ys=1,Dc=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Yt(_s,ys,e,t);r.layers=this.layers,this.add(r);let s=new Yt(_s,ys,e,t);s.layers=this.layers,this.add(s);let o=new Yt(_s,ys,e,t);o.layers=this.layers,this.add(o);let a=new Yt(_s,ys,e,t);a.layers=this.layers,this.add(a);let c=new Yt(_s,ys,e,t);c.layers=this.layers,this.add(c);let l=new Yt(_s,ys,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===kn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ss)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Nc=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Fh="\\[\\]\\.:\\/",Jg=new RegExp("["+Fh+"]","g"),Oh="[^"+Fh+"]",$g="[^"+Fh.replace("\\.","")+"]",jg=/((?:WC+[\/:])*)/.source.replace("WC",Oh),Qg=/(WCOD+)?/.source.replace("WCOD",$g),ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),nx=new RegExp("^"+jg+Qg+ex+tx+"$"),ix=["material","materials","bones","map"],ph=class{constructor(e,t,i){let r=i||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jg,"")}static parseTrackName(e){let t=nx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);ix.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=ph;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zS=new Float32Array(1);function kh(n,e,t,i){let r=rx(i);switch(t){case Ih:return n*e;case Lh:return n*e/r.components*r.byteLength;case Vc:return n*e/r.components*r.byteLength;case Fr:return n*e*2/r.components*r.byteLength;case Hc:return n*e*2/r.components*r.byteLength;case Ph:return n*e*3/r.components*r.byteLength;case In:return n*e*4/r.components*r.byteLength;case Gc:return n*e*4/r.components*r.byteLength;case Go:case Wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xo:case qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xc:case Yc:return Math.max(n,16)*Math.max(e,8)/4;case Wc:case qc:return Math.max(n,8)*Math.max(e,8)/2;case Zc:case Kc:case $c:case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jc:case Qc:case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ml:case gl:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _l:case yl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case vl:case bl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rx(n){switch(n){case an:case Ah:return{byteLength:1,components:1};case Ls:case Th:case ri:return{byteLength:2,components:1};case kc:case zc:return{byteLength:2,components:4};case Hn:case Oc:case Gn:return{byteLength:4,components:1};case Ch:case Rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Vm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function fx(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){let m=d[h],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var dx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,px=`#ifdef USE_ALPHAHASH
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
#endif`,mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_x=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yx=`#ifdef USE_AOMAP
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
#endif`,vx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bx=`#ifdef USE_BATCHING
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
#endif`,Sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ex=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ax=`#ifdef USE_IRIDESCENCE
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
#endif`,Tx=`#ifdef USE_BUMPMAP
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bx=`#define PI 3.141592653589793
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
} // validated`,Fx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ox=`vec3 transformedNormal = objectNormal;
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
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e_=`#ifdef USE_GRADIENTMAP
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
}`,t_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r_=`uniform bool receiveShadow;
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
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,o_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u_=`PhysicalMaterial material;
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
#endif`,h_=`uniform sampler2D dfgLUT;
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
}`,f_=`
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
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
#endif`,p_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S_=`#if defined( USE_POINTS_UV )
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
#endif`,M_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`#ifdef USE_MORPHTARGETS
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
#endif`,R_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U_=`#ifdef USE_NORMALMAP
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
#endif`,B_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$_=`float getShadowMask() {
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
}`,j_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ty=`#ifdef USE_SKINNING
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
#endif`,ny=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ry=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oy=`#ifdef USE_TRANSMISSION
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
#endif`,ay=`#ifdef USE_TRANSMISSION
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dy=`uniform sampler2D t2D;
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,my=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`#include <common>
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
}`,yy=`#if DEPTH_PACKING == 3200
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
}`,vy=`#define DISTANCE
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
}`,by=`#define DISTANCE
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,My=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`uniform float scale;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Ay=`#include <common>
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Cy=`#define LAMBERT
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
}`,Ry=`#define LAMBERT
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
}`,Iy=`#define MATCAP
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
}`,Py=`#define MATCAP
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
}`,Ly=`#define NORMAL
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
}`,Dy=`#define NORMAL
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
}`,Ny=`#define PHONG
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
}`,Uy=`#define PHONG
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
}`,By=`#define STANDARD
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
}`,Fy=`#define STANDARD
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
}`,Oy=`#define TOON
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
}`,ky=`#define TOON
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
}`,zy=`uniform float size;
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
}`,Vy=`uniform vec3 diffuse;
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
}`,Hy=`#include <common>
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
}`,Gy=`uniform vec3 color;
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
}`,Wy=`uniform float rotation;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:dx,alphahash_pars_fragment:px,alphamap_fragment:mx,alphamap_pars_fragment:gx,alphatest_fragment:xx,alphatest_pars_fragment:_x,aomap_fragment:yx,aomap_pars_fragment:vx,batching_pars_vertex:bx,batching_vertex:Sx,begin_vertex:Mx,beginnormal_vertex:wx,bsdfs:Ex,iridescence_fragment:Ax,bumpmap_pars_fragment:Tx,clipping_planes_fragment:Cx,clipping_planes_pars_fragment:Rx,clipping_planes_pars_vertex:Ix,clipping_planes_vertex:Px,color_fragment:Lx,color_pars_fragment:Dx,color_pars_vertex:Nx,color_vertex:Ux,common:Bx,cube_uv_reflection_fragment:Fx,defaultnormal_vertex:Ox,displacementmap_pars_vertex:kx,displacementmap_vertex:zx,emissivemap_fragment:Vx,emissivemap_pars_fragment:Hx,colorspace_fragment:Gx,colorspace_pars_fragment:Wx,envmap_fragment:Xx,envmap_common_pars_fragment:qx,envmap_pars_fragment:Yx,envmap_pars_vertex:Zx,envmap_physical_pars_fragment:s_,envmap_vertex:Kx,fog_vertex:Jx,fog_pars_vertex:$x,fog_fragment:jx,fog_pars_fragment:Qx,gradientmap_pars_fragment:e_,lightmap_pars_fragment:t_,lights_lambert_fragment:n_,lights_lambert_pars_fragment:i_,lights_pars_begin:r_,lights_toon_fragment:o_,lights_toon_pars_fragment:a_,lights_phong_fragment:c_,lights_phong_pars_fragment:l_,lights_physical_fragment:u_,lights_physical_pars_fragment:h_,lights_fragment_begin:f_,lights_fragment_maps:d_,lights_fragment_end:p_,logdepthbuf_fragment:m_,logdepthbuf_pars_fragment:g_,logdepthbuf_pars_vertex:x_,logdepthbuf_vertex:__,map_fragment:y_,map_pars_fragment:v_,map_particle_fragment:b_,map_particle_pars_fragment:S_,metalnessmap_fragment:M_,metalnessmap_pars_fragment:w_,morphinstance_vertex:E_,morphcolor_vertex:A_,morphnormal_vertex:T_,morphtarget_pars_vertex:C_,morphtarget_vertex:R_,normal_fragment_begin:I_,normal_fragment_maps:P_,normal_pars_fragment:L_,normal_pars_vertex:D_,normal_vertex:N_,normalmap_pars_fragment:U_,clearcoat_normal_fragment_begin:B_,clearcoat_normal_fragment_maps:F_,clearcoat_pars_fragment:O_,iridescence_pars_fragment:k_,opaque_fragment:z_,packing:V_,premultiplied_alpha_fragment:H_,project_vertex:G_,dithering_fragment:W_,dithering_pars_fragment:X_,roughnessmap_fragment:q_,roughnessmap_pars_fragment:Y_,shadowmap_pars_fragment:Z_,shadowmap_pars_vertex:K_,shadowmap_vertex:J_,shadowmask_pars_fragment:$_,skinbase_vertex:j_,skinning_pars_vertex:Q_,skinning_vertex:ey,skinnormal_vertex:ty,specularmap_fragment:ny,specularmap_pars_fragment:iy,tonemapping_fragment:ry,tonemapping_pars_fragment:sy,transmission_fragment:oy,transmission_pars_fragment:ay,uv_pars_fragment:cy,uv_pars_vertex:ly,uv_vertex:uy,worldpos_vertex:hy,background_vert:fy,background_frag:dy,backgroundCube_vert:py,backgroundCube_frag:my,cube_vert:gy,cube_frag:xy,depth_vert:_y,depth_frag:yy,distance_vert:vy,distance_frag:by,equirect_vert:Sy,equirect_frag:My,linedashed_vert:wy,linedashed_frag:Ey,meshbasic_vert:Ay,meshbasic_frag:Ty,meshlambert_vert:Cy,meshlambert_frag:Ry,meshmatcap_vert:Iy,meshmatcap_frag:Py,meshnormal_vert:Ly,meshnormal_frag:Dy,meshphong_vert:Ny,meshphong_frag:Uy,meshphysical_vert:By,meshphysical_frag:Fy,meshtoon_vert:Oy,meshtoon_frag:ky,points_vert:zy,points_frag:Vy,shadow_vert:Hy,shadow_frag:Gy,sprite_vert:Wy,sprite_frag:Xy},pe={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},oi={basic:{uniforms:Kt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Kt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Kt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Kt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Kt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Kt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Kt([pe.points,pe.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Kt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Kt([pe.common,pe.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Kt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Kt([pe.sprite,pe.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:Kt([pe.common,pe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:Kt([pe.lights,pe.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};oi.physical={uniforms:Kt([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var wl={r:0,b:0,g:0},kr=new _n,qy=new bt;function Yy(n,e,t,i,r,s){let o=new Be(0),a=r===!0?0:1,c,l,u=null,d=0,h=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let w=y.backgroundBlurriness>0;M=e.get(M,w)}return M}function m(y){let M=!1,w=f(y);w===null?g(o,a):w&&w.isColor&&(g(w,1),M=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,s):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,M){let w=f(M);w&&(w.isCubeTexture||w.mapping===Vo)?(l===void 0&&(l=new At(new ti(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:Or(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(I,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),kr.copy(M.backgroundRotation),kr.x*=-1,kr.y*=-1,kr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),l.material.uniforms.envMap.value=w,l.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(qy.makeRotationFromEuler(kr)),l.material.toneMapped=Ze.getTransfer(w.colorSpace)!==it,(u!==w||d!==w.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new At(new zn(2,2),new yt({name:"BackgroundMaterial",uniforms:Or(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(w.colorSpace)!==it,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,M){y.getRGB(wl,Bh(n)),t.buffers.color.setClear(wl.r,wl.g,wl.b,M,s)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:m,addToRenderList:x,dispose:p}}function Zy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(P,U,E,A,R){let D=!1,N=d(P,A,E,U);s!==N&&(s=N,l(s.object)),D=f(P,A,E,R),D&&m(P,A,E,R),R!==null&&e.update(R,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,w(P,U,E,A),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function d(P,U,E,A){let R=A.wireframe===!0,D=i[U.id];D===void 0&&(D={},i[U.id]=D);let N=P.isInstancedMesh===!0?P.id:0,Z=D[N];Z===void 0&&(Z={},D[N]=Z);let F=Z[E.id];F===void 0&&(F={},Z[E.id]=F);let V=F[R];return V===void 0&&(V=h(c()),F[R]=V),V}function h(P){let U=[],E=[],A=[];for(let R=0;R<t;R++)U[R]=0,E[R]=0,A[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:E,attributeDivisors:A,object:P,attributes:{},index:null}}function f(P,U,E,A){let R=s.attributes,D=U.attributes,N=0,Z=E.getAttributes();for(let F in Z)if(Z[F].location>=0){let K=R[F],Q=D[F];if(Q===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),K===void 0||K.attribute!==Q||Q&&K.data!==Q.data)return!0;N++}return s.attributesNum!==N||s.index!==A}function m(P,U,E,A){let R={},D=U.attributes,N=0,Z=E.getAttributes();for(let F in Z)if(Z[F].location>=0){let K=D[F];K===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(K=P.instanceColor));let Q={};Q.attribute=K,K&&K.data&&(Q.data=K.data),R[F]=Q,N++}s.attributes=R,s.attributesNum=N,s.index=A}function x(){let P=s.newAttributes;for(let U=0,E=P.length;U<E;U++)P[U]=0}function g(P){p(P,0)}function p(P,U){let E=s.newAttributes,A=s.enabledAttributes,R=s.attributeDivisors;E[P]=1,A[P]===0&&(n.enableVertexAttribArray(P),A[P]=1),R[P]!==U&&(n.vertexAttribDivisor(P,U),R[P]=U)}function y(){let P=s.newAttributes,U=s.enabledAttributes;for(let E=0,A=U.length;E<A;E++)U[E]!==P[E]&&(n.disableVertexAttribArray(E),U[E]=0)}function M(P,U,E,A,R,D,N){N===!0?n.vertexAttribIPointer(P,U,E,R,D):n.vertexAttribPointer(P,U,E,A,R,D)}function w(P,U,E,A){x();let R=A.attributes,D=E.getAttributes(),N=U.defaultAttributeValues;for(let Z in D){let F=D[Z];if(F.location>=0){let V=R[Z];if(V===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(V=P.instanceColor)),V!==void 0){let K=V.normalized,Q=V.itemSize,he=e.get(V);if(he===void 0)continue;let Y=he.buffer,ie=he.type,H=he.bytesPerElement,te=ie===n.INT||ie===n.UNSIGNED_INT||V.gpuType===Oc;if(V.isInterleavedBufferAttribute){let ne=V.data,de=ne.stride,fe=V.offset;if(ne.isInstancedInterleavedBuffer){for(let ve=0;ve<F.locationSize;ve++)p(F.location+ve,ne.meshPerAttribute);P.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ve=0;ve<F.locationSize;ve++)g(F.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ve=0;ve<F.locationSize;ve++)M(F.location+ve,Q/F.locationSize,ie,K,de*H,(fe+Q/F.locationSize*ve)*H,te)}else{if(V.isInstancedBufferAttribute){for(let ne=0;ne<F.locationSize;ne++)p(F.location+ne,V.meshPerAttribute);P.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ne=0;ne<F.locationSize;ne++)g(F.location+ne);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ne=0;ne<F.locationSize;ne++)M(F.location+ne,Q/F.locationSize,ie,K,Q*H,Q/F.locationSize*ne*H,te)}}else if(N!==void 0){let K=N[Z];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(F.location,K);break;case 3:n.vertexAttrib3fv(F.location,K);break;case 4:n.vertexAttrib4fv(F.location,K);break;default:n.vertexAttrib1fv(F.location,K)}}}}y()}function I(){b();for(let P in i){let U=i[P];for(let E in U){let A=U[E];for(let R in A){let D=A[R];for(let N in D)u(D[N].object),delete D[N];delete A[R]}}delete i[P]}}function T(P){if(i[P.id]===void 0)return;let U=i[P.id];for(let E in U){let A=U[E];for(let R in A){let D=A[R];for(let N in D)u(D[N].object),delete D[N];delete A[R]}}delete i[P.id]}function L(P){for(let U in i){let E=i[U];for(let A in E){let R=E[A];if(R[P.id]===void 0)continue;let D=R[P.id];for(let N in D)u(D[N].object),delete D[N];delete R[P.id]}}}function v(P){for(let U in i){let E=i[U],A=P.isInstancedMesh===!0?P.id:0,R=E[A];if(R!==void 0){for(let D in R){let N=R[D];for(let Z in N)u(N[Z].object),delete N[Z];delete R[D]}delete E[A],Object.keys(E).length===0&&delete i[U]}}}function b(){G(),o=!0,s!==r&&(s=r,l(s.object))}function G(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:b,resetDefaultState:G,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Ky(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let f=0;for(let m=0;m<d;m++)f+=u[m];t.update(f,i,1)}function c(l,u,d,h){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],u[m],h[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,d);let m=0;for(let x=0;x<d;x++)m+=u[x]*h[x];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Jy(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(L){return!(L!==In&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let v=L===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==an&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Gn&&!v)}function c(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ue("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:w,maxSamples:I,samples:T}}function $y(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Jn,a=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||r;return r=h,i=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!r||m===null||m.length===0||s&&!g)s?u(null):l();else{let y=s?0:i,M=y*4,w=p.clippingState||null;c.value=w,w=u(m,h,M,f);for(let I=0;I!==M;++I)w[I]=t[I];p.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,w=f;M!==x;++M,w+=4)o.copy(d[M]).applyMatrix4(y,a),o.normal.toArray(g,w),g[w+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var cr=4,ym=[.125,.215,.35,.446,.526,.582],Vr=20,jy=256,Ko=new Rs,vm=new Be,zh=null,Vh=0,Hh=0,Gh=!1,Qy=new W,Al=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Qy}=s;zh=this._renderer.getRenderTarget(),Vh=this._renderer.getActiveCubeFace(),Hh=this._renderer.getActiveMipmapLevel(),Gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(zh,Vh,Hh),this._renderer.xr.enabled=Gh,e.scissorTest=!1,Us(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===sr||e.mapping===Br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zh=this._renderer.getRenderTarget(),Vh=this._renderer.getActiveCubeFace(),Hh=this._renderer.getActiveMipmapLevel(),Gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:ri,format:In,colorSpace:Dr,depthBuffer:!1},r=bm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bm(e,t,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ev(s)),this._blurMaterial=nv(s,e,t),this._ggxMaterial=tv(s,e,t)}return r}_compileMaterial(e){let t=new At(new St,e);this._renderer.compile(t,Ko)}_sceneToCubeUV(e,t,i,r,s){let c=new Yt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(vm),d.toneMapping=Vn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new At(new ti,new Rn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,p=!1,y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,p=!0):(g.color.copy(vm),p=!0);for(let M=0;M<6;M++){let w=M%3;w===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[M],s.y,s.z)):w===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[M]));let I=this._cubeSize;Us(r,w*I,M>2?I:0,I,I),d.setRenderTarget(r),p&&d.render(x,c),d.render(e,c)}d.toneMapping=f,d.autoClear=h,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===sr||e.mapping===Br;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Us(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Ko)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){let r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,l=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-u*u),h=0+l*1.25,f=d*h,{_lodMax:m}=this,x=this._sizeLods[i],g=3*x*(i>m-cr?i-m+cr:0),p=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=m-t,Us(s,g,p,3*x,2*x),r.setRenderTarget(s),r.render(a,Ko),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=m-i,Us(e,g,p,3*x,2*x),r.setRenderTarget(e),r.render(a,Ko)}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Ne("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[r];d.material=l;let h=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Vr-1),x=s/m,g=isFinite(s)?1+Math.floor(u*x):Vr;g>Vr&&Ue(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Vr}`);let p=[],y=0;for(let L=0;L<Vr;++L){let v=L/x,b=Math.exp(-v*v/2);p.push(b),L===0?y+=b:L<g&&(y+=2*b)}for(let L=0;L<p.length;L++)p[L]=p[L]/y;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:M}=this;h.dTheta.value=m,h.mipInt.value=M-i;let w=this._sizeLods[r],I=3*w*(r>M-cr?r-M+cr:0),T=4*(this._cubeSize-w);Us(t,I,T,3*w,2*w),c.setRenderTarget(t),c.render(d,Ko)}};function ev(n){let e=[],t=[],i=[],r=n,s=n-cr+1+ym.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>n-cr?c=ym[o-n+cr-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*f),M=new Float32Array(g*m*f),w=new Float32Array(p*m*f);for(let T=0;T<f;T++){let L=T%3*2/3-1,v=T>2?0:-1,b=[L,v,0,L+2/3,v,0,L+2/3,v+1,0,L,v,0,L+2/3,v+1,0,L,v+1,0];y.set(b,x*m*T),M.set(h,g*m*T);let G=[T,T,T,T,T,T];w.set(G,p*m*T)}let I=new St;I.setAttribute("position",new Qt(y,x)),I.setAttribute("uv",new Qt(M,g)),I.setAttribute("faceIndex",new Qt(w,p)),i.push(new At(I,null)),r>cr&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function bm(n,e,t){let i=new xn(n,e,t);return i.texture.mapping=Vo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Us(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function tv(n,e,t){return new yt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:jy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function nv(n,e,t){let i=new Float32Array(Vr),r=new W(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:Vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Sm(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Mm(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Rl(){return`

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
	`}var Tl=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Co(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ti(5,5,5),s=new yt({name:"CubemapFromEquirect",uniforms:Or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:ii});s.uniforms.tEquirect.value=t;let o=new At(r,s),a=t.minFilter;return t.minFilter===or&&(t.minFilter=kt),new Dc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}};function iv(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===Uc||f===Bc)if(e.has(h)){let m=e.get(h).texture;return a(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let x=new Tl(m.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",l),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){let f=h.mapping,m=f===Uc||f===Bc,x=f===sr||f===Br;if(m||x){let g=t.get(h),p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new Al(n)),g=m?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let y=h.image;return m&&y&&y.height>0||x&&y&&c(y)?(i===null&&(i=new Al(n)),g=m?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function a(h,f){return f===Uc?h.mapping=sr:f===Bc&&(h.mapping=Br),h}function c(h){let f=0,m=6;for(let x=0;x<m;x++)h[x]!==void 0&&f++;return f===m}function l(h){let f=h.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function rv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&bo("WebGLRenderer: "+i+" extension not supported."),r}}}function sv(n,e,t,i){let r={},s=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",o),delete r[h.id];let f=s.get(h);f&&(e.remove(f),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function c(d){let h=d.attributes;for(let f in h)e.update(h[f],n.ARRAY_BUFFER)}function l(d){let h=[],f=d.index,m=d.attributes.position,x=0;if(m===void 0)return;if(f!==null){let y=f.array;x=f.version;for(let M=0,w=y.length;M<w;M+=3){let I=y[M+0],T=y[M+1],L=y[M+2];h.push(I,T,T,L,L,I)}}else{let y=m.array;x=m.version;for(let M=0,w=y.length/3-1;M<w;M+=3){let I=M+0,T=M+1,L=M+2;h.push(I,T,T,L,L,I)}}let g=new(m.count>=65535?To:Ao)(h,1);g.version=x;let p=s.get(d);p&&e.remove(p),s.set(d,g)}function u(d){let h=s.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function ov(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function l(h,f,m){m!==0&&(n.drawElementsInstanced(i,f,s,h*o,m),t.update(f,i,m))}function u(h,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function d(h,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)l(h[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,h,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*x[y];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function av(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Ne("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function cv(n,e,t){let i=new WeakMap,r=new _t;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let b=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let w=a.attributes.position.count*M,I=1;w>e.maxTextureSize&&(I=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let T=new Float32Array(w*I*4*d),L=new So(T,w,I,d);L.type=Gn,L.needsUpdate=!0;let v=M*4;for(let G=0;G<d;G++){let P=g[G],U=p[G],E=y[G],A=w*I*4*G;for(let R=0;R<P.count;R++){let D=R*v;f===!0&&(r.fromBufferAttribute(P,R),T[A+D+0]=r.x,T[A+D+1]=r.y,T[A+D+2]=r.z,T[A+D+3]=0),m===!0&&(r.fromBufferAttribute(U,R),T[A+D+4]=r.x,T[A+D+5]=r.y,T[A+D+6]=r.z,T[A+D+7]=0),x===!0&&(r.fromBufferAttribute(E,R),T[A+D+8]=r.x,T[A+D+9]=r.y,T[A+D+10]=r.z,T[A+D+11]=E.itemSize===4?r.w:1)}}h={count:d,texture:L,size:new qe(w,I)},i.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function lv(n,e,t,i,r){let s=new WeakMap;function o(l){let u=r.render.frame,d=l.geometry,h=e.get(l,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var uv={[_h]:"LINEAR_TONE_MAPPING",[yh]:"REINHARD_TONE_MAPPING",[vh]:"CINEON_TONE_MAPPING",[bh]:"ACES_FILMIC_TONE_MAPPING",[Mh]:"AGX_TONE_MAPPING",[wh]:"NEUTRAL_TONE_MAPPING",[Sh]:"CUSTOM_TONE_MAPPING"};function hv(n,e,t,i,r){let s=new xn(e,t,{type:n,depthBuffer:i,stencilBuffer:r}),o=new xn(e,t,{type:ri,depthBuffer:!1,stencilBuffer:!1}),a=new St;a.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Je([0,2,0,0,2,0],2));let c=new vc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new At(a,c),u=new Rs(-1,1,1,-1,0,1),d=null,h=null,f=!1,m,x=null,g=[],p=!1;this.setSize=function(y,M){s.setSize(y,M),o.setSize(y,M);for(let w=0;w<g.length;w++){let I=g[w];I.setSize&&I.setSize(y,M)}},this.setEffects=function(y){g=y,p=g.length>0&&g[0].isRenderPass===!0;let M=s.width,w=s.height;for(let I=0;I<g.length;I++){let T=g[I];T.setSize&&T.setSize(M,w)}},this.begin=function(y,M){if(f||y.toneMapping===Vn&&g.length===0)return!1;if(x=M,M!==null){let w=M.width,I=M.height;(s.width!==w||s.height!==I)&&this.setSize(w,I)}return p===!1&&y.setRenderTarget(s),m=y.toneMapping,y.toneMapping=Vn,!0},this.hasRenderPass=function(){return p},this.end=function(y,M){y.toneMapping=m,f=!0;let w=s,I=o;for(let T=0;T<g.length;T++){let L=g[T];if(L.enabled!==!1&&(L.render(y,I,w,M),L.needsSwap!==!1)){let v=w;w=I,I=v}}if(d!==y.outputColorSpace||h!==y.toneMapping){d=y.outputColorSpace,h=y.toneMapping,c.defines={},Ze.getTransfer(d)===it&&(c.defines.SRGB_TRANSFER="");let T=uv[h];T&&(c.defines[T]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(x),y.render(l,u),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),o.dispose(),a.dispose(),c.dispose()}}var Hm=new en,qh=new tr(1,1),Gm=new So,Wm=new gc,Xm=new Co,wm=[],Em=[],Am=new Float32Array(16),Tm=new Float32Array(9),Cm=new Float32Array(4);function Fs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=wm[r];if(s===void 0&&(s=new Float32Array(r),wm[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function It(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Pt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Il(n,e){let t=Em[e];t===void 0&&(t=new Int32Array(e),Em[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function fv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2fv(this.addr,e),Pt(t,e)}}function pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;n.uniform3fv(this.addr,e),Pt(t,e)}}function mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4fv(this.addr,e),Pt(t,e)}}function gv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,i))return;Cm.set(i),n.uniformMatrix2fv(this.addr,!1,Cm),Pt(t,i)}}function xv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,i))return;Tm.set(i),n.uniformMatrix3fv(this.addr,!1,Tm),Pt(t,i)}}function _v(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,i))return;Am.set(i),n.uniformMatrix4fv(this.addr,!1,Am),Pt(t,i)}}function yv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2iv(this.addr,e),Pt(t,e)}}function bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3iv(this.addr,e),Pt(t,e)}}function Sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4iv(this.addr,e),Pt(t,e)}}function Mv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2uiv(this.addr,e),Pt(t,e)}}function Ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3uiv(this.addr,e),Pt(t,e)}}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4uiv(this.addr,e),Pt(t,e)}}function Tv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(qh.compareFunction=t.isReversedDepthBuffer()?Ml:Sl,s=qh):s=Hm,t.setTexture2D(e||s,r)}function Cv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Wm,r)}function Rv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Xm,r)}function Iv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Gm,r)}function Pv(n){switch(n){case 5126:return fv;case 35664:return dv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return xv;case 35676:return _v;case 5124:case 35670:return yv;case 35667:case 35671:return vv;case 35668:case 35672:return bv;case 35669:case 35673:return Sv;case 5125:return Mv;case 36294:return wv;case 36295:return Ev;case 36296:return Av;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Iv}}function Lv(n,e){n.uniform1fv(this.addr,e)}function Dv(n,e){let t=Fs(e,this.size,2);n.uniform2fv(this.addr,t)}function Nv(n,e){let t=Fs(e,this.size,3);n.uniform3fv(this.addr,t)}function Uv(n,e){let t=Fs(e,this.size,4);n.uniform4fv(this.addr,t)}function Bv(n,e){let t=Fs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Fv(n,e){let t=Fs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ov(n,e){let t=Fs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function kv(n,e){n.uniform1iv(this.addr,e)}function zv(n,e){n.uniform2iv(this.addr,e)}function Vv(n,e){n.uniform3iv(this.addr,e)}function Hv(n,e){n.uniform4iv(this.addr,e)}function Gv(n,e){n.uniform1uiv(this.addr,e)}function Wv(n,e){n.uniform2uiv(this.addr,e)}function Xv(n,e){n.uniform3uiv(this.addr,e)}function qv(n,e){n.uniform4uiv(this.addr,e)}function Yv(n,e,t){let i=this.cache,r=e.length,s=Il(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Pt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=qh:o=Hm;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Zv(n,e,t){let i=this.cache,r=e.length,s=Il(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Pt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Wm,s[o])}function Kv(n,e,t){let i=this.cache,r=e.length,s=Il(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Pt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Xm,s[o])}function Jv(n,e,t){let i=this.cache,r=e.length,s=Il(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Pt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Gm,s[o])}function $v(n){switch(n){case 5126:return Lv;case 35664:return Dv;case 35665:return Nv;case 35666:return Uv;case 35674:return Bv;case 35675:return Fv;case 35676:return Ov;case 5124:case 35670:return kv;case 35667:case 35671:return zv;case 35668:case 35672:return Vv;case 35669:case 35673:return Hv;case 5125:return Gv;case 36294:return Wv;case 36295:return Xv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return Jv}}var Yh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Pv(t.type)}},Zh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$v(t.type)}},Kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Wh=/(\w+)(\])?(\[|\.)?/g;function Rm(n,e){n.seq.push(e),n.map[e.id]=e}function jv(n,e,t){let i=n.name,r=i.length;for(Wh.lastIndex=0;;){let s=Wh.exec(i),o=Wh.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Rm(t,l===void 0?new Yh(a,n,e):new Zh(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Kh(a),Rm(t,d)),t=d}}}var Bs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);jv(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Im(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Qv=37297,e1=0;function t1(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Pm=new ze;function n1(n){Ze._getMatrix(Pm,Ze.workingColorSpace,n);let e=`mat3( ${Pm.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case yo:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Lm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+t1(n.getShaderSource(e),a)}else return s}function i1(n,e){let t=n1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var r1={[_h]:"Linear",[yh]:"Reinhard",[vh]:"Cineon",[bh]:"ACESFilmic",[Mh]:"AgX",[wh]:"Neutral",[Sh]:"Custom"};function s1(n,e){let t=r1[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var El=new W;function o1(){Ze.getLuminanceCoefficients(El);let n=El.x.toFixed(4),e=El.y.toFixed(4),t=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function c1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function l1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function $o(n){return n!==""}function Dm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(n){return n.replace(u1,f1)}var h1=new Map;function f1(n,e){let t=Ve[e];if(t===void 0){let i=h1.get(e);if(i!==void 0)t=Ve[i],Ue('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Jh(t)}var d1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Um(n){return n.replace(d1,p1)}function p1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Bm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var m1={[ko]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function g1(n){return m1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x1={[sr]:"ENVMAP_TYPE_CUBE",[Br]:"ENVMAP_TYPE_CUBE",[Vo]:"ENVMAP_TYPE_CUBE_UV"};function _1(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":x1[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var y1={[Br]:"ENVMAP_MODE_REFRACTION"};function v1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":y1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var b1={[zo]:"ENVMAP_BLENDING_MULTIPLY",[tm]:"ENVMAP_BLENDING_MIX",[nm]:"ENVMAP_BLENDING_ADD"};function S1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":b1[n.combine]||"ENVMAP_BLENDING_NONE"}function M1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function w1(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=g1(t),l=_1(t),u=v1(t),d=S1(t),h=M1(t),f=a1(t),m=c1(s),x=r.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($o).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($o).join(`
`),p.length>0&&(p+=`
`)):(g=[Bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),p=[Bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Vn?s1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,i1("linearToOutputTexel",t.outputColorSpace),o1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),o=Jh(o),o=Dm(o,t),o=Nm(o,t),a=Jh(a),a=Dm(a,t),a=Nm(a,t),o=Um(o),a=Um(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=y+g+o,w=y+p+a,I=Im(r,r.VERTEX_SHADER,M),T=Im(r,r.FRAGMENT_SHADER,w);r.attachShader(x,I),r.attachShader(x,T),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function L(P){if(n.debug.checkShaderErrors){let U=r.getProgramInfoLog(x)||"",E=r.getShaderInfoLog(I)||"",A=r.getShaderInfoLog(T)||"",R=U.trim(),D=E.trim(),N=A.trim(),Z=!0,F=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,I,T);else{let V=Lm(r,I,"vertex"),K=Lm(r,T,"fragment");Ne("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+R+`
`+V+`
`+K)}else R!==""?Ue("WebGLProgram: Program Info Log:",R):(D===""||N==="")&&(F=!1);F&&(P.diagnostics={runnable:Z,programLog:R,vertexShader:{log:D,prefix:g},fragmentShader:{log:N,prefix:p}})}r.deleteShader(I),r.deleteShader(T),v=new Bs(r,x),b=l1(r,x)}let v;this.getUniforms=function(){return v===void 0&&L(this),v};let b;this.getAttributes=function(){return b===void 0&&L(this),b};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(x,Qv)),G},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=T,this}var E1=0,$h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new jh(e),t.set(e,i)),i}},jh=class{constructor(e){this.id=E1++,this.code=e,this.usedTimes=0}};function A1(n,e,t,i,r,s){let o=new Mo,a=new $h,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,h=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return c.add(v),v===0?"uv":`uv${v}`}function x(v,b,G,P,U){let E=P.fog,A=U.geometry,R=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,N=e.get(v.envMap||R,D),Z=N&&N.mapping===Vo?N.image.height:null,F=f[v.type];v.precision!==null&&(h=i.getMaxPrecision(v.precision),h!==v.precision&&Ue("WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));let V=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,K=V!==void 0?V.length:0,Q=0;A.morphAttributes.position!==void 0&&(Q=1),A.morphAttributes.normal!==void 0&&(Q=2),A.morphAttributes.color!==void 0&&(Q=3);let he,Y,ie,H;if(F){let st=oi[F];he=st.vertexShader,Y=st.fragmentShader}else he=v.vertexShader,Y=v.fragmentShader,a.update(v),ie=a.getVertexShaderID(v),H=a.getFragmentShaderID(v);let te=n.getRenderTarget(),ne=n.state.buffers.depth.getReversed(),de=U.isInstancedMesh===!0,fe=U.isBatchedMesh===!0,ve=!!v.map,We=!!v.matcap,Fe=!!N,et=!!v.aoMap,rt=!!v.lightMap,Pe=!!v.bumpMap,tt=!!v.normalMap,B=!!v.displacementMap,gt=!!v.emissiveMap,$e=!!v.metalnessMap,nt=!!v.roughnessMap,be=v.anisotropy>0,C=v.clearcoat>0,_=v.dispersion>0,k=v.iridescence>0,ee=v.sheen>0,re=v.transmission>0,j=be&&!!v.anisotropyMap,Se=C&&!!v.clearcoatMap,le=C&&!!v.clearcoatNormalMap,Le=C&&!!v.clearcoatRoughnessMap,De=k&&!!v.iridescenceMap,se=k&&!!v.iridescenceThicknessMap,ae=ee&&!!v.sheenColorMap,Me=ee&&!!v.sheenRoughnessMap,Ee=!!v.specularMap,xe=!!v.specularColorMap,He=!!v.specularIntensityMap,O=re&&!!v.transmissionMap,ue=re&&!!v.thicknessMap,ce=!!v.gradientMap,ye=!!v.alphaMap,oe=v.alphaTest>0,$=!!v.alphaHash,we=!!v.extensions,Oe=Vn;v.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Oe=n.toneMapping);let ft={shaderID:F,shaderType:v.type,shaderName:v.name,vertexShader:he,fragmentShader:Y,defines:v.defines,customVertexShaderID:ie,customFragmentShaderID:H,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:fe,batchingColor:fe&&U._colorsTexture!==null,instancing:de,instancingColor:de&&U.instanceColor!==null,instancingMorph:de&&U.morphTexture!==null,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Dr,alphaToCoverage:!!v.alphaToCoverage,map:ve,matcap:We,envMap:Fe,envMapMode:Fe&&N.mapping,envMapCubeUVHeight:Z,aoMap:et,lightMap:rt,bumpMap:Pe,normalMap:tt,displacementMap:B,emissiveMap:gt,normalMapObjectSpace:tt&&v.normalMapType===sm,normalMapTangentSpace:tt&&v.normalMapType===Yo,metalnessMap:$e,roughnessMap:nt,anisotropy:be,anisotropyMap:j,clearcoat:C,clearcoatMap:Se,clearcoatNormalMap:le,clearcoatRoughnessMap:Le,dispersion:_,iridescence:k,iridescenceMap:De,iridescenceThicknessMap:se,sheen:ee,sheenColorMap:ae,sheenRoughnessMap:Me,specularMap:Ee,specularColorMap:xe,specularIntensityMap:He,transmission:re,transmissionMap:O,thicknessMap:ue,gradientMap:ce,opaque:v.transparent===!1&&v.blending===Pr&&v.alphaToCoverage===!1,alphaMap:ye,alphaTest:oe,alphaHash:$,combine:v.combine,mapUv:ve&&m(v.map.channel),aoMapUv:et&&m(v.aoMap.channel),lightMapUv:rt&&m(v.lightMap.channel),bumpMapUv:Pe&&m(v.bumpMap.channel),normalMapUv:tt&&m(v.normalMap.channel),displacementMapUv:B&&m(v.displacementMap.channel),emissiveMapUv:gt&&m(v.emissiveMap.channel),metalnessMapUv:$e&&m(v.metalnessMap.channel),roughnessMapUv:nt&&m(v.roughnessMap.channel),anisotropyMapUv:j&&m(v.anisotropyMap.channel),clearcoatMapUv:Se&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:le&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:se&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:Me&&m(v.sheenRoughnessMap.channel),specularMapUv:Ee&&m(v.specularMap.channel),specularColorMapUv:xe&&m(v.specularColorMap.channel),specularIntensityMapUv:He&&m(v.specularIntensityMap.channel),transmissionMapUv:O&&m(v.transmissionMap.channel),thicknessMapUv:ue&&m(v.thicknessMap.channel),alphaMapUv:ye&&m(v.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(tt||be),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!A.attributes.uv&&(ve||ye),fog:!!E,useFog:v.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||A.attributes.normal===void 0&&tt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:U.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Q,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&G.length>0,shadowMapType:n.shadowMap.type,toneMapping:Oe,decodeVideoTexture:ve&&v.map.isVideoTexture===!0&&Ze.getTransfer(v.map.colorSpace)===it,decodeVideoTextureEmissive:gt&&v.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(v.emissiveMap.colorSpace)===it,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===nn,flipSided:v.side===tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:we&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&v.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function g(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let G in v.defines)b.push(G),b.push(v.defines[G]);return v.isRawShaderMaterial===!1&&(p(b,v),y(b,v),b.push(n.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function p(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function y(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),v.push(o.mask)}function M(v){let b=f[v.type],G;if(b){let P=oi[b];G=xm.clone(P.uniforms)}else G=v.uniforms;return G}function w(v,b){let G=u.get(b);return G!==void 0?++G.usedTimes:(G=new w1(n,b,v,r),l.push(G),u.set(b,G)),G}function I(v){if(--v.usedTimes===0){let b=l.indexOf(v);l[b]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function L(){a.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:M,acquireProgram:w,releaseProgram:I,releaseShaderCache:T,programs:l,dispose:L}}function T1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function C1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Fm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Om(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,m,x,g,p){let y=n[e];return y===void 0?(y={id:h.id,object:h,geometry:f,material:m,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:p},n[e]=y):(y.id=h.id,y.object=h,y.geometry=f,y.material=m,y.materialVariant=o(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=g,y.group=p),e++,y}function c(h,f,m,x,g,p){let y=a(h,f,m,x,g,p);m.transmission>0?i.push(y):m.transparent===!0?r.push(y):t.push(y)}function l(h,f,m,x,g,p){let y=a(h,f,m,x,g,p);m.transmission>0?i.unshift(y):m.transparent===!0?r.unshift(y):t.unshift(y)}function u(h,f){t.length>1&&t.sort(h||C1),i.length>1&&i.sort(f||Fm),r.length>1&&r.sort(f||Fm)}function d(){for(let h=e,f=n.length;h<f;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:d,sort:u}}function R1(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Om,n.set(i,[o])):r>=s.length?(o=new Om,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function I1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Be};break;case"SpotLight":t={position:new W,direction:new W,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function P1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var L1=0;function D1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function N1(n){let e=new I1,t=P1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new W);let r=new W,s=new bt,o=new bt;function a(l){let u=0,d=0,h=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,M=0,w=0,I=0,T=0,L=0;l.sort(D1);for(let b=0,G=l.length;b<G;b++){let P=l[b],U=P.color,E=P.intensity,A=P.distance,R=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Fr?R=P.shadow.map.texture:R=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=U.r*E,d+=U.g*E,h+=U.b*E;else if(P.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(P.sh.coefficients[D],E);L++}else if(P.isDirectionalLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let N=P.shadow,Z=t.get(P);Z.shadowIntensity=N.intensity,Z.shadowBias=N.bias,Z.shadowNormalBias=N.normalBias,Z.shadowRadius=N.radius,Z.shadowMapSize=N.mapSize,i.directionalShadow[f]=Z,i.directionalShadowMap[f]=R,i.directionalShadowMatrix[f]=P.shadow.matrix,y++}i.directional[f]=D,f++}else if(P.isSpotLight){let D=e.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(U).multiplyScalar(E),D.distance=A,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,i.spot[x]=D;let N=P.shadow;if(P.map&&(i.spotLightMap[I]=P.map,I++,N.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[x]=N.matrix,P.castShadow){let Z=t.get(P);Z.shadowIntensity=N.intensity,Z.shadowBias=N.bias,Z.shadowNormalBias=N.normalBias,Z.shadowRadius=N.radius,Z.shadowMapSize=N.mapSize,i.spotShadow[x]=Z,i.spotShadowMap[x]=R,w++}x++}else if(P.isRectAreaLight){let D=e.get(P);D.color.copy(U).multiplyScalar(E),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=D,g++}else if(P.isPointLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){let N=P.shadow,Z=t.get(P);Z.shadowIntensity=N.intensity,Z.shadowBias=N.bias,Z.shadowNormalBias=N.normalBias,Z.shadowRadius=N.radius,Z.shadowMapSize=N.mapSize,Z.shadowCameraNear=N.camera.near,Z.shadowCameraFar=N.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=R,i.pointShadowMatrix[m]=P.shadow.matrix,M++}i.point[m]=D,m++}else if(P.isHemisphereLight){let D=e.get(P);D.skyColor.copy(P.color).multiplyScalar(E),D.groundColor.copy(P.groundColor).multiplyScalar(E),i.hemi[p]=D,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let v=i.hash;(v.directionalLength!==f||v.pointLength!==m||v.spotLength!==x||v.rectAreaLength!==g||v.hemiLength!==p||v.numDirectionalShadows!==y||v.numPointShadows!==M||v.numSpotShadows!==w||v.numSpotMaps!==I||v.numLightProbes!==L)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=w+I-T,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=L,v.directionalLength=f,v.pointLength=m,v.spotLength=x,v.rectAreaLength=g,v.hemiLength=p,v.numDirectionalShadows=y,v.numPointShadows=M,v.numSpotShadows=w,v.numSpotMaps=I,v.numLightProbes=L,i.version=L1++)}function c(l,u){let d=0,h=0,f=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let M=l[p];if(M.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),d++}else if(M.isSpotLight){let w=i.spot[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let w=i.rectArea[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let w=i.point[h];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),h++}else if(M.isHemisphereLight){let w=i.hemi[x];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function km(n){let e=new N1(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function U1(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new km(n),e.set(r,[a])):s>=o.length?(a=new km(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var B1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F1=`uniform sampler2D shadow_pass;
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
}`,O1=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],k1=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],zm=new bt,Jo=new W,Xh=new W;function z1(n,e,t){let i=new Cs,r=new qe,s=new qe,o=new _t,a=new bc,c=new Sc,l={},u=t.maxTextureSize,d={[Ci]:tn,[tn]:Ci,[nn]:nn},h=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:B1,fragmentShader:F1}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new St;m.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new At(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ko;let p=this.type;this.render=function(T,L,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Bp&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ko);let b=n.getRenderTarget(),G=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),U=n.state;U.setBlending(ii),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let E=p!==this.type;E&&L.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(R=>R.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,R=T.length;A<R;A++){let D=T[A],N=D.shadow;if(N===void 0){Ue("WebGLShadowMap:",D,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let Z=N.getFrameExtents();r.multiply(Z),s.copy(N.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Z.x),r.x=s.x*Z.x,N.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Z.y),r.y=s.y*Z.y,N.mapSize.y=s.y));let F=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=F,N.map===null||E===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Ps){if(D.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new xn(r.x,r.y,{format:Fr,type:ri,minFilter:kt,magFilter:kt,generateMipmaps:!1}),N.map.texture.name=D.name+".shadowMap",N.map.depthTexture=new tr(r.x,r.y,Gn),N.map.depthTexture.name=D.name+".shadowMapDepth",N.map.depthTexture.format=jn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Bt,N.map.depthTexture.magFilter=Bt}else D.isPointLight?(N.map=new Tl(r.x),N.map.depthTexture=new yc(r.x,Hn)):(N.map=new xn(r.x,r.y),N.map.depthTexture=new tr(r.x,r.y,Hn)),N.map.depthTexture.name=D.name+".shadowMap",N.map.depthTexture.format=jn,this.type===ko?(N.map.depthTexture.compareFunction=F?Ml:Sl,N.map.depthTexture.minFilter=kt,N.map.depthTexture.magFilter=kt):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Bt,N.map.depthTexture.magFilter=Bt);N.camera.updateProjectionMatrix()}let V=N.map.isWebGLCubeRenderTarget?6:1;for(let K=0;K<V;K++){if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,K),n.clear();else{K===0&&(n.setRenderTarget(N.map),n.clear());let Q=N.getViewport(K);o.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),U.viewport(o)}if(D.isPointLight){let Q=N.camera,he=N.matrix,Y=D.distance||Q.far;Y!==Q.far&&(Q.far=Y,Q.updateProjectionMatrix()),Jo.setFromMatrixPosition(D.matrixWorld),Q.position.copy(Jo),Xh.copy(Q.position),Xh.add(O1[K]),Q.up.copy(k1[K]),Q.lookAt(Xh),Q.updateMatrixWorld(),he.makeTranslation(-Jo.x,-Jo.y,-Jo.z),zm.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),N._frustum.setFromProjectionMatrix(zm,Q.coordinateSystem,Q.reversedDepth)}else N.updateMatrices(D);i=N.getFrustum(),w(L,v,N.camera,D,this.type)}N.isPointLightShadow!==!0&&this.type===Ps&&y(N,v),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(b,G,P)};function y(T,L){let v=e.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new xn(r.x,r.y,{format:Fr,type:ri})),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(L,null,v,h,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(L,null,v,f,x,null)}function M(T,L,v,b){let G=null,P=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)G=P;else if(G=v.isPointLight===!0?c:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let U=G.uuid,E=L.uuid,A=l[U];A===void 0&&(A={},l[U]=A);let R=A[E];R===void 0&&(R=G.clone(),A[E]=R,L.addEventListener("dispose",I)),G=R}if(G.visible=L.visible,G.wireframe=L.wireframe,b===Ps?G.side=L.shadowSide!==null?L.shadowSide:L.side:G.side=L.shadowSide!==null?L.shadowSide:d[L.side],G.alphaMap=L.alphaMap,G.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,G.map=L.map,G.clipShadows=L.clipShadows,G.clippingPlanes=L.clippingPlanes,G.clipIntersection=L.clipIntersection,G.displacementMap=L.displacementMap,G.displacementScale=L.displacementScale,G.displacementBias=L.displacementBias,G.wireframeLinewidth=L.wireframeLinewidth,G.linewidth=L.linewidth,v.isPointLight===!0&&G.isMeshDistanceMaterial===!0){let U=n.properties.get(G);U.light=v}return G}function w(T,L,v,b,G){if(T.visible===!1)return;if(T.layers.test(L.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&G===Ps)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);let E=e.update(T),A=T.material;if(Array.isArray(A)){let R=E.groups;for(let D=0,N=R.length;D<N;D++){let Z=R[D],F=A[Z.materialIndex];if(F&&F.visible){let V=M(T,F,b,G);T.onBeforeShadow(n,T,L,v,E,V,Z),n.renderBufferDirect(v,null,E,V,T,Z),T.onAfterShadow(n,T,L,v,E,V,Z)}}}else if(A.visible){let R=M(T,A,b,G);T.onBeforeShadow(n,T,L,v,E,R,null),n.renderBufferDirect(v,null,E,R,T,null),T.onAfterShadow(n,T,L,v,E,R,null)}}let U=T.children;for(let E=0,A=U.length;E<A;E++)w(U[E],L,v,b,G)}function I(T){T.target.removeEventListener("dispose",I);for(let v in l){let b=l[v],G=T.target.uuid;G in b&&(b[G].dispose(),delete b[G])}}}function V1(n,e){function t(){let O=!1,ue=new _t,ce=null,ye=new _t(0,0,0,0);return{setMask:function(oe){ce!==oe&&!O&&(n.colorMask(oe,oe,oe,oe),ce=oe)},setLocked:function(oe){O=oe},setClear:function(oe,$,we,Oe,ft){ft===!0&&(oe*=Oe,$*=Oe,we*=Oe),ue.set(oe,$,we,Oe),ye.equals(ue)===!1&&(n.clearColor(oe,$,we,Oe),ye.copy(ue))},reset:function(){O=!1,ce=null,ye.set(-1,0,0,0)}}}function i(){let O=!1,ue=!1,ce=null,ye=null,oe=null;return{setReversed:function($){if(ue!==$){let we=e.get("EXT_clip_control");$?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),ue=$;let Oe=oe;oe=null,this.setClear(Oe)}},getReversed:function(){return ue},setTest:function($){$?te(n.DEPTH_TEST):ne(n.DEPTH_TEST)},setMask:function($){ce!==$&&!O&&(n.depthMask($),ce=$)},setFunc:function($){if(ue&&($=mm[$]),ye!==$){switch($){case rc:n.depthFunc(n.NEVER);break;case sc:n.depthFunc(n.ALWAYS);break;case oc:n.depthFunc(n.LESS);break;case Lr:n.depthFunc(n.LEQUAL);break;case ac:n.depthFunc(n.EQUAL);break;case cc:n.depthFunc(n.GEQUAL);break;case lc:n.depthFunc(n.GREATER);break;case uc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=$}},setLocked:function($){O=$},setClear:function($){oe!==$&&(oe=$,ue&&($=1-$),n.clearDepth($))},reset:function(){O=!1,ce=null,ye=null,oe=null,ue=!1}}}function r(){let O=!1,ue=null,ce=null,ye=null,oe=null,$=null,we=null,Oe=null,ft=null;return{setTest:function(st){O||(st?te(n.STENCIL_TEST):ne(n.STENCIL_TEST))},setMask:function(st){ue!==st&&!O&&(n.stencilMask(st),ue=st)},setFunc:function(st,fi,di){(ce!==st||ye!==fi||oe!==di)&&(n.stencilFunc(st,fi,di),ce=st,ye=fi,oe=di)},setOp:function(st,fi,di){($!==st||we!==fi||Oe!==di)&&(n.stencilOp(st,fi,di),$=st,we=fi,Oe=di)},setLocked:function(st){O=st},setClear:function(st){ft!==st&&(n.clearStencil(st),ft=st)},reset:function(){O=!1,ue=null,ce=null,ye=null,oe=null,$=null,we=null,Oe=null,ft=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,u={},d={},h=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,M=null,w=null,I=null,T=null,L=new Be(0,0,0),v=0,b=!1,G=null,P=null,U=null,E=null,A=null,R=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,N=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(Z)[1]),D=N>=1):Z.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),D=N>=2);let F=null,V={},K=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),he=new _t().fromArray(K),Y=new _t().fromArray(Q);function ie(O,ue,ce,ye){let oe=new Uint8Array(4),$=n.createTexture();n.bindTexture(O,$),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let we=0;we<ce;we++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(ue+we,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return $}let H={};H[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),H[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),H[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(Lr),Pe(!1),tt(mh),te(n.CULL_FACE),et(ii);function te(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function ne(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function de(O,ue){return d[O]!==ue?(n.bindFramebuffer(O,ue),d[O]=ue,O===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ue),O===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function fe(O,ue){let ce=f,ye=!1;if(O){ce=h.get(ue),ce===void 0&&(ce=[],h.set(ue,ce));let oe=O.textures;if(ce.length!==oe.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let $=0,we=oe.length;$<we;$++)ce[$]=n.COLOR_ATTACHMENT0+$;ce.length=oe.length,ye=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,ye=!0);ye&&n.drawBuffers(ce)}function ve(O){return m!==O?(n.useProgram(O),m=O,!0):!1}let We={[Qi]:n.FUNC_ADD,[Op]:n.FUNC_SUBTRACT,[kp]:n.FUNC_REVERSE_SUBTRACT};We[zp]=n.MIN,We[Vp]=n.MAX;let Fe={[Hp]:n.ZERO,[Gp]:n.ONE,[Wp]:n.SRC_COLOR,[nc]:n.SRC_ALPHA,[Jp]:n.SRC_ALPHA_SATURATE,[Zp]:n.DST_COLOR,[qp]:n.DST_ALPHA,[Xp]:n.ONE_MINUS_SRC_COLOR,[ic]:n.ONE_MINUS_SRC_ALPHA,[Kp]:n.ONE_MINUS_DST_COLOR,[Yp]:n.ONE_MINUS_DST_ALPHA,[$p]:n.CONSTANT_COLOR,[jp]:n.ONE_MINUS_CONSTANT_COLOR,[Qp]:n.CONSTANT_ALPHA,[em]:n.ONE_MINUS_CONSTANT_ALPHA};function et(O,ue,ce,ye,oe,$,we,Oe,ft,st){if(O===ii){x===!0&&(ne(n.BLEND),x=!1);return}if(x===!1&&(te(n.BLEND),x=!0),O!==Fp){if(O!==g||st!==b){if((p!==Qi||w!==Qi)&&(n.blendEquation(n.FUNC_ADD),p=Qi,w=Qi),st)switch(O){case Pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ur:n.blendFunc(n.ONE,n.ONE);break;case gh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ne("WebGLState: Invalid blending: ",O);break}else switch(O){case Pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gh:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",O);break}y=null,M=null,I=null,T=null,L.set(0,0,0),v=0,g=O,b=st}return}oe=oe||ue,$=$||ce,we=we||ye,(ue!==p||oe!==w)&&(n.blendEquationSeparate(We[ue],We[oe]),p=ue,w=oe),(ce!==y||ye!==M||$!==I||we!==T)&&(n.blendFuncSeparate(Fe[ce],Fe[ye],Fe[$],Fe[we]),y=ce,M=ye,I=$,T=we),(Oe.equals(L)===!1||ft!==v)&&(n.blendColor(Oe.r,Oe.g,Oe.b,ft),L.copy(Oe),v=ft),g=O,b=!1}function rt(O,ue){O.side===nn?ne(n.CULL_FACE):te(n.CULL_FACE);let ce=O.side===tn;ue&&(ce=!ce),Pe(ce),O.blending===Pr&&O.transparent===!1?et(ii):et(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let ye=O.stencilWrite;a.setTest(ye),ye&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),gt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(O){G!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),G=O)}function tt(O){O!==Np?(te(n.CULL_FACE),O!==P&&(O===mh?n.cullFace(n.BACK):O===Up?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ne(n.CULL_FACE),P=O}function B(O){O!==U&&(D&&n.lineWidth(O),U=O)}function gt(O,ue,ce){O?(te(n.POLYGON_OFFSET_FILL),(E!==ue||A!==ce)&&(E=ue,A=ce,o.getReversed()&&(ue=-ue),n.polygonOffset(ue,ce))):ne(n.POLYGON_OFFSET_FILL)}function $e(O){O?te(n.SCISSOR_TEST):ne(n.SCISSOR_TEST)}function nt(O){O===void 0&&(O=n.TEXTURE0+R-1),F!==O&&(n.activeTexture(O),F=O)}function be(O,ue,ce){ce===void 0&&(F===null?ce=n.TEXTURE0+R-1:ce=F);let ye=V[ce];ye===void 0&&(ye={type:void 0,texture:void 0},V[ce]=ye),(ye.type!==O||ye.texture!==ue)&&(F!==ce&&(n.activeTexture(ce),F=ce),n.bindTexture(O,ue||H[O]),ye.type=O,ye.texture=ue)}function C(){let O=V[F];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function ee(){try{n.texSubImage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function re(){try{n.texSubImage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function Se(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function le(){try{n.texStorage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function Le(){try{n.texStorage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function De(){try{n.texImage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function se(){try{n.texImage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function ae(O){he.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),he.copy(O))}function Me(O){Y.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Y.copy(O))}function Ee(O,ue){let ce=l.get(ue);ce===void 0&&(ce=new WeakMap,l.set(ue,ce));let ye=ce.get(O);ye===void 0&&(ye=n.getUniformBlockIndex(ue,O.name),ce.set(O,ye))}function xe(O,ue){let ye=l.get(ue).get(O);c.get(ue)!==ye&&(n.uniformBlockBinding(ue,ye,O.__bindingPointIndex),c.set(ue,ye))}function He(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},F=null,V={},d={},h=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,M=null,w=null,I=null,T=null,L=new Be(0,0,0),v=0,b=!1,G=null,P=null,U=null,E=null,A=null,he.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:te,disable:ne,bindFramebuffer:de,drawBuffers:fe,useProgram:ve,setBlending:et,setMaterial:rt,setFlipSided:Pe,setCullFace:tt,setLineWidth:B,setPolygonOffset:gt,setScissorTest:$e,activeTexture:nt,bindTexture:be,unbindTexture:C,compressedTexImage2D:_,compressedTexImage3D:k,texImage2D:De,texImage3D:se,updateUBOMapping:Ee,uniformBlockBinding:xe,texStorage2D:le,texStorage3D:Le,texSubImage2D:ee,texSubImage3D:re,compressedTexSubImage2D:j,compressedTexSubImage3D:Se,scissor:ae,viewport:Me,reset:He}}function H1(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,_){return f?new OffscreenCanvas(C,_):vo("canvas")}function x(C,_,k){let ee=1,re=be(C);if((re.width>k||re.height>k)&&(ee=k/Math.max(re.width,re.height)),ee<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let j=Math.floor(ee*re.width),Se=Math.floor(ee*re.height);d===void 0&&(d=m(j,Se));let le=_?m(j,Se):d;return le.width=j,le.height=Se,le.getContext("2d").drawImage(C,0,0,j,Se),Ue("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+j+"x"+Se+")."),le}else return"data"in C&&Ue("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,_,k,ee,re=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=_;if(_===n.RED&&(k===n.FLOAT&&(j=n.R32F),k===n.HALF_FLOAT&&(j=n.R16F),k===n.UNSIGNED_BYTE&&(j=n.R8)),_===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.R8UI),k===n.UNSIGNED_SHORT&&(j=n.R16UI),k===n.UNSIGNED_INT&&(j=n.R32UI),k===n.BYTE&&(j=n.R8I),k===n.SHORT&&(j=n.R16I),k===n.INT&&(j=n.R32I)),_===n.RG&&(k===n.FLOAT&&(j=n.RG32F),k===n.HALF_FLOAT&&(j=n.RG16F),k===n.UNSIGNED_BYTE&&(j=n.RG8)),_===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RG8UI),k===n.UNSIGNED_SHORT&&(j=n.RG16UI),k===n.UNSIGNED_INT&&(j=n.RG32UI),k===n.BYTE&&(j=n.RG8I),k===n.SHORT&&(j=n.RG16I),k===n.INT&&(j=n.RG32I)),_===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGB8UI),k===n.UNSIGNED_SHORT&&(j=n.RGB16UI),k===n.UNSIGNED_INT&&(j=n.RGB32UI),k===n.BYTE&&(j=n.RGB8I),k===n.SHORT&&(j=n.RGB16I),k===n.INT&&(j=n.RGB32I)),_===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),k===n.UNSIGNED_INT&&(j=n.RGBA32UI),k===n.BYTE&&(j=n.RGBA8I),k===n.SHORT&&(j=n.RGBA16I),k===n.INT&&(j=n.RGBA32I)),_===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),_===n.RGBA){let Se=re?yo:Ze.getTransfer(ee);k===n.FLOAT&&(j=n.RGBA32F),k===n.HALF_FLOAT&&(j=n.RGBA16F),k===n.UNSIGNED_BYTE&&(j=Se===it?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function w(C,_){let k;return C?_===null||_===Hn||_===Ds?k=n.DEPTH24_STENCIL8:_===Gn?k=n.DEPTH32F_STENCIL8:_===Ls&&(k=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Hn||_===Ds?k=n.DEPTH_COMPONENT24:_===Gn?k=n.DEPTH_COMPONENT32F:_===Ls&&(k=n.DEPTH_COMPONENT16),k}function I(C,_){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Bt&&C.minFilter!==kt?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function T(C){let _=C.target;_.removeEventListener("dispose",T),v(_),_.isVideoTexture&&u.delete(_)}function L(C){let _=C.target;_.removeEventListener("dispose",L),G(_)}function v(C){let _=i.get(C);if(_.__webglInit===void 0)return;let k=C.source,ee=h.get(k);if(ee){let re=ee[_.__cacheKey];re.usedTimes--,re.usedTimes===0&&b(C),Object.keys(ee).length===0&&h.delete(k)}i.remove(C)}function b(C){let _=i.get(C);n.deleteTexture(_.__webglTexture);let k=C.source,ee=h.get(k);delete ee[_.__cacheKey],o.memory.textures--}function G(C){let _=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(_.__webglFramebuffer[ee]))for(let re=0;re<_.__webglFramebuffer[ee].length;re++)n.deleteFramebuffer(_.__webglFramebuffer[ee][re]);else n.deleteFramebuffer(_.__webglFramebuffer[ee]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[ee])}else{if(Array.isArray(_.__webglFramebuffer))for(let ee=0;ee<_.__webglFramebuffer.length;ee++)n.deleteFramebuffer(_.__webglFramebuffer[ee]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ee=0;ee<_.__webglColorRenderbuffer.length;ee++)_.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[ee]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let k=C.textures;for(let ee=0,re=k.length;ee<re;ee++){let j=i.get(k[ee]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(k[ee])}i.remove(C)}let P=0;function U(){P=0}function E(){let C=P;return C>=r.maxTextures&&Ue("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),P+=1,C}function A(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function R(C,_){let k=i.get(C);if(C.isVideoTexture&&$e(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let ee=C.image;if(ee===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{H(k,C,_);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+_)}function D(C,_){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){H(k,C,_);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+_)}function N(C,_){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){H(k,C,_);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+_)}function Z(C,_){let k=i.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&k.__version!==C.version){te(k,C,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+_)}let F={[hc]:n.REPEAT,[$n]:n.CLAMP_TO_EDGE,[fc]:n.MIRRORED_REPEAT},V={[Bt]:n.NEAREST,[im]:n.NEAREST_MIPMAP_NEAREST,[Ho]:n.NEAREST_MIPMAP_LINEAR,[kt]:n.LINEAR,[Fc]:n.LINEAR_MIPMAP_NEAREST,[or]:n.LINEAR_MIPMAP_LINEAR},K={[om]:n.NEVER,[hm]:n.ALWAYS,[am]:n.LESS,[Sl]:n.LEQUAL,[cm]:n.EQUAL,[Ml]:n.GEQUAL,[lm]:n.GREATER,[um]:n.NOTEQUAL};function Q(C,_){if(_.type===Gn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===kt||_.magFilter===Fc||_.magFilter===Ho||_.magFilter===or||_.minFilter===kt||_.minFilter===Fc||_.minFilter===Ho||_.minFilter===or)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,F[_.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,F[_.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,F[_.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,V[_.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,V[_.minFilter]),_.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,K[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Bt||_.minFilter!==Ho&&_.minFilter!==or||_.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function he(C,_){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",T));let ee=_.source,re=h.get(ee);re===void 0&&(re={},h.set(ee,re));let j=A(_);if(j!==C.__cacheKey){re[j]===void 0&&(re[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),re[j].usedTimes++;let Se=re[C.__cacheKey];Se!==void 0&&(re[C.__cacheKey].usedTimes--,Se.usedTimes===0&&b(_)),C.__cacheKey=j,C.__webglTexture=re[j].texture}return k}function Y(C,_,k){return Math.floor(Math.floor(C/k)/_)}function ie(C,_,k,ee){let j=C.updateRanges;if(j.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,k,ee,_.data);else{j.sort((se,ae)=>se.start-ae.start);let Se=0;for(let se=1;se<j.length;se++){let ae=j[Se],Me=j[se],Ee=ae.start+ae.count,xe=Y(Me.start,_.width,4),He=Y(ae.start,_.width,4);Me.start<=Ee+1&&xe===He&&Y(Me.start+Me.count-1,_.width,4)===xe?ae.count=Math.max(ae.count,Me.start+Me.count-ae.start):(++Se,j[Se]=Me)}j.length=Se+1;let le=n.getParameter(n.UNPACK_ROW_LENGTH),Le=n.getParameter(n.UNPACK_SKIP_PIXELS),De=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let se=0,ae=j.length;se<ae;se++){let Me=j[se],Ee=Math.floor(Me.start/4),xe=Math.ceil(Me.count/4),He=Ee%_.width,O=Math.floor(Ee/_.width),ue=xe,ce=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,He),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,He,O,ue,ce,k,ee,_.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,le),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),n.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function H(C,_,k){let ee=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ee=n.TEXTURE_3D);let re=he(C,_),j=_.source;t.bindTexture(ee,C.__webglTexture,n.TEXTURE0+k);let Se=i.get(j);if(j.version!==Se.__version||re===!0){t.activeTexture(n.TEXTURE0+k);let le=Ze.getPrimaries(Ze.workingColorSpace),Le=_.colorSpace===Ii?null:Ze.getPrimaries(_.colorSpace),De=_.colorSpace===Ii||le===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let se=x(_.image,!1,r.maxTextureSize);se=nt(_,se);let ae=s.convert(_.format,_.colorSpace),Me=s.convert(_.type),Ee=M(_.internalFormat,ae,Me,_.colorSpace,_.isVideoTexture);Q(ee,_);let xe,He=_.mipmaps,O=_.isVideoTexture!==!0,ue=Se.__version===void 0||re===!0,ce=j.dataReady,ye=I(_,se);if(_.isDepthTexture)Ee=w(_.format===ar,_.type),ue&&(O?t.texStorage2D(n.TEXTURE_2D,1,Ee,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Ee,se.width,se.height,0,ae,Me,null));else if(_.isDataTexture)if(He.length>0){O&&ue&&t.texStorage2D(n.TEXTURE_2D,ye,Ee,He[0].width,He[0].height);for(let oe=0,$=He.length;oe<$;oe++)xe=He[oe],O?ce&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,xe.width,xe.height,ae,Me,xe.data):t.texImage2D(n.TEXTURE_2D,oe,Ee,xe.width,xe.height,0,ae,Me,xe.data);_.generateMipmaps=!1}else O?(ue&&t.texStorage2D(n.TEXTURE_2D,ye,Ee,se.width,se.height),ce&&ie(_,se,ae,Me)):t.texImage2D(n.TEXTURE_2D,0,Ee,se.width,se.height,0,ae,Me,se.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){O&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ye,Ee,He[0].width,He[0].height,se.depth);for(let oe=0,$=He.length;oe<$;oe++)if(xe=He[oe],_.format!==In)if(ae!==null)if(O){if(ce)if(_.layerUpdates.size>0){let we=kh(xe.width,xe.height,_.format,_.type);for(let Oe of _.layerUpdates){let ft=xe.data.subarray(Oe*we/xe.data.BYTES_PER_ELEMENT,(Oe+1)*we/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Oe,xe.width,xe.height,1,ae,ft)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,xe.width,xe.height,se.depth,ae,xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Ee,xe.width,xe.height,se.depth,0,xe.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,xe.width,xe.height,se.depth,ae,Me,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,Ee,xe.width,xe.height,se.depth,0,ae,Me,xe.data)}else{O&&ue&&t.texStorage2D(n.TEXTURE_2D,ye,Ee,He[0].width,He[0].height);for(let oe=0,$=He.length;oe<$;oe++)xe=He[oe],_.format!==In?ae!==null?O?ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,xe.width,xe.height,ae,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,Ee,xe.width,xe.height,0,xe.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ce&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,xe.width,xe.height,ae,Me,xe.data):t.texImage2D(n.TEXTURE_2D,oe,Ee,xe.width,xe.height,0,ae,Me,xe.data)}else if(_.isDataArrayTexture)if(O){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ye,Ee,se.width,se.height,se.depth),ce)if(_.layerUpdates.size>0){let oe=kh(se.width,se.height,_.format,_.type);for(let $ of _.layerUpdates){let we=se.data.subarray($*oe/se.data.BYTES_PER_ELEMENT,($+1)*oe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,se.width,se.height,1,ae,Me,we)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ae,Me,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ee,se.width,se.height,se.depth,0,ae,Me,se.data);else if(_.isData3DTexture)O?(ue&&t.texStorage3D(n.TEXTURE_3D,ye,Ee,se.width,se.height,se.depth),ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ae,Me,se.data)):t.texImage3D(n.TEXTURE_3D,0,Ee,se.width,se.height,se.depth,0,ae,Me,se.data);else if(_.isFramebufferTexture){if(ue)if(O)t.texStorage2D(n.TEXTURE_2D,ye,Ee,se.width,se.height);else{let oe=se.width,$=se.height;for(let we=0;we<ye;we++)t.texImage2D(n.TEXTURE_2D,we,Ee,oe,$,0,ae,Me,null),oe>>=1,$>>=1}}else if(He.length>0){if(O&&ue){let oe=be(He[0]);t.texStorage2D(n.TEXTURE_2D,ye,Ee,oe.width,oe.height)}for(let oe=0,$=He.length;oe<$;oe++)xe=He[oe],O?ce&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ae,Me,xe):t.texImage2D(n.TEXTURE_2D,oe,Ee,ae,Me,xe);_.generateMipmaps=!1}else if(O){if(ue){let oe=be(se);t.texStorage2D(n.TEXTURE_2D,ye,Ee,oe.width,oe.height)}ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae,Me,se)}else t.texImage2D(n.TEXTURE_2D,0,Ee,ae,Me,se);g(_)&&p(ee),Se.__version=j.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function te(C,_,k){if(_.image.length!==6)return;let ee=he(C,_),re=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+k);let j=i.get(re);if(re.version!==j.__version||ee===!0){t.activeTexture(n.TEXTURE0+k);let Se=Ze.getPrimaries(Ze.workingColorSpace),le=_.colorSpace===Ii?null:Ze.getPrimaries(_.colorSpace),Le=_.colorSpace===Ii||Se===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let De=_.isCompressedTexture||_.image[0].isCompressedTexture,se=_.image[0]&&_.image[0].isDataTexture,ae=[];for(let $=0;$<6;$++)!De&&!se?ae[$]=x(_.image[$],!0,r.maxCubemapSize):ae[$]=se?_.image[$].image:_.image[$],ae[$]=nt(_,ae[$]);let Me=ae[0],Ee=s.convert(_.format,_.colorSpace),xe=s.convert(_.type),He=M(_.internalFormat,Ee,xe,_.colorSpace),O=_.isVideoTexture!==!0,ue=j.__version===void 0||ee===!0,ce=re.dataReady,ye=I(_,Me);Q(n.TEXTURE_CUBE_MAP,_);let oe;if(De){O&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,He,Me.width,Me.height);for(let $=0;$<6;$++){oe=ae[$].mipmaps;for(let we=0;we<oe.length;we++){let Oe=oe[we];_.format!==In?Ee!==null?O?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,we,0,0,Oe.width,Oe.height,Ee,Oe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,we,He,Oe.width,Oe.height,0,Oe.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,we,0,0,Oe.width,Oe.height,Ee,xe,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,we,He,Oe.width,Oe.height,0,Ee,xe,Oe.data)}}}else{if(oe=_.mipmaps,O&&ue){oe.length>0&&ye++;let $=be(ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,He,$.width,$.height)}for(let $=0;$<6;$++)if(se){O?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ae[$].width,ae[$].height,Ee,xe,ae[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,He,ae[$].width,ae[$].height,0,Ee,xe,ae[$].data);for(let we=0;we<oe.length;we++){let ft=oe[we].image[$].image;O?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,we+1,0,0,ft.width,ft.height,Ee,xe,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,we+1,He,ft.width,ft.height,0,Ee,xe,ft.data)}}else{O?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ee,xe,ae[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,He,Ee,xe,ae[$]);for(let we=0;we<oe.length;we++){let Oe=oe[we];O?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,we+1,0,0,Ee,xe,Oe.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,we+1,He,Ee,xe,Oe.image[$])}}}g(_)&&p(n.TEXTURE_CUBE_MAP),j.__version=re.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function ne(C,_,k,ee,re,j){let Se=s.convert(k.format,k.colorSpace),le=s.convert(k.type),Le=M(k.internalFormat,Se,le,k.colorSpace),De=i.get(_),se=i.get(k);if(se.__renderTarget=_,!De.__hasExternalTextures){let ae=Math.max(1,_.width>>j),Me=Math.max(1,_.height>>j);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,j,Le,ae,Me,_.depth,0,Se,le,null):t.texImage2D(re,j,Le,ae,Me,0,Se,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),gt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,re,se.__webglTexture,0,B(_)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,re,se.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(C,_,k){if(n.bindRenderbuffer(n.RENDERBUFFER,C),_.depthBuffer){let ee=_.depthTexture,re=ee&&ee.isDepthTexture?ee.type:null,j=w(_.stencilBuffer,re),Se=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;gt(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,B(_),j,_.width,_.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,B(_),j,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,j,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,C)}else{let ee=_.textures;for(let re=0;re<ee.length;re++){let j=ee[re],Se=s.convert(j.format,j.colorSpace),le=s.convert(j.type),Le=M(j.internalFormat,Se,le,j.colorSpace);gt(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,B(_),Le,_.width,_.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,B(_),Le,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Le,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(C,_,k){let ee=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=i.get(_.depthTexture);if(re.__renderTarget=_,(!re.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),ee){if(re.__webglInit===void 0&&(re.__webglInit=!0,_.depthTexture.addEventListener("dispose",T)),re.__webglTexture===void 0){re.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),Q(n.TEXTURE_CUBE_MAP,_.depthTexture);let De=s.convert(_.depthTexture.format),se=s.convert(_.depthTexture.type),ae;_.depthTexture.format===jn?ae=n.DEPTH_COMPONENT24:_.depthTexture.format===ar&&(ae=n.DEPTH24_STENCIL8);for(let Me=0;Me<6;Me++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ae,_.width,_.height,0,De,se,null)}}else R(_.depthTexture,0);let j=re.__webglTexture,Se=B(_),le=ee?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,Le=_.depthTexture.format===ar?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===jn)gt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Le,le,j,0,Se):n.framebufferTexture2D(n.FRAMEBUFFER,Le,le,j,0);else if(_.depthTexture.format===ar)gt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Le,le,j,0,Se):n.framebufferTexture2D(n.FRAMEBUFFER,Le,le,j,0);else throw new Error("Unknown depthTexture format")}function ve(C){let _=i.get(C),k=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let ee=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ee){let re=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ee.removeEventListener("dispose",re)};ee.addEventListener("dispose",re),_.__depthDisposeCallback=re}_.__boundDepthTexture=ee}if(C.depthTexture&&!_.__autoAllocateDepthBuffer)if(k)for(let ee=0;ee<6;ee++)fe(_.__webglFramebuffer[ee],C,ee);else{let ee=C.texture.mipmaps;ee&&ee.length>0?fe(_.__webglFramebuffer[0],C,0):fe(_.__webglFramebuffer,C,0)}else if(k){_.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[ee]),_.__webglDepthbuffer[ee]===void 0)_.__webglDepthbuffer[ee]=n.createRenderbuffer(),de(_.__webglDepthbuffer[ee],C,!1);else{let re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,j)}}else{let ee=C.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),de(_.__webglDepthbuffer,C,!1);else{let re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,j)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(C,_,k){let ee=i.get(C);_!==void 0&&ne(ee.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&ve(C)}function Fe(C){let _=C.texture,k=i.get(C),ee=i.get(_);C.addEventListener("dispose",L);let re=C.textures,j=C.isWebGLCubeRenderTarget===!0,Se=re.length>1;if(Se||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=_.version,o.memory.textures++),j){k.__webglFramebuffer=[];for(let le=0;le<6;le++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[le]=[];for(let Le=0;Le<_.mipmaps.length;Le++)k.__webglFramebuffer[le][Le]=n.createFramebuffer()}else k.__webglFramebuffer[le]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let le=0;le<_.mipmaps.length;le++)k.__webglFramebuffer[le]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Se)for(let le=0,Le=re.length;le<Le;le++){let De=i.get(re[le]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&gt(C)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let le=0;le<re.length;le++){let Le=re[le];k.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[le]);let De=s.convert(Le.format,Le.colorSpace),se=s.convert(Le.type),ae=M(Le.internalFormat,De,se,Le.colorSpace,C.isXRRenderTarget===!0),Me=B(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,ae,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,k.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),de(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),Q(n.TEXTURE_CUBE_MAP,_);for(let le=0;le<6;le++)if(_.mipmaps&&_.mipmaps.length>0)for(let Le=0;Le<_.mipmaps.length;Le++)ne(k.__webglFramebuffer[le][Le],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le);else ne(k.__webglFramebuffer[le],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);g(_)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let le=0,Le=re.length;le<Le;le++){let De=re[le],se=i.get(De),ae=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ae=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,se.__webglTexture),Q(ae,De),ne(k.__webglFramebuffer,C,De,n.COLOR_ATTACHMENT0+le,ae,0),g(De)&&p(ae)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(le=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,ee.__webglTexture),Q(le,_),_.mipmaps&&_.mipmaps.length>0)for(let Le=0;Le<_.mipmaps.length;Le++)ne(k.__webglFramebuffer[Le],C,_,n.COLOR_ATTACHMENT0,le,Le);else ne(k.__webglFramebuffer,C,_,n.COLOR_ATTACHMENT0,le,0);g(_)&&p(le),t.unbindTexture()}C.depthBuffer&&ve(C)}function et(C){let _=C.textures;for(let k=0,ee=_.length;k<ee;k++){let re=_[k];if(g(re)){let j=y(C),Se=i.get(re).__webglTexture;t.bindTexture(j,Se),p(j),t.unbindTexture()}}}let rt=[],Pe=[];function tt(C){if(C.samples>0){if(gt(C)===!1){let _=C.textures,k=C.width,ee=C.height,re=n.COLOR_BUFFER_BIT,j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(C),le=_.length>1;if(le)for(let De=0;De<_.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let Le=C.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let De=0;De<_.length;De++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[De]);let se=i.get(_[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,k,ee,0,0,k,ee,re,n.NEAREST),c===!0&&(rt.length=0,Pe.length=0,rt.push(n.COLOR_ATTACHMENT0+De),C.depthBuffer&&C.resolveDepthBuffer===!1&&(rt.push(j),Pe.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let De=0;De<_.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Se.__webglColorRenderbuffer[De]);let se=i.get(_[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let _=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function B(C){return Math.min(r.maxSamples,C.samples)}function gt(C){let _=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function $e(C){let _=o.render.frame;u.get(C)!==_&&(u.set(C,_),C.update())}function nt(C,_){let k=C.colorSpace,ee=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Dr&&k!==Ii&&(Ze.getTransfer(k)===it?(ee!==In||re!==an)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",k)),_}function be(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=E,this.resetTextureUnits=U,this.setTexture2D=R,this.setTexture2DArray=D,this.setTexture3D=N,this.setTextureCube=Z,this.rebindTextures=We,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=gt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function G1(n,e){function t(i,r=Ii){let s,o=Ze.getTransfer(r);if(i===an)return n.UNSIGNED_BYTE;if(i===kc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ch)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ah)return n.BYTE;if(i===Th)return n.SHORT;if(i===Ls)return n.UNSIGNED_SHORT;if(i===Oc)return n.INT;if(i===Hn)return n.UNSIGNED_INT;if(i===Gn)return n.FLOAT;if(i===ri)return n.HALF_FLOAT;if(i===Ih)return n.ALPHA;if(i===Ph)return n.RGB;if(i===In)return n.RGBA;if(i===jn)return n.DEPTH_COMPONENT;if(i===ar)return n.DEPTH_STENCIL;if(i===Lh)return n.RED;if(i===Vc)return n.RED_INTEGER;if(i===Fr)return n.RG;if(i===Hc)return n.RG_INTEGER;if(i===Gc)return n.RGBA_INTEGER;if(i===Go||i===Wo||i===Xo||i===qo)if(o===it)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Go)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Go)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wc||i===Xc||i===qc||i===Yc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Wc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zc||i===Kc||i===Jc||i===$c||i===jc||i===Qc||i===el)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Zc||i===Kc)return o===it?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Jc)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===$c)return s.COMPRESSED_R11_EAC;if(i===jc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Qc)return s.COMPRESSED_RG11_EAC;if(i===el)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===tl||i===nl||i===il||i===rl||i===sl||i===ol||i===al||i===cl||i===ll||i===ul||i===hl||i===fl||i===dl||i===pl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===tl)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nl)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===il)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rl)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sl)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ol)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===al)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cl)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ll)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ul)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hl)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fl)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dl)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pl)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ml||i===gl||i===xl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ml)return o===it?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_l||i===yl||i===vl||i===bl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===_l)return s.COMPRESSED_RED_RGTC1_EXT;if(i===yl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var W1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X1=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new yt({vertexShader:W1,fragmentShader:X1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ef=class extends Ri{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Qh,p={},y=t.getContextAttributes(),M=null,w=null,I=[],T=[],L=new qe,v=null,b=new Yt;b.viewport=new _t;let G=new Yt;G.viewport=new _t;let P=[b,G],U=new Nc,E=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let te=I[H];return te===void 0&&(te=new As,I[H]=te),te.getTargetRaySpace()},this.getControllerGrip=function(H){let te=I[H];return te===void 0&&(te=new As,I[H]=te),te.getGripSpace()},this.getHand=function(H){let te=I[H];return te===void 0&&(te=new As,I[H]=te),te.getHandSpace()};function R(H){let te=T.indexOf(H.inputSource);if(te===-1)return;let ne=I[te];ne!==void 0&&(ne.update(H.inputSource,H.frame,l||o),ne.dispatchEvent({type:H.type,data:H.inputSource}))}function D(){r.removeEventListener("select",R),r.removeEventListener("selectstart",R),r.removeEventListener("selectend",R),r.removeEventListener("squeeze",R),r.removeEventListener("squeezestart",R),r.removeEventListener("squeezeend",R),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",N);for(let H=0;H<I.length;H++){let te=T[H];te!==null&&(T[H]=null,I[H].disconnect(te))}E=null,A=null,g.reset();for(let H in p)delete p[H];e.setRenderTarget(M),f=null,h=null,d=null,r=null,w=null,ie.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",R),r.addEventListener("selectstart",R),r.addEventListener("selectend",R),r.addEventListener("squeeze",R),r.addEventListener("squeezestart",R),r.addEventListener("squeezeend",R),r.addEventListener("end",D),r.addEventListener("inputsourceschange",N),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(L),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,de=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=y.stencil?ar:jn,de=y.stencil?Ds:Hn);let ve={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(ve),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new xn(h.textureWidth,h.textureHeight,{format:In,type:an,depthTexture:new tr(h.textureWidth,h.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new xn(f.framebufferWidth,f.framebufferHeight,{format:In,type:an,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ie.setContext(r),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(H){for(let te=0;te<H.removed.length;te++){let ne=H.removed[te],de=T.indexOf(ne);de>=0&&(T[de]=null,I[de].disconnect(ne))}for(let te=0;te<H.added.length;te++){let ne=H.added[te],de=T.indexOf(ne);if(de===-1){for(let ve=0;ve<I.length;ve++)if(ve>=T.length){T.push(ne),de=ve;break}else if(T[ve]===null){T[ve]=ne,de=ve;break}if(de===-1)break}let fe=I[de];fe&&fe.connect(ne)}}let Z=new W,F=new W;function V(H,te,ne){Z.setFromMatrixPosition(te.matrixWorld),F.setFromMatrixPosition(ne.matrixWorld);let de=Z.distanceTo(F),fe=te.projectionMatrix.elements,ve=ne.projectionMatrix.elements,We=fe[14]/(fe[10]-1),Fe=fe[14]/(fe[10]+1),et=(fe[9]+1)/fe[5],rt=(fe[9]-1)/fe[5],Pe=(fe[8]-1)/fe[0],tt=(ve[8]+1)/ve[0],B=We*Pe,gt=We*tt,$e=de/(-Pe+tt),nt=$e*-Pe;if(te.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(nt),H.translateZ($e),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),fe[10]===-1)H.projectionMatrix.copy(te.projectionMatrix),H.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let be=We+$e,C=Fe+$e,_=B-nt,k=gt+(de-nt),ee=et*Fe/C*be,re=rt*Fe/C*be;H.projectionMatrix.makePerspective(_,k,ee,re,be,C),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function K(H,te){te===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(te.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let te=H.near,ne=H.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(ne=g.depthFar)),U.near=G.near=b.near=te,U.far=G.far=b.far=ne,(E!==U.near||A!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),E=U.near,A=U.far),U.layers.mask=H.layers.mask|6,b.layers.mask=U.layers.mask&-5,G.layers.mask=U.layers.mask&-3;let de=H.parent,fe=U.cameras;K(U,de);for(let ve=0;ve<fe.length;ve++)K(fe[ve],de);fe.length===2?V(U,b,G):U.projectionMatrix.copy(b.projectionMatrix),Q(H,U,de)};function Q(H,te,ne){ne===null?H.matrix.copy(te.matrixWorld):(H.matrix.copy(ne.matrixWorld),H.matrix.invert(),H.matrix.multiply(te.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(te.projectionMatrix),H.projectionMatrixInverse.copy(te.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ws*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(H){c=H,h!==null&&(h.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(H){return p[H]};let he=null;function Y(H,te){if(u=te.getViewerPose(l||o),m=te,u!==null){let ne=u.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let de=!1;ne.length!==U.cameras.length&&(U.cameras.length=0,de=!0);for(let Fe=0;Fe<ne.length;Fe++){let et=ne[Fe],rt=null;if(f!==null)rt=f.getViewport(et);else{let tt=d.getViewSubImage(h,et);rt=tt.viewport,Fe===0&&(e.setRenderTargetTextures(w,tt.colorTexture,tt.depthStencilTexture),e.setRenderTarget(w))}let Pe=P[Fe];Pe===void 0&&(Pe=new Yt,Pe.layers.enable(Fe),Pe.viewport=new _t,P[Fe]=Pe),Pe.matrix.fromArray(et.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(et.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(rt.x,rt.y,rt.width,rt.height),Fe===0&&(U.matrix.copy(Pe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),de===!0&&U.cameras.push(Pe)}let fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Fe=d.getDepthInformation(ne[0]);Fe&&Fe.isValid&&Fe.texture&&g.init(Fe,r.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let Fe=0;Fe<ne.length;Fe++){let et=ne[Fe].camera;if(et){let rt=p[et];rt||(rt=new Io,p[et]=rt);let Pe=d.getCameraImage(et);rt.sourceTexture=Pe}}}}for(let ne=0;ne<I.length;ne++){let de=T[ne],fe=I[ne];de!==null&&fe!==void 0&&fe.update(de,te,l||o)}he&&he(H,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),m=null}let ie=new Vm;ie.setAnimationLoop(Y),this.setAnimationLoop=function(H){he=H},this.dispose=function(){}}},zr=new _n,q1=new bt;function Y1(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Bh(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,y,M,w){p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),d(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,w)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===tn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===tn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),M=y.envMap,w=y.envMapRotation;M&&(g.envMap.value=M,zr.copy(w),zr.x*=-1,zr.y*=-1,zr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),g.envMapRotation.value.setFromMatrix4(q1.makeRotationFromEuler(zr)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Z1(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){let w=M.program;i.uniformBlockBinding(y,w)}function l(y,M){let w=r[y.id];w===void 0&&(m(y),w=u(y),r[y.id]=w,y.addEventListener("dispose",g));let I=M.program;i.updateUBOMapping(y,I);let T=e.render.frame;s[y.id]!==T&&(h(y),s[y.id]=T)}function u(y){let M=d();y.__bindingPointIndex=M;let w=n.createBuffer(),I=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,I,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,w),w}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return Ne("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let M=r[y.id],w=y.uniforms,I=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,L=w.length;T<L;T++){let v=Array.isArray(w[T])?w[T]:[w[T]];for(let b=0,G=v.length;b<G;b++){let P=v[b];if(f(P,T,b,I)===!0){let U=P.__offset,E=Array.isArray(P.value)?P.value:[P.value],A=0;for(let R=0;R<E.length;R++){let D=E[R],N=x(D);typeof D=="number"||typeof D=="boolean"?(P.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,U+A,P.__data)):D.isMatrix3?(P.__data[0]=D.elements[0],P.__data[1]=D.elements[1],P.__data[2]=D.elements[2],P.__data[3]=0,P.__data[4]=D.elements[3],P.__data[5]=D.elements[4],P.__data[6]=D.elements[5],P.__data[7]=0,P.__data[8]=D.elements[6],P.__data[9]=D.elements[7],P.__data[10]=D.elements[8],P.__data[11]=0):(D.toArray(P.__data,A),A+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,M,w,I){let T=y.value,L=M+"_"+w;if(I[L]===void 0)return typeof T=="number"||typeof T=="boolean"?I[L]=T:I[L]=T.clone(),!0;{let v=I[L];if(typeof T=="number"||typeof T=="boolean"){if(v!==T)return I[L]=T,!0}else if(v.equals(T)===!1)return v.copy(T),!0}return!1}function m(y){let M=y.uniforms,w=0,I=16;for(let L=0,v=M.length;L<v;L++){let b=Array.isArray(M[L])?M[L]:[M[L]];for(let G=0,P=b.length;G<P;G++){let U=b[G],E=Array.isArray(U.value)?U.value:[U.value];for(let A=0,R=E.length;A<R;A++){let D=E[A],N=x(D),Z=w%I,F=Z%N.boundary,V=Z+F;w+=F,V!==0&&I-V<N.storage&&(w+=I-V),U.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=w,w+=N.storage}}}let T=w%I;return T>0&&(w+=I-T),y.__size=w,y.__cache={},this}function x(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ue("WebGLRenderer: Unsupported uniform value type.",y),M}function g(y){let M=y.target;M.removeEventListener("dispose",g);let w=o.indexOf(M.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(let y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var K1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function J1(){return si===null&&(si=new _c(K1,16,16,Fr,ri),si.name="DFG_LUT",si.minFilter=kt,si.magFilter=kt,si.wrapS=$n,si.wrapT=$n,si.generateMipmaps=!1,si.needsUpdate=!0),si}var Cl=class{constructor(e={}){let{canvas:t=fm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=an}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let x=f,g=new Set([Gc,Hc,Vc]),p=new Set([an,Hn,Ls,Ds,kc,zc]),y=new Uint32Array(4),M=new Int32Array(4),w=null,I=null,T=[],L=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,G=!1;this._outputColorSpace=jt;let P=0,U=0,E=null,A=-1,R=null,D=new _t,N=new _t,Z=null,F=new Be(0),V=0,K=t.width,Q=t.height,he=1,Y=null,ie=null,H=new _t(0,0,K,Q),te=new _t(0,0,K,Q),ne=!1,de=new Cs,fe=!1,ve=!1,We=new bt,Fe=new W,et=new _t,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function tt(){return E===null?he:1}let B=i;function gt(S,z){return t.getContext(S,z)}try{let S={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",ft,!1),B===null){let z="webgl2";if(B=gt(z,S),B===null)throw gt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw Ne("WebGLRenderer: "+S.message),S}let $e,nt,be,C,_,k,ee,re,j,Se,le,Le,De,se,ae,Me,Ee,xe,He,O,ue,ce,ye;function oe(){$e=new rv(B),$e.init(),ue=new G1(B,$e),nt=new Jy(B,$e,e,ue),be=new V1(B,$e),nt.reversedDepthBuffer&&h&&be.buffers.depth.setReversed(!0),C=new av(B),_=new T1,k=new H1(B,$e,be,_,nt,ue,C),ee=new iv(b),re=new fx(B),ce=new Zy(B,re),j=new sv(B,re,C,ce),Se=new lv(B,j,re,ce,C),xe=new cv(B,nt,k),ae=new $y(_),le=new A1(b,ee,$e,nt,ce,ae),Le=new Y1(b,_),De=new R1,se=new U1($e),Ee=new Yy(b,ee,be,Se,m,c),Me=new z1(b,Se,nt),ye=new Z1(B,C,nt,be),He=new Ky(B,$e,C),O=new ov(B,$e,C),C.programs=le.programs,b.capabilities=nt,b.extensions=$e,b.properties=_,b.renderLists=De,b.shadowMap=Me,b.state=be,b.info=C}oe(),x!==an&&(v=new hv(x,t.width,t.height,r,s));let $=new ef(b,B);this.xr=$,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let S=$e.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=$e.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(S){S!==void 0&&(he=S,this.setSize(K,Q,!1))},this.getSize=function(S){return S.set(K,Q)},this.setSize=function(S,z,J=!0){if($.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}K=S,Q=z,t.width=Math.floor(S*he),t.height=Math.floor(z*he),J===!0&&(t.style.width=S+"px",t.style.height=z+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(K*he,Q*he).floor()},this.setDrawingBufferSize=function(S,z,J){K=S,Q=z,he=J,t.width=Math.floor(S*J),t.height=Math.floor(z*J),this.setViewport(0,0,S,z)},this.setEffects=function(S){if(x===an){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let z=0;z<S.length;z++)if(S[z].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(H)},this.setViewport=function(S,z,J,q){S.isVector4?H.set(S.x,S.y,S.z,S.w):H.set(S,z,J,q),be.viewport(D.copy(H).multiplyScalar(he).round())},this.getScissor=function(S){return S.copy(te)},this.setScissor=function(S,z,J,q){S.isVector4?te.set(S.x,S.y,S.z,S.w):te.set(S,z,J,q),be.scissor(N.copy(te).multiplyScalar(he).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(S){be.setScissorTest(ne=S)},this.setOpaqueSort=function(S){Y=S},this.setTransparentSort=function(S){ie=S},this.getClearColor=function(S){return S.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(S=!0,z=!0,J=!0){let q=0;if(S){let X=!1;if(E!==null){let me=E.texture.format;X=g.has(me)}if(X){let me=E.texture.type,_e=p.has(me),ge=Ee.getClearColor(),Ae=Ee.getClearAlpha(),Ce=ge.r,ke=ge.g,Ge=ge.b;_e?(y[0]=Ce,y[1]=ke,y[2]=Ge,y[3]=Ae,B.clearBufferuiv(B.COLOR,0,y)):(M[0]=Ce,M[1]=ke,M[2]=Ge,M[3]=Ae,B.clearBufferiv(B.COLOR,0,M))}else q|=B.COLOR_BUFFER_BIT}z&&(q|=B.DEPTH_BUFFER_BIT),J&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ft,!1),Ee.dispose(),De.dispose(),se.dispose(),_.dispose(),ee.dispose(),Se.dispose(),ce.dispose(),ye.dispose(),le.dispose(),$.dispose(),$.removeEventListener("sessionstart",cf),$.removeEventListener("sessionend",lf),pr.stop()};function we(S){S.preventDefault(),Nh("WebGLRenderer: Context Lost."),G=!0}function Oe(){Nh("WebGLRenderer: Context Restored."),G=!1;let S=C.autoReset,z=Me.enabled,J=Me.autoUpdate,q=Me.needsUpdate,X=Me.type;oe(),C.autoReset=S,Me.enabled=z,Me.autoUpdate=J,Me.needsUpdate=q,Me.type=X}function ft(S){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function st(S){let z=S.target;z.removeEventListener("dispose",st),fi(z)}function fi(S){di(S),_.remove(S)}function di(S){let z=_.get(S).programs;z!==void 0&&(z.forEach(function(J){le.releaseProgram(J)}),S.isShaderMaterial&&le.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,J,q,X,me){z===null&&(z=rt);let _e=X.isMesh&&X.matrixWorld.determinant()<0,ge=d0(S,z,J,q,X);be.setMaterial(q,_e);let Ae=J.index,Ce=1;if(q.wireframe===!0){if(Ae=j.getWireframeAttribute(J),Ae===void 0)return;Ce=2}let ke=J.drawRange,Ge=J.attributes.position,Re=ke.start*Ce,at=(ke.start+ke.count)*Ce;me!==null&&(Re=Math.max(Re,me.start*Ce),at=Math.min(at,(me.start+me.count)*Ce)),Ae!==null?(Re=Math.max(Re,0),at=Math.min(at,Ae.count)):Ge!=null&&(Re=Math.max(Re,0),at=Math.min(at,Ge.count));let wt=at-Re;if(wt<0||wt===1/0)return;ce.setup(X,q,ge,J,Ae);let vt,ct=He;if(Ae!==null&&(vt=re.get(Ae),ct=O,ct.setIndex(vt)),X.isMesh)q.wireframe===!0?(be.setLineWidth(q.wireframeLinewidth*tt()),ct.setMode(B.LINES)):ct.setMode(B.TRIANGLES);else if(X.isLine){let zt=q.linewidth;zt===void 0&&(zt=1),be.setLineWidth(zt*tt()),X.isLineSegments?ct.setMode(B.LINES):X.isLineLoop?ct.setMode(B.LINE_LOOP):ct.setMode(B.LINE_STRIP)}else X.isPoints?ct.setMode(B.POINTS):X.isSprite&&ct.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)bo("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))ct.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let zt=X._multiDrawStarts,Te=X._multiDrawCounts,ln=X._multiDrawCount,je=Ae?re.get(Ae).bytesPerElement:1,Pn=_.get(q).currentProgram.getUniforms();for(let qn=0;qn<ln;qn++)Pn.setValue(B,"_gl_DrawID",qn),ct.render(zt[qn]/je,Te[qn])}else if(X.isInstancedMesh)ct.renderInstances(Re,wt,X.count);else if(J.isInstancedBufferGeometry){let zt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Te=Math.min(J.instanceCount,zt);ct.renderInstances(Re,wt,Te)}else ct.render(Re,wt)};function af(S,z,J){S.transparent===!0&&S.side===nn&&S.forceSinglePass===!1?(S.side=tn,S.needsUpdate=!0,ta(S,z,J),S.side=Ci,S.needsUpdate=!0,ta(S,z,J),S.side=nn):ta(S,z,J)}this.compile=function(S,z,J=null){J===null&&(J=S),I=se.get(J),I.init(z),L.push(I),J.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(I.pushLight(X),X.castShadow&&I.pushShadow(X))}),S!==J&&S.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(I.pushLight(X),X.castShadow&&I.pushShadow(X))}),I.setupLights();let q=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let me=X.material;if(me)if(Array.isArray(me))for(let _e=0;_e<me.length;_e++){let ge=me[_e];af(ge,J,X),q.add(ge)}else af(me,J,X),q.add(me)}),I=L.pop(),q},this.compileAsync=function(S,z,J=null){let q=this.compile(S,z,J);return new Promise(X=>{function me(){if(q.forEach(function(_e){_.get(_e).currentProgram.isReady()&&q.delete(_e)}),q.size===0){X(S);return}setTimeout(me,10)}$e.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let zl=null;function f0(S){zl&&zl(S)}function cf(){pr.stop()}function lf(){pr.start()}let pr=new Vm;pr.setAnimationLoop(f0),typeof self<"u"&&pr.setContext(self),this.setAnimationLoop=function(S){zl=S,$.setAnimationLoop(S),S===null?pr.stop():pr.start()},$.addEventListener("sessionstart",cf),$.addEventListener("sessionend",lf),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;let J=$.enabled===!0&&$.isPresenting===!0,q=v!==null&&(E===null||J)&&v.begin(b,E);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(z),z=$.getCamera()),S.isScene===!0&&S.onBeforeRender(b,S,z,E),I=se.get(S,L.length),I.init(z),L.push(I),We.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),de.setFromProjectionMatrix(We,kn,z.reversedDepth),ve=this.localClippingEnabled,fe=ae.init(this.clippingPlanes,ve),w=De.get(S,T.length),w.init(),T.push(w),$.enabled===!0&&$.isPresenting===!0){let _e=b.xr.getDepthSensingMesh();_e!==null&&Vl(_e,z,-1/0,b.sortObjects)}Vl(S,z,0,b.sortObjects),w.finish(),b.sortObjects===!0&&w.sort(Y,ie),Pe=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Pe&&Ee.addToRenderList(w,S),this.info.render.frame++,fe===!0&&ae.beginShadows();let X=I.state.shadowsArray;if(Me.render(X,S,z),fe===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset(),(q&&v.hasRenderPass())===!1){let _e=w.opaque,ge=w.transmissive;if(I.setupLights(),z.isArrayCamera){let Ae=z.cameras;if(ge.length>0)for(let Ce=0,ke=Ae.length;Ce<ke;Ce++){let Ge=Ae[Ce];hf(_e,ge,S,Ge)}Pe&&Ee.render(S);for(let Ce=0,ke=Ae.length;Ce<ke;Ce++){let Ge=Ae[Ce];uf(w,S,Ge,Ge.viewport)}}else ge.length>0&&hf(_e,ge,S,z),Pe&&Ee.render(S),uf(w,S,z)}E!==null&&U===0&&(k.updateMultisampleRenderTarget(E),k.updateRenderTargetMipmap(E)),q&&v.end(b),S.isScene===!0&&S.onAfterRender(b,S,z),ce.resetDefaultState(),A=-1,R=null,L.pop(),L.length>0?(I=L[L.length-1],fe===!0&&ae.setGlobalState(b.clippingPlanes,I.state.camera)):I=null,T.pop(),T.length>0?w=T[T.length-1]:w=null};function Vl(S,z,J,q){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)J=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)I.pushLight(S),S.castShadow&&I.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||de.intersectsSprite(S)){q&&et.setFromMatrixPosition(S.matrixWorld).applyMatrix4(We);let _e=Se.update(S),ge=S.material;ge.visible&&w.push(S,_e,ge,J,et.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||de.intersectsObject(S))){let _e=Se.update(S),ge=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),et.copy(S.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),et.copy(_e.boundingSphere.center)),et.applyMatrix4(S.matrixWorld).applyMatrix4(We)),Array.isArray(ge)){let Ae=_e.groups;for(let Ce=0,ke=Ae.length;Ce<ke;Ce++){let Ge=Ae[Ce],Re=ge[Ge.materialIndex];Re&&Re.visible&&w.push(S,_e,Re,J,et.z,Ge)}}else ge.visible&&w.push(S,_e,ge,J,et.z,null)}}let me=S.children;for(let _e=0,ge=me.length;_e<ge;_e++)Vl(me[_e],z,J,q)}function uf(S,z,J,q){let{opaque:X,transmissive:me,transparent:_e}=S;I.setupLightsView(J),fe===!0&&ae.setGlobalState(b.clippingPlanes,J),q&&be.viewport(D.copy(q)),X.length>0&&ea(X,z,J),me.length>0&&ea(me,z,J),_e.length>0&&ea(_e,z,J),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function hf(S,z,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[q.id]===void 0){let Re=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[q.id]=new xn(1,1,{generateMipmaps:!0,type:Re?ri:an,minFilter:or,samples:Math.max(4,nt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let me=I.state.transmissionRenderTarget[q.id],_e=q.viewport||D;me.setSize(_e.z*b.transmissionResolutionScale,_e.w*b.transmissionResolutionScale);let ge=b.getRenderTarget(),Ae=b.getActiveCubeFace(),Ce=b.getActiveMipmapLevel();b.setRenderTarget(me),b.getClearColor(F),V=b.getClearAlpha(),V<1&&b.setClearColor(16777215,.5),b.clear(),Pe&&Ee.render(J);let ke=b.toneMapping;b.toneMapping=Vn;let Ge=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),I.setupLightsView(q),fe===!0&&ae.setGlobalState(b.clippingPlanes,q),ea(S,J,q),k.updateMultisampleRenderTarget(me),k.updateRenderTargetMipmap(me),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let at=0,wt=z.length;at<wt;at++){let vt=z[at],{object:ct,geometry:zt,material:Te,group:ln}=vt;if(Te.side===nn&&ct.layers.test(q.layers)){let je=Te.side;Te.side=tn,Te.needsUpdate=!0,ff(ct,J,q,zt,Te,ln),Te.side=je,Te.needsUpdate=!0,Re=!0}}Re===!0&&(k.updateMultisampleRenderTarget(me),k.updateRenderTargetMipmap(me))}b.setRenderTarget(ge,Ae,Ce),b.setClearColor(F,V),Ge!==void 0&&(q.viewport=Ge),b.toneMapping=ke}function ea(S,z,J){let q=z.isScene===!0?z.overrideMaterial:null;for(let X=0,me=S.length;X<me;X++){let _e=S[X],{object:ge,geometry:Ae,group:Ce}=_e,ke=_e.material;ke.allowOverride===!0&&q!==null&&(ke=q),ge.layers.test(J.layers)&&ff(ge,z,J,Ae,ke,Ce)}}function ff(S,z,J,q,X,me){S.onBeforeRender(b,z,J,q,X,me),S.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(b,z,J,q,S,me),X.transparent===!0&&X.side===nn&&X.forceSinglePass===!1?(X.side=tn,X.needsUpdate=!0,b.renderBufferDirect(J,z,q,X,S,me),X.side=Ci,X.needsUpdate=!0,b.renderBufferDirect(J,z,q,X,S,me),X.side=nn):b.renderBufferDirect(J,z,q,X,S,me),S.onAfterRender(b,z,J,q,X,me)}function ta(S,z,J){z.isScene!==!0&&(z=rt);let q=_.get(S),X=I.state.lights,me=I.state.shadowsArray,_e=X.state.version,ge=le.getParameters(S,X.state,me,z,J),Ae=le.getProgramCacheKey(ge),Ce=q.programs;q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let ke=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;q.envMap=ee.get(S.envMap||q.environment,ke),q.envMapRotation=q.environment!==null&&S.envMap===null?z.environmentRotation:S.envMapRotation,Ce===void 0&&(S.addEventListener("dispose",st),Ce=new Map,q.programs=Ce);let Ge=Ce.get(Ae);if(Ge!==void 0){if(q.currentProgram===Ge&&q.lightsStateVersion===_e)return pf(S,ge),Ge}else ge.uniforms=le.getUniforms(S),S.onBeforeCompile(ge,b),Ge=le.acquireProgram(ge,Ae),Ce.set(Ae,Ge),q.uniforms=ge.uniforms;let Re=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Re.clippingPlanes=ae.uniform),pf(S,ge),q.needsLights=m0(S),q.lightsStateVersion=_e,q.needsLights&&(Re.ambientLightColor.value=X.state.ambient,Re.lightProbe.value=X.state.probe,Re.directionalLights.value=X.state.directional,Re.directionalLightShadows.value=X.state.directionalShadow,Re.spotLights.value=X.state.spot,Re.spotLightShadows.value=X.state.spotShadow,Re.rectAreaLights.value=X.state.rectArea,Re.ltc_1.value=X.state.rectAreaLTC1,Re.ltc_2.value=X.state.rectAreaLTC2,Re.pointLights.value=X.state.point,Re.pointLightShadows.value=X.state.pointShadow,Re.hemisphereLights.value=X.state.hemi,Re.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Re.spotLightMatrix.value=X.state.spotLightMatrix,Re.spotLightMap.value=X.state.spotLightMap,Re.pointShadowMatrix.value=X.state.pointShadowMatrix),q.currentProgram=Ge,q.uniformsList=null,Ge}function df(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=Bs.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function pf(S,z){let J=_.get(S);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function d0(S,z,J,q,X){z.isScene!==!0&&(z=rt),k.resetTextureUnits();let me=z.fog,_e=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,ge=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Dr,Ae=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ce=ee.get(q.envMap||_e,Ae),ke=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ge=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Re=!!J.morphAttributes.position,at=!!J.morphAttributes.normal,wt=!!J.morphAttributes.color,vt=Vn;q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(vt=b.toneMapping);let ct=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,zt=ct!==void 0?ct.length:0,Te=_.get(q),ln=I.state.lights;if(fe===!0&&(ve===!0||S!==R)){let Lt=S===R&&q.id===A;ae.setState(q,S,Lt)}let je=!1;q.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==ln.state.version||Te.outputColorSpace!==ge||X.isBatchedMesh&&Te.batching===!1||!X.isBatchedMesh&&Te.batching===!0||X.isBatchedMesh&&Te.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Te.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Te.instancing===!1||!X.isInstancedMesh&&Te.instancing===!0||X.isSkinnedMesh&&Te.skinning===!1||!X.isSkinnedMesh&&Te.skinning===!0||X.isInstancedMesh&&Te.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Te.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Te.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Te.instancingMorph===!1&&X.morphTexture!==null||Te.envMap!==Ce||q.fog===!0&&Te.fog!==me||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ae.numPlanes||Te.numIntersection!==ae.numIntersection)||Te.vertexAlphas!==ke||Te.vertexTangents!==Ge||Te.morphTargets!==Re||Te.morphNormals!==at||Te.morphColors!==wt||Te.toneMapping!==vt||Te.morphTargetsCount!==zt)&&(je=!0):(je=!0,Te.__version=q.version);let Pn=Te.currentProgram;je===!0&&(Pn=ta(q,z,X));let qn=!1,mr=!1,Zr=!1,ut=Pn.getUniforms(),Ot=Te.uniforms;if(be.useProgram(Pn.program)&&(qn=!0,mr=!0,Zr=!0),q.id!==A&&(A=q.id,mr=!0),qn||R!==S){be.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ut.setValue(B,"projectionMatrix",S.projectionMatrix),ut.setValue(B,"viewMatrix",S.matrixWorldInverse);let Oi=ut.map.cameraPosition;Oi!==void 0&&Oi.setValue(B,Fe.setFromMatrixPosition(S.matrixWorld)),nt.logarithmicDepthBuffer&&ut.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ut.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),R!==S&&(R=S,mr=!0,Zr=!0)}if(Te.needsLights&&(ln.state.directionalShadowMap.length>0&&ut.setValue(B,"directionalShadowMap",ln.state.directionalShadowMap,k),ln.state.spotShadowMap.length>0&&ut.setValue(B,"spotShadowMap",ln.state.spotShadowMap,k),ln.state.pointShadowMap.length>0&&ut.setValue(B,"pointShadowMap",ln.state.pointShadowMap,k)),X.isSkinnedMesh){ut.setOptional(B,X,"bindMatrix"),ut.setOptional(B,X,"bindMatrixInverse");let Lt=X.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ut.setValue(B,"boneTexture",Lt.boneTexture,k))}X.isBatchedMesh&&(ut.setOptional(B,X,"batchingTexture"),ut.setValue(B,"batchingTexture",X._matricesTexture,k),ut.setOptional(B,X,"batchingIdTexture"),ut.setValue(B,"batchingIdTexture",X._indirectTexture,k),ut.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&ut.setValue(B,"batchingColorTexture",X._colorsTexture,k));let Fi=J.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&xe.update(X,J,Pn),(mr||Te.receiveShadow!==X.receiveShadow)&&(Te.receiveShadow=X.receiveShadow,ut.setValue(B,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(Ot.envMapIntensity.value=z.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=J1()),mr&&(ut.setValue(B,"toneMappingExposure",b.toneMappingExposure),Te.needsLights&&p0(Ot,Zr),me&&q.fog===!0&&Le.refreshFogUniforms(Ot,me),Le.refreshMaterialUniforms(Ot,q,he,Q,I.state.transmissionRenderTarget[S.id]),Bs.upload(B,df(Te),Ot,k)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Bs.upload(B,df(Te),Ot,k),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ut.setValue(B,"center",X.center),ut.setValue(B,"modelViewMatrix",X.modelViewMatrix),ut.setValue(B,"normalMatrix",X.normalMatrix),ut.setValue(B,"modelMatrix",X.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Lt=q.uniformsGroups;for(let Oi=0,Kr=Lt.length;Oi<Kr;Oi++){let mf=Lt[Oi];ye.update(mf,Pn),ye.bind(mf,Pn)}}return Pn}function p0(S,z){S.ambientLightColor.needsUpdate=z,S.lightProbe.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function m0(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(S,z,J){let q=_.get(S);q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),_.get(S.texture).__webglTexture=z,_.get(S.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,z){let J=_.get(S);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0};let g0=B.createFramebuffer();this.setRenderTarget=function(S,z=0,J=0){E=S,P=z,U=J;let q=null,X=!1,me=!1;if(S){let ge=_.get(S);if(ge.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(B.FRAMEBUFFER,ge.__webglFramebuffer),D.copy(S.viewport),N.copy(S.scissor),Z=S.scissorTest,be.viewport(D),be.scissor(N),be.setScissorTest(Z),A=-1;return}else if(ge.__webglFramebuffer===void 0)k.setupRenderTarget(S);else if(ge.__hasExternalTextures)k.rebindTextures(S,_.get(S.texture).__webglTexture,_.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ke=S.depthTexture;if(ge.__boundDepthTexture!==ke){if(ke!==null&&_.has(ke)&&(S.width!==ke.image.width||S.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(S)}}let Ae=S.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(me=!0);let Ce=_.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ce[z])?q=Ce[z][J]:q=Ce[z],X=!0):S.samples>0&&k.useMultisampledRTT(S)===!1?q=_.get(S).__webglMultisampledFramebuffer:Array.isArray(Ce)?q=Ce[J]:q=Ce,D.copy(S.viewport),N.copy(S.scissor),Z=S.scissorTest}else D.copy(H).multiplyScalar(he).floor(),N.copy(te).multiplyScalar(he).floor(),Z=ne;if(J!==0&&(q=g0),be.bindFramebuffer(B.FRAMEBUFFER,q)&&be.drawBuffers(S,q),be.viewport(D),be.scissor(N),be.setScissorTest(Z),X){let ge=_.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,ge.__webglTexture,J)}else if(me){let ge=z;for(let Ae=0;Ae<S.textures.length;Ae++){let Ce=_.get(S.textures[Ae]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ae,Ce.__webglTexture,J,ge)}}else if(S!==null&&J!==0){let ge=_.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ge.__webglTexture,J)}A=-1},this.readRenderTargetPixels=function(S,z,J,q,X,me,_e,ge=0){if(!(S&&S.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=_.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_e!==void 0&&(Ae=Ae[_e]),Ae){be.bindFramebuffer(B.FRAMEBUFFER,Ae);try{let Ce=S.textures[ge],ke=Ce.format,Ge=Ce.type;if(S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ge),!nt.textureFormatReadable(ke)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Ge)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-q&&J>=0&&J<=S.height-X&&B.readPixels(z,J,q,X,ue.convert(ke),ue.convert(Ge),me)}finally{let Ce=E!==null?_.get(E).__webglFramebuffer:null;be.bindFramebuffer(B.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(S,z,J,q,X,me,_e,ge=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=_.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_e!==void 0&&(Ae=Ae[_e]),Ae)if(z>=0&&z<=S.width-q&&J>=0&&J<=S.height-X){be.bindFramebuffer(B.FRAMEBUFFER,Ae);let Ce=S.textures[ge],ke=Ce.format,Ge=Ce.type;if(S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ge),!nt.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Re),B.bufferData(B.PIXEL_PACK_BUFFER,me.byteLength,B.STREAM_READ),B.readPixels(z,J,q,X,ue.convert(ke),ue.convert(Ge),0);let at=E!==null?_.get(E).__webglFramebuffer:null;be.bindFramebuffer(B.FRAMEBUFFER,at);let wt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await pm(B,wt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Re),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,me),B.deleteBuffer(Re),B.deleteSync(wt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,z=null,J=0){let q=Math.pow(2,-J),X=Math.floor(S.image.width*q),me=Math.floor(S.image.height*q),_e=z!==null?z.x:0,ge=z!==null?z.y:0;k.setTexture2D(S,0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,_e,ge,X,me),be.unbindTexture()};let x0=B.createFramebuffer(),_0=B.createFramebuffer();this.copyTextureToTexture=function(S,z,J=null,q=null,X=0,me=0){let _e,ge,Ae,Ce,ke,Ge,Re,at,wt,vt=S.isCompressedTexture?S.mipmaps[me]:S.image;if(J!==null)_e=J.max.x-J.min.x,ge=J.max.y-J.min.y,Ae=J.isBox3?J.max.z-J.min.z:1,Ce=J.min.x,ke=J.min.y,Ge=J.isBox3?J.min.z:0;else{let Ot=Math.pow(2,-X);_e=Math.floor(vt.width*Ot),ge=Math.floor(vt.height*Ot),S.isDataArrayTexture?Ae=vt.depth:S.isData3DTexture?Ae=Math.floor(vt.depth*Ot):Ae=1,Ce=0,ke=0,Ge=0}q!==null?(Re=q.x,at=q.y,wt=q.z):(Re=0,at=0,wt=0);let ct=ue.convert(z.format),zt=ue.convert(z.type),Te;z.isData3DTexture?(k.setTexture3D(z,0),Te=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(k.setTexture2DArray(z,0),Te=B.TEXTURE_2D_ARRAY):(k.setTexture2D(z,0),Te=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let ln=B.getParameter(B.UNPACK_ROW_LENGTH),je=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Pn=B.getParameter(B.UNPACK_SKIP_PIXELS),qn=B.getParameter(B.UNPACK_SKIP_ROWS),mr=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,vt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,vt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ce),B.pixelStorei(B.UNPACK_SKIP_ROWS,ke),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ge);let Zr=S.isDataArrayTexture||S.isData3DTexture,ut=z.isDataArrayTexture||z.isData3DTexture;if(S.isDepthTexture){let Ot=_.get(S),Fi=_.get(z),Lt=_.get(Ot.__renderTarget),Oi=_.get(Fi.__renderTarget);be.bindFramebuffer(B.READ_FRAMEBUFFER,Lt.__webglFramebuffer),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,Oi.__webglFramebuffer);for(let Kr=0;Kr<Ae;Kr++)Zr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,_.get(S).__webglTexture,X,Ge+Kr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,_.get(z).__webglTexture,me,wt+Kr)),B.blitFramebuffer(Ce,ke,_e,ge,Re,at,_e,ge,B.DEPTH_BUFFER_BIT,B.NEAREST);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||_.has(S)){let Ot=_.get(S),Fi=_.get(z);be.bindFramebuffer(B.READ_FRAMEBUFFER,x0),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,_0);for(let Lt=0;Lt<Ae;Lt++)Zr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.__webglTexture,X,Ge+Lt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ot.__webglTexture,X),ut?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fi.__webglTexture,me,wt+Lt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Fi.__webglTexture,me),X!==0?B.blitFramebuffer(Ce,ke,_e,ge,Re,at,_e,ge,B.COLOR_BUFFER_BIT,B.NEAREST):ut?B.copyTexSubImage3D(Te,me,Re,at,wt+Lt,Ce,ke,_e,ge):B.copyTexSubImage2D(Te,me,Re,at,Ce,ke,_e,ge);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ut?S.isDataTexture||S.isData3DTexture?B.texSubImage3D(Te,me,Re,at,wt,_e,ge,Ae,ct,zt,vt.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(Te,me,Re,at,wt,_e,ge,Ae,ct,vt.data):B.texSubImage3D(Te,me,Re,at,wt,_e,ge,Ae,ct,zt,vt):S.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,me,Re,at,_e,ge,ct,zt,vt.data):S.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,me,Re,at,vt.width,vt.height,ct,vt.data):B.texSubImage2D(B.TEXTURE_2D,me,Re,at,_e,ge,ct,zt,vt);B.pixelStorei(B.UNPACK_ROW_LENGTH,ln),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,je),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Pn),B.pixelStorei(B.UNPACK_SKIP_ROWS,qn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,mr),me===0&&z.generateMipmaps&&B.generateMipmap(Te),be.unbindTexture()},this.initRenderTarget=function(S){_.get(S).__webglFramebuffer===void 0&&k.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?k.setTextureCube(S,0):S.isData3DTexture?k.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?k.setTexture2DArray(S,0):k.setTexture2D(S,0),be.unbindTexture()},this.resetState=function(){P=0,U=0,E=null,be.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};function Os(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new St,l=0;for(let u=0;u<n.length;++u){let d=n[u],h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,d=[];for(let h=0;h<n.length;++h){let f=n[h].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+u);u+=n[h].attributes.position.count}c.setIndex(d)}for(let u in s){let d=Ym(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][h]);let m=Ym(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function Ym(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new Qt(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let h=0,f=u.count;h<f;h++)for(let m=0;m<t;m++){let x=u.getComponent(h,m);a.setComponent(h+d,m,x)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var Zm=`<svg width="660" height="300" viewBox="0 0 660 300" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M116.214 5.31161C114.559 18.2955 113.099 33.3943 111.834 50.6078C110.569 67.8214 109.595 85.8218 108.914 104.609C108.33 123.298 108.038 141.446 108.038 159.053C108.038 171.447 108.281 184.382 108.768 197.857C109.352 211.235 110.082 223.776 110.958 235.481C111.834 247.186 112.807 256.58 113.878 263.662C110.763 264.843 106.383 266.367 100.738 268.236C95.1902 270.105 90.7129 271.728 87.3063 273.105C86.2357 272.515 85.311 271.876 84.5324 271.187C83.7537 270.499 82.8777 269.613 81.9044 268.531C83.6564 257.22 85.165 243.99 86.4303 228.842C87.793 213.694 88.815 197.611 89.4963 180.595C90.2749 163.578 90.6643 146.561 90.6643 129.544C90.6643 116.068 90.3723 102.101 89.7883 87.6415C89.3016 73.1822 88.5716 59.2638 87.5983 45.8864C86.625 32.4106 85.5057 20.4595 84.2404 10.033C88.9123 7.96741 93.8762 6.04933 99.1321 4.2788C104.388 2.50826 108.719 1.08199 112.126 0C112.807 0.590179 113.586 1.47545 114.462 2.6558C115.435 3.83616 116.019 4.72143 116.214 5.31161ZM172.715 62.5589C175.343 68.1656 177.338 74.9527 178.701 82.9201C180.161 90.8875 180.891 98.3631 180.891 105.347C180.891 116.265 179.236 127.724 175.927 139.725C172.617 151.627 167.556 162.742 160.743 173.07C154.027 183.398 145.462 191.808 135.047 198.3C124.633 204.694 112.369 207.89 98.2561 207.89C83.2671 207.89 70.8086 205.874 60.8808 201.841C50.953 197.808 43.0692 192.398 37.2293 185.611C31.4867 178.824 27.3988 171.25 24.9655 162.889C22.6296 154.528 21.4616 145.971 21.4616 137.217C21.4616 130.528 21.8022 123.397 22.4836 115.823C23.1649 108.249 23.5055 100.921 23.5055 93.8384C23.5055 89.2153 22.0456 85.4775 19.1256 82.625C16.2057 79.6741 9.83048 77.8544 0 77.1659V69.7886C8.85716 68.805 16.887 67.4771 24.0895 65.8049C31.2921 64.1327 37.0833 62.2147 41.4632 60.0507C43.7992 61.0343 45.7945 62.9524 47.4491 65.8049C49.2011 68.6574 50.077 74.2641 50.077 82.625C50.077 90.1006 49.6877 98.1664 48.9091 106.822C48.2277 115.478 47.8871 123.397 47.8871 130.577C47.8871 141.79 49.5417 151.922 52.851 160.971C56.1603 169.922 61.8541 177.054 69.9327 182.365C78.1085 187.578 89.4963 190.185 104.096 190.185C114.997 190.185 124.292 187.037 131.981 180.742C139.768 174.447 145.705 166.086 149.793 155.66C153.978 145.233 156.071 133.971 156.071 121.872C156.071 113.413 154.66 104.757 151.837 95.904C149.014 86.953 144.878 80.2643 139.427 75.838C142.931 73.3789 147.311 70.5755 152.567 67.4279C157.92 64.2803 162.398 61.7228 165.999 59.7556C167.264 60.3458 168.335 60.8376 169.211 61.231C170.184 61.6245 171.352 62.0671 172.715 62.5589Z" fill="#3B82F6"/>
<path d="M582.857 220.227L529.336 78.8105H557.143L596.312 189.103L632.193 78.8105H660L581.362 300H553.555L582.857 220.227Z" fill="#3B82F6"/>
<path d="M474.812 229.896C457.67 229.896 442.819 225.867 430.261 217.809L433.55 191.218C446.308 201.291 459.464 206.327 473.018 206.327C480.194 206.327 485.776 204.816 489.763 201.794C493.949 198.773 496.042 194.341 496.042 188.499C496.042 184.067 495.045 180.441 493.052 177.621C491.258 174.8 488.168 172.081 483.783 169.462C479.397 166.843 472.62 163.418 463.45 159.188C452.686 154.152 444.813 148.411 439.829 141.964C434.846 135.518 432.354 127.158 432.354 116.884C432.354 104.797 436.54 94.9263 444.912 87.2713C453.284 79.6163 464.547 75.7888 478.699 75.7888C493.052 75.7888 505.61 79.0119 516.374 85.4582L513.085 109.934C507.703 106.308 502.62 103.689 497.836 102.078C493.052 100.265 487.371 99.3581 480.792 99.3581C473.816 99.3581 468.334 100.869 464.347 103.891C460.361 106.912 458.367 111.143 458.367 116.582C458.367 122.021 460.062 126.151 463.45 128.971C467.038 131.791 473.915 135.518 484.082 140.151C498.234 146.598 508.201 153.145 513.982 159.792C519.762 166.239 522.653 174.8 522.653 185.477C522.653 199.377 518.367 210.255 509.796 218.112C501.224 225.968 489.563 229.896 474.812 229.896Z" fill="#3B82F6"/>
<path d="M293.019 15.3545H346.839C368.766 15.3545 385.809 21.1965 397.969 32.8805C410.328 44.5644 416.507 61.5867 416.507 83.9474C416.507 106.308 410.328 123.431 397.969 135.317C385.809 147.001 368.766 152.843 346.839 152.843H320.527V226.875H293.019V15.3545ZM344.447 127.46C373.55 127.46 388.102 112.956 388.102 83.9474C388.102 54.939 373.55 40.4347 344.447 40.4347H320.527V127.46H344.447Z" fill="#3B82F6"/>
</svg>
`;function Km(){let n=[],e=[],t=[],i=[[],[],[]],r=new Be;function s(u,d){let h=n.length/3;return n.push(...u),r.set(d),e.push(r.r,r.g,r.b),d===ai&&i[0].push(h),d===Wr&&i[1].push(h),d===tf&&i[2].push(h),h}function o(u,d,h=!1){let f,m;for(let[x,g,p=d]of u){let y=s(x,p),M=s(g,p);f!==void 0&&(h?t.push(f,m,y,m,M,y):t.push(f,y,m,m,y,M)),f=y,m=M}}function a(u,d,h,f){let m=s(d,h),x=u.map(g=>s(g,h));x.forEach((g,p)=>{let y=x[(p+1)%x.length];f?t.push(m,y,g):t.push(m,g,y)})}function c(u,d,h){let f=new St;f.setAttribute("position",new Je(n,3)),f.setAttribute("color",new Je(e,3)),f.setIndex(t),f.computeVertexNormals();let m=new At(f,h);return m.name=d,u.add(m),m}function l(u){let d=u.geometry.getAttribute("color"),h="azure";return f=>{if(f===h)return;h=f;let m=Jm.get(f)??Jm.get("azure");i.forEach((x,g)=>{r.setHex(m[g]);for(let p of x)d.setXYZ(p,r.r,r.g,r.b)}),d.needsUpdate=!0}}return{strip:o,cap:a,finish:c,paintHull:l}}function Hr([n,e,t,i,r,s=0],[o,a],c){return[c*(e+o*i),t+a*r+s*o,n]}function Gr(n,e,t,i=1,r=1582916){let s=i<0;if(t.forEach((o,a)=>{let c=t[(a+1)%t.length];n.strip(e.map(l=>[Hr(l,o,i),Hr(l,c,i)]),o[2],s)}),r)for(let o of[e[0],e.at(-1)])n.cap(t.map(a=>Hr(o,a,i)),Hr(o,[0,0],i),r,o===e[0]===s)}var Pi=14739701,zs=12242928,ks=9546188,ai=1199346,Wr=862359,tf=16736533,Li=4544888,rn=1911366,Wn=528164,Pl=2026239,j1=14811135,Jm=new Map([["azure",[ai,Wr,tf]],["solar",[16405260,8724760,16768854]],["mint",[44686,22625,9437146]],["nova",[8665087,4263831,16744365]]]);function Q1(n,e){Gr(n,[[-2.2,0,-.085,.075,.052],[-2.02,0,-.075,.225,.092],[-1.43,0,-.055,.367,.159],[-.82,0,-.034,.524,.215],[-.18,0,-.025,.626,.256],[.5,0,-.044,.607,.264],[.82,0,-.068,.536,.252],[1.56,0,-.22,.387,.161]],[[-.57,1,ai],[.57,1,Pi],[.82,.79,zs],[1,.25,ks],[1,.07,Wn],[.95,-.08,Wr],[.82,-.6,rn],[.53,-1,Li],[-.53,-1,rn],[-.82,-.6,Wr],[-.95,-.08,Wn],[-1,.07,ks],[-1,.25,zs],[-.82,.79,Pi]],1,Li),Gr(n,[[1.548,0,-.215,.359,.114],[1.592,0,-.215,.332,.093]],[[-.83,1,rn],[.83,1,Li],[1,.075,rn],[.68,-1,ks],[-.68,-1,rn],[-1,.075,Li]],1,Wn);for(let t of[-1,1])e.strip([[[t*.022,-.173,1.594],[t*.022,-.221,1.594]],[[t*.284,-.183,1.594],[t*.233,-.231,1.594]]],Pl,t>0)}function eb(){let n=new DOMParser().parseFromString(Zm,"image/svg+xml"),e=new Path2D(n.querySelector("path").getAttribute("d")),t=document.createElement("canvas");t.width=579,t.height=285*3;let i=t.getContext("2d");i.scale(3,3),i.translate(6,6),i.fillStyle="white",i.fill(e,"nonzero");let r=new Ro(t),s=new Rn({alphaMap:r,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),o=.243/.74,a=.658,c=a*Math.hypot(1,o),l=a*.77*t.width/t.height,u=new At(new zn(l,c),s);return u.name="Psy deck mark",u.rotation.x=-Math.atan2(1,o),u.position.set(0,.184-o*.37+.002,1.19),u}function tb(n,e){let t=new St,i=[],r=[],s=[[-1.61,.038,.075,.026],[-1.34,.197,.113,.128],[-.95,.308,.151,.246],[-.58,.359,.2,.311],[-.28,.372,.215,.343],[-.03,.366,.22,.344],[.26,.332,.22,.284],[.55,.262,.214,.168],[.737,.151,.203,.067],[.819,.057,.19,.017]],o=20;s.forEach(([c,l,u,d],h)=>{for(let f=0;f<=o;f++){let m=Math.PI*(f/o-.5),x=i.length/3;if(i.push(l*Math.sin(m),u+d*Math.cos(m),c),f&&h){let g=x-o-1;r.push(g-1,x-1,g,g,x-1,x)}}}),t.setAttribute("position",new Je(i,3)),t.setIndex(r),t.computeVertexNormals();let a=new At(t,new yt({vertexShader:`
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
      }`}));a.name="Polarized canopy",n.add(a),Gr(e,s.map(([c,l,u])=>[c,0,u-.032,l+.056,.044]),[[-.89,1,Wn],[.89,1,Pi],[1,.27,zs],[.96,-1,rn],[-.96,-1,zs],[-1,.27,Pi]])}function nb(n,e,t){Gr(n,[[-1.47,.33,-.046,.043,.039],[-.5,.596,-.076,.31,.102],[.46,.713,-.135,.46,.145],[1.205,.734,-.194,.39,.116]],[[-.93,1,Li],[.93,1,ai],[1,.41,rn],[.84,-1,Wn],[-.84,-1,rn],[-1,.41,Wn]],t);let i=[[-1.34,.491,-.046,.06,.044],[-.91,.663,-.036,.164,.092],[-.23,.83,-.035,.298,.195],[.38,.927,-.05,.393,.292],[.77,.97,-.06,.446,.342],[1.34,.995,-.067,.456,.346],[1.724,1,-.08,.403,.298],[1.79,1,-.08,.38,.269]];Gr(n,i,[[-.59,1,Pi],[-.21,1.064,ai],[.212,1.064,Pi],[.29,1.05,ai],[.37,1.038,Pi],[.59,1,Pi],[.88,.76,zs],[1,.34,ks],[1,.056,Wn],[.983,-.078,ai],[.842,-.725,Wr],[.599,-1,rn],[-.599,-1,Li],[-.842,-.725,rn],[-.983,-.078,Wn],[-1,.056,ks],[-1,.34,Li],[-.88,.76,zs]],t);let r=(c,l)=>{let u=(l-.77)/.57,d=i[4].map((f,m)=>Zo.lerp(f,i[5][m],u)),h=Hr(d,[c,1-(c-.59)*.24/.29],t);return h[1]+=.005,h};for(let c=0;c<4;c++){let l=.801+.133*c;n.strip([[r(.61,l),r(.854,l+.042)],[r(.61,l+.073),r(.854,l+.115)]],rn,t<0)}let s=[[-.64,.802,-.045,.058,.054,.018],[.047,1.065,-.046,.135,.085,.018],[.75,1.29,-.035,.201,.114,.034],[1.26,1.432,.04,.197,.132,.11],[1.8,1.559,.117,.18,.115,.158],[2.124,1.723,.386,.076,.062,.076],[2.2,1.767,.495,.032,.033,.027]];Gr(n,s,[[-1,.3,rn],[-.51,.84,ai],[-.14,1,Pi],[.65,1,ai],[1,.26,Wr],[.87,-.61,Li],[.55,-1,rn],[-.55,-1,Wn],[-1,-.38,Wn]],t,ai),n.strip([.34,.66].map(c=>{let l=s[4].map((u,d)=>Zo.lerp(u,s[5][d],c));return l[2]+=.005,[Hr(l,[-.14,1],t),Hr(l,[.65,1],t)]}),tf,t<0);let o=[[-.643,1],[.643,1],[1,.507],[1,-.436],[.603,-1],[-.603,-1],[-1,-.436],[-1,.507]];function a(c,l,u,d,h,f){Gr(c,[[l,1,-.08,.381*u,.27*u],[d,1,-.08,.381*h,.27*h]],o.map(m=>[...m,f]),t,null)}a(n,1.79,1,1.878,.974,rn),a(n,1.878,.974,1.915,.967,ks),a(n,1.915,.967,2.023,.892,Li),a(n,2.023,.892,2.05,.832,rn),a(n,2.05,.832,2.05,.711,Wn),a(e,2.05,.711,2.05,.598,Pl),a(n,2.05,.598,2.013,.542,Wr),a(e,2.013,.542,2.013,.456,44287),e.cap(o.map(([c,l])=>[t*(1+c*.174),-.08+l*.123,2.013]),[t,-.08,2.013],j1,t>0)}function ib(n){let e=[],t=[],i=[];function r(a,c,l,u,d,h,f,m){let x=e.length/3,g=new Be(h);for(let p=-4;p<=4;p++){let y=p/4;if(e.push(a+y*u,-.08+l*d,c),t.push(g.r,g.g,g.b,f*(1-y*y)**3),m&&p>-4){let M=x+p+4;i.push(M-10,M-1,M,M-10,M,M-9)}}}for(let a of[-1,1]){for(let c=-4;c<=4;c++){let l=c/4;r(a,0,l,.675,.466,56319,.49*(1-l*l)**3,c>-4)}r(a,0,0,.245,0,Pl,0,!1),r(a,.1,0,.269,0,7536639,.94,!0),r(a,.196,0,.31,0,Pl,.907,!0),r(a,.535,0,.223,0,112639,.436,!0),r(a,1,0,.132,0,2461183,0,!0)}let s=new St;s.setAttribute("position",new Je(e,3)),s.setAttribute("color",new Je(t,4)),s.setIndex(i);let o=new At(s,new Rn({transparent:!0,vertexColors:!0,depthWrite:!1,blending:Ur,toneMapped:!1,side:nn}));return o.material.forceSinglePass=!0,o.name="Ion exhaust",o.position.z=2.058,n.add(o),(a,c,l=0)=>{let u=Zo.clamp(c,0,1),d=Math.sin(a*29)*.053+Math.sin(a*47)*.026;o.scale.z=(.138+u*1.37+l*1.6)*(1+d),o.material.opacity=Math.min(1,.637+u*.34+d+l*.21),o.material.color.setRGB(1+l*24,1+l*.5,1)}}function $m(){let n=new gn;n.name="Sky Relay";let e=Km(),t=Km();Q1(e,t),tb(n,e),n.add(eb());for(let r of[-1,1])nb(e,t,r);let i=e.finish(n,"Ceramic fairings",new Do({vertexColors:!0,specular:2373205,shininess:38}));return t.finish(n,"Running lights",new Rn({vertexColors:!0,toneMapped:!1})),n.userData.update=ib(n),n.userData.setSkin=e.paintHull(i),n.userData.update(0,0),n}var Ll=5.25,Dl=3.6,Nl=36,rb=n=>new Be(n),nf=n=>new Rn({color:n}),rf=n=>new Lo({color:n,metalness:.15,roughness:.43}),sn=(n,e,t,i=0,r=0,s=0)=>{let o=new At(n,e);return o.position.set(i,r,s),t.add(o),o};function Qm(){let n=1822321;return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}var e0=`
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
float fbm(vec2 p){return noise(p)*.56+noise(2.07*p)*.27+noise(4.1*p)*.12+noise(8.6*p)*.05;}
`;function sb(n){let e=new yt({depthWrite:!1,depthTest:!1,uniforms:{time:{value:0},aspect:{value:1},horizon:{value:.58},menu:{value:1},rush:{value:0}},vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 coord;uniform float time,aspect,horizon,menu,rush;
   ${e0}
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
   }`}),t=sn(new zn(2,2),e,n);return t.frustumCulled=!1,t.renderOrder=-100,e.uniforms}function ob(n){let e=new yt({uniforms:{travel:{value:0},time:{value:0},rush:{value:0}},vertexShader:"varying vec3 world; void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}",fragmentShader:`varying vec3 world;uniform float travel,time,rush;
   ${e0}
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
   }`}),t=sn(new zn(1100,700),e,n,0,0,-280);return t.rotation.x=-Math.PI/2,e.uniforms}function ab(n){let e=Qm(),t=[];function i(f,m,x,g){let p=rb(g).multiplyScalar(.87+e()*.18);t.push(...f,...m,...x,p.r,p.g,p.b)}for(let f of[-1,1])for(let m=0;m<37;m++){let x=-e()*350,g=m>=19,p=g?15+e()*22:3+e()*7,y=f*(p+(g?34+e()*60:12+e()*23)),M=g?11+e()*29:2+e()*11,w=[],I=(e()-.5)*.6,T=8,L=Array.from({length:T},()=>.8+e()*.36);for(let[v,b]of[[1.22,-.1],[1,.08],[.72,.61],[.66,.72],[.21,1]])w.push(L.map((G,P)=>{let U=2*Math.PI*P/T;return[y+p*(Math.cos(U)*v*G+b*I),b*M*(.89+e()*.22),x+p*Math.sin(U)*G*v]}));for(let v=0;v<T;v++){let b=(v+1)%T;for(let G=0;G<4;G++){let P=w[G],U=w[G+1],E=g?["#729dd6","#6184bc","#a4d5ec","#d3efff"][G]:["#faebca",v<3?"#396590":"#35527a","#24b4a6",v%2?"#85d89a":"#73caa0"][G];i(P[v],U[v],U[b],E),i(P[v],U[b],P[b],E)}i(w[4][v],[y+I*p,M*1.1,x],w[4][b],g?"#e3f6ff":"#99efa2")}}let r=[],s=[];for(let f=0;f<t.length;f+=12){r.push(...t.slice(f,f+9));for(let m=0;m<3;m++)s.push(...t.slice(f+9,f+12))}let o=new St;o.setAttribute("position",new Je(r,3)),o.setAttribute("color",new Je(s,3)),o.computeVertexNormals();let a=new No({side:nn,vertexColors:!0,flatShading:!0}),c=[];for(let f of[-350,0,350]){let m=new gn;m.userData.offset=f,m.add(new At(o,a)),n.add(m),c.push(m)}let l=[],u=[],d=[],h=[];for(let f of[-1,1])for(let m=0;m<44;m++){let x=f*8.55,g=-m*350/44,p=m%4===0;l.push(new Nr(.28,.48,.66,8).translate(x,.22,g)),u.push(new Nr(.15,.29,p?4:.85,8).translate(x,p?2.44:.9,g)),h.push(new Nr(.16,.18,.26,8).translate(x,p?4.47:1.35,g)),p&&(d.push(new ti(.08,2.95,.74).translate(x,2.78,g+.35)),u.push(new ti(.1,.28,.75).translate(x,3.5,g+.35)))}for(let[f,m]of[[l,2112105],[u,15989759],[d,1532154],[h,16740389]]){let x=Os(f),g=rf(m);for(let p of c)p.add(new At(x,g))}return{groups:c,land:a}}function cb(n){let e=new gn;n.add(e);let t=rf(2639233),i=rf(15399167),r=nf(7995383),s=nf(16777215),o=nf(16748852);sn(new ni(2.73,.206,8,64),t,e),sn(new ni(2.48,.083,8,64),r,e,0,0,.035),sn(new ni(2.377,.024,6,64),s,e);let a=[],c=[],l=[];for(let d=0;d<8;d++){let h=d*Math.PI/4;a.push(new ni(2.73,.232,8,12,.605).rotateZ(h+.09)),c.push(new ni(2.73,.234,8,4,.051).rotateZ(h+.015)),l.push(new ni(2.73,.238,8,4,.057).rotateZ(h+.61))}sn(Os(a),i,e),sn(Os(l),o,e),sn(Os(c),r,e);let u=sn(new Po(2.4,3.31,64),new yt({uniforms:{tint:{value:new Be(.06,.88,1)}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec3 p;uniform vec3 tint;void main(){gl_FragColor=vec4(tint,.33*exp(-4.5*abs(length(p.xy)-2.5)));}",transparent:!0,blending:Ur,depthWrite:!1}),e);return e.userData={glow:s,energy:r,wash:u,white:i},e}function lb(n,e){let t=new gn,i=new yt({transparent:!0,depthWrite:!1,vertexShader:`varying float rim,scan;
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
   }`});for(let o of["Ceramic fairings","Polarized canopy"])sn(e.getObjectByName(o).geometry,i,t);let r=new Rn({color:16763642,transparent:!0,opacity:.88,depthWrite:!1});sn(e.getObjectByName("Running lights").geometry,r,t);let s=[];for(let o of[-1,1])for(let a of[.89,1.1])s.push(new ti(.38,.074,.05).rotateZ(o*.46).translate(o*.16,a,0));return sn(Os(s),r,t),t.scale.setScalar(.8),n.add(t),t}function jm(n){let e=[],t=[],i=[],r=Qm();for(let o=0;o<n;o++){let a=(o+r())*2*Math.PI/n,c=r(),l=r();for(let d=0;d<4;d++)e.push(a,c,l);t.push(-1,0,1,0,-1,1,1,1);let u=4*o;i.push(u,u+1,u+2,u+1,u+3,u+2)}let s=new St;return s.setAttribute("position",new Je(e,3)),s.setAttribute("uv",new Je(t,2)),s.setIndex(i),s}function ub(n){let e={transparent:!0,side:nn,depthWrite:!1,fragmentShader:"varying vec4 ink;void main(){gl_FragColor=ink;}"},t=sn(jm(48),new yt({...e,uniforms:{burst:{value:0},boost:{value:0}},vertexShader:`uniform float burst,boost;varying vec4 ink;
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
   }`}),n),i=sn(jm(70),new yt({...e,depthTest:!1,uniforms:{time:{value:0},boost:{value:0},combo:{value:0},horizon:{value:.56}},vertexShader:`uniform float time,boost,combo,horizon;varying vec4 ink;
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
   }`}),n);for(let r of[i,t])r.frustumCulled=!1,r.material.forceSinglePass=!0;return i.renderOrder=5,{wind:i,sparks:t}}function t0(n){let e=new Cl({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"});e.outputColorSpace=jt;let t=new Eo,i=new Yt(54,1,.14,520);t.fog=new wo(12115962,.014),t.add(new Fo(14938111,9285374,1.95));let r=new Is(16775138,2.35);r.position.set(8,15,-4),t.add(r);let s=new Is(14939647,1.05);s.position.set(-6,3,8),t.add(s);let o=sb(t),a=ob(t),c=ab(t),l=$m();t.add(l);let u=lb(t,l),{wind:d,sparks:h}=ub(t),f=Array.from({length:Math.ceil(150/Nl)+1},()=>cb(t)),m=sn(new zn(5,8),new yt({vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.015,.12,.32,.42*max(0.,1.-length(p)*2.4));}",transparent:!0,depthWrite:!1}),t);m.rotation.x=-Math.PI/2;let x=0,g=0,p=1,y=0;return function({dt:w,travel:I,position:T,turn:L,course:v,active:b,hit:G,gateIndex:P,firstGate:U=0,speed:E=0,reduced:A=!1,route:R=null,ghostLane:D=null,boost:N=0,combo:Z=0,skin:F="azure",burst:V=0}){let K=n.clientWidth,Q=n.clientHeight;if(K!==x||Q!==g){if(x=K,g=Q,!x||!g)return;e.setPixelRatio(Math.min(devicePixelRatio||1,1.65,1920/x)),e.setSize(x,g,!1)}let he=x/g,Y=he<1.04,ie=!!R,H=b&&!A?on(N,0,1):0;A||(y+=w),p+=(+!b-p)*(A?1:1-Math.exp(-w*5));let te=b?I*Nl:0,ne=(T-1)*Ll,de=9.1+Math.max(0,1.6-he)*5.35-p*(Y?1.85:.36);i.aspect=he,i.fov=52+on((1.38-he)*30,0,24)+E*3+H*4;let fe=.092+(1-p)*.035;i.position.set(ne*.58,6.92+Math.max(0,1.45-he)*3,de),i.rotation.set(-fe,0,0),i.setViewOffset(x,g,Y?0:-x*.175*p,Y?-g*.115*p:0,x,g),i.updateProjectionMatrix();let ve=.5+.5*Math.tan(fe)/Math.tan(i.fov*Math.PI/360)+(Y?-.115*p:0);o.aspect.value=he,o.time.value=y,o.horizon.value=ve,o.menu.value=p,a.time.value=y,a.travel.value=te,o.rush.value=a.rush.value=Number(ie),t.fog.color.setHex(ie?15703483:12115962),c.land.color.setHex(ie?13211380:16777215);for(let Pe of c.groups)Pe.position.z=Pe.userData.offset+te%350;let We=A?0:Math.sin(y*2.3)*.075;if(l.position.set(ne,Dl+We,0),l.rotation.set(.025+We*.075,-L*.095,-L*.36),l.userData.setSkin(F),l.userData.update(A?0:y,E,H),m.position.set(ne,.028,.5),u.visible=ie&&b&&Number.isFinite(D),u.visible&&u.position.set((D-1)*Ll,Dl+.11,-6),d.visible=b&&!A&&E>0&&(ie||H>0),d.visible){let Pe=d.material.uniforms;Pe.time.value=y,Pe.boost.value=H,Pe.combo.value=on(Z/8,0,1),Pe.horizon.value=ve}if(h.visible=b&&!A&&V>0&&P>U,h.visible){let Pe=ie?R[P-1]:Vt(v,P-1);h.position.set((Pe-1)*Ll,Dl,0),h.material.uniforms.burst.value=on(V,0,1),h.material.uniforms.boost.value=H}let Fe=b?Math.max(U,P-1):0,et=Math.round((I-P)*100),rt=ie&&b&&ki(et);for(let Pe=0;Pe<f.length;Pe++){let tt=Fe+Pe,B=f[Pe],gt=b?(tt+1-I)*Nl:13+tt*Nl;if(B.visible=tt<(ie?R.length:Yn)&&gt>-3.8&&gt<150,!B.visible)continue;B.position.set(((ie?R[tt]:Vt(v,tt))-1)*Ll,Dl+.37*p,-gt);let $e=tt<P,nt=rt&&tt===P,{energy:be,wash:C,white:_}=B.userData;be.color.setHex($e?G?8716226:16734296:nt?16757009:tt===P?61423:9685759),_.color.setHex(nt?16763960:15399167),C.visible=tt===P,nt?C.material.uniforms.tint.value.setRGB(1,.54,.04):C.material.uniforms.tint.value.setRGB(.06,.88,1)}e.render(t,i)}}var Ie=n=>document.getElementById(n),Ye=(n,e)=>{Ie(n).textContent=e},Mt=(n,e)=>Ie(n).addEventListener("click",e),sf="sky-relay:last:stg:"+1579,n0=matchMedia("(prefers-reduced-motion: reduce)"),Bl=["rushLobby","rushResult","badRush","studioPanel","gameShelf","hangarPanel","miniGame"],hb={...Object.fromEntries(Bl.map(n=>[n,n])),team:"team",menu:"welcome",run:"hud",paused:"pauseMenu",wallet:"wallet",result:"result",failed:"failed"},ot,r0,Rt=un[0],cn=null,Ft,Qe,Qo,lr=!1,ui=0,hr=1,Ni=1,ur=0,ci=0,Hs,li=!1,vn,Xr,Vs=!1,jo=!1,bn=()=>!!Qe?.context.cid,Gs=!1,lt,Tt=!1,fr=0,qr=0,Bi=Pf({show:hi,home:()=>dr(),tone:Sn,canBoost:()=>ot==="run"&&Tt&&!ci,launch(){Ft?.close(),cn=Qe=Ft=vn=lt=null,Tt=!0,hr=Ni=1,fr=qr=ur=ui=0,li=!1,ci=2.09,Ye("countdown","3"),Ye("hit",""),Ie("hit").className="",hi("run"),Sn(480),document.hidden&&qs()}}),Di=Bi.rush,Xn=()=>Tt?Di.count:lt?lt.count:Qe?.receipts.length||0,Ws=dp({course:()=>Rt,selectCourse:n=>{Rt=un.find(e=>e.code===n)},display:()=>{hi("team"),Ie("log").hidden=!0},flyLeg:(n,e,t)=>{lt={role:e,moves:t,count:e*4},Ie("log").hidden=!1,Ul(n)},home:()=>dr()});Mt("duo",Ws.lobby);var s0=n=>String(n).padStart(2,"0"),fb=Array.from({length:Yn},()=>Ie("lights").appendChild(document.createElement("span")));function hi(n){Gs&&!["gameShelf","miniGame","failed"].includes(n)&&(n="failed"),ot=n,n==="run"||n==="paused"||(Tt=!1);let t=Bl.includes(n);Ie("platformNav").hidden=!(n==="menu"||t&&n!=="miniGame"),Ie("rushHUD").hidden=Ie("rushFoot").hidden=Ie("boostKey").hidden=!Tt,Ie("log").hidden=t||Tt||n==="team"||n==="failed",document.body.dataset.view=n,document.body.classList.toggle("racing",Tt),document.querySelectorAll("#platformNav button").forEach(i=>{i.classList.toggle("current",{games:"gameShelf",studio:"studioPanel",hangar:"hangarPanel"}[i.id]===n)}),Ie("stage").dataset.phase=n;for(let[i,r]of Object.entries(hb))Ie(r).hidden=i!==n;n==="run"&&document.activeElement?.blur()}function Fl(n){Ft?.close(),Ws.reset(),Ye("reason",n),hi("failed")}function Sn(n,e=.12,t=0){if(!Xr||!Vs)return;let i=Xr.currentTime+t,r=Xr.createOscillator(),s=Xr.createGain();s.gain.setValueAtTime(1e-4,i),s.gain.exponentialRampToValueAtTime(.08,i+.01),s.gain.exponentialRampToValueAtTime(1e-4,i+e),r.frequency.value=n,r.connect(s).connect(Xr.destination),r.start(i),r.stop(i+e)}Mt("audio",async()=>{try{Xr??=new AudioContext,await Xr.resume(),Vs=!Vs,Ie("audio").querySelector("use").setAttribute("href",Vs?"#sound":"#silent"),Ie("audio").setAttribute("aria-pressed",String(Vs)),Ie("audio").setAttribute("aria-label",Vs?"Mute sound":"Enable sound"),Sn(660)}catch{Ie("audio").hidden=!0}});Ie("fullscreen").hidden=!document.fullscreenEnabled;Mt("fullscreen",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ie("fullscreen").hidden=!0}});function Ol(n){let e=(un.indexOf(Rt)+n+un.length)%un.length;Rt=un[e],Ye("routeName",s0(e+1)+" / "+Rt.name),Sn(400+e*70)}function Yr(n){return Vt(lt?lt.moves:Qe.receipts[n].moves,n)===Vt(Rt.code,n)}function Xs(){fb.forEach((n,e)=>{n.className=e<Xn()?Yr(e)?"hit":"miss":""}),Ye("logLabel",lt?lt.role?"Wing":"Captain":vn?"Settled":bn()?"Psy Staging":Xn()?"Signed locally":"Local session")}function dr(n=!0){if(n&&location.hash)try{history.replaceState(null,"",location.pathname+location.search)}catch{}Bi.reset(),Tt=!1,fr=qr=0,Ws.reset(),lt=null,Ie("log").hidden=!1,Ft?.close(),Ft=Qe=vn=null,lr=!1,ur=0,hr=Ni=1,Ol(0),Xs(),Ie("recover").hidden=!Qo,hi("menu")}function o0(){Ye("score",ui+" / "+Yn),Ye("nextRing","Ring "+s0(Xn()+1)),Ye("direction",pi(Vt(Rt.code,Xn())))}function Ul(n){Tt=!1,fr=qr=0,lt||(Ft.bind(n),Qe={context:n,publicKey:Ft.publicKey,routeKey:Ft.routeKey,receipts:[]}),vn=null,hr=Ni=1,ur=lt?.count||0,ui=lt?Array.from({length:lt.count},(e,t)=>Number(Yr(t))).reduce((e,t)=>e+t,0):0,li=!1,ci=2.09,Ye("hudCourse",lt?lt.role?"Wing \xB7 5\u20138":"Captain \xB7 1\u20134":Rt.name),Ye("countdown","3"),Ye("hit",""),Ie("hit").className="",o0(),Xs(),hi("run"),Sn(440),document.hidden&&qs()}function a0(){try{Ft?.close(),Ft=Au(),Ul(Tf(Rt.code))}catch(n){Fl(n.message)}}function of(){Ft?.close(),cn=Qe=vn=null,lr=!1,Xs(),Ye("progress","Contract "+1579+" \xB7 Two wallet transactions"),Ie("open").disabled=!1579,Ye("open","Connect wallet"),Ie("getWallet").hidden=!!window.psy,hi("wallet")}Mt("open",async()=>{if(Ie("open").disabled)return;Ie("open").disabled=Ie("back").disabled=!0;let n=e=>Ye("progress",e);try{if(!cn)n("Connect your Staging account in Psy Wallet\u2026"),cn=await Mr(),Ft=Au(),n("Pilot "+cn.uid+" \xB7 "+Rt.name+" \xB7 Contract "+1579),Ye("open","Open session");else if(lr){n("Checking the session on Staging\u2026");let e=await Kd(1579,cn.uid,Rt.code,Ft.publicKey,Ft.routeKey);if(lr=!1,!e){n("No matching session yet. Check Psy Wallet activity before opening a new one."),Ye("open","Open session");return}Ul(e.context)}else{let{context:e}=await Jd(1579,cn,Rt.code,Ft.publicKey,Ft.routeKey,n);lr=!1,Ul(e)}}catch(e){lr||=!!e.pending,n(e.message),lr||(cn=null,Ft?.close()),Ye("open",lr?"Check session":"Connect wallet")}finally{Ie("open").disabled=Ie("back").disabled=!1}});function c0(n=!1){if(!co(Qe))return Fl("Could not verify all eight signatures. This run cannot settle.");jo=n,ui=wn(Rt.code,Qe.receipts.at(-1).moves);let e=!1;if(bn()&&!n){Qo=Qe;try{localStorage.setItem(sf,JSON.stringify(Qe)),e=!0}catch{try{localStorage.removeItem(sf)}catch{}}}Xs(),Ie("goRush").hidden=bn(),Ye("finishLabel",Rt.name+(bn()?" \xB7 Staging \xB7 Round "+Qe.context.round:" \xB7 Practice")),Ye("finishTitle",ui===Yn?"Perfect flight":ui+" of 8 rings"),Ie("breakdown").replaceChildren(...Qe.receipts.map((t,i)=>{let r=document.createElement("span");return r.textContent=Yr(i)?"\u2713":"\xD7",r.className=Yr(i)?"hit":"",r.title="Ring "+(i+1)+" \xB7 "+pi(Vt(t.moves,i))+" \xB7 "+(Yr(i)?"Hit":"Miss"),r.setAttribute("aria-label",r.title),r})),Ye("report",bn()?"Eight signatures verified. Settle before checkpoint "+(Qe.context.deadline+1)+" with pilot "+Qe.context.uid+".":"Eight moves signed and verified on this device. Start a new Staging flight to record a score on Psy."),Ye("outcome",bn()?n?"Check the saved round on Staging. No wallet needed for this check.":e?"Replay saved in this browser.":"Storage unavailable. Export your replay before leaving.":""),Ie("settle").hidden=!1,Ye("settle",bn()?n?"Check run":"Settle run":"Psy Staging"),Ye("again","Fly again"),Ie("again").className="outline",hi("result")}Mt("settle",async()=>{if(!bn())return of();if(Ie("settle").disabled)return;Ie("settle").disabled=Ie("again").disabled=Ie("home").disabled=!0;let n=e=>Ye("outcome",e);try{if(jo){if(n("Reading the saved round on Staging\u2026"),vn=await ep(Qe),jo=!1,!vn){n("Round open. Check wallet activity before signing."),Ye("settle","Settle run");return}}else{if(!cn&&(n("Connect the wallet that opened this round\u2026"),cn=await Mr(),cn.uid!==Qe.context.uid))throw Error("Reconnect pilot "+Qe.context.uid+".");vn=await tp(cn,Qe,n)}Ye("report","Settled on Psy Staging \xB7 "+ui+"/8 rings \xB7 Best "+vn.best+"/8"),n("Confirmed state at checkpoint "+vn.cp+" \xB7 "+vn.finished+" settled"),Ie("settle").hidden=!0,Ie("again").className="primary",Xs(),Sn(880,.22)}catch(e){n(e.message),jo||=!!e.pending,Ye("settle",jo?"Check status":"Retry settlement"),e.pending||(cn=null)}finally{Ie("settle").disabled=Ie("again").disabled=Ie("home").disabled=!1}});Mt("download",()=>{let n=URL.createObjectURL(new Blob([JSON.stringify(Qe,null,2)+`
`],{type:"application/json"})),e=document.createElement("a");e.href=n,e.download="sky-relay-"+(bn()?Qe.context.uid+"-"+Qe.context.round:"practice")+".json",e.click(),setTimeout(()=>URL.revokeObjectURL(n),3e3)});Mt("recover",()=>{Qo&&(Qe=Qo,Rt=un.find(n=>n.code===Qe.context.course),cn=null,c0(!0))});Mt("prev",()=>Ol(-1));Mt("next",()=>Ol(1));Mt("fly",a0);Mt("online",of);Mt("back",dr);Mt("home",dr);Mt("again",()=>bn()?of():a0());Mt("retry",()=>location.reload());function kl(n){if(ot!=="run")return;let e=on(hr+n,0,2);e!==hr&&Sn(240+e*50,.075),hr=e}function qs(){ot==="run"&&(Ye("pauseMode",Tt?"Rush \xB7 "+Xn()+" / 16":Rt.name+" \xB7 "+Xn()+" / 8"),Ye("pauseHelp",Tt?"Steer with arrows or tap either side. Press Space or tap Boost once when the ring turns gold.":lt?"Your partner needs this leg. Ending the run discards your key.":bn()?"The Staging deadline still applies. Ending now discards your signing key.":"Use the arrow keys or tap either side to switch lanes. Aim for the center of each ring."),hi("paused"))}function l0(){ot==="paused"&&(Hs=performance.now(),hi("run"))}Mt("pauseBtn",qs);Mt("resume",l0);Mt("quit",()=>Tt?Di.leave():dr());Mt("left",()=>kl(-1));Mt("right",()=>kl(1));Ie("sea").addEventListener("pointerdown",n=>{n.button===0&&kl(n.clientX<innerWidth/2?-1:1)});document.addEventListener("visibilitychange",()=>{document.hidden&&qs(),Hs=performance.now()});document.addEventListener("keydown",n=>{if(Ie("inspector").open||n.ctrlKey||n.altKey||n.metaKey||n.repeat||n.target.matches?.("input, textarea, select")||n.target.isContentEditable)return;let e=n.code;if(ot==="miniGame")return;if(e==="Escape"&&Bl.includes(ot)){dr();return}if(Tt&&ot==="run"&&e==="Space"){n.preventDefault(),Di.boost();return}if(ot!=="run"&&ot!=="menu"&&ot!=="paused")return;let t=["KeyA","ArrowLeft"].includes(e)?-1:["KeyD","ArrowRight"].includes(e)?1:0;if(t)ot==="menu"&&Ol(t),ot==="run"&&kl(t);else if(e==="KeyP"||e==="Escape"||e==="Space"&&n.target.tagName!=="BUTTON")if(ot==="run")qs();else if(ot==="paused")l0();else return;else return;n.preventDefault()});Mt("log",()=>{if(qs(),lt){Ye("sessionInfo","Duo relay \xB7 "+(lt.role?"Wing":"Captain")+" \xB7 "+Rt.name),Ie("records").replaceChildren(...Array.from({length:lt.count},(n,e)=>{let t=document.createElement("li");return t.textContent=pi(Vt(lt.moves,e))+" \xB7 "+(Yr(e)?"Hit":"Miss"),t})),Ye("chainInfo","Each pilot reviews the result before signing. Both signatures are required."),Ie("inspector").showModal();return}Ye("sessionInfo",bn()?"Contract "+1579+" \xB7 Pilot "+Qe.context.uid+" \xB7 Round "+Qe.context.round+" \xB7 Deadline "+Qe.context.deadline:"Each ring signs the lane history so far with a temporary key. Practice stays on this device."),Ie("records").replaceChildren(...(Qe?.receipts||[]).map((n,e)=>{let t=document.createElement("li");return t.textContent=pi(Vt(n.moves,e))+" \xB7 "+(Yr(e)?"Hit":"Miss")+" \xB7 Signed "+n.signature[7].toString(16).padStart(8,"0")+"\u2026",t})),Ye("chainInfo",vn?"Confirmed on Psy Staging at checkpoint "+vn.cp+".":bn()?"Local signatures only. Settlement has not been verified here.":"On Staging, approve the session once and confirm the completed flight in your wallet."),Ie("inspector").showModal()});Mt("exitLog",()=>Ie("inspector").close());function i0(n){Ye("hit",n),Ie("hit").className="",Ie("hit").offsetWidth,Ie("hit").className="flash"}function db(){if(Tt){let i=Di.gate(Ni);li=i.hit,li&&(fr=1),i.charged&&(qr=1),Tt&&(i0(i.msg),Sn(li?(i.charged?850:450)+i.combo*14:150,.14));return}let n=Xn(),e=Vt(Rt.code,n),t=ca(Ni,e);if(lt)lt.moves+=t*4**n,lt.count++;else{let i=Ft.record(t);if(!Tu(Qe.context,Qe.publicKey,i,Qe.routeKey))throw Error("Invalid move signature.");Qe.receipts.push(i)}if(li=e===t,li&&(ui++,fr=1),Xs(),Sn(li?440*2**(ui/12):155,.19),lt&&Xn()===(lt.role+1)*4){Sn(880,.2,.15),Ws.finishLeg(lt.moves),lt=null;return}if(Xn()===Yn){ui===Yn&&(Sn(880,.2,.15),Sn(1320,.3,.3)),c0();return}o0(),i0(li?"+1":"Miss")}function u0(n){if(requestAnimationFrame(u0),Gs||ot==="failed"||ot==="gameShelf"||document.hidden||ot!=="run"&&n-Hs<(n0.matches?160:40))return;let e=on((n-Hs)/1e3,0,.13);if(Hs=n,ot==="run"){if(qr=Math.max(0,qr-e/.65),fr=Math.max(0,fr-e/.45),Ni+=on(hr-Ni,-4*e,4*e),ci>0){let r=Math.ceil(ci/.7);ci=Math.max(0,ci-e);let s=Math.ceil(ci/.7);s!==r&&(Ye("countdown",s||""),Sn(s?440:880))}else if(ur+=e/(Tt?Di.beat:Rt.beat),ur>=Xn()+1)try{db()}catch(r){return Fl(r.message)}}Tt&&ot==="run"&&Di.tick(ur,ci>0);let t=ot==="run"||ot==="paused",i=["rushLobby","studioPanel","rushResult"].includes(ot);r0({route:Tt||i?Di.lanes:null,ghostLane:Tt?Di.ghostAt(ur):null,combo:Tt?Di.combo:0,skin:Bi.skin,burst:t?fr:0,boost:Tt?qr:0,dt:ot==="paused"?0:e,travel:ur,position:t?Ni:1,turn:t?on(hr-Ni,-1,1):0,course:Rt.code,active:t,hit:li,gateIndex:t?Xn():0,firstGate:t&&lt?.role?4:0,speed:t&&!ci?1:0,reduced:n0.matches})}try{let n=JSON.parse(localStorage.getItem(sf));n?.context?.cid===1579&&co(n)&&(Qo=n)}catch{}dr(!1);window.addEventListener("pageshow",()=>Bi.refresh(ot));window.addEventListener("storage",n=>{(!n.key||n.key.startsWith("psy-arcade:")||n.key.startsWith("sky-relay:rush:"))&&Bi.refresh(ot)});window.addEventListener("hashchange",()=>{if(Gs){Bi.route(location.hash)||Bi.route("#games");return}ot!=="menu"&&!Bl.includes(ot)||Bi.route(location.hash)||(dr(!1),Ws.launch())});function h0(){Gs=!0,document.body.classList.add("noGraphics"),Ye("reason","Sky Relay needs WebGL 2. Enable graphics acceleration and reload, or choose a 2D game."),["gameShelf","miniGame"].includes(ot)||Fl(Ie("reason").textContent)}try{r0=t0(Ie("sea"))}catch{h0()}!Bi.route(location.hash)&&!Gs&&Ws.launch();Gs||(Ie("sea").addEventListener("webglcontextlost",h0),Hs=performance.now(),requestAnimationFrame(u0));})();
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
