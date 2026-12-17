import PageHead from'../components/PageHead.jsx';import Reveal from'../components/Reveal.jsx';import SectionHead from'../components/SectionHead.jsx';import Stats from'../components/Stats.jsx';import ServiceCards from'../components/ServiceCards.jsx';import Process from'../components/Process.jsx';import Tools from'../components/Tools.jsx';
export default function Services(){return <section className="wrap page">
<PageHead kicker="SERVICES" title="PICK YOUR SERVICE." lead="Free check se shuru — plan, build, proof. Har service WhatsApp par direct: 03076411099"/>
<Reveal><ServiceCards/></Reveal>
<SectionHead kicker="PROCESS" title="FREE CHECK SE PROOF TAK."/><Reveal><Process/></Reveal><Reveal><Tools/></Reveal></section>}
