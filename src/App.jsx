import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ParticleType } from './components/ParticleType.jsx';
import NeonReflex from './components/NeonReflex.jsx';
import SeoResults from './components/SeoResults.jsx';
import { initHero3D } from './hero3d.js';
import { SERVICES, PROCESS, TOOLS, PROJECTS, SHORTS } from './data.js';

gsap.registerPlugin(ScrollTrigger);

export const PHONE = '03076411099';
export const PHONE_LINK = 'tel:+923076411099';
export const WHATSAPP_LINK = 'https://wa.me/923076411099';
const waService = (s) => `${WHATSAPP_LINK}?text=${encodeURIComponent(`Assalamualaikum Bhai, mujhe ${s} chahiye. Free check kar dein.`)}`;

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
const SERVICE_ICON = {
  'Technical SEO Audit': '◎', 'Local SEO': '⌖', 'Guest Posts': '✎', 'Website Build': '⬢',
  'Speed': '⚡', 'Content': '✦', 'WhatsApp Bots': '✆', 'Cinematic Shorts': '▶',
};

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
  return <article ref={ref} className={`card tilt ${className}`} onPointerMove={move} onPointerLeave={() => { ref.current.style.transform = ''; }}>{children}</article>;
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

function Marquee() {
  const row = [...TOOLS, ...TOOLS];
  return <div className="marquee" aria-hidden="true"><div className="marquee-track">{row.map((t, i) => <span key={i}>{t} ✦</span>)}</div></div>;
}

function Hero() {
  const canvasRef = useRef(null);
  useEffect(() => initHero3D(canvasRef.current), []);
  return (
    <section className="ember-hero" id="home">
      <canvas ref={canvasRef} className="hero-3d" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="ember-hero-grid">
        <div className="ember-hero-copy">
          <p className="live-badge reveal"><i /> AVAILABLE FOR CLIENTS · BARAK SOFTWARE, GUJRAT</p>
          <h1 className="mega reveal">RANKED<br />IN <em>FIRE.</em></h1>
          <p className="hero-copy reveal">Abdur Rehman — <strong>SEO + Gaming + Avatar</strong>. Technical SEO, guest posts, websites and WhatsApp bots, plus cinematic gaming shorts on GAMER X8.</p>
          <p className="hero-tags reveal">TECHNICAL SEO&nbsp;&nbsp;·&nbsp;&nbsp;GUEST POSTS&nbsp;&nbsp;·&nbsp;&nbsp;WHATSAPP BOTS</p>
          <div className="hero-cta reveal">
            <Magnetic href={WHATSAPP_LINK} className="btn-fire">WhatsApp {PHONE} →</Magnetic>
            <Magnetic href="#services">Pick your fire</Magnetic>
          </div>
        </div>
        <div className="ember-visual reveal">
          <div className="ember-ring" aria-hidden="true" />
          <div className="particle-stage"><ParticleType text="BOSS" /></div>
          <span className="float-chip chip-a">8,991 clicks</span>
          <span className="float-chip chip-b">757,928 impressions</span>
          <span className="float-chip chip-c">Move cursor · click to burst</span>
        </div>
      </div>
      <a className="scroll-cue" href="#zoom" aria-label="Scroll down">SCROLL<span /></a>
    </section>
  );
}

function ZoomRibbon() {
  const ref = useRef(null);
  useEffect(() => {
    if (reduced()) return undefined;
    const ctx = gsap.context(() => {
      const path = ref.current.querySelector('.ribbon-path');
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: 'top top', end: '+=160%', scrub: 1, pin: true, anticipatePin: 1 },
      });
      tl.fromTo('.zoom-visual', { scale: 0.72, rotate: -6 }, { scale: 2.35, rotate: 8, ease: 'power1.inOut', duration: 3 }, 0)
        .to('.zoom-title', { opacity: 0, y: -60, duration: 0.8 }, 0)
        .to(path, { strokeDashoffset: 0, ease: 'none', duration: 2.6 }, 0.2)
        .fromTo('.zoom-label', { opacity: 0, x: -50 }, { opacity: 1, x: 0, stagger: 0.55, duration: 0.6, ease: 'power3.out' }, 0.45)
        .to('.zoom-visual', { scale: 2.9, opacity: 0.25, duration: 0.7 }, 3);
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section className="zoom-section" id="zoom" ref={ref}>
      <h2 className="zoom-title">INSIDE THE <em>FIRE</em></h2>
      <div className="zoom-visual" aria-hidden="true">
        <div className="zoom-swirl" />
        <div className="zoom-core">BOSS</div>
      </div>
      <svg className="ribbon" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="ribbonGold" x1="0" x2="1">
            <stop offset="0" stopColor="#ff5a36" /><stop offset="0.5" stopColor="#ffe6a3" /><stop offset="1" stopColor="#e3b83e" />
          </linearGradient>
        </defs>
        <path className="ribbon-path" d="M-40 430 C 220 300, 330 540, 560 400 S 930 210, 1240 330" fill="none" stroke="url(#ribbonGold)" strokeWidth="7" strokeLinecap="round" />
        <path d="M-40 470 C 260 350, 420 570, 640 440 S 980 260, 1240 380" fill="none" stroke="rgba(255,180,80,.35)" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className="zoom-label zl-1">TECHNICAL SEO</span>
      <span className="zoom-label zl-2">GUEST POSTS</span>
      <span className="zoom-label zl-3">WHATSAPP BOTS</span>
    </section>
  );
}

