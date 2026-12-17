import{useEffect,useRef}from'react';
export const STATS=[[8991,'Clicks'],[757928,'Impressions'],[50,'Prospects'],[254,'Links checked'],[5,'Sites audited']];
// Counters count up slowly (2.2s ease-out) when scrolled into view, once.
function Counter({value}){
 const r=useRef();
 useEffect(()=>{const el=r.current;if(!el)return;
  const fmt=n=>Math.round(n).toLocaleString('en-US');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=fmt(value);return}
  let raf;const o=new IntersectionObserver(e=>e.forEach(x=>{
   if(!x.isIntersecting)return;o.disconnect();
   const t0=performance.now(),D=2200;
   const tick=now=>{const p=Math.min(1,(now-t0)/D),ez=1-Math.pow(1-p,3);
    el.textContent=fmt(value*ez);if(p<1)raf=requestAnimationFrame(tick)};
   raf=requestAnimationFrame(tick)}),{threshold:.35});
  o.observe(el);return()=>{o.disconnect();cancelAnimationFrame(raf)}},[value]);
 return <b ref={r}>0</b>}
export default function Stats(){return <div className="stats">{STATS.map(([n,l])=>
 <div className="card" key={l}><Counter value={n}/><span>{l}</span></div>)}</div>}
