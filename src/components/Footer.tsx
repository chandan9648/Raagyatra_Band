import Link from "next/link";

const explore=[["The story","/about"],["Artists","/artists"],["Performances","/performances"],["Gallery","/gallery"],["Music & videos","/media"],["Achievements","/achievements"]];
export default function Footer(){return <footer className="footer"><div className="container"><div className="footer-main"><div><Link href="/" className="footer-brand"><span className="footer-mark">R</span><span>TEAM RAAGYATRA<small>A JOURNEY THROUGH MUSIC</small></span></Link><p>A collective of artists, a shared love of music, and a journey that keeps unfolding.</p></div><div className="footer-links"><b>EXPLORE</b>{explore.map(([n,u])=><Link key={u} href={u}>{n}</Link>)}</div><div className="footer-links"><b>CONNECT</b><Link href="/contact">Contact & booking</Link><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms & conditions</Link></div></div><div className="copyright"><span>© {new Date().getFullYear()} TEAM RAAGYATRA</span><span>A JOURNEY THROUGH MUSIC</span></div></div></footer>}


