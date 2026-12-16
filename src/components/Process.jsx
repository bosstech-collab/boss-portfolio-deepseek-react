
export default function Process(){const s=['Free Check','Plan','Build & Rank','Proof'];return <div className="grid4">{s.map((x,i)=><div className="card" key={x}><span>Step 0{i+1}</span><h3>{x}</h3></div>)}</div>}
