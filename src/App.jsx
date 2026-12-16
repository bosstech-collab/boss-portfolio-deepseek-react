import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ParticleType } from './components/ParticleType.jsx';
import NeonReflex from './components/NeonReflex.jsx';
import { initCoral } from './coral.js';
import { SEO_STATS, SERVICES, PROCESS, TOOLS, PROJECTS, SHORTS } from './data.js';

gsap.registerPlugin(ScrollTrigger);
const WA='https://wa.me/923076411099';
const waMsg=(s)=>`${WA}?text=${encodeURIComponent('Assalam o Alaikum BOSS, mujhe '+s+' chahiye')}`;
const PHONE='03076411099';

const PAGES=[
 {id:'home',label:'Home',href:'#/'},
 {id:'about',label:'About',href:'#/about'},
 {id:'seo',label:'SEO',href:'#/seo'},
 {id:'services',label:'Services',href:'#/services'},
 {id:'development',label:'Development',href:'#/development'},
 {id:'gaming',label:'Gaming',href:'#/gaming'},
 {id:'contact',label:'Contact',href:'#/contact'},
];
function pageFromHash(){
 const h=window.location.hash.replace(/^#\/?/,'').split('/')[0].toLowerCase();
 return PAGES.some(p=>p.id===h)?h:'home';
}

const MAIN3=[
 {name:'TECHNICAL SEO',icon:'SEO',desc:'Full audit, fixes aur ranking plan — proof ke saath.'},
 {name:'GUEST POSTS',icon:'GP',desc:'Real sites par outreach aur quality backlinks.'},
 {name:'WHATSAPP BOTS',icon:'WA',desc:'Boss-md style bots jo clients ko auto reply karein.'},
];
const SERVICE_DETAILS={
 'Technical SEO Audit':'Site ki poori technical checking — indexing, speed, structure, errors — phir clear fixes ki list jo ranking ko rok rahi hoti hai.',
 'Local SEO':'Gujrat aur apne sheher ke clients ke liye Google par nazar aana — local search mein business ko upar lana.',
 'Guest Posts':'Real, relevant sites par outreach karke quality articles aur backlinks — spam links nahi, proof ke saath.',
 'Website Build':'Fast, mobile-friendly website jo client ko impress kare aur Google ko bhi pasand aaye.',
 'Speed':'Slow site = khoya hua client. Loading time kam karke pages ko tez aur smooth banana.',
 'Content':'Search intent ke mutabiq content jo rank bhi kare aur parhne wale ko client bhi banaye.',
 'WhatsApp Bots':'Auto-reply bots jo clients ke messages ka jawab dein — Boss-md aur YASIYA-MD jaisi JavaScript bots.',
 'Cinematic Shorts':'Gaming aur brand ke liye cinematic vertical shorts — GAMER X8 style editing.',
};
const PROCESS_DETAILS=[
 'Pehle free check — aapki site dekh kar asal problems aur mauqe bataye jate hain.',
 'Phir clear plan — kya fix hoga, kya rank karega, kis order mein.',
 'Kaam shuru — build, fix aur rank, step by step.',
 'Proof — numbers aur results ke saath report, sirf baatein nahi.',
];
const FRAMES=72;
const frameSrc=i=>`/frames/frame_${String(i+1).padStart(3,'0')}.jpg`;

function PageHead({eyebrow,title,em,intro}){
 return(<header className="page-head">
  <div className="page-particles"><ParticleType text="BOSS" className="page-particle-type"/></div>
  <span className="eyebrow">{eyebrow}</span>
  <h1>{title} <em>{em}</em></h1>
  <p>{intro}</p>
 </header>);
}
function CtaBand({text='Free website check ke liye abhi message karo.'}){
 return(<section className="contact page-cta">
  <span className="eyebrow">CLIENT BANNA HAI?</span>
  <h2>LET'S GET<br/><em>YOU RANKED.</em></h2>
  <p>{text}</p>
  <div className="cta-row center-row">
   <a className="btn-orange big" href={WA} target="_blank" rel="noreferrer">WhatsApp: {PHONE}</a>
   <a className="btn-ghost big" href="tel:+923076411099">Call karo</a>
  </div>
 </section>);
}
function StatsGrid(){
 return(<div className="stats">{SEO_STATS.map(s=><div key={s.label}><b>{s.value.toLocaleString()}</b><span>{s.label}</span></div>)}</div>);
}
function ProcessTools(){
 return(<>
  <div className="process">{PROCESS.map((p,i)=><div key={p}><b>0{i+1}</b>{p}<p className="process-desc">{PROCESS_DETAILS[i]}</p></div>)}</div>
  <h3 className="sub-head">TOOLS <em>JO USE HOTE HAIN</em></h3>
  <div className="tools">{TOOLS.map(t=><span key={t}>{t}</span>)}</div>
 </>);
}

export default function App(){
 const scrubRef=useRef(null); const canvasRef=useRef(null); const glRef=useRef(null);
 const [load,setLoad]=useState(0); const [loaded,setLoaded]=useState(false);
 const [page,setPage]=useState(()=>pageFromHash());

 useEffect(()=>{
  const onHash=()=>{setPage(pageFromHash());window.scrollTo(0,0);};
  window.addEventListener('hashchange',onHash);
  return ()=>window.removeEventListener('hashchange',onHash);
 },[]);
 useEffect(()=>{document.title=`BOSS — Abdur Rehman | ${PAGES.find(p=>p.id===page).label}`;},[page]);

 useEffect(()=>{
  const reducedL=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reducedL){setLoad(100);setLoaded(true);return;}
  let n=0;const iv=setInterval(()=>{n=Math.min(100,n+Math.ceil(Math.random()*26));setLoad(n);if(n>=100){clearInterval(iv);setTimeout(()=>setLoaded(true),250);}},55);
  return ()=>clearInterval(iv);
 },[]);

 // Coral GPU particle field — home hero only
 useEffect(()=>{
  if(page!=='home'||!glRef.current) return;
  const stop3d=initCoral(glRef.current);
  return stop3d;
 },[page]);

 // 3D tilt cards — every page
 useEffect(()=>{
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tiltEls=[...document.querySelectorAll('.pick-item')];
  const handlers=tiltEls.map(el=>{
    const move=e=>{if(reduced)return;const r=el.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${x*14}deg) rotateX(${-y*12}deg) translateY(-6px)`;el.style.setProperty('--mx',((x+.5)*100)+'%');el.style.setProperty('--my',((y+.5)*100)+'%');};
    const leave=()=>{el.style.transform='';};
    el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);
    return [el,move,leave];
  });
  return ()=>handlers.forEach(([el,m,l])=>{el.removeEventListener('pointermove',m);el.removeEventListener('pointerleave',l);});
 },[page]);

 // ASCEND frame scrub — home only
 useEffect(()=>{
  if(page!=='home') return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas=canvasRef.current; if(!canvas) return;
  const ctx2=canvas.getContext('2d');
  const imgs=[]; let loadedCount=0;
  const state={frame:0};
  const draw=(idx)=>{
    const img=imgs[Math.max(0,Math.min(FRAMES-1,Math.round(idx)))];
    if(!img||!img.complete||!img.naturalWidth) return;
    const cw=canvas.width=canvas.clientWidth*devicePixelRatio, ch=canvas.height=canvas.clientHeight*devicePixelRatio;
    const sc=Math.max(cw/img.naturalWidth,ch/img.naturalHeight);
    const w=img.naturalWidth*sc,h=img.naturalHeight*sc;
    ctx2.drawImage(img,(cw-w)/2,(ch-h)/2,w,h);
  };
  for(let i=0;i<FRAMES;i++){const im=new Image();im.src=frameSrc(i);im.onload=()=>{loadedCount++;if(i===0)draw(0)};imgs.push(im)}
  const onResize=()=>draw(state.frame); window.addEventListener('resize',onResize);
  if(reduced){ draw(0); return ()=>window.removeEventListener('resize',onResize); }
  const ctx=gsap.context(()=>{
   const tl=gsap.timeline({scrollTrigger:{trigger:scrubRef.current,start:'top top',end:'bottom bottom',scrub:0.6}});
   tl.to(state,{frame:FRAMES-1,ease:'none',duration:10,onUpdate:()=>draw(state.frame)},0)
     .to('.stage-1',{opacity:0,y:-70,duration:1.6},1.2)
     .fromTo('.stage-2',{opacity:0,y:70},{opacity:1,y:0,duration:1.4},2.6)
     .to('.stage-2',{opacity:0,y:-70,duration:1.2},4.6)
     .fromTo('.zlabel',{opacity:0,x:-50},{opacity:1,x:0,stagger:0.9,duration:0.8},5.2)
     .fromTo('.stage-3',{opacity:0,scale:0.85},{opacity:1,scale:1,duration:1.4},7.8);
   gsap.utils.toArray('.reveal').forEach(el=>gsap.from(el,{y:60,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 85%'}}));
  });
  return ()=>{ctx.revert();window.removeEventListener('resize',onResize)};
 },[page]);

 return(<div className="site">
  <div className={"loader"+(loaded?" done":"")} aria-hidden={loaded}><div className="loader-logo">BOSS®</div><div className="loader-num">{load}%</div></div>
  <div className="vignette" aria-hidden="true"/>
  <header className="nav">
    <a className="logo" href="#/">BOSS®</a>
    <nav>{PAGES.map(p=><a key={p.id} href={p.href} className={page===p.id?'active':''} aria-current={page===p.id?'page':undefined}>{p.label}</a>)}</nav>
    <div className="nav-right"><a className="phone-ico" href="tel:+923076411099" aria-label="Call">📞</a><a className="btn-orange" href={WA} target="_blank" rel="noreferrer">WhatsApp karo</a></div>
  </header>
  <nav className="mobile-nav" aria-label="Pages">
    {PAGES.map(p=><a key={p.id} href={p.href} className={page===p.id?'active':''}>{p.label}</a>)}
  </nav>

  <main id="main">
  {page==='home' && (<>
  <div className="scrub-wrap" ref={scrubRef}><section className="scrub">
    <canvas ref={canvasRef} className="scrub-canvas" aria-hidden="true"/><canvas ref={glRef} className="gl-canvas" aria-hidden="true"/>
    <div className="scrub-shade"/>
    <div className="stage stage-1">
      <span className="badge"><i/> OPEN FOR CLIENTS · GUJRAT, PAKISTAN</span>
      <h1>BUILT TO<br/><em>RANK.</em></h1>
      <p>Abdur Rehman — Technical SEO, guest posts, websites aur WhatsApp bots. Barak Software, Gujrat se, proof ke saath kaam.</p>
      <div className="cta-row"><a className="btn-orange big" href={waMsg('free SEO check')} target="_blank" rel="noreferrer">Free Check →</a><a className="btn-ghost big" href="#/services">View services</a></div>
      <div className="hero-stats"><div><b>8,991</b><span>Clicks</span></div><div><b>757,928</b><span>Impressions</span></div><div><b>{PHONE}</b><span>Call / WhatsApp</span></div></div>
    </div>
    <div className="stage stage-2"><span className="eyebrow">01 / THE CRAFT</span><h2>ENERGY IN.<br/><em>MOMENTUM OUT.</em></h2><p>Scroll karo — camera BOSS visual ke andar zoom karega, bilkul cinematic product film ki tarah.</p></div>
    <div className="zlabel zl1">TECHNICAL SEO</div>
    <div className="zlabel zl2">GUEST POSTS</div>
    <div className="zlabel zl3">WHATSAPP BOTS</div>
    <div className="stage stage-3"><ParticleType text="BOSS" className="stage-particles"/><p className="stage-3-sub">SEO · GAMING · AVATAR</p></div>
    <div className="scroll-cue">SCROLL ↓</div>
  </section></div>

  <section className="pick">
    <span className="eyebrow">BESTSELLERS</span>
    <h2>PICK YOUR <em>SERVICE.</em></h2>
    <div className="pick-grid">
      {MAIN3.map(s=>(<article className="pick-item reveal" key={s.name}>
        <div className="pick-visual"><span>{s.icon}</span><i className="pick-glow"/></div>
        <h3>{s.name}</h3><p>{s.desc}</p>
        <a className="plus" href={waMsg(s.name)} target="_blank" rel="noreferrer" aria-label={'WhatsApp for '+s.name}>+</a>
      </article>))}
    </div>
    <div className="more-services">{SERVICES.slice(3).map(s=><a key={s} href={waMsg(s)} target="_blank" rel="noreferrer">{s} <b>+</b></a>)}</div>
    <p className="center page-link-row"><a className="btn-ghost big" href="#/services">Saari services dekho →</a></p>
  </section>

  <section className="band seo-band reveal">
    <span className="eyebrow">PROOF, NOT PROMISES</span><h2>SEO <em>RESULTS.</em></h2>
    <StatsGrid/>
    <p className="center page-link-row"><a className="btn-ghost big" href="#/seo">SEO ki full details →</a></p>
  </section>

  <section className="band explore-band reveal">
    <span className="eyebrow">POORI WEBSITE</span><h2>EXPLORE <em>BOSS.</em></h2>
    <div className="explore-grid">
      <a className="explore-card" href="#/about"><b>ABOUT</b><span>Abdur Rehman — Barak Software, Gujrat. SEO + Gaming + Avatar.</span><i>→</i></a>
      <a className="explore-card" href="#/seo"><b>SEO RESULTS</b><span>8,991 clicks, 757,928 impressions, GrazePet outreach proof.</span><i>→</i></a>
      <a className="explore-card" href="#/services"><b>SERVICES</b><span>8 services, 4-step process, 12 tools — sab details.</span><i>→</i></a>
      <a className="explore-card" href="#/development"><b>DEVELOPMENT</b><span>Boss-md, YASIYA-MD WhatsApp bots aur GitHub kaam.</span><i>→</i></a>
      <a className="explore-card" href="#/gaming"><b>GAMING</b><span>GAMER X8 — @gamerx8034-s2w, cinematic shorts aur game.</span><i>→</i></a>
      <a className="explore-card" href="#/contact"><b>CONTACT</b><span>Call / WhatsApp {PHONE} — free check ke liye message karo.</span><i>→</i></a>
    </div>
  </section>
  <CtaBand/>
  </>)}

  {page==='about' && (<div className="page">
    <PageHead eyebrow="ABOUT BOSS" title="ABDUR" em="REHMAN."
      intro="Gujrat, Pakistan se SEO specialist, developer aur gaming creator. Barak Software ke peeche wala banda — jo kaam proof ke saath karta hai."/>
    <section className="band">
      <span className="eyebrow">KAUN HAI BOSS?</span><h2>SEO · GAMING · <em>AVATAR.</em></h2>
      <div className="text-cols">
        <p><b>Abdur Rehman</b> — sab use <b>BOSS</b> kehte hain. Uska kaam teen cheezon par khada hai: <b>Technical SEO</b> jo sites ko Google mein upar le jaye, <b>development</b> jo WhatsApp bots aur websites banaye, aur <b>gaming content</b> jo GAMER X8 channel par cinematic shorts ki surat mein aata hai.</p>
        <p>Apni company <b>Barak Software</b> Gujrat se chalti hai — local businesses ki websites check karna, unki SEO theek karna aur unhein clients lana is kaam ka dil hai. Har kaam ke peeche ek hi usool hai: <b>proof, not promises</b> — numbers dikhao, baatein kam karo.</p>
        <p>Avatar aur video side par bhi wahi pehchan hai — realistic, cinematic, apni shakal apni marzi. SEO ho ya short video, style ek hi hai: dark, premium, aur yaad rehne wala.</p>
      </div>
      <div className="fact-grid">
        <div className="fact"><b>Naam</b><span>Abdur Rehman (BOSS)</span></div>
        <div className="fact"><b>Company</b><span>Barak Software</span></div>
        <div className="fact"><b>Sheher</b><span>Gujrat, Pakistan</span></div>
        <div className="fact"><b>Kaam</b><span>Technical SEO · Guest Posts · Websites · WhatsApp Bots</span></div>
        <div className="fact"><b>Gaming</b><span>GAMER X8 — @gamerx8034-s2w</span></div>
        <div className="fact"><b>GitHub</b><span>bosstech-collab</span></div>
        <div className="fact"><b>Call / WhatsApp</b><span>{PHONE}</span></div>
        <div className="fact"><b>Status</b><span>Open for clients</span></div>
      </div>
    </section>
    <section className="band seo-band">
      <span className="eyebrow">NUMBERS BOLTE HAIN</span><h2>PROOF <em>PEHLE.</em></h2>
      <StatsGrid/>
      <p className="center page-link-row"><a className="btn-ghost big" href="#/seo">SEO results ki details →</a></p>
    </section>
    <section className="band">
      <span className="eyebrow">KAISE KAAM HOTA HAI</span><h2>PROCESS <em>& TOOLS.</em></h2>
      <ProcessTools/>
    </section>
    <CtaBand text="Apni website ka free check chahiye? BOSS ko message karo."/>
  </div>)}

  {page==='seo' && (<div className="page">
    <PageHead eyebrow="SEO RESULTS" title="PROOF, NOT" em="PROMISES."
      intro="Ye numbers asal kaam ke hain — clicks, impressions, prospects aur checked links. GrazePet jaisi sites ke liye outreach aur SEO, har step proof ke saath."/>
    <section className="band seo-band">
      <span className="eyebrow">ASAL NUMBERS</span><h2>SEO <em>RESULTS.</em></h2>
      <StatsGrid/>
      <div className="text-cols">
        <p><b>8,991 clicks</b> aur <b>757,928 impressions</b> — ye Google Search Console ke asal numbers hain, andaze nahi. Matlab site search mein nazar bhi aa rahi hai aur log click bhi kar rahe hain.</p>
        <p><b>50 prospects</b> outreach ke liye tayyar kiye gaye aur <b>254 links</b> check hue — guest post outreach mein har site ko pehle parakha jata hai, phir pitch bheji jati hai. <b>5 sites</b> ka full audit bhi is kaam ka hissa raha hai.</p>
      </div>
    </section>
    <section className="band">
      <span className="eyebrow">GRAZEPET OUTREACH</span><h2>GUEST POST <em>SYSTEM.</em></h2>
      <div className="text-cols">
        <p><b>GrazePet</b> ke liye guest post outreach ek proper system se chalti hai: pehle relevant pet sites dhoondhna, phir unki quality check karna, phir personal pitch bhejna — aur har submission ka proof rakhna.</p>
        <p>Quality par koi compromise nahi: spam sites, paid link farms aur irrelevant blogs reject. Sirf wohi links jo asal mein ranking aur trust dono banayein.</p>
      </div>
      <div className="fact-grid">
        <div className="fact"><b>Clicks</b><span>8,991</span></div>
        <div className="fact"><b>Impressions</b><span>757,928</span></div>
        <div className="fact"><b>Prospects</b><span>50</span></div>
        <div className="fact"><b>Links checked</b><span>254</span></div>
        <div className="fact"><b>Sites audited</b><span>5</span></div>
        <div className="fact"><b>Focus</b><span>Technical SEO · Guest Posts · Local SEO</span></div>
      </div>
    </section>
    <section className="band">
      <span className="eyebrow">AAPKI SITE KE LIYE</span><h2>PROCESS <em>& TOOLS.</em></h2>
      <ProcessTools/>
      <p className="center page-link-row"><a className="btn-ghost big" href="#/services">SEO services dekho →</a></p>
    </section>
    <CtaBand text="Apni site ke numbers bhi aise chahiyein? Free check se shuru karo."/>
  </div>)}

  {page==='services' && (<div className="page">
    <PageHead eyebrow="SERVICES" title="PICK YOUR" em="SERVICE."
      intro="Aath services, ek hi maqsad — aapki website rank kare, client laye, aur proof ke saath grow kare. Jo chahiye, WhatsApp par bata do."/>
    <section className="pick">
      <span className="eyebrow">SAB SERVICES</span>
      <h2>8 SERVICES, <em>EK BOSS.</em></h2>
      <div className="pick-grid service-grid">
        {SERVICES.map((s,i)=>(<article className="pick-item" key={s}>
          <div className="pick-visual small"><span>{String(i+1).padStart(2,'0')}</span></div>
          <h3>{s.toUpperCase()}</h3><p>{SERVICE_DETAILS[s]}</p>
          <a className="plus" href={waMsg(s)} target="_blank" rel="noreferrer" aria-label={'WhatsApp for '+s}>+</a>
        </article>))}
      </div>
    </section>
    <section className="band process-band">
      <span className="eyebrow">HOW IT WORKS</span><h2>PROCESS <em>& TOOLS.</em></h2>
      <ProcessTools/>
    </section>
    <CtaBand text="Confuse ho konsi service chahiye? Free check mein BOSS khud bata dega."/>
  </div>)}

  {page==='development' && (<div className="page">
    <PageHead eyebrow="DEVELOPMENT" title="BUILT BY" em="BOSS."
      intro="JavaScript WhatsApp bots, websites aur tools — code jo asal mein chalta hai. Boss-md aur YASIYA-MD is kaam ki pehchan hain."/>
    <section className="band dev-band">
      <span className="eyebrow">PROJECTS</span><h2>CODE <em>JO CHALTA HAI.</em></h2>
      <div className="pick-grid">
        {PROJECTS.map(p=>(<article className="pick-item" key={p.name}>
          <div className="pick-visual small"><span>{p.name.slice(0,2).toUpperCase()}</span></div>
          <h3>{p.name}</h3><p>{p.desc}</p>
        </article>))}
      </div>
      <div className="text-cols">
        <p><b>Boss-md</b> aur <b>YASIYA-MD</b> — dono JavaScript mein bane WhatsApp bots hain jo messages ka auto jawab, commands aur client handling karte hain. Business ke liye aisa bot matlab: client kabhi waiting mein nahi rehta.</p>
        <p><b>Barak Software</b> Gujrat ki apni software company hai — websites, SEO aur bots ek hi chhat ke neeche. Aur saara code <b>GitHub</b> par hai: <b>bosstech-collab</b>.</p>
      </div>
      <p className="center page-link-row">
        <a className="btn-orange big" href="https://github.com/bosstech-collab" target="_blank" rel="noreferrer">GitHub: bosstech-collab</a>
        <a className="btn-ghost big" href={waMsg('WhatsApp bot')} target="_blank" rel="noreferrer">Bot banwana hai?</a>
      </p>
      <div className="fact-grid">
        <div className="fact"><b>Boss-md</b><span>WhatsApp bot — JavaScript</span></div>
        <div className="fact"><b>YASIYA-MD</b><span>WhatsApp bot — JavaScript</span></div>
        <div className="fact"><b>Barak Software</b><span>Software company — Gujrat</span></div>
        <div className="fact"><b>GitHub</b><span>bosstech-collab</span></div>
      </div>
    </section>
    <section className="band">
      <span className="eyebrow">DEV TOOLS</span><h2>STACK <em>& TOOLS.</em></h2>
      <div className="tools">{TOOLS.map(t=><span key={t}>{t}</span>)}</div>
    </section>
    <CtaBand text="Apne business ke liye WhatsApp bot ya website chahiye? Message karo."/>
  </div>)}

  {page==='gaming' && (<div className="page">
    <PageHead eyebrow="GAMING" title="GAMER" em="X8."
      intro="@gamerx8034-s2w — cinematic gaming shorts. GTA ki duniya, serious stream style, har short ek chhoti film."/>
    <section className="band gaming-band">
      <span className="eyebrow">YOUTUBE SHORTS</span><h2>WATCH <em>THE SHORTS.</em></h2>
      <p className="center muted">GAMER X8 · @gamerx8034-s2w</p>
      <div className="shorts">{SHORTS.map(s=><a key={s.url} href={s.url} target="_blank" rel="noreferrer">▶ {s.title}</a>)}</div>
      <div className="text-cols">
        <p><b>GAMER X8</b> par GTA 5, GTA 6 aur Assassin's Creed ke cinematic shorts aate hain — real gameplay look, serious gaming-stream style, koi cartoon bakwaas nahi.</p>
        <p>Neeche chhota sa <b>Neon Reflex</b> game bhi hai — target par click karo, apni speed check karo. Aur shorts dekhne ke liye upar wale buttons dabao.</p>
      </div>
      <NeonReflex/>
    </section>
    <CtaBand text="Apne brand ke liye cinematic shorts chahiyein? BOSS se baat karo."/>
  </div>)}

  {page==='contact' && (<div className="page">
    <PageHead eyebrow="CONTACT" title="LET'S GET YOU" em="RANKED."
      intro="Free website check ke liye abhi call ya WhatsApp karo. Gujrat se ho ya kahin se bhi — BOSS jawab dega."/>
    <section className="contact">
      <span className="eyebrow">CALL / WHATSAPP</span>
      <h2 className="contact-phone">{PHONE}</h2>
      <p>Ek message mein bata do: website ka link aur kya chahiye — SEO, guest posts, website ya WhatsApp bot.</p>
      <div className="cta-row center-row">
        <a className="btn-orange big" href={WA} target="_blank" rel="noreferrer">WhatsApp karo</a>
        <a className="btn-ghost big" href="tel:+923076411099">Call karo</a>
      </div>
      <div className="fact-grid">
        <div className="fact"><b>Naam</b><span>Abdur Rehman (BOSS)</span></div>
        <div className="fact"><b>Company</b><span>Barak Software, Gujrat</span></div>
        <div className="fact"><b>Number</b><span>{PHONE}</span></div>
        <div className="fact"><b>GitHub</b><span>bosstech-collab</span></div>
        <div className="fact"><b>Gaming</b><span>GAMER X8 — @gamerx8034-s2w</span></div>
        <div className="fact"><b>Status</b><span>Open for clients</span></div>
      </div>
    </section>
    <section className="band">
      <span className="eyebrow">KIS KE LIYE MESSAGE KARO?</span><h2>PICK YOUR <em>SERVICE.</em></h2>
      <div className="more-services">{SERVICES.map(s=><a key={s} href={waMsg(s)} target="_blank" rel="noreferrer">{s} <b>+</b></a>)}</div>
      <p className="center page-link-row"><a className="btn-orange big" href={waMsg('free SEO check')} target="_blank" rel="noreferrer">Hire BOSS — Free Check →</a></p>
    </section>
  </div>)}
  </main>
  <footer>BOSS® — Abdur Rehman · Barak Software, Gujrat · <a href="tel:+923076411099">{PHONE}</a>
    <div className="footer-nav">{PAGES.map(p=><a key={p.id} href={p.href}>{p.label}</a>)}</div>
  </footer>
 </div>);
}
