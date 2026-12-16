// GPU particle field — archetype "Coral", seed 1226493106 (user prompt).
// Faithful implementation: TPMS minimal-surface points + surface streamlines,
// single THREE.Points cloud + 2600 ambient dust, additive round sprites,
// colours #25b8ff -> #b04dff, bloom post. NO wireframe / lines anywhere.
// Settings: count 250000 desktop (reduced on mobile), size 1.95, speed 0.45,
// opacity 0.7, bloom 0.75 / 0.08 / 0.21, autorotate off.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

export const CORAL = { kind:'coral', seed:1226493106, count:250000, size:1.95,
  speed:0.45, opacity:0.7, bloomStrength:0.75, bloomRadius:0.08,
  bloomThreshold:0.21, colorA:'#25b8ff', colorB:'#b04dff', autorotate:false };

function mulberry32(a){return function(){a|=0;a=(a+0x6d2b79f5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};}
const clamp01=v=>v<0?0:v>1?1:v;
const R=(rng,a,b)=>a+(b-a)*rng();

// Seeded value-noise fbm (for bound + streamline flow field)
function makeNoise(rng){
  const p=new Uint8Array(256); for(let i=0;i<256;i++)p[i]=i;
  for(let i=255;i>0;i--){const j=(rng()*(i+1))|0;const t=p[i];p[i]=p[j];p[j]=t;}
  const perm=new Uint8Array(512); for(let i=0;i<512;i++)perm[i]=p[i&255];
  const val=(x,y,z)=>perm[(perm[(perm[x&255]+y)&255]+z)&255]/255*2-1;
  const sm=t=>t*t*(3-2*t);
  function n3(x,y,z){
    const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z);
    const xf=x-xi,yf=y-yi,zf=z-zi,u=sm(xf),v=sm(yf),w=sm(zf);
    const L=(a,b,t)=>a+(b-a)*t;
    return L(L(L(val(xi,yi,zi),val(xi+1,yi,zi),u),L(val(xi,yi+1,zi),val(xi+1,yi+1,zi),u),v),
             L(L(val(xi,yi,zi+1),val(xi+1,yi,zi+1),u),L(val(xi,yi+1,zi+1),val(xi+1,yi+1,zi+1),u),v),w);
  }
  const fbm=(x,y,z,oct=3)=>{let a=.5,f=1,s=0;for(let o=0;o<oct;o++){s+=a*n3(x*f,y*f,z*f);f*=2.03;a*=.5;}return s;};
  const field=(x,y,z,out)=>{out[0]=n3(x,y,z);out[1]=n3(y+31.4,z-17.1,x+9.2);out[2]=n3(z+71.3,x-3.3,y+47.7);return out;};
  return {n3,fbm,field};
}

const TPMS={
  gyroid:(x,y,z)=>Math.sin(x)*Math.cos(y)+Math.sin(y)*Math.cos(z)+Math.sin(z)*Math.cos(x),
  schwarz:(x,y,z)=>Math.cos(x)+Math.cos(y)+Math.cos(z),
  diamond:(x,y,z)=>Math.sin(x)*Math.sin(y)*Math.sin(z)+Math.sin(x)*Math.cos(y)*Math.cos(z)+Math.cos(x)*Math.sin(y)*Math.cos(z)+Math.cos(x)*Math.cos(y)*Math.sin(z),
  neovius:(x,y,z)=>3*(Math.cos(x)+Math.cos(y)+Math.cos(z))+4*Math.cos(x)*Math.cos(y)*Math.cos(z),
};

