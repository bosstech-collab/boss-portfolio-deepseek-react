import { SERVICES, PROCESS, TOOLS, PROJECTS, SHORTS } from '../data.js';

export function About() {
  return (
    <section id="about" className="section">
      <h2><span>01</span> About</h2>
      <div className="cards">
        <article className="card"><h3>SEO</h3><p>Technical audits, local SEO and guest-post outreach with proof for every task.</p></article>
        <article className="card"><h3>Gaming</h3><p>Cinematic shorts on GAMER X8 — GTA and Assassin&apos;s Creed.</p></article>
        <article className="card"><h3>Avatar</h3><p>Realistic avatar work — same face, only dress and pose change.</p></article>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="section">
      <h2><span>03</span> Services</h2>
      <div className="cards">{SERVICES.map((s) => <article className="card" key={s}><h3>{s}</h3></article>)}</div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="section">
      <h2><span>04</span> Process</h2>
      <ol className="steps">{PROCESS.map((s, i) => <li key={s}><b>{String(i + 1).padStart(2, '0')}</b>{s}</li>)}</ol>
    </section>
  );
}

export function Tools() {
  return (
    <section id="tools" className="section">
      <h2><span>05</span> Tools</h2>
      <ul className="chips">{TOOLS.map((t) => <li key={t}>{t}</li>)}</ul>
    </section>
  );
}

export function Development() {
  return (
    <section id="development" className="section">
      <h2><span>06</span> Development</h2>
      <div className="cards">
        {PROJECTS.map((p) => <article className="card" key={p.name}><h3>{p.name}</h3><p>{p.desc}</p></article>)}
      </div>
      <p className="note">GitHub: <a href="https://github.com/bosstech-collab" target="_blank" rel="noreferrer">bosstech-collab</a></p>
    </section>
  );
}

export function Gaming() {
  return (
    <section id="gaming" className="section">
      <h2><span>07</span> Gaming — GAMER X8</h2>
      <p className="note">YouTube: @gamerx8034-s2w</p>
      <div className="cards">
        {SHORTS.map((s) => (
          <article className="card" key={s.url}>
            <h3>{s.title}</h3>
            <a className="btn" href={s.url} target="_blank" rel="noreferrer">Watch Short</a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section">
      <h2><span>08</span> Contact</h2>
      <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
        <label>Name<input name="name" autoComplete="name" required /></label>
        <label>Message<textarea name="message" rows="4" required /></label>
        <button className="btn btn-gold" type="submit">Send</button>
        <p className="note">Front-end demo only — this form does not send anywhere yet.</p>
      </form>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <p>BOSS — Abdur Rehman · Barak Software, Gujrat · © 2026</p>
    </footer>
  );
}
