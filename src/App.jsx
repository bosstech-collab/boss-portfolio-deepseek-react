import{useEffect,useState}from'react';import Nav from'./components/Nav.jsx';import Footer from'./components/Footer.jsx';
import Home from'./pages/Home.jsx';import About from'./pages/About.jsx';import SEO from'./pages/SEO.jsx';import Services from'./pages/Services.jsx';import Development from'./pages/Development.jsx';import Gaming from'./pages/Gaming.jsx';import Contact from'./pages/Contact.jsx';
const PAGES={'#/':Home,'#/about':About,'#/seo':SEO,'#/services':Services,'#/development':Development,'#/gaming':Gaming,'#/contact':Contact};
export default function App(){
 const[route,setRoute]=useState(location.hash||'#/');const[load,setLoad]=useState(0);const[done,setDone]=useState(false);
 // Loader: rAF count with ease-out, then a soft fade/scale exit (no hard cut)
 useEffect(()=>{const t0=performance.now(),D=1150;let raf;
  const tick=now=>{const p=Math.min(1,(now-t0)/D),e=1-Math.pow(1-p,3);
   setLoad(Math.round(e*100));
   if(p<1)raf=requestAnimationFrame(tick);
   else setTimeout(()=>setDone(true),180)};
  raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf)},[]);
 // Card tilt: target + lerped current in one rAF loop = liquid, no snapping
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let card=null,tx=0,ty=0,cx=0,cy=0,raf,running=false;
  const loop=()=>{cx+=(tx-cx)*.09;cy+=(ty-cy)*.09;
   if(card)card.style.transform=`perspective(900px) rotateY(${cx*13}deg) rotateX(${-cy*13}deg) translateY(${-6*Math.max(Math.abs(cx),Math.abs(cy))*2}px) scale(1.02)`;
   if(card||Math.abs(tx-cx)>.001||Math.abs(ty-cy)>.001)raf=requestAnimationFrame(loop);
   else running=false};
  const start=()=>{if(!running){running=true;raf=requestAnimationFrame(loop)}};
  const mv=e=>{const c=e.target.closest('.card');
   if(c!==card){if(card){card.classList.remove('tilting');card.style.transform=''}card=c;cx=cy=0;
    if(card)card.classList.add('tilting')}
   if(!card){tx=ty=0;return}
   const r=card.getBoundingClientRect();
   tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;start()};
  const leave=()=>{if(card){card.classList.remove('tilting');card.style.transform=''}card=null;tx=ty=0};
  addEventListener('mousemove',mv,{passive:true});addEventListener('mouseleave',leave);
  return()=>{removeEventListener('mousemove',mv);removeEventListener('mouseleave',leave);cancelAnimationFrame(raf)}},[]);
 useEffect(()=>{const f=()=>{setRoute(location.hash||'#/');scrollTo({top:0,left:0,behavior:'instant'})};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
 const Page=PAGES[route]||Home;
 return <>{!done&&<div className={'loader'+(load>=100?' out':'')}><div className="loader-logo">BOSS®</div><div className="loader-num">{load}%</div><div className="loader-track"><div style={{width:load+'%'}}/></div></div>}<Nav route={route}/><main><Page/></main><Footer/></>}
