
export const STATS=[['8,991','Clicks'],['757,928','Impressions'],['50','Prospects'],['254','Links checked'],['5','Sites audited']];
export default function Stats(){return <div className="stats">{STATS.map(([n,l])=><div className="card" key={l}><b>{n}</b><span>{l}</span></div>)}</div>}
