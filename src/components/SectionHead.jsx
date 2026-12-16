
export default function SectionHead({kicker,title,sub}){return <div className="shead"><span>{kicker}</span><h2>{title}</h2>{sub&&<p>{sub}</p>}</div>}