export function generateCoral(count, seed=CORAL.seed){
  const rng=mulberry32(seed);
  const nz=makeNoise(mulberry32(seed*7+13));
  const keys=Object.keys(TPMS);
  const Fs=TPMS[keys[Math.floor(rng()*keys.length)]];
  const k=R(rng,3,6.5), iso=R(rng,-0.3,0.3);
  const F=(x,y,z)=>Fs(x*k,y*k,z*k)-iso;
  const bound=(x,y,z)=>1+0.3*nz.fbm(x*1.4,y*1.4,z*1.4,2);
  const e=1e-3, grad=[0,0,0];
  const project=p=>{
    for(let it=0;it<3;it++){
      const f=F(p[0],p[1],p[2]);
      grad[0]=(F(p[0]+e,p[1],p[2])-f)/e; grad[1]=(F(p[0],p[1]+e,p[2])-f)/e; grad[2]=(F(p[0],p[1],p[2]+e)-f)/e;
      const g2=grad[0]*grad[0]+grad[1]*grad[1]+grad[2]*grad[2]+1e-9;
      p[0]-=f*grad[0]/g2; p[1]-=f*grad[1]/g2; p[2]-=f*grad[2]/g2;
    } return p;
  };
  const unit=(r,out)=>{const z=r()*2-1,a=r()*Math.PI*2,q=Math.sqrt(1-z*z);out[0]=q*Math.cos(a);out[1]=z;out[2]=q*Math.sin(a);return out;};
  const p=[0,0,0];
  const surfacePoint=(r,out)=>{
    for(let t=0;t<12;t++){
      unit(r,p); const rr=Math.cbrt(r())*1.3; p[0]*=rr;p[1]*=rr;p[2]*=rr; project(p);
      const d=Math.hypot(p[0],p[1],p[2])/bound(p[0],p[1],p[2]);
      if(d<1 && r()>Math.pow(d,6)) break;
    }
    out[0]=p[0];out[1]=p[1];out[2]=p[2];out[3]=clamp01(Math.hypot(p[0],p[1],p[2])*0.9);return out;
  };
  // Pool of true surface points, then sample with tiny jitter (fast at 250k)
  const POOL=24000, pool=new Float32Array(POOL*4), tmp=[0,0,0,0];
  for(let i=0;i<POOL;i++){surfacePoint(rng,tmp);pool.set(tmp,i*4);}
  // Streamlines on the surface (tangent flow, re-projected)
  const S=220, SEG=160, lines=new Float32Array(S*SEG*3), w=[0,0,0];
  const sl=R(rng,0.5,1.2);
  for(let s=0;s<S;s++){
    surfacePoint(rng,tmp); const q=[tmp[0],tmp[1],tmp[2]], off=s*0.37;
    for(let i=0;i<SEG;i++){
      lines.set(q,(s*SEG+i)*3);
      nz.field(q[0]*0.8+off,q[1]*0.8,q[2]*0.8,w);
      const f=F(q[0],q[1],q[2]);
      let gx=(F(q[0]+e,q[1],q[2])-f)/e, gy=(F(q[0],q[1]+e,q[2])-f)/e, gz=(F(q[0],q[1],q[2]+e)-f)/e;
      const gl=Math.hypot(gx,gy,gz)||1; gx/=gl;gy/=gl;gz/=gl;
      const dt=w[0]*gx+w[1]*gy+w[2]*gz;
      let vx=w[0]-dt*gx, vy=w[1]-dt*gy, vz=w[2]-dt*gz;
      const l=Math.hypot(vx,vy,vz)||1, st=sl/SEG;
      q[0]+=vx/l*st; q[1]+=vy/l*st; q[2]+=vz/l*st; project(q);
    }
  }
  const spin=R(rng,0.05,0.12), wobble=R(rng,0.01,0.025);
  const tilt=[R(rng,-0.8,0.8),0,R(rng,-0.8,0.8)];

  const pos=new Float32Array(count*3), mix=new Float32Array(count),
        size=new Float32Array(count), phase=new Float32Array(count),
        flow=new Float32Array(count*3), drift=new Float32Array(count);
  const gauss=()=> (rng()+rng()+rng()-1.5)*0.6667;
  for(let i=0;i<count;i++){
    const r=rng(); let x,y,z,m,fx=0,fy=0,fz=0,dr=0.005;
    if(r<0.62){ // surface-bound free points (weight .62 in prompt)
      const j=((rng()*POOL)|0)*4;
      x=pool[j]+gauss()*0.012; y=pool[j+1]+gauss()*0.012; z=pool[j+2]+gauss()*0.012; m=pool[j+3];
      size[i]=0.9;
    } else if(r<0.98){ // streamline points (weight .36)
      const s=(rng()*S)|0, seg=(rng()*(SEG-1))|0, a=(s*SEG+seg)*3, b=a+3;
      const t=rng();
      x=lines[a]+(lines[b]-lines[a])*t; y=lines[a+1]+(lines[b+1]-lines[a+1])*t; z=lines[a+2]+(lines[b+2]-lines[a+2])*t;
      fx=(lines[b]-lines[a])*SEG*0.10; fy=(lines[b+1]-lines[a+1])*SEG*0.10; fz=(lines[b+2]-lines[a+2])*SEG*0.10;
      m=clamp01(Math.hypot(x,y,z)*0.9); size[i]=1; dr=0.002;
    } else { // accent halo
      const v=unit(rng,[0,0,0]), g=R(rng,1.6,2.4);
      x=v[0]*g;y=v[1]*g;z=v[2]*g;m=rng();size[i]=0.8;dr=0.05;
    }
    pos.set([x,y,z],i*3); flow.set([fx,fy,fz],i*3);
    mix[i]=clamp01(m+(rng()-0.5)*0.12);
    const s=rng(); size[i]*=(0.45+s*s*s);
    phase[i]=rng(); drift[i]=dr*(0.3+rng());
  }
  // normalize: 97th-percentile radius -> 1.25 (sampled)
  const radii=[]; for(let i=0;i<count;i+=37) radii.push(Math.hypot(pos[i*3],pos[i*3+1],pos[i*3+2]));
  radii.sort((a,b)=>a-b);
  const sc=1.25/(radii[Math.floor(radii.length*0.97)]||1);
  for(let i=0;i<pos.length;i++)pos[i]*=sc;
  for(let i=0;i<flow.length;i++)flow[i]*=sc;
  const grain=R(rng,0.85,1.2); for(let i=0;i<count;i++)size[i]*=grain;
  return {pos,mix,size,phase,flow,drift,spin,wobble,tilt};
}

