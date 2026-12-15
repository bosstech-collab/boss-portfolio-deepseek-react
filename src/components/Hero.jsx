// src/components/Hero.jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { initHero3D } from '../hero3d.js';

export default function Hero({ loaded }) {
  const canvasRef = useRef(null);
  const titleRef = useRef(null);
  const subRef = useRef(null);
  const actionsRef = useRef(null);
  const statsRef = useRef(null);
  const cleanupRef = useRef(null);

  // Three.js
  useEffect(() => {
    if (!canvasRef.current) return;
    cleanupRef.current = initHero3D(canvasRef.current);
    return () => { if (cleanupRef.current) cleanupRef.current(); };
  }, []);

  // Hero title letters stagger in after loader
  useEffect(() => {
    if (!loaded || !titleRef.current) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const letters = titleRef.current.querySelectorAll('.letter');
    gsap.set(letters, { opacity: 0, y: 80, rotateX: -90 });
    gsap.set([subRef.current, actionsRef.current, statsRef.current], { opacity: 0, y: 24 });

    const tl = gsap.timeline({ delay: 0.2 });
    tl.to(letters, {
      opacity: 1,
      y: 0,
      rotateX: 0,
      duration: 0.8,
      stagger: 0.045,
      ease: 'back.out(1.7)'
    })
    .to(subRef.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.3')
    .to(actionsRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
    .to(statsRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3');

    return () => tl.kill();
  }, [loaded]);

  const title = 'BOSS PORTFOLIO';

  return (
    <section id="hero" className="hero" aria-label="Hero">
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
      <div className="wrap">
        <div className="hero-content">
          <span className="eyebrow">Abdur Rehman · SEO &amp; Web Builder</span>
          <h1 className="hero-title" ref={titleRef} aria-label={title}>
            {title.split('').map((ch, i) => (
              <span
                key={i}
                className={`letter ${i >= 5 ? 'gold' : ''}`}
                style={{ display: 'inline-block' }}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </h1>
          <p className="hero-sub" ref={subRef}>
            Technical SEO · Local SEO · Guest Posts · Website Builds · WhatsApp Bots · Cinematic Shorts
          </p>
          <p className="lead">
            I build ranking websites, automate outreach and ship fast AI bots. Dark, cinematic, and built to convert.
            Based in Gujrat, Pakistan — working worldwide.
          </p>
          <div className="hero-actions" ref={actionsRef}>
            <a className="btn btn-primary magnetic" href="#results">See SEO Results</a>
            <a className="btn btn-ghost magnetic" href="#game">Play Neon Reflex</a>
          </div>
          <div className="stats" ref={statsRef} aria-label="Key metrics">
            <div className="stat"><b>8991</b><small>Search Clicks</small></div>
            <div className="stat"><b>757928</b><small>Impressions</small></div>
            <div className="stat"><b>50</b><small>Prospects</small></div>
            <div className="stat"><b>254</b><small>Links Checked</small></div>
            <div className="stat"><b>5</b><small>Sites Audited</small></div>
          </div>
        </div>
      </div>
    </section>
  );
}