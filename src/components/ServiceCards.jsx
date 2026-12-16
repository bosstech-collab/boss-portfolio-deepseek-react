
export const SERVICES=['Technical SEO Audit','Local SEO','Guest Posts','Website Build','Speed','Content','WhatsApp Bots','Cinematic Shorts'];
export default function ServiceCards(){return <div className="grid">{SERVICES.map((s,i)=><a className="card svc" key={s} href={`https://wa.me/923076411099?text=${encodeURIComponent('Assalam o Alaikum, mujhe '+s+' chahiye')}`}><span>0{i+1}</span><h3>{s}</h3><p>Free check se shuru — plan, build, proof.</p><b>WhatsApp →</b></a>)}</div>}