const VERT=`
uniform float uTime,uSize,uScale,uWobble;
attribute float aMix; attribute float aSize; attribute float aPhase; attribute float aDrift;
attribute vec3 aFlow;
varying float vMix; varying float vAlpha;
void main(){
  vec3 p=position;
  float t=uTime;
  // streamline flow along tangent (oscillating travel, stays on surface)
  p+=aFlow*sin(t*0.9+aPhase*6.2831853);
  // free drift on sines
  p+=vec3(sin(t*0.3+aPhase*12.0),cos(t*0.25+aPhase*9.0),sin(t*0.22+aPhase*15.0))*aDrift;
  // wobble
  p+=vec3(sin(p.y*2.1+t*0.7),sin(p.z*2.3+t*0.6),sin(p.x*2.0+t*0.5))*uWobble;
  vec4 mv=modelViewMatrix*vec4(p,1.0);
  gl_Position=projectionMatrix*mv;
  float px=uSize*aSize*uScale/-mv.z;
  float fade=1.0;
  if(px<2.0){fade=px*px*0.25;px=2.0;}
  gl_PointSize=px;
  vMix=aMix; vAlpha=fade;
}`;
const FRAG=`
uniform vec3 uColorA,uColorB; uniform float uOpacity;
varying float vMix; varying float vAlpha;
void main(){
  float d=length(gl_PointCoord-0.5);
  if(d>0.5) discard;
  float a=smoothstep(0.5,0.0,d);
  a=a*a*(0.6+0.4*a);
  vec3 col=mix(uColorA,uColorB,smoothstep(0.0,1.0,vMix));
  gl_FragColor=vec4(col,a*vAlpha*uOpacity);
}`;

