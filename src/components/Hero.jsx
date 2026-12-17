import{useEffect,useRef}from'react';import gsap from'gsap';import{ScrollTrigger}from'gsap/ScrollTrigger';import{initCoral}from'../coral.js';
gsap.registerPlugin(ScrollTrigger);
const LABELS=['TECHNICAL SEO','GUEST POSTS','WHATSAPP BOTS'];
const STAGES=[
 {k:'BOSS · ABDUR REHMAN',h:'ENGINEERED TO RANK.',s:'Technical SEO, guest posts aur speed — proof ke saath ranking ka kaam.',b:[['FREE CHECK','https://wa.me/923076411099'],['VIEW SERVICES','#/services']]},
 {k:'SEO · WEBSITES',h:'LIGHT BY DESIGN.',s:'Fast, cinematic websites jo light load hon aur premium lagen.',b:[['WEBSITE BUILD','https://wa.me/923076411099'],['SEE SERVICES','#/services']]},
 {k:'BARAK SOFTWARE · GUJRAT',h:'BUILT FROM THE GROUND UP.',s:'Bots, websites aur SEO — zero se live tak, sab kuch ground up.',b:[['DEVELOPMENT','#/development'],['ABOUT BOSS','#/about']]},
 {k:'GAMER X8 · SEO',h:'ENERGY IN. MOMENTUM OUT.',s:'Gaming shorts aur SEO momentum. Clients ke liye: 03076411099',b:[['CALL NOW','tel:+923076411099'],['WHATSAPP','https://wa.me/923076411099']]},
];
export default function Hero(){
 const root=useRef(),coral=useRef(),frames=useRef();
 useEffect(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const B=innerWidth<760?0:1;
  const stop=initCoral(coral.current,{reduced});
  const cv=frames.current,ctx=cv.getContext('2d',{alpha:false});const imgs=new Array(72);
  const loadFrame=i=>{if(imgs[i])return;const im=new Image();im.decoding='async';im.fetchPriority=i<3?'high':'low';
   im.onload=()=>{if(Math.abs(st.f-i)<2){lastDrawn=-99;draw(st.f)}};im.src=`/frames/frame_${String(i+1).padStart(3,'0')}.jpg`;imgs[i]=im};
  loadFrame(0);loadFrame(1);loadFrame(2);
  let idleId=0,nextFrame=3;
  const loadBatch=()=>{const end=Math.min(72,nextFrame+6);for(;nextFrame<end;nextFrame++)loadFrame(nextFrame);
   if(nextFrame<72)idleId=('requestIdleCallback'in window)?requestIdleCallback(loadBatch,{timeout:800}):setTimeout(loadBatch,120)};
  idleId=('requestIdleCallback'in window)?requestIdleCallback(loadBatch,{timeout:800}):setTimeout(loadBatch,300);
  let cw=0,ch=0;
  const size=()=>{const d=Math.min(devicePixelRatio||1,innerWidth<760?1.25:1.5),W=cv.clientWidth,H=cv.clientHeight;
   if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}cw=cv.width;ch=cv.height};
  const paint=(im,alpha)=>{if(!im||!im.complete||!im.width)return false;
   const s=Math.max(cw/im.width,ch/im.height)*1.02,w=im.width*s,h=im.height*s;
   ctx.globalAlpha=alpha;ctx.drawImage(im,(cw-w)/2,(ch-h)/2,w,h);return true};
  // Frame interpolation: crossfade between neighbouring frames so scrub
  // never jumps frame-to-frame — reads like continuous video motion.
  let lastDrawn=-99;const draw=f=>{if(Math.abs(f-lastDrawn)<.02)return;lastDrawn=f;size();const n=Math.max(0,Math.min(71,f)),a=Math.floor(n),b=Math.min(71,a+1),t=n-a;
   ctx.globalAlpha=1;ctx.fillStyle='#000';ctx.fillRect(0,0,cw,ch);
   if(!paint(imgs[a],1)){for(let i=a;i>=0;i--)if(paint(imgs[i],1))break}
   if(t>0.01)paint(imgs[b],t);ctx.globalAlpha=1};
  const st={f:0};draw(0);imgs[0].onload=()=>{lastDrawn=-99;draw(st.f)};
  const onResize=()=>{lastDrawn=-99;draw(st.f)};addEventListener('resize',onResize);
  if(reduced){gsap.set('.stage-0',{autoAlpha:1});gsap.set('.zlabel',{autoAlpha:1});draw(18);
   return()=>{removeEventListener('resize',onResize);cancelIdleCallback&&cancelIdleCallback(idleId);clearTimeout(idleId);stop()}}
  const tl=gsap.timeline({defaults:{ease:'power3.out'},
   scrollTrigger:{trigger:root.current,start:'top top',end:'+=560%',scrub:2.4,pin:true,anticipatePin:1,invalidateOnRefresh:true}});
  tl.to(st,{f:71,ease:'none',duration:4,onUpdate:()=>draw(st.f)},0)
    .fromTo('.hero-visual',{scale:1.04,xPercent:3.5,rotate:-1.1},{scale:1.42,xPercent:-2.5,yPercent:-1.5,rotate:0.8,ease:'none',duration:4},0)
    .fromTo('.vignette',{opacity:.75},{opacity:1,ease:'none',duration:4},0)
    .fromTo('.zlabel',{autoAlpha:0,y:34,scale:.82,filter:`blur(${6*B}px)`},
      {autoAlpha:1,y:0,scale:1,filter:'blur(0px)',stagger:.22,duration:.9,ease:'power3.out'},1.05)
    .to('.zlabel',{autoAlpha:0,y:-26,scale:.9,filter:`blur(${5*B}px)`,stagger:.1,duration:.65,ease:'power2.inOut'},3.05)
    .fromTo('.scroll-hint',{autoAlpha:1,y:0},{autoAlpha:0,y:14,duration:.35,ease:'power2.in'},0);
  STAGES.forEach((_,i)=>{
   const sel=`.stage-${i}`,words=`${sel} .w`,rest=`${sel} .kicker,${sel} .sub,${sel} .cta`;
   if(i===0){
    tl.set(sel,{autoAlpha:1},0);
    // Intro plays on load (not scrubbed) so stage 1 is visible at scroll 0
    gsap.fromTo(words,{yPercent:115,rotate:4,filter:`blur(${10*B}px)`,autoAlpha:0},
      {yPercent:0,rotate:0,filter:'blur(0px)',autoAlpha:1,stagger:.08,duration:1.7,ease:'power3.out',delay:1.1});
    gsap.fromTo(rest,{y:26,autoAlpha:0,filter:`blur(${6*B}px)`},
      {y:0,autoAlpha:1,filter:'blur(0px)',stagger:.14,duration:1.4,ease:'power3.out',delay:1.45});
   }else{
    tl.set(sel,{autoAlpha:1},i-.02)
      .fromTo(words,{yPercent:115,rotate:4,filter:`blur(${10*B}px)`,autoAlpha:0},
        {yPercent:0,rotate:0,filter:'blur(0px)',autoAlpha:1,stagger:.1,duration:.8},i)
      .fromTo(rest,{y:26,autoAlpha:0,filter:`blur(${6*B}px)`},
        {y:0,autoAlpha:1,filter:'blur(0px)',stagger:.12,duration:.7},i+.12);
   }
   if(i<3){
    tl.fromTo(words,{yPercent:0,rotate:0,filter:'blur(0px)',autoAlpha:1},{yPercent:-90,rotate:-3,filter:`blur(${9*B}px)`,autoAlpha:0,stagger:.06,duration:.6,ease:'power2.inOut'},i+.58)
      .fromTo(rest,{y:0,autoAlpha:1,filter:'blur(0px)'},{y:-24,autoAlpha:0,filter:`blur(${6*B}px)`,stagger:.07,duration:.55,ease:'power2.inOut'},i+.58)
      .set(sel,{autoAlpha:0},i+1);
   }
  });
  // Gentle label float (inner span, so scrub owns the outer transform)
  const floats=gsap.utils.toArray('.zlabel span').map((el,i)=>
   gsap.to(el,{y:i%2?4:-4,x:i%2?-2:2,rotation:i%2?.6:-.6,duration:4.6+i*.8,ease:'sine.inOut',yoyo:true,repeat:-1}));
  // Butter parallax: quickTo = smoothed, frame-synced, no tween spam
  const vx=gsap.quickTo('.hero-visual','x',{duration:2,ease:'power3.out'}),
        vy=gsap.quickTo('.hero-visual','y',{duration:2,ease:'power3.out'}),
        sx=gsap.quickTo('.stage','x',{duration:2.2,ease:'power3.out'}),
        lx=gsap.quickTo('.zlabel','x',{duration:2.6,ease:'power3.out'});
  const mm=e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
   vx(x*-14);vy(y*-9);sx(x*8);lx(x*-20)};
  if(matchMedia('(pointer:fine)').matches)addEventListener('mousemove',mm,{passive:true});
  return()=>{removeEventListener('mousemove',mm);removeEventListener('resize',onResize);
   floats.forEach(f=>f.kill());stop();cancelIdleCallback&&cancelIdleCallback(idleId);clearTimeout(idleId);if(root.current)gsap.killTweensOf(root.current.querySelectorAll('*'));tl.scrollTrigger&&tl.scrollTrigger.kill(true);tl.kill()};
 },[]);
 return <section className="hero" ref={root}>
  <div className="hero-visual"><canvas ref={frames} className="frames"/><canvas ref={coral} className="coral"/></div>
  <div className="vignette"/>
  {STAGES.map((s,i)=><div key={s.h} className={`stage stage-${i}`}>
   <span className="kicker">{s.k}</span>
   <h1>{s.h.split(' ').map((w,j)=><span className="wmask" key={j}><span className="w">{w}&nbsp;</span></span>)}</h1>
   <p className="sub">{s.s}</p>
   <div className="cta">{s.b.map(([l,h],j)=><a key={l} className={j===0?'pill small-pill':'ghost small-ghost'} href={h}>{l}</a>)}</div>
  </div>)}
  <div className="scroll-hint">SCROLL ↓</div>
  {LABELS.map((l,i)=><span key={l} className={`zlabel z${i}`}><span>{l}</span></span>)}
 </section>}
