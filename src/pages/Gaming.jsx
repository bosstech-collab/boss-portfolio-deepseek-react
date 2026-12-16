
import SectionHead from'../components/SectionHead.jsx';import Stats from'../components/Stats.jsx';import ServiceCards from'../components/ServiceCards.jsx';import Process from'../components/Process.jsx';import Tools from'../components/Tools.jsx';
export default function Gaming(){return <section className="wrap page"><div className="particle-boss">BOSS</div><h1 className="ptitle">GAMER X8.</h1><p className="lead">@gamerx8034-s2w — serious gaming stream Shorts.</p>
<div className="grid">{[['GTA 5','https://www.youtube.com/shorts/BnmWzv2o-xo'],['GTA 6','https://www.youtube.com/shorts/PToDXgUYE7w'],["Assassin's Creed",'https://www.youtube.com/shorts/uQgnlrhhZa4']].map(([k,v])=><a className="card svc" key={k} href={v}><h3>{k}</h3><b>Watch Short →</b></a>)}</div></section>}
