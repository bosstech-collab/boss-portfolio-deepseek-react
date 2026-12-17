import{useEffect,useRef,useState}from'react';
import gsap from'gsap';import{ScrollTrigger}from'gsap/ScrollTrigger';import Lenis from'lenis';gsap.registerPlugin(ScrollTrigger);let lenis=null;
import Nav from'./components/Nav.jsx';import Footer from'./components/Footer.jsx';
import Home from'./pages/Home.jsx';import About from'./pages/About.jsx';import SEO from'./pages/SEO.jsx';
import Services from'./pages/Services.jsx';import Development from'./pages/Development.jsx';
import Gaming from'./pages/Gaming.jsx';import Contact from'./pages/Contact.jsx';
const PAGES={'#/':Home,'#/about':About,'#/seo':SEO,'#/services':Services,'#/development':Development,'#/gaming':Gaming,'#/contact':Contact};
const norm=()=>{let h=(location.hash||'#/').toLowerCase().replace(/\/+$/,'');if(h===''||h==='#')h='#/';return PAGES[h]?h:'#/'};
export default function App(){
 const[route,setRoute]=useState(norm);const[done,setDone]=useState(false);const num=useRef(),bar=useRef();
 useEffect(()=>{const t0=performance.now(),D=700;let raf;
  const tick=now=>{const p=Math.min(1,(now-t0)/D),e=1-Math.pow(1-p,3);
   if(num.current)num.current.textContent=Math.round(e*100)+'%';
   if(bar.current)bar.current.style.transform=`scaleX(${e})`;
   if(p<1)raf=requestAnimationFrame(tick);else setTimeout(()=>setDone(true),120)};
  raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf)},[]);
 useEffect(()=>{if(!matchMedia('(pointer:fine)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let card=null,tx=0,ty=0,cx=0,cy=0,raf,running=false;
  const loop=()=>{cx+=(tx-cx)*.09;cy+=(ty-cy)*.09;
   if(card)card.style.transform=`perspective(900px) rotateY(${cx*10}deg) rotateX(${-cy*10}deg) scale(1.02)`;
   if(card&&(Math.abs(tx-cx)>.001||Math.abs(ty-cy)>.001))raf=requestAnimationFrame(loop);else running=false};
  const mv=e=>{const c=e.target.closest('.card');
   if(c!==card){if(card){card.classList.remove('tilting');card.style.transform=''}card=c;cx=cy=0;if(card)card.classList.add('tilting')}
   if(!card)return;const r=card.getBoundingClientRect();
   tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;
   if(!running){running=true;raf=requestAnimationFrame(loop)}};
  addEventListener('mousemove',mv,{passive:true});
  return()=>{removeEventListener('mousemove',mv);cancelAnimationFrame(raf)}},[]);
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  lenis=new Lenis({duration:1.25,smoothWheel:true,touchMultiplier:1.2});
  lenis.on('scroll',ScrollTrigger.update);
  const raf=t=>lenis.raf(t*1000);gsap.ticker.add(raf);gsap.ticker.lagSmoothing(0);
  return()=>{gsap.ticker.remove(raf);lenis.destroy();lenis=null}},[]);
 useEffect(()=>{const f=()=>setRoute(norm());
  addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
 useEffect(()=>{const id=requestAnimationFrame(()=>{
   if(route!=='#/')ScrollTrigger.getAll().forEach(t=>t.kill(true));
   if(lenis)lenis.scrollTo(0,{immediate:true});scrollTo({top:0,left:0,behavior:'instant'});
   requestAnimationFrame(()=>ScrollTrigger.refresh())});
  return()=>cancelAnimationFrame(id)},[route]);
 const Page=PAGES[route]||Home;
 return <>{!done&&<div className="loader"><div className="loader-logo">BOSS®</div>
  <div className="loader-num" ref={num}>0%</div>
  <div className="loader-track"><div ref={bar} style={{width:'100%',transform:'scaleX(0)'}}/></div></div>}
  <Nav route={route}/><main key={route}><Page/></main><Footer/></>}
