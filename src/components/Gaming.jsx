// src/components/Gaming.jsx
const SHORTS = [
  { id: 'BnmWzv2o-xo', label: 'Short 01' },
  { id: 'PToDXgUYE7w', label: 'Short 02' },
  { id: 'uQgnlrhhZa4', label: 'Short 03' }
];

export default function Gaming({ addReveal }) {
  return (
    <section id="gaming" className="section">
      <div className="wrap">
        <span className="eyebrow">Gaming</span>
        <h2 className="section-title">GAMER X8</h2>
        <p className="lead">
          YouTube Shorts under <strong>@gamerx8034-s2w</strong>. Fast, cinematic, gameplay-first.
        </p>
        <div className="grid g3">
          {SHORTS.map((s) => (
            <a
              className="card tilt"
              key={s.id}
              href={`https://www.youtube.com/shorts/${s.id}`}
              target="_blank"
              rel="noopener noreferrer"
              ref={addReveal}
            >
              <span className="num">{s.label}</span>
              <h3>Watch on YouTube</h3>
              <p>Open {s.label} ↗</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}