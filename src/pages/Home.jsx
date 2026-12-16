
import Hero from'../components/Hero.jsx';import SectionHead from'../components/SectionHead.jsx';import Stats from'../components/Stats.jsx';import ServiceCards from'../components/ServiceCards.jsx';import Process from'../components/Process.jsx';import Tools from'../components/Tools.jsx';import Reveal from'../components/Reveal.jsx';
export default function Home(){return <><Hero/>
<div className="marquee"><div className="marquee-track">{Array(2).fill('TECHNICAL SEO ✦ GUEST POSTS ✦ WHATSAPP BOTS ✦ GAMER X8 ✦ WEBSITES ✦ LOCAL SEO ✦ ').join('')}</div></div><section className="wrap"><SectionHead kicker="PROOF" title="NUMBERS BOLTE HAIN."/><Stats/></section>
<section className="wrap"><SectionHead kicker="SERVICES" title="PICK YOUR SERVICE."/><ServiceCards/></section>
<section className="wrap"><SectionHead kicker="PROCESS" title="FREE CHECK SE PROOF TAK."/><Process/><Tools/></section>
<section className="wrap"><SectionHead kicker="EXPLORE" title="EXPLORE BOSS."/>
<div className="grid">{[['#/about','About'],['#/seo','SEO'],['#/development','Development'],['#/gaming','Gaming'],['#/contact','Contact']].map(([h,l])=><a className="card svc" key={h} href={h}><h3>{l}</h3><b>Open →</b></a>)}</div></section>
<section className="wrap hire"><h2>HIRE BOSS FOR SEO & WEBSITE</h2><p>03076411099</p><div className="cta"><a className="pill big-pill" href="tel:+923076411099">CALL</a><a className="ghost" href="https://wa.me/923076411099">WHATSAPP</a></div></section></>}
