import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {makeCraft} from './craft.js';
import {laneAt,clamp} from './game.js';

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
   depthWrite:false,depthTest:false,
   uniforms:{time:{value:0},aspect:{value:1},horizon:{value:.58},menu:{value:1}},
   vertexShader:`varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,1.,1.);}`,
   fragmentShader:`varying vec2 coord;uniform float time,aspect,horizon,menu;
   ${noiseGLSL}
   void main(){
     vec2 p=coord;
     float y=p.y-horizon;
     vec3 sky=mix(vec3(.83,.96,1.),vec3(.26,.66,.985),smoothstep(-.04,.18,y));
     sky=mix(sky,vec3(.126,.306,.81),smoothstep(.06,.44,y));
     sky=mix(sky,vec3(.16,.22,.68),.28*(1.-p.x));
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
     sky=mix(sky,vec3(.98,.998,1.),.89*bank*smoothstep(-.08,.045,y));
     float sun=length((p-vec2(.89,horizon+.069))*vec2(aspect,1.));
     sky+=vec3(1.,.83,.41)*(.25*exp(-sun*6.)+.6*smoothstep(.034,.032,sun));
     gl_FragColor=vec4(sky,1.);
   }`
 });
 const obj=mesh(new T.PlaneGeometry(2,2),mat,scene);
 obj.frustumCulled=false;obj.renderOrder=-100;
 return mat.uniforms;
}
function water(scene){
 const mat=new T.ShaderMaterial({
   uniforms:{travel:{value:0},time:{value:0}},
   vertexShader:`varying vec3 world; void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,
   fragmentShader:`varying vec3 world;uniform float travel,time;
   ${noiseGLSL}
   void main(){
    vec2 xz=vec2(world.x,world.z-travel);float d=length(world-cameraPosition);
    float swell=noise(xz*vec2(.21,.69)+time*.29);
    float chop=noise(xz*vec2(.45,3.5)+time*.4+2.6*swell);
    vec3 col=mix(vec3(.018,.29,.71),vec3(.045,.82,.94),.8*swell+chop*.34);
    col=mix(col,vec3(.72,.97,1.),smoothstep(.82,.88,chop*.78+swell*.27)*.8);
    float reflection=max(0.,1.-abs(normalize(world-cameraPosition).x-.55+.18*(swell-.55))*8.);
    col+=vec3(.76,.89,.95)*reflection*chop;
    float x=abs(xz.x);
    if(x<8.){
      col=mix(col,vec3(.052,.257,.61),.43);
      float line=min(abs(x-2.625),abs(x-7.875));
      col+=vec3(.45,.88,1.)*(1.-smoothstep(.025,.115,line))*(.4+step(.37,fract(xz.y/6.))*.42);
      col+=vec3(.27,.67,.99)*smoothstep(7.63,7.9,x);
      col+=vec3(.047,.11,.18)*(1.-smoothstep(.025,.09,abs(fract(xz.y/8.)-.5)));
    }
    col=mix(col,vec3(.76,.94,1.),smoothstep(12.,140.,d));
    gl_FragColor=vec4(col,1.);
   }`
 });
 const plane=mesh(new T.PlaneGeometry(1100,700),mat,scene,0,0,-280);
 plane.rotation.x=-Math.PI/2;
 return mat.uniforms;
}

function coast(scene){
 const rand=randomGenerator(),parts=[];
 function tri(a,b,d,color){
   const col=c(color).multiplyScalar(.87+rand()*.18);
   parts.push(...a,...b,...d,col.r,col.g,col.b);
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
 const p=[],colors=[];
 for(let i=0;i<parts.length;i+=12){
   p.push(...parts.slice(i,i+9));
   for(let k=0;k<3;k++)colors.push(...parts.slice(i+9,i+12));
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
 const pieces=[],whites=[],blue=[],orange=[];
 for(let side of [-1,1])for(let i=0;i<44;i++){
   const x=side*8.55,z=-i*350/44;
   const spike=i%4===0;
   pieces.push(new T.CylinderGeometry(.28,.48,.66,8).translate(x,.22,z));
   whites.push(new T.CylinderGeometry(.15,.29,spike?4:.85,8).translate(x,spike?2.44:.9,z));
   orange.push(new T.CylinderGeometry(.16,.18,.26,8).translate(x,spike?4.47:1.35,z));
   if(spike){
     blue.push(new T.BoxGeometry(.08,2.95,.74).translate(x,2.78,z+.35));
     whites.push(new T.BoxGeometry(.1,.28,.75).translate(x,3.5,z+.35));
   }
 }
 for(const [set,color] of [[pieces,0x203a69],[whites,0xf3fbff],[blue,0x1760fa],[orange,0xff7025]]){
   const g=mergeGeometries(set),m=armor(color);
   for(const group of groups)group.add(new T.Mesh(g,m));
 }
 return groups;
}

function arch(scene){
 const g=new T.Group();scene.add(g);
 const band=armor(0x284581);
 const white=armor(0xeaf8ff);
 const energy=flat(0x79fff7);
 const glow=flat(0xffffff);
 const gold=flat(0xff9134);
 mesh(new T.TorusGeometry(2.73,.206,8,64),band,g);
 mesh(new T.TorusGeometry(2.48,.083,8,64),energy,g,0,0,.035);
 mesh(new T.TorusGeometry(2.377,.024,6,64),glow,g);
 const shells=[],accents=[],stripes=[];
 for(let i=0;i<8;i++){
   const a=i*Math.PI/4;
   shells.push(new T.TorusGeometry(2.73,.232,8,12,.605).rotateZ(a+.09));
   accents.push(new T.TorusGeometry(2.73,.234,8,4,.051).rotateZ(a+.015));
   stripes.push(new T.TorusGeometry(2.73,.238,8,4,.057).rotateZ(a+.61));
 }
 mesh(mergeGeometries(shells),white,g);mesh(mergeGeometries(stripes),gold,g);mesh(mergeGeometries(accents),energy,g);
 const wash=mesh(new T.RingGeometry(2.4,3.31,64),new T.ShaderMaterial({
   vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
   fragmentShader:`varying vec3 p;void main(){gl_FragColor=vec4(.06,.88,1.,.33*exp(-4.5*abs(length(p.xy)-2.5)));}`,
   transparent:true,blending:T.AdditiveBlending,depthWrite:false}),g);
 g.userData={glow,energy,wash};
 return g;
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
 const gates=Array.from({length:8},()=>arch(scene));
 const shadow=mesh(new T.PlaneGeometry(5,8),new T.ShaderMaterial({
   vertexShader:`varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 p;void main(){gl_FragColor=vec4(.015,.12,.32,.42*max(0.,1.-length(p)*2.4));}`,
   transparent:true,depthWrite:false}),scene);
 shadow.rotation.x=-Math.PI/2;
 let w=0,h=0,menu=1,elapsed=0;
 return function draw({dt,travel,position,turn,course,active,hit,gateIndex,firstGate=0,speed=0,reduced=false}){
   const width=canvas.clientWidth,heightPx=canvas.clientHeight;
   if(width!==w||heightPx!==h){
     w=width;h=heightPx;
     if(!w||!h)return;
     renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.65,1920/w));
     renderer.setSize(w,h,false);
   }
   const a=w/h,portrait=a<1.04;
   elapsed+=dt;
   menu+=(Number(!active)-menu)*(reduced?1:1-Math.exp(-dt*5));
   const move=active?travel*gap:0;
   const x=(position-1)*dx;
   const z=9.1+Math.max(0,1.6-a)*5.35-menu*(portrait?1.85:.36);
   camera.aspect=a;
   camera.fov=52+clamp((1.38-a)*30,0,24)+speed*3;
   const pitch=.092+(1-menu)*.035;
   camera.position.set(x*.58,6.92+Math.max(0,1.45-a)*3, z);
   camera.rotation.set(-pitch,0,0);
   camera.setViewOffset(w,h,portrait?0:-w*.175*menu,portrait?-h*.115*menu:0,w,h);
   camera.updateProjectionMatrix();
   const horizon=.5+.5*Math.tan(pitch)/Math.tan(camera.fov*Math.PI/360)+(portrait?-.115*menu:0);
   sky.aspect.value=a;sky.time.value=elapsed;sky.horizon.value=horizon;sky.menu.value=menu;
   sea.time.value=elapsed;sea.travel.value=move;
   for(const part of coasts)part.position.z=part.userData.offset+move%350;
   const bob=reduced?0:Math.sin(elapsed*2.3)*.075;
   ship.position.set(x,height+bob,0);
   ship.rotation.set(.025+bob*.075,-turn*.095,-turn*.36);
   ship.userData.update?.(elapsed,speed);
   shadow.position.set(x,.028,.5);
   for(let i=0;i<8;i++){
     const g=gates[i],dist=active?(i+1-travel)*gap:13+i*gap;
     g.visible=i>=firstGate&&dist>-3.8&&dist<150;
     if(!g.visible)continue;
     g.position.set((laneAt(course,i)-1)*dx,height+.37*menu,-dist);
     const passed=i<gateIndex;
     g.userData.energy.color.set(passed?(hit?0x84ffc2:0xff5858):i===gateIndex?0x00efef:0x93caff);
     g.userData.wash.visible=i===gateIndex;
   }
   renderer.render(scene,camera);
 };
}
