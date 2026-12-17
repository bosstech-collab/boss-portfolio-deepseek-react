import PageHead from'../components/PageHead.jsx';import Reveal from'../components/Reveal.jsx';import SectionHead from'../components/SectionHead.jsx';import Stats from'../components/Stats.jsx';import ServiceCards from'../components/ServiceCards.jsx';import Process from'../components/Process.jsx';import Tools from'../components/Tools.jsx';
export default function Gaming(){return <section className="wrap page">
<PageHead kicker="GAMING" title="GAMER X8." lead="@gamerx8034-s2w — serious gaming stream Shorts."/>
<Reveal><div className="grid">{[['GTA 5','https://www.youtube.com/shorts/BnmWzv2o-xo'],['GTA 6','https://www.youtube.com/shorts/PToDXgUYE7w'],["Assassin's Creed",'https://www.youtube.com/shorts/uQgnlrhhZa4']].map(([k,v])=><a className="card svc" key={k} href={v}><h3>{k}</h3><b>Watch Short →</b></a>)}</div></Reveal>
<SectionHead kicker="CHANNEL" title="GAMER X8."/>
<Reveal><p className="lead">Serious gaming-stream Shorts — GTA 5, GTA 6 aur Assassin's Creed. Channel: @gamerx8034-s2w</p></Reveal></section>}
