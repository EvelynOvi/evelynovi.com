import Link from "next/link";
import { site } from "@/lib/site";
export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}
export function Header() {
  return <header className="site-header"><div className="shell header-inner"><Link className="wordmark" href="/" aria-label="Evelyn Oviangbede home">evelyn<span>.</span></Link><nav aria-label="Main navigation"><Link href="/#work">Work</Link><Link href="/#about">About</Link><Link href="/academic/">Academic profile</Link><Link href="/#contact">Contact</Link></nav><Link href="/resume/" className="resume-link">View résumé <Arrow diagonal /></Link></div></header>;
}
export function Footer() {
  return <footer className="site-footer"><div className="shell footer-inner"><div><Link href="/" className="wordmark">evelyn<span>.</span></Link><p>Software engineer. Lagos, Nigeria.</p></div><div className="footer-links"><a href={site.github}>GitHub <Arrow diagonal /></a><a href={site.linkedin}>LinkedIn <Arrow diagonal /></a><a href={`mailto:${site.email}`}>Email <Arrow diagonal /></a></div><span className="copyright">© 2026 Evelyn Oviangbede</span></div></footer>;
}
