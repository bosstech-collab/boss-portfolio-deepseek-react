import{useEffect,useRef}from'react';
// Animated section heading: kicker fades, title words rise one by one (slow).
export default function SectionHead({kicker,title,sub}){
 const r=useRef();
 useEffect(()=>{const el=r.current;if(!el)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.classList.add('in');return}
  const o=new IntersectionObserver(e=>e.forEach(x=>{
   if(x.isIntersecting){el.classList.add('in');o.disconnect()}}),
   {threshold:.25,rootMargin:'0px 0px -4% 0px'});
  o.observe(el);return()=>o.disconnect()},[]);
 return <div className="shead" ref={r}><span>{kicker}</span>
  <h2>{title.split(' ').map((w,i)=>
   <span className="wmask" key={i}><span className="sw" style={{transitionDelay:(i*0.14)+'s'}}>{w}&nbsp;</span></span>)}</h2>
  {sub&&<p>{sub}</p>}</div>}
