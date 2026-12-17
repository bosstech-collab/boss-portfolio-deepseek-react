import{useEffect,useRef}from'react';
// Inner-page animated header: light particle orb canvas + slow gradient orb,
// title word-by-word reveal. Mobile-light: fewer particles, 30fps, DPR 1,
// pauses off-screen / hidden tab, static under reduced-motion.
export default function PageHead({kicker,title,lead}){
 const cv=useRef();
 useEffect(()=>{
  const c=cv.current;if(!c)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx=c.getContext('2d');let W=0,H=0,pts=[],raf=0,t=0,last=performance.now(),visible=true;
  const resize=()=>{W=c.clientWidth;H=c.clientHeight;c.width=W;c.height=H;
   const n=W<700?120:280;
   pts=Array.from({length:n},()=>{const a=Math.random()*6.283,r=Math.pow(Math.random(),.55);
    return{a,r,z:Math.random(),s:.7+Math.random()*1.7,m:Math.random(),
           sp:.05+Math.random()*.12,ph:Math.random()*6.283,tw:.5+Math.random()*1.1}})};
  resize();addEventListener('resize',resize);
  const io=new IntersectionObserver(e=>{visible=e[0].isIntersecting;last=performance.now()},{threshold:.02});
  io.observe(c);
  const draw=now=>{raf=requestAnimationFrame(draw);
   if(now-last<33)return;const dt=Math.min(.05,(now-last)/1000);last=now;
   if(!visible||document.hidden)return;
   t+=dt*(reduced?0:.22);
   ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='lighter';
   const cx=W*.78+Math.sin(t*.1)*W*.015,cy=H*.46+Math.cos(t*.08)*H*.02,R=Math.min(W,H)*.46;
   for(const p of pts){
    const a=p.a+t*p.sp*(.5+p.z);
    const rr=R*p.r*(1+.06*Math.sin(t*.8+p.ph));
    const x=cx+Math.cos(a)*rr+Math.sin(t*.45+p.ph)*8;
    const y=cy+Math.sin(a)*rr*.74+Math.cos(t*.38+p.ph)*6;
    const tw=.7+.3*Math.sin(t*p.tw+p.ph);
    const col=p.m<.5?'37,184,255':'176,77,255';
    ctx.fillStyle=`rgba(${col},${(.2+p.z*.6)*tw})`;
    ctx.beginPath();ctx.arc(x,y,p.s*(0.85+.3*tw),0,6.283);ctx.fill();
   }};
  raf=requestAnimationFrame(draw);
  return()=>{cancelAnimationFrame(raf);io.disconnect();removeEventListener('resize',resize)};
 },[]);
 return <header className="page-head">
  <div className="page-orb" aria-hidden="true"/>
  <canvas ref={cv} className="page-canvas" aria-hidden="true"/>
  <div className="particle-boss">BOSS</div>
  {kicker&&<span className="page-kicker">{kicker}</span>}
  <h1 className="ptitle">{title.split(' ').map((w,i)=>
   <span className="wmask" key={i}><span className="pw" style={{animationDelay:(0.15+i*0.16)+'s'}}>{w}&nbsp;</span></span>)}</h1>
  {lead&&<p className="lead page-lead">{lead}</p>}
 </header>}
