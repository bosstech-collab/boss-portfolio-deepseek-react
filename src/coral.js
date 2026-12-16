// Coral particle drift — delta-time based (same speed at any refresh rate),
// pauses off-screen / hidden tab, DPR capped for a steady 60fps.
export function initCoral(canvas,{reduced=false}={}){
 const ctx=canvas.getContext('2d');let W=0,H=0,pts=[],raf=0,t=0,last=performance.now(),visible=true;
 const resize=()=>{const d=Math.min(devicePixelRatio||1,1.5);
  W=canvas.clientWidth;H=canvas.clientHeight;canvas.width=W*d;canvas.height=H*d;
  ctx.setTransform(d,0,0,d,0,0);
  const n=W<700?650:1500;
  pts=Array.from({length:n},()=>{const a=Math.random()*6.283,r=Math.pow(Math.random(),.6);
   return{a,r,z:Math.random(),s:.6+Math.random()*1.8,m:Math.random(),
          sp:.14+Math.random()*.3,ph:Math.random()*6.283,tw:.6+Math.random()*1.4}})};
 resize();addEventListener('resize',resize);
 const io=new IntersectionObserver(e=>{visible=e[0].isIntersecting;last=performance.now()},{threshold:.02});
 io.observe(canvas);
 const draw=now=>{
  raf=requestAnimationFrame(draw);
  const dt=Math.min(.05,(now-last)/1000);last=now;
  if(!visible||document.hidden)return;
  t+=dt*(reduced?0:.55);
  ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='lighter';
  const cx=W*.62+Math.sin(t*.11)*W*.012,cy=H*.52+Math.cos(t*.09)*H*.012,R=Math.min(W,H)*.42;
  for(const p of pts){
   const a=p.a+t*p.sp*(.5+p.z);
   const rr=R*p.r*(1+.07*Math.sin(t*.9+p.ph));
   const x=cx+Math.cos(a)*rr+Math.sin(t*.5+p.ph)*10;
   const y=cy+Math.sin(a)*rr*.72+Math.cos(t*.42+p.ph)*8;
   const tw=.72+.28*Math.sin(t*p.tw+p.ph);
   const c=p.m<.5?'37,184,255':'176,77,255';
   ctx.fillStyle=`rgba(${c},${(.22+p.z*.6)*tw})`;
   ctx.beginPath();ctx.arc(x,y,p.s*(0.85+.3*tw),0,6.283);ctx.fill();
  }
 };
 raf=requestAnimationFrame(draw);
 return()=>{cancelAnimationFrame(raf);io.disconnect();removeEventListener('resize',resize)}}
