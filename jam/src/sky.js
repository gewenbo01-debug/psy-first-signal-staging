import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {makeCraft} from './craft.js';
import {COUNT,laneAt,clamp} from './game.js';
import {inWindow} from './rush.js';

const dx=5.25, height=3.6, gap=36;
const c=(x)=>new T.Color(x);
const flat=color=>new T.MeshBasicMaterial({color});
const armor=color=>new T.MeshStandardMaterial({color,metalness:.15,roughness:.43});
const mesh=(geo,mat,group,x=0,y=0,z=0)=>{
  const obj=new T.Mesh(geo,mat);
  obj.position.set(x,y,z);group.add(obj);return obj;
};
function randomGenerator(){
  let a=1822321;
  return ()=>((a=Math.imul(a,1664525)+1013904223>>>0)/4294967296);
}

// A distant, stationary sky. The planet and its inclined rings share a
// projected centre. The orbit passes behind the far limb and in front at dusk.
const noiseGLSL=`
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
float fbm(vec2 p){return noise(p)*.56+noise(2.07*p)*.27+noise(4.1*p)*.12+noise(8.6*p)*.05;}
`;
function skydome(scene){
 const mat=new T.ShaderMaterial({
   depthWrite:false,
   uniforms:{time:{value:0},aspect:{value:1},horizon:{value:.58},menu:{value:1},rush:{value:0}},
   vertexShader:`varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,1.,1.);}`,
   fragmentShader:`varying vec2 coord;uniform float time,aspect,horizon,menu,rush;
   ${noiseGLSL}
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
   }`
 });
 const obj=mesh(new T.PlaneGeometry(2,2),mat,scene);
 // The sky sits at the far plane. Draw it after the opaque water and terrain
 // so covered pixels can skip cloud and planet shading.
 obj.frustumCulled=false;obj.renderOrder=100;
 return mat.uniforms;
}
function water(scene){
 const mat=new T.ShaderMaterial({
   uniforms:{travel:{value:0},time:{value:0},rush:{value:0}},
   vertexShader:`varying vec3 world; void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,
   fragmentShader:`varying vec3 world;uniform float travel,time,rush;
   ${noiseGLSL}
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
   }`
 });
 const plane=mesh(new T.PlaneGeometry(1100,700),mat,scene,0,0,-280);
 plane.rotation.x=-Math.PI/2;
 return mat.uniforms;
}

function coast(scene){
 const rand=randomGenerator(),p=[],colors=[];
 function tri(a,b,d,color){
   const col=c(color).multiplyScalar(.87+rand()*.18);
   p.push(...a,...b,...d);
   for(let i=0;i<3;i++)colors.push(col.r,col.g,col.b);
 }
 // Faceted volcanic islands. Repeat exactly one track length beyond the fog.
 for(const side of [-1,1]){
  for(let i=0;i<37;i++){
   const z=-rand()*350;
   const far=i>=19, rad=far?15+rand()*22:3+rand()*7;
   const x=side*(rad+(far?34+rand()*60:12+rand()*23));
   const h=far?11+rand()*29:2+rand()*11;
   const rings=[];
   const tilt=(rand()-.5)*.6;
   const facets=8;
   const offsets=Array.from({length:facets},()=>.8+rand()*.36);
   for(const [r,alt] of [[1.22,-.1],[1,.08],[.72,.61],[.66,.72],[.21,1]]){
     rings.push(offsets.map((v,j)=>{
       const angle=2*Math.PI*j/facets;
       return [x+rad*(Math.cos(angle)*r*v+alt*tilt),alt*h*(.89+rand()*.22),z+rad*Math.sin(angle)*v*r];
     }));
   }
   for(let j=0;j<facets;j++){
    const k=(j+1)%facets;
    for(let n=0;n<4;n++){
     const a=rings[n],b=rings[n+1];
     const tone=far?['#729dd6','#6184bc','#a4d5ec','#d3efff'][n]:
       ['#faebca',j<3?'#396590':'#35527a','#24b4a6',j%2?'#85d89a':'#73caa0'][n];
     tri(a[j],b[j],b[k],tone);tri(a[j],b[k],a[k],tone);
    }
    tri(rings[4][j], [x+tilt*rad,h*1.1,z],rings[4][k],far?'#e3f6ff':'#99efa2');
   }
  }
 }
 const geom=new T.BufferGeometry();
 geom.setAttribute('position',new T.Float32BufferAttribute(p,3));
 geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 geom.computeVertexNormals();
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,flatShading:true});
 const groups=[];
 for(const offset of [-350,0,350]){
   const group=new T.Group();group.userData.offset=offset;
   group.add(new T.Mesh(geom,mat));scene.add(group);groups.push(group);
 }
 // Long rows of race buoys and aerodynamic wind towers.
 const fixtures=[];
 for(let side of [-1,1])for(let i=0;i<44;i++){
   const x=side*8.55,z=-i*350/44;
   const spike=i%4===0;
   fixtures.push(painted(new T.CylinderGeometry(.28,.48,.66,8).translate(x,.22,z),0x203a69));
   fixtures.push(painted(new T.CylinderGeometry(.15,.29,spike?4:.85,8).translate(x,spike?2.44:.9,z),0xf3fbff));
   fixtures.push(painted(new T.CylinderGeometry(.16,.18,.26,8).translate(x,spike?4.47:1.35,z),0xff7025));
   if(spike){
     fixtures.push(painted(new T.BoxGeometry(.08,2.95,.74).translate(x,2.78,z+.35),0x1760fa));
     fixtures.push(painted(new T.BoxGeometry(.1,.28,.75).translate(x,3.5,z+.35),0xf3fbff));
   }
 }
 // All fixtures use the same finish. Bake their paint into one draw per coast.
 const buoys=mergeGeometries(fixtures);
 const finish=armor(0xffffff);
 finish.vertexColors=true;
 for(const group of groups)group.add(new T.Mesh(buoys,finish));
 return {groups,land:mat};
}

function painted(geometry,color){
 const tint=c(color),rgb=new Float32Array(geometry.attributes.position.count*3);
 for(let i=0;i<rgb.length;i+=3)tint.toArray(rgb,i);
 return geometry.deleteAttribute('uv').setAttribute('color',new T.BufferAttribute(rgb,3));
}

function arches(scene){
 // Share the geometry and fixed paint across all arches within sight.
 const band=armor(0x284581),trim=flat(0xffffff);
 const rim=new T.TorusGeometry(2.73,.206,8,64);
 const shells=[],accents=[],stripes=[];
 for(let i=0;i<8;i++){
   const a=i*Math.PI/4;
   shells.push(new T.TorusGeometry(2.73,.232,8,12,.605).rotateZ(a+.09));
   accents.push(new T.TorusGeometry(2.73,.234,8,4,.051).rotateZ(a+.015));
   stripes.push(new T.TorusGeometry(2.73,.238,8,4,.057).rotateZ(a+.61));
 }
 const shell=mergeGeometries(shells);
 const core=mergeGeometries([new T.TorusGeometry(2.48,.083,8,64).translate(0,0,.035),...accents]);
 const details=mergeGeometries([
   painted(new T.TorusGeometry(2.377,.024,6,64),0xffffff),
   painted(mergeGeometries(stripes),0xff9134)
 ]);
 trim.vertexColors=true;
 const ring=new T.RingGeometry(2.4,3.31,64);
 const halo=new T.ShaderMaterial({
   uniforms:{tint:{value:new T.Color(.06,.88,1.)}},
   vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
   fragmentShader:`varying vec3 p;uniform vec3 tint;void main(){gl_FragColor=vec4(tint,.33*exp(-4.5*abs(length(p.xy)-2.5)));}`,
   transparent:true,blending:T.AdditiveBlending,depthWrite:false});
 // Only the current arch can glow, so one halo material suffices.
 return Array.from({length:Math.ceil(150/gap)+1},()=>{
   const g=new T.Group(),white=armor(0xeaf8ff),energy=flat(0x79fff7);
   scene.add(g);
   mesh(rim,band,g);
   mesh(core,energy,g);
   mesh(details,trim,g);
   mesh(shell,white,g);
   g.userData={energy,white,wash:mesh(ring,halo,g)};
   return g;
 });
}

// Reuse the live ship geometry. Holographic stripes and the pink edge are
// independent of the player's livery. No separate renderer or model load.
function makeRival(scene,ship){
 const rival=new T.Group();
 const material=new T.ShaderMaterial({
   transparent:true,depthWrite:false,
   vertexShader:`varying float rim,scan;
   void main(){
     vec4 p=modelViewMatrix*vec4(position,1.);
     rim=1.-abs(dot(normalize(-p.xyz),normalize(normalMatrix*normal)));
     scan=position.y*10.+position.z*1.85;
     gl_Position=projectionMatrix*p;
   }`,
   fragmentShader:`varying float rim,scan;
   void main(){
     float line=smoothstep(.6,.96,fract(scan));
     vec3 ink=mix(vec3(.54,.11,.93),vec3(1.,.56,.91),line);
     gl_FragColor=vec4(mix(ink,vec3(1.,.92,1.),rim*rim),.34+.28*line+.35*rim);
   }`
 });
 for(const name of ['Ceramic fairings','Polarized canopy']){
   mesh(ship.getObjectByName(name).geometry,material,rival);
 }
 const neon=new T.MeshBasicMaterial({color:0xffcafa,transparent:true,opacity:.88,depthWrite:false});
 mesh(ship.getObjectByName('Running lights').geometry,neon,rival);
 // Two small chevrons keep the rival legible against distant haze.
 const strokes=[];
 for(const side of [-1,1]) for(const y of [.89,1.1]){
   strokes.push(new T.BoxGeometry(.38,.074,.05).rotateZ(side*.46).translate(side*.16,y,0));
 }
 mesh(mergeGeometries(strokes),neon,rival);
 rival.scale.setScalar(.8);
 scene.add(rival);
 return rival;
}

// Bake a fan of quads once. Vertex shaders move the shards and speed streaks
// in two draws, with no per-particle JS work during the flight.
function streakFan(count){
 const pos=[],uv=[],index=[],rand=randomGenerator();
 for(let i=0;i<count;i++){
   const angle=(i+rand())*2*Math.PI/count,phase=rand(),speed=rand();
   for(let j=0;j<4;j++)pos.push(angle,phase,speed);
   uv.push(-1,0,1,0,-1,1,1,1);
   const k=4*i;
   index.push(k,k+1,k+2,k+1,k+3,k+2);
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geo.setIndex(index);
 return geo;
}
function flightEffects(scene){
 const common={
   transparent:true,side:T.DoubleSide,depthWrite:false,
   fragmentShader:`varying vec4 ink;void main(){gl_FragColor=ink;}`
 };
 const sparks=mesh(streakFan(48),new T.ShaderMaterial({
   ...common,uniforms:{burst:{value:0},boost:{value:0}},
   vertexShader:`uniform float burst,boost;varying vec4 ink;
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
   }`
 }),scene);
 const wind=mesh(streakFan(70),new T.ShaderMaterial({
   ...common,depthTest:false,
   uniforms:{time:{value:0},boost:{value:0},combo:{value:0},horizon:{value:.56}},
   vertexShader:`uniform float time,boost,combo,horizon;varying vec4 ink;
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
   }`
 }),scene);
 for(const fan of [wind,sparks]){
   fan.frustumCulled=false;
   fan.material.forceSinglePass=true;
 }
 wind.renderOrder=5;
 return {wind,sparks};
}

export function createWorld(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
 renderer.outputColorSpace=T.SRGBColorSpace;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.14,520);
 scene.fog=new T.FogExp2(0xb8dffa,.014);
 scene.add(new T.HemisphereLight(0xe3efff,0x8daefe,1.95));
 const sun=new T.DirectionalLight(0xfff7e2,2.35);sun.position.set(8,15,-4);scene.add(sun);
 const key=new T.DirectionalLight(0xe3f5ff,1.05);key.position.set(-6,3,8);scene.add(key);
 const sky=skydome(scene),sea=water(scene),coasts=coast(scene);
 const ship=makeCraft();scene.add(ship);
 const rival=makeRival(scene,ship);
 const {wind,sparks}=flightEffects(scene);
 const gates=arches(scene);
 const shadow=mesh(new T.PlaneGeometry(5,8),new T.ShaderMaterial({
   vertexShader:`varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 p;void main(){gl_FragColor=vec4(.015,.12,.32,.42*max(0.,1.-length(p)*2.4));}`,
   transparent:true,depthWrite:false}),scene);
 shadow.rotation.x=-Math.PI/2;
 let w=0,h=0,menu=1,elapsed=0;
 return function draw({dt,travel,position,turn,course,active,hit,gateIndex,firstGate=0,speed=0,reduced=false,
   route=null,ghostLane=null,boost=0,combo=0,skin='azure',burst=0}){
   const width=canvas.clientWidth,heightPx=canvas.clientHeight;
   if(!width||!heightPx)return;
   const ratio=Math.min(devicePixelRatio||1,1.65,1920/width);
   if(width!==w||heightPx!==h||ratio!==renderer.getPixelRatio()){
     w=width;h=heightPx;
     renderer.setDrawingBufferSize(w,h,ratio);
   }
   const a=w/h,portrait=a<1.04,rush=Boolean(route);
   const pulse=active&&!reduced?clamp(boost,0,1):0;
   if(!reduced)elapsed+=dt;
   menu+=(Number(!active)-menu)*(reduced?1:1-Math.exp(-dt*5));
   const move=active?travel*gap:0;
   const x=(position-1)*dx;
   const z=9.1+Math.max(0,1.6-a)*5.35-menu*(portrait?1.85:.36);
   camera.fov=52+clamp((1.38-a)*30,0,24)+speed*3+pulse*4;
   const pitch=.092+(1-menu)*.035;
   camera.position.set(x*.58,6.92+Math.max(0,1.45-a)*3, z);
   camera.rotation.set(-pitch,0,0);
   camera.setViewOffset(w,h,portrait?0:-w*.175*menu,portrait?-h*.115*menu:0,w,h);
   const horizon=.5+.5*Math.tan(pitch)/Math.tan(camera.fov*Math.PI/360)+(portrait?-.115*menu:0);
   sky.aspect.value=a;sky.time.value=elapsed;sky.horizon.value=horizon;sky.menu.value=menu;
   sea.time.value=elapsed;sea.travel.value=move;
   if(sky.rush.value!==Number(rush)){
     sky.rush.value=sea.rush.value=Number(rush);
     scene.fog.color.setHex(rush?0xef9dbb:0xb8dffa);
     coasts.land.color.setHex(rush?0xc996f4:0xffffff);
   }
   for(const part of coasts.groups)part.position.z=part.userData.offset+move%350;
   const bob=reduced?0:Math.sin(elapsed*2.3)*.075;
   ship.position.set(x,height+bob,0);
   ship.rotation.set(.025+bob*.075,-turn*.095,-turn*.36);
   ship.userData.setSkin(skin);
   ship.userData.update(reduced?0:elapsed,speed,pulse);
   shadow.position.set(x,.028,.5);
   rival.visible=rush&&active&&Number.isFinite(ghostLane);
   if(rival.visible)rival.position.set((ghostLane-1)*dx,height+.11,-6.);
   wind.visible=active&&!reduced&&speed>0&&(rush||pulse>0);
   if(wind.visible){
     const u=wind.material.uniforms;
     u.time.value=elapsed;u.boost.value=pulse;u.combo.value=clamp(combo/8,0,1);u.horizon.value=horizon;
   }
   sparks.visible=active&&!reduced&&burst>0&&gateIndex>firstGate;
   if(sparks.visible){
     const previous=rush?route[gateIndex-1]:laneAt(course,gateIndex-1);
     sparks.position.set((previous-1)*dx,height,0);
     sparks.material.uniforms.burst.value=clamp(burst,0,1);
     sparks.material.uniforms.boost.value=pulse;
   }
   const start=active?Math.max(firstGate,gateIndex-1):0;
   const progress=Math.round((travel-gateIndex)*100);
   const canPulse=rush&&active&&inWindow(progress);
   for(let n=0;n<gates.length;n++){
     const i=start+n,g=gates[n],dist=active?(i+1-travel)*gap:13+i*gap;
     g.visible=i<(rush?route.length:COUNT)&&dist>-3.8&&dist<150;
     if(!g.visible)continue;
     g.position.set(((rush?route[i]:laneAt(course,i))-1)*dx,height+.37*menu,-dist);
     const passed=i<gateIndex;
     const gold=canPulse&&i===gateIndex;
     const {energy,wash,white}=g.userData;
     const tint=passed?(hit?0x84ffc2:0xff5858):gold?0xffb111:i===gateIndex?0x00efef:0x93caff;
     if(g.userData.tint!==tint){
       g.userData.tint=tint;
       energy.color.setHex(tint);
       white.color.setHex(gold?0xffcc38:0xeaf8ff);
     }
     wash.visible=i===gateIndex;
     if(wash.visible){
       const color=wash.material.uniforms.tint.value;
       if(gold)color.setRGB(1,.54,.04);
       else color.setRGB(.06,.88,1);
     }
   }
   renderer.render(scene,camera);
 };
}
