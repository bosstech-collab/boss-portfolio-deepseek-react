// src/components/Services.jsx
const SERVICES = [
  'Technical SEO Audit',
  'Local SEO',
  'Guest Posts',
  'Website Build',
  'Speed',
  'Content',
  'WhatsApp Bots',
  'Cinematic Shorts'
];

export default function Services({ addReveal }) {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <span className="eyebrow">Services</span>
        <h2 className="section-title">What I do</h2>
        <div className="grid g4">
          {SERVICES.map((s, i) => (
            <article className="card tilt" key={s} ref={addReveal}>
              <span className="num">0{i + 1}</span>
              <h3>{s}</h3>
              <p>
                {s === 'Technical SEO Audit' && 'Crawl, index, schema, Core Web Vitals and fix lists.'}
                {s === 'Local SEO' && 'Google Business Profile, citations and local landing pages.'}
                {s === 'Guest Posts' && 'Outreach, placements and clean backlinks.'}
                {s === 'Website Build' && 'Fast, responsive sites with clean HTML, CSS and JS.'}
                {s === 'Speed' && 'Core Web Vitals, image compression and caching.'}
                {s === 'Content' && 'Search-intent content that ranks and converts.'}
                {s === 'WhatsApp Bots' && 'Boss-md and YASIYA-MD bots for automation.'}
                {s === 'Cinematic Shorts' && 'Short-form edits for gaming and brand.'}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}