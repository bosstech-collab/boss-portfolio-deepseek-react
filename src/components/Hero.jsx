import { ParticleType } from './ParticleType.jsx';

export default function Hero() {
  return (
    <section className="hero particle-hero" id="top">
      <div className="particle-stage">
        <ParticleType text="BOSS" />
      </div>
      <div className="hero-inner particle-hero-inner">
        <p className="eyebrow">Barak Software Presents</p>
        <p className="hero-sub">Abdur Rehman — SEO + Gaming + Avatar</p>
        <p className="hero-copy">
          Technical SEO, guest posts, websites and WhatsApp bots — plus cinematic
          gaming shorts on GAMER X8. Move your cursor through the headline, click to burst it.
        </p>
        <div className="hero-cta">
          <a className="btn btn-gold" href="#seo">See SEO results</a>
          <a className="btn" href="#gaming">GAMER X8</a>
        </div>
      </div>
    </section>
  );
}
