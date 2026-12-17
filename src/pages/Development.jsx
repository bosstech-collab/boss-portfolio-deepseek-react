import PageHead from'../components/PageHead.jsx';import Reveal from'../components/Reveal.jsx';import SectionHead from'../components/SectionHead.jsx';import Stats from'../components/Stats.jsx';import ServiceCards from'../components/ServiceCards.jsx';import Process from'../components/Process.jsx';import Tools from'../components/Tools.jsx';
export default function Development(){return <section className="wrap page">
<PageHead kicker="DEVELOPMENT" title="DEVELOPMENT." lead="WhatsApp bots, websites aur tools — Barak Software, Gujrat."/>
<Reveal><div className="grid">{[['Boss-md','WhatsApp bot — JavaScript'],['YASIYA-MD','WhatsApp bot — JavaScript'],['Barak Software','Gujrat software company'],['GitHub','bosstech-collab']].map(([k,v])=><div className="card svc" key={k}><h3>{k}</h3><p>{v}</p></div>)}</div></Reveal>
<Reveal><p className="lead"><a href="https://github.com/bosstech-collab">github.com/bosstech-collab</a></p></Reveal>
<SectionHead kicker="TOOLS" title="STACK."/><Reveal><Tools/></Reveal></section>}
