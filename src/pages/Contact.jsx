import PageHead from'../components/PageHead.jsx';import Reveal from'../components/Reveal.jsx';import SectionHead from'../components/SectionHead.jsx';import Stats from'../components/Stats.jsx';import ServiceCards from'../components/ServiceCards.jsx';import Process from'../components/Process.jsx';import Tools from'../components/Tools.jsx';
export default function Contact(){return <section className="wrap page">
<PageHead kicker="CONTACT" title="CONTACT." lead="Free SEO / website check ke liye call ya WhatsApp karo."/>
<Reveal><div className="hire"><p className="phone">03076411099</p><div className="cta"><a className="pill big-pill" href="tel:+923076411099">CALL</a><a className="ghost" href="https://wa.me/923076411099">WHATSAPP</a></div></div></Reveal>
<SectionHead kicker="SERVICES" title="KIS KAAM KE LIYE?"/><Reveal><ServiceCards/></Reveal></section>}