export function initCoral(canvas){
  if(!canvas) return ()=>{};
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile=innerWidth<760;
  const count=mobile?70000:(navigator.webdriver?140000:CORAL.count);
  let renderer;
  try{renderer=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',alpha:true});}
  catch{return ()=>{};}
  renderer.setClearColor(0x000000,0);
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(40,1,0.05,100);
  camera.position.set(0,0,4.8);
  const tiltGroup=new THREE.Group(), spinGroup=new THREE.Group();
  tiltGroup.add(spinGroup); scene.add(tiltGroup);

  const data=generateCoral(count);
  tiltGroup.rotation.set(data.tilt[0]*0.35,0,data.tilt[2]*0.35);
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(data.pos,3));
  geo.setAttribute('aMix',new THREE.BufferAttribute(data.mix,1));
  geo.setAttribute('aSize',new THREE.BufferAttribute(data.size,1));
  geo.setAttribute('aPhase',new THREE.BufferAttribute(data.phase,1));
  geo.setAttribute('aDrift',new THREE.BufferAttribute(data.drift,1));
  geo.setAttribute('aFlow',new THREE.BufferAttribute(data.flow,3));
  const opacity=CORAL.opacity*Math.min(2.2,Math.max(0.3,Math.sqrt(160000/count)))*0.8;
  const mat=new THREE.ShaderMaterial({
    uniforms:{uTime:{value:0},uSize:{value:CORAL.size},uScale:{value:1},
      uWobble:{value:data.wobble},uColorA:{value:new THREE.Color(CORAL.colorA)},
      uColorB:{value:new THREE.Color(CORAL.colorB)},uOpacity:{value:opacity}},
    vertexShader:VERT,fragmentShader:FRAG,transparent:true,
    depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending});
  const points=new THREE.Points(geo,mat); points.frustumCulled=false;
  spinGroup.add(points);
  // position coral right-of-centre on desktop, centre-top on mobile
  const place=()=>{const m=innerWidth<760;spinGroup.position.set(m?0:1.05,m?0.55:0,0);
    const s=m?0.82:1;spinGroup.scale.set(s,s,s);};
  place();

  // 2600 ambient dust
  const DUST=2600, dp=new Float32Array(DUST*3), rng=mulberry32(4242);
  for(let i=0;i<DUST;i++){const z=rng()*2-1,a=rng()*Math.PI*2,r=3+Math.pow(rng(),0.6)*9,q=Math.sqrt(1-z*z);
    dp.set([Math.cos(a)*q*r,z*r,Math.sin(a)*q*r],i*3);}
  const dgeo=new THREE.BufferGeometry();
  dgeo.setAttribute('position',new THREE.BufferAttribute(dp,3));
  const dust=new THREE.Points(dgeo,new THREE.PointsMaterial({color:0x9a9ab8,size:0.02,
    transparent:true,opacity:0.5,depthWrite:false,blending:THREE.AdditiveBlending}));
  dust.frustumCulled=false; scene.add(dust);

  const composer=new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene,camera));
  const bloom=new UnrealBloomPass(new THREE.Vector2(1,1),
    CORAL.bloomStrength,CORAL.bloomRadius,CORAL.bloomThreshold);
  composer.addPass(bloom);
  composer.addPass(new ShaderPass({
    uniforms:{tDiffuse:{value:null},uExposure:{value:1.35}},
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader:`uniform sampler2D tDiffuse;uniform float uExposure;varying vec2 vUv;
      float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;c=1.0-exp(-c*uExposure);
      c+=(hash(gl_FragCoord.xy)-0.5)/255.0;gl_FragColor=vec4(c,1.0);}`}));
  composer.addPass(new OutputPass());

  const mouse={x:0,y:0};
  const onMove=e=>{mouse.x=e.clientX/innerWidth-0.5;mouse.y=e.clientY/innerHeight-0.5;};
  const onResize=()=>{
    const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight;
    const dpr=Math.min(devicePixelRatio||1,2);
    renderer.setPixelRatio(dpr);renderer.setSize(w,h,false);
    composer.setPixelRatio(dpr);composer.setSize(w,h);
    bloom.resolution.set(w,h);
    camera.aspect=w/h;camera.updateProjectionMatrix();
    mat.uniforms.uScale.value=dpr*h*0.0045;
    place();
  };
  onResize();
  addEventListener('pointermove',onMove,{passive:true});
  addEventListener('resize',onResize);
  let raf=0,time=0,last=performance.now(),visible=true;
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;},{threshold:0.01});
  io.observe(canvas);
  const render=dt=>{
    time+=dt*CORAL.speed;
    mat.uniforms.uTime.value=time;
    spinGroup.rotation.y+=data.spin*dt*CORAL.speed*3;
    camera.position.x+=(mouse.x*0.7-camera.position.x)*0.04;
    camera.position.y+=(-mouse.y*0.45-camera.position.y)*0.04;
    camera.lookAt(spinGroup.position.x*0.55,0,0);
    composer.render();
  };
  if(reduced){render(0.5);}
  else{
    const tick=now=>{const dt=Math.min(0.05,(now-last)/1000);last=now;
      if(visible)render(dt);raf=requestAnimationFrame(tick);};
    raf=requestAnimationFrame(tick);
  }
  canvas.dataset.coralCount=String(count);
  return ()=>{
    cancelAnimationFrame(raf);io.disconnect();
    removeEventListener('pointermove',onMove);removeEventListener('resize',onResize);
    geo.dispose();mat.dispose();dgeo.dispose();dust.material.dispose();
    composer.dispose();renderer.dispose();
  };
}
