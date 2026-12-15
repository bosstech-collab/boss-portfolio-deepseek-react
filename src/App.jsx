// src/App.jsx
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './components/Hero.jsx';
import SeoResults from './components/SeoResults.jsx';
import Services from './components/Services.jsx';
import Gaming from './components/Gaming.jsx';
import NeonReflex from './components/NeonReflex.jsx';
import Contact from './components/Contact.jsx';

gsap.registerPlugin(ScrollTrigger);

const TOOLS = [
  'Google Search Console', 'Ahrefs', 'Outreach OS', 'Screaming Frog',
  'WordPress / HTML-CSS-JS', 'VS Code / GitHub', 'Node.js', 'WhatsApp Business',
  'CapCut', 'Canva', 'Three.js + GSAP', 'Analytics'
];

const PROCESS = [
  { title: 'Free Check', desc: 'Quick audit of your site and search visibility.' },
  { title: 'Plan', desc: 'Keyword map, priorities and a clear timeline.' },
  { title: 'Build & Rank', desc: 'Implement fixes, content and links.' },
  { title: 'Proof', desc: 'Report clicks, impressions and rankings.' }
];

export default function App() {
  const [loaderPct, setLoaderPct] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const loaderRef = useRef(null);
  const revealRefs = useRef([]);
  const reduceMotion = useRef(false);

  useEffect(() => {
    reduceMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // Loader 0-100%
  useEffect(() => {
    if (reduceMotion.current) {
      setLoaderPct(100);
      setLoaded(true);
      return;
    }
    let pct = 0;
    const timer = setInterval(() => {
      pct += Math.random() * 8 + 4;
      if (pct >= 100) {
        pct = 100;
        clearInterval(timer);
      }
      setLoaderPct(Math.floor(pct));
      if (pct === 100) {
        setTimeout(() => setLoaded(true), 300);
      }
    }, 80);
    return () => clearInterval(timer);
  }, []);

  // Loader exit animation
  useEffect(() => {
    if (!loaded || !loaderRef.current) return;
    if (reduceMotion.current) {
      loaderRef.current.style.display = 'none';
      return;
    }
    gsap.to(loaderRef.current, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
      onComplete: () => { if (loaderRef.current) loaderRef.current.style.display = 'none'; }
    });
  }, [loaded]);

  // Scroll-triggered reveals (once only)
  useEffect(() => {
    if (reduceMotion.current) {
      revealRefs.current.forEach(el => { if (el) el.style.opacity = 1; });
      return;
    }
    const triggers = [];
    revealRefs.current.forEach((el) => {
      if (!el) return;
      gsap.set(el, { opacity: 0, y: 36 });
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'cubic-bezier(0.22,1,0.36,1)'
          });
        }
      });
      triggers.push(st);
    });
    return () => triggers.forEach(t => t.kill());
  }, []);

  const addReveal = (el) => {
    if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el);
  };

  return (
    <>
      {/* Loader */}
      <div className="loader" ref={loaderRef} role="status" aria-live="polite" aria-label="Loading portfolio">
        <div className="loader-mark">BOSS</div>
        <div className="loader-bar"><div className="loader-fill" style={{ width: `${loaderPct}%` }} /></div>
        <div className="loader-pct">{loaderPct}%</div>
      </div>

      {/* Film grain */}
      <div className="grain" aria-hidden="true" />

      {/* Nav */}
      <header className="nav">
        <div className="nav-inner">
          <div className="brand"><span className="dot" aria-hidden="true" />BOSS</div>
          <nav className="nav-links" aria-label="Primary">
            <a href="#about">About</a>
            <a href="#results">Results</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#tools">Tools</a>
            <a href="#development">Development</a>
            <a href="#gaming">Gaming</a>
            <a href="#game">Game</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <Hero loaded={loaded} />

        {/* About */}
        <section id="about" className="section">
          <div className="wrap">
            <span className="eyebrow">About</span>
            <h2 className="section-title">SEO, Gaming &amp; Avatar</h2>
            <div className="grid g3">
              <article className="card" ref={addReveal}>
                <span className="num">01 / SEO</span>
                <h3>Search-first builder</h3>
                <p>Technical audits, keyword maps, internal linking and clean schema. I focus on measurable clicks and impressions, not vanity metrics.</p>
              </article>
              <article className="card" ref={addReveal}>
                <span className="num">02 / Gaming</span>
                <h3>Gamer X8</h3>
                <p>Short-form gaming content under <strong>GAMER X8</strong> (@gamerx8034-s2w). Cinematic edits, fast cuts and gameplay that hooks in the first second.</p>
              </article>
              <article className="card" ref={addReveal}>
                <span className="num">03 / Avatar</span>
                <h3>Brand identity</h3>
                <p>The BOSS identity is ink black with gold and champagne. A VIP, cinematic look — consistent across web, bots and video.</p>
              </article>
            </div>
          </div>
        </section>

        <SeoResults addReveal={addReveal} />

        <Services addReveal={addReveal} />

        {/* Process */}
        <section id="process" className="section">
          <div className="wrap">
            <span className="eyebrow">Process</span>
            <h2 className="section-title">Four steps</h2>
            <div className="grid g4">
              {PROCESS.map((step, i) => (
                <article className="card process-step" key={step.title} ref={addReveal}>
                  <span className="num">0{i + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Tools marquee */}
        <section id="tools" className="section">
          <div className="wrap">
            <span className="eyebrow">Tools</span>
            <h2 className="section-title">My stack</h2>
          </div>
          <div className="marquee" aria-label="Tools marquee">
            <div className="marquee-track">
              {[...TOOLS, ...TOOLS].map((tool, i) => (
                <div className="marquee-item" key={`${tool}-${i}`}>
                  <span className="bullet" />{tool}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Development */}
        <section id="development" className="section">
          <div className="wrap">
            <span className="eyebrow">Development</span>
            <h2 className="section-title">Bots &amp; code</h2>
            <div className="grid g3">
              <article className="card" ref={addReveal}>
                <span className="num">Bots</span>
                <h3>WhatsApp bots</h3>
                <p><strong>Boss-md</strong> and <strong>YASIYA-MD</strong> — automation bots built for WhatsApp workflows.</p>
              </article>
              <article className="card" ref={addReveal}>
                <span className="num">GitHub</span>
                <h3>bosstech-collab</h3>
                <p>Open-source and client projects under <strong>bosstech-collab</strong>.</p>
              </article>
              <article className="card" ref={addReveal}>
                <span className="num">Studio</span>
                <h3>Barak Software Gujrat</h3>
                <p>Software and web work from Gujrat, Pakistan.</p>
              </article>
            </div>
          </div>
        </section>

        <Gaming addReveal={addReveal} />
        <NeonReflex addReveal={addReveal} />
        <Contact addReveal={addReveal} />
      </main>

      <footer>
        <div className="wrap footer-inner">
          <span>© {new Date().getFullYear()} Abdur Rehman — BOSS</span>
          <span>Gujrat, Pakistan · SEO · Web · AI Bots</span>
        </div>
      </footer>
    </>
  );
}