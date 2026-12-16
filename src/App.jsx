import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ParticleType } from './components/ParticleType.jsx';
import NeonReflex from './components/NeonReflex.jsx';
import SeoResults from './components/SeoResults.jsx';
import { initHero3D } from './hero3d.js';
import { SEO_STATS, SERVICES, PROCESS, TOOLS, PROJECTS, SHORTS } from './data.js';

const PAGES = [
  ['home', 'Home'], ['about', 'About'], ['seo', 'SEO Results'], ['services', 'Services'],
  ['development', 'Development'], ['gaming', 'Gaming'], ['contact', 'Contact'],
];

const SERVICE_DESC = {
  'Technical SEO Audit': 'Full-site crawl, indexation, speed and structure checks — every issue listed with proof.',
  'Local SEO': 'Google Business Profile and local ranking work for businesses that serve their city.',
  'Guest Posts': 'Editorial outreach and guest-post placements on real, relevant websites.',
  'Website Build': 'Fast, cinematic websites with 3D animation — like this one.',
  'Speed': 'Core Web Vitals fixes so pages load fast on mobile and desktop.',
  'Content': 'Search-focused content planned around real keywords and intent.',
  'WhatsApp Bots': 'JavaScript WhatsApp bots for replies, menus and automation.',
  'Cinematic Shorts': 'Vertical gaming shorts with cinematic editing for YouTube.',
};

