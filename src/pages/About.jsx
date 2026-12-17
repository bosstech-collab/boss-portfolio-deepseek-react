import PageHead from'../components/PageHead.jsx';import Reveal from'../components/Reveal.jsx';import SectionHead from'../components/SectionHead.jsx';import Stats from'../components/Stats.jsx';import ServiceCards from'../components/ServiceCards.jsx';import Process from'../components/Process.jsx';import Tools from'../components/Tools.jsx';
export default function About(){return <section className="wrap page">
<PageHead kicker="ABOUT" title="ABOUT BOSS." lead="Abdur Rehman — Barak Software, Gujrat. SEO + Gaming + Avatar. GrazePet guest-post outreach, websites, WhatsApp bots aur cinematic shorts."/>
<Reveal><div className="grid">{[['Name','Abdur Rehman'],['Company','Barak Software'],['City','Gujrat'],['Work','SEO · Websites · Bots'],['Gaming','GAMER X8'],['GitHub','bosstech-collab'],['Number','03076411099'],['Status','Clients ke liye open']].map(([k,v])=><div className="card" key={k}><span>{k}</span><h3>{v}</h3></div>)}</div></Reveal>
<SectionHead kicker="PROOF" title="NUMBERS."/><Reveal><Stats/></Reveal>
<SectionHead kicker="PROCESS" title="KAAM KAISE HOTA HAI."/><Reveal><Process/></Reveal><Reveal><Tools/></Reveal></section>}
