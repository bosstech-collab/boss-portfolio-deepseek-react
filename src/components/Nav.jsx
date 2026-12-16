
export const LINKS=[['#/','Home'],['#/about','About'],['#/seo','SEO'],['#/services','Services'],['#/development','Development'],['#/gaming','Gaming'],['#/contact','Contact']];
export default function Nav({route}){return <header className="nav"><a className="logo" href="#/">BOSS®</a><nav>{LINKS.map(([h,l])=><a key={h} className={route===h?'on':''} href={h}>{l}</a>)}</nav><a className="pill" href="https://wa.me/923076411099">WhatsApp</a></header>}
