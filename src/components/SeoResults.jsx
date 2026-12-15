// src/components/SeoResults.jsx
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const RESULTS = [
  { value: 8991, label: 'Clicks' },
  { value: 757928, label: 'Impressions' },
  { value: 50, label: 'Prospects' },
  { value: 254, label: 'Links Checked' },
  { value: 5, label: 'Sites Audited' }
];

export default function SeoResults({ addReveal }) {
  const sectionRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [values, setValues] = useState(RESULTS.map(() => 0));

  useEffect(() => {
    if (!sectionRef.current) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setValues(RESULTS.map(r => r.value));
      return;
    }
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 75%',
      once: true,
      onEnter: () => setStarted(true)
    });
    return () => st.kill();
  }, []);

  useEffect(() => {
    if (!started) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setValues(RESULTS.map(r => r.value)); return; }

    const duration = 1600;
    const startTime = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setValues(RESULTS.map(r => Math.floor(eased * r.value)));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setValues(RESULTS.map(r => r.value));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started]);

  return (
    <section id="results" className="section" ref={sectionRef}>
      <div className="wrap">
        <span className="eyebrow">SEO Results</span>
        <h2 className="section-title">Numbers that matter</h2>
        <p className="lead">Counters run once on first view and settle at their final values. No infinite animation, no flicker.</p>
        <div className="stats stats-results">
          {RESULTS.map((r, i) => (
            <div className="stat" key={r.label} ref={addReveal}>
              <b>{values[i].toLocaleString('en-US')}</b>
              <small>{r.label}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}