export const PHONE = '03076411099';
export const PHONE_LINK = 'tel:+923076411099';
export const WHATSAPP_LINK = 'https://wa.me/923076411099';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function usePage() {
  const [page, setPage] = useState(() => location.hash.replace('#/', '') || 'home');
  useEffect(() => {
    const on = () => { setPage(location.hash.replace('#/', '') || 'home'); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return PAGES.some(([id]) => id === page) ? page : 'home';
}

function Tilt({ children, className = '' }) {
  const ref = useRef(null);
  const move = (e) => {
    if (reduced()) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 12}deg) translateY(-4px)`;
    ref.current.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
    ref.current.style.setProperty('--my', `${(y + 0.5) * 100}%`);
  };
  const leave = () => { ref.current.style.transform = ''; };
  return <article ref={ref} className={`card tilt ${className}`} onPointerMove={move} onPointerLeave={leave}>{children}</article>;
}

function Magnetic({ href, children, gold, className = '' }) {
  const ref = useRef(null);
  const move = (e) => {
    if (reduced()) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
  };
  const external = href.startsWith('http');
  return <a ref={ref} href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} className={`btn ${gold ? 'btn-gold' : ''} ${className} magnetic`} onPointerMove={move} onPointerLeave={() => { ref.current.style.transform = ''; }}>{children}</a>;
}

function PageHead({ no, title, sub, particleText }) {
  return (
    <div className="page-head reveal">
      <p className="eyebrow"><span>{no}</span> BOSS — Abdur Rehman</p>
      <h1 className="sr-only">{title}</h1>
      <div className="page-particle" aria-hidden="false"><ParticleType text={particleText || title} /></div>
      {sub && <p className="hero-copy">{sub}</p>}
      <p className="page-hint">Move your cursor through the particles — click to burst them.</p>
    </div>
  );
}

function ContactActions({ big = false }) {
  return (
    <div className={`contact-actions reveal ${big ? 'big' : ''}`}>
      <Magnetic href={WHATSAPP_LINK} className="btn-whatsapp">WhatsApp: {PHONE}</Magnetic>
      <Magnetic href={PHONE_LINK} gold>Call: {PHONE}</Magnetic>
    </div>
  );
}

function HireCTA() {
  return (
    <section className="section hire-wrap">
      <div className="hire-cta glass reveal">
        <p className="eyebrow">Available for clients</p>
        <h2>Hire BOSS for <em>SEO &amp; Website</em></h2>
        <p>Need SEO, a website, guest posts or a WhatsApp bot for your business? Start with a free check — message or call now.</p>
        <ContactActions big />
      </div>
    </section>
  );
}

function Marquee() {
  const row = [...TOOLS, ...TOOLS];
  return <div className="marquee" aria-hidden="true"><div className="marquee-track">{row.map((t, i) => <span key={i}>{t} ✦</span>)}</div></div>;
}

function Home() {
  const canvasRef = useRef(null);
  useEffect(() => initHero3D(canvasRef.current), []);
  return (
    <>
      <section className="hero">
        <canvas ref={canvasRef} className="hero-3d" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="particle-stage reveal"><ParticleType text="BOSS" /></div>
        <div className="hero-inner">
          <p className="eyebrow reveal">Barak Software Presents</p>
          <p className="hero-sub reveal">Abdur Rehman — <em>SEO + Gaming + Avatar</em></p>
          <p className="hero-copy reveal">Technical SEO, guest posts, websites and WhatsApp bots — plus cinematic gaming shorts on GAMER X8. Move your cursor through the headline, click to burst it.</p>
          <div className="hero-cta reveal">
            <Magnetic href="#/seo" gold>See SEO results</Magnetic>
            <Magnetic href="#/gaming">GAMER X8</Magnetic>
            <Magnetic href="#/services">Services</Magnetic>
            <Magnetic href={WHATSAPP_LINK} className="btn-whatsapp">WhatsApp {PHONE}</Magnetic>
          </div>
        </div>
      </section>
      <Marquee />
      <section className="section">
        <h2 className="reveal"><span>★</span> Proof in numbers</h2>
        <div className="stats reveal">
          {SEO_STATS.map((s) => <div className="stat glass" key={s.label}><strong>{s.value.toLocaleString('en-US')}</strong><span>{s.label}</span></div>)}
        </div>
        <div className="cards">
          {SERVICES.slice(0, 4).map((s) => <Tilt key={s}><h3>{s}</h3><p>{SERVICE_DESC[s]}</p></Tilt>)}
        </div>
        <p className="note reveal"><a href="#/services">See all 8 services →</a></p>
      </section>
    </>
  );
}

function About() {
  return (
    <section className="section page">
      <PageHead no="01" title="About" sub="Abdur Rehman — SEO specialist, developer and gaming creator from Gujrat, running Barak Software." />
      <div className="cards">
        <Tilt><h3>SEO</h3><p>Technical audits, local SEO and guest-post outreach with proof for every task. 8,991 clicks and 757,928 impressions tracked across audited sites.</p></Tilt>
        <Tilt><h3>Development</h3><p>Websites with 3D animation, WhatsApp bots in JavaScript — Boss-md and YASIYA-MD — and tools built under Barak Software, Gujrat.</p></Tilt>
        <Tilt><h3>Gaming</h3><p>Cinematic shorts on GAMER X8 (@gamerx8034-s2w) — GTA 5, GTA 6 and Assassin&apos;s Creed.</p></Tilt>
        <Tilt><h3>Avatar</h3><p>Realistic avatar work — same face, only dress and pose change.</p></Tilt>
      </div>
      <h2 className="reveal"><span>◆</span> Tools I work with</h2>
      <ul className="chips reveal">{TOOLS.map((t) => <li key={t}>{t}</li>)}</ul>
    </section>
  );
}

function SeoPage() {
  return (
    <section className="section page">
      <PageHead no="02" title="SEO Results" particleText="SEO Results" sub="Real tracked numbers — clicks, impressions, prospects, links checked and sites audited." />
      <SeoResults />
      <div className="cards">
        <Tilt><h3>Technical audits</h3><p>5 sites audited end-to-end: crawl, indexation, titles, internal links and speed.</p></Tilt>
        <Tilt><h3>Outreach</h3><p>50 prospects worked for guest posts and editorial placements, 254 links checked.</p></Tilt>
        <Tilt><h3>Proof first</h3><p>Every task ships with evidence — screenshots, reports and verified status.</p></Tilt>
      </div>
    </section>
  );
}

function ServicesPage() {
  return (
    <section className="section page">
      <PageHead no="03" title="Services" sub="Eight services, one process: Free Check → Plan → Build & Rank → Proof." />
      <div className="cards">
        {SERVICES.map((s, i) => <Tilt key={s}><p className="card-no">{String(i + 1).padStart(2, '0')}</p><h3>{s}</h3><p>{SERVICE_DESC[s]}</p></Tilt>)}
      </div>
      <h2 className="reveal"><span>04</span> Process</h2>
      <ol className="steps reveal">{PROCESS.map((s, i) => <li key={s} className="glass"><b>{String(i + 1).padStart(2, '0')}</b>{s}</li>)}</ol>
      <h2 className="reveal"><span>05</span> Tools</h2>
      <Marquee />
      <ul className="chips reveal">{TOOLS.map((t) => <li key={t}>{t}</li>)}</ul>
    </section>
  );
}

function DevelopmentPage() {
  return (
    <section className="section page">
      <PageHead no="06" title="Development" sub="WhatsApp bots, websites and software from Barak Software, Gujrat." />
      <div className="cards">
        {PROJECTS.map((p) => <Tilt key={p.name}><h3>{p.name}</h3><p>{p.desc}</p></Tilt>)}
        <Tilt><h3>This website</h3><p>React + Three.js gold 3D + particle headline + GSAP motion — built as a multi-page 3D experience.</p></Tilt>
      </div>
      <p className="note reveal">GitHub: <a href="https://github.com/bosstech-collab" target="_blank" rel="noreferrer">github.com/bosstech-collab</a></p>
    </section>
  );
}

function GamingPage() {
  return (
    <section className="section page">
      <PageHead no="07" title="Gaming — GAMER X8" particleText="GAMER X8" sub="Cinematic gaming shorts on YouTube: @gamerx8034-s2w" />
      <div className="cards">
        {SHORTS.map((s) => (
          <Tilt key={s.url}><h3>{s.title}</h3><p>Watch the Short on GAMER X8.</p><a className="btn btn-gold" href={s.url} target="_blank" rel="noreferrer">▶ Watch Short</a></Tilt>
        ))}
      </div>
      <NeonReflex />
    </section>
  );
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <section className="section page">
      <PageHead no="08" title="Contact" sub="Tell me about your website, SEO or bot — start with a free check." />
      <ContactActions big />
      <form className="contact-form glass reveal" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
        <label>Name<input name="name" autoComplete="name" required /></label>
        <label>Service
          <select name="service">{SERVICES.map((s) => <option key={s}>{s}</option>)}</select>
        </label>
        <label>Message<textarea name="message" rows="4" required /></label>
        <button className="btn btn-gold" type="submit">Send</button>
        <p className="note">{sent ? 'Thanks — note: this is a front-end demo, nothing was actually sent yet.' : 'Front-end demo only — this form does not send anywhere yet.'}</p>
      </form>
      <div className="cards">
        <Tilt><h3>Call / WhatsApp</h3><p><a href={PHONE_LINK}>{PHONE}</a><br /><a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">Chat on WhatsApp →</a></p></Tilt>
        <Tilt><h3>GitHub</h3><p><a href="https://github.com/bosstech-collab" target="_blank" rel="noreferrer">bosstech-collab</a></p></Tilt>
        <Tilt><h3>YouTube</h3><p>GAMER X8 — @gamerx8034-s2w</p></Tilt>
        <Tilt><h3>Company</h3><p>Barak Software, Gujrat</p></Tilt>
      </div>
    </section>
  );
}

const PAGE_COMPONENTS = { home: Home, about: About, seo: SeoPage, services: ServicesPage, development: DevelopmentPage, gaming: GamingPage, contact: ContactPage };

export default function App() {
  const page = usePage();
  const [open, setOpen] = useState(false);
  const Page = PAGE_COMPONENTS[page];

  useEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.reveal', { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: 'power3.out', clearProps: 'transform' });
      gsap.fromTo('.tilt', { y: 44, opacity: 0, rotateX: 8 }, { y: 0, opacity: 1, rotateX: 0, duration: 0.85, stagger: 0.06, ease: 'power3.out', clearProps: 'transform,opacity' });
    });
    return () => ctx.revert();
  }, [page]);

  return (
    <>
      <div className="bg-orbs" aria-hidden="true"><i /><i /><i /></div>
      <div className="grain" aria-hidden="true" />
      <header className="nav glass-nav">
        <a className="logo" href="#/home">BOSS</a>
        <button className="nav-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {PAGES.map(([id, label]) => (
            <a key={id} href={`#/${id}`} className={page === id ? 'active' : ''} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="nav-call" href={PHONE_LINK}>☎ {PHONE}</a>
      </header>
      <main id="main" key={page}><Page /><HireCTA /></main>
      <footer className="footer">
        <p className="logo">BOSS</p>
        <p>Abdur Rehman · Barak Software, Gujrat · SEO + Gaming + Avatar · © 2026</p>
        <p className="footer-phone"><a href={PHONE_LINK}>Call {PHONE}</a> · <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">WhatsApp {PHONE}</a></p>
        <nav>{PAGES.map(([id, label]) => <a key={id} href={`#/${id}`}>{label}</a>)}</nav>
      </footer>
    </>
  );
}
