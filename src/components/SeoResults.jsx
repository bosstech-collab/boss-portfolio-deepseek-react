import { useEffect, useRef, useState } from 'react';
import { SEO_STATS } from '../data.js';

// Counters run ONCE when first seen; final values are the real numbers
// from data.js (8991 / 757928 / 50 / 254 / 5). Reduced-motion: no tween.
function Counter({ value, label }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.unobserve(el); // one-shot only
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / 1400, 1);
        setShown(Math.round(value * (1 - (1 - p) ** 3)));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return (
    <div className="stat" ref={ref}>
      <strong>{shown.toLocaleString('en-US')}</strong>
      <span>{label}</span>
    </div>
  );
}

export default function SeoResults() {
  return (
    <section id="seo" className="section">
      <h2><span>02</span> SEO Results</h2>
      <div className="stats">
        {SEO_STATS.map((s) => <Counter key={s.label} {...s} />)}
      </div>
    </section>
  );
}
