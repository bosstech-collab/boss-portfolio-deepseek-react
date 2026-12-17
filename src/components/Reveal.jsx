import{useEffect,useRef}from'react';
// Section reveal: rises + un-blurs once, slightly before fully in view.
// Children cards/chips stagger in via CSS (.reveal.in .card nth-child delays).
export default function Reveal({children,delay=0,className=''}){
 const r=useRef();
 useEffect(()=>{const el=r.current;if(!el)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.classList.add('in');return}
  const o=new IntersectionObserver(e=>e.forEach(x=>{
   if(x.isIntersecting){el.style.transitionDelay=delay+'ms';el.classList.add('in');o.disconnect()}}),
   {threshold:.08,rootMargin:'0px 0px -4% 0px'});
  o.observe(el);return()=>o.disconnect()},[delay]);
 return <div ref={r} className={'reveal '+className}>{children}</div>}