function PickYourFire() {
  return (
    <section className="section" id="services">
      <p className="eyebrow reveal">Bestsellers</p>
      <h2 className="mega-section reveal">PICK YOUR <em>FIRE.</em></h2>
      <div className="cards fire-cards">
        {SERVICES.map((s, i) => (
          <Tilt key={s} className="fire-card">
            <div className="fire-icon" aria-hidden="true">{SERVICE_ICON[s]}</div>
            <p className="card-no">{String(i + 1).padStart(2, '0')}</p>
            <h3>{s}</h3>
            <p>{SERVICE_DESC[s]}</p>
            <a className="fire-cta" href={waService(s)} target="_blank" rel="noreferrer" aria-label={`WhatsApp BOSS about ${s}`}>+<span>WhatsApp karo</span></a>
          </Tilt>
        ))}
      </div>
      <h2 className="reveal"><span>04</span> Process</h2>
      <ol className="steps reveal">{PROCESS.map((s, i) => <li key={s} className="glass"><b>{String(i + 1).padStart(2, '0')}</b>{s}</li>)}</ol>
      <h2 className="reveal"><span>05</span> Tools</h2>
      <Marquee />
      <ul className="chips reveal">{TOOLS.map((t) => <li key={t}>{t}</li>)}</ul>
    </section>
  );
}

function ContactSection() {
  const [sent, setSent] = useState(false);
  return (
    <section className="section" id="contact">
      <p className="eyebrow reveal">Contact</p>
      <h2 className="mega-section reveal">START THE <em>FIRE.</em></h2>
      <div className="contact-actions big reveal">
        <Magnetic href={WHATSAPP_LINK} className="btn-whatsapp">WhatsApp: {PHONE}</Magnetic>
        <Magnetic href={PHONE_LINK} gold>Call: {PHONE}</Magnetic>
      </div>
      <form className="contact-form glass reveal" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
        <label>Name<input name="name" autoComplete="name" required /></label>
        <label>Service<select name="service">{SERVICES.map((s) => <option key={s}>{s}</option>)}</select></label>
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

const NAV = [['#home', 'Home'], ['#services', 'Services'], ['#seo', 'SEO Results'], ['#development', 'Development'], ['#gaming', 'Gaming'], ['#contact', 'Contact']];

export default function App() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (reduced()) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.fromTo(el, { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', clearProps: 'transform',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <div className="bg-orbs" aria-hidden="true"><i /><i /><i /></div>
      <header className="nav glass-nav">
        <a className="logo flame-logo" href="#home">🔥 BOSS</a>
        <button className="nav-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {NAV.map(([href, label]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <a className="nav-call" href={PHONE_LINK}>☎ {PHONE}</a>
      </header>
      <main id="main">
        <Hero />
        <ZoomRibbon />
        <PickYourFire />
        <section className="section" id="seo">
          <p className="eyebrow reveal">Proof in numbers</p>
          <h2 className="mega-section reveal">SEO <em>RESULTS.</em></h2>
          <SeoResults />
          <div className="cards">
            <Tilt><h3>Technical audits</h3><p>5 sites audited end-to-end: crawl, indexation, titles, internal links and speed.</p></Tilt>
            <Tilt><h3>Outreach</h3><p>50 prospects worked for guest posts and editorial placements, 254 links checked.</p></Tilt>
            <Tilt><h3>Proof first</h3><p>Every task ships with evidence — screenshots, reports and verified status.</p></Tilt>
          </div>
        </section>
        <section className="section" id="development">
          <p className="eyebrow reveal">Development</p>
          <h2 className="mega-section reveal">BUILT BY <em>BOSS.</em></h2>
          <div className="cards">
            {PROJECTS.map((p) => <Tilt key={p.name}><h3>{p.name}</h3><p>{p.desc}</p></Tilt>)}
            <Tilt><h3>This website</h3><p>React + Three.js + particle headline + GSAP ScrollTrigger zoom — scroll-driven cinematic experience.</p></Tilt>
          </div>
          <p className="note reveal">GitHub: <a href="https://github.com/bosstech-collab" target="_blank" rel="noreferrer">github.com/bosstech-collab</a></p>
        </section>
        <section className="section" id="gaming">
          <p className="eyebrow reveal">Gaming — @gamerx8034-s2w</p>
          <h2 className="mega-section reveal">GAMER <em>X8.</em></h2>
          <div className="cards">
            {SHORTS.map((s) => (
              <Tilt key={s.url}><h3>{s.title}</h3><p>Watch the Short on GAMER X8.</p><a className="btn btn-gold" href={s.url} target="_blank" rel="noreferrer">▶ Watch Short</a></Tilt>
            ))}
          </div>
          <NeonReflex />
        </section>
        <ContactSection />
        <section className="section hire-wrap">
          <div className="hire-cta glass reveal">
            <p className="eyebrow">Available for clients</p>
            <h2>Hire BOSS for <em>SEO &amp; Website</em></h2>
            <p>Need SEO, a website, guest posts or a WhatsApp bot for your business? Start with a free check — message or call now.</p>
            <div className="contact-actions big">
              <Magnetic href={WHATSAPP_LINK} className="btn-whatsapp">WhatsApp: {PHONE}</Magnetic>
              <Magnetic href={PHONE_LINK} gold>Call: {PHONE}</Magnetic>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <p className="logo">🔥 BOSS</p>
        <p>Abdur Rehman · Barak Software, Gujrat · SEO + Gaming + Avatar · © 2026</p>
        <p className="footer-phone"><a href={PHONE_LINK}>Call {PHONE}</a> · <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">WhatsApp {PHONE}</a></p>
        <nav>{NAV.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</nav>
      </footer>
    </>
  );
}
