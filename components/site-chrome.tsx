import Link from "next/link";
import Image from "next/image";
import { MainNavigation } from "@/components/main-navigation";
import { site } from "@/lib/site";
export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="sidebar-identity" href="/" aria-label="Evelyn Oviangbede home">
          <span className="sidebar-avatar"><Image src="/evelyn-portrait.jpg" alt="" width={48} height={48} unoptimized /></span>
          <span className="identity-copy"><span className="sidebar-role">Software Engineer</span><span className="sidebar-name">Evelyn{" "}<br />Oviangbede</span></span>
        </Link>
        <MainNavigation />
        <div className="sidebar-bottom">
          <p className="sidebar-label">Tools I use</p>
          <div className="sidebar-toolkit"><span>.NET</span><span>Azure</span><span>SQL</span></div>
          <p className="sidebar-label sidebar-connect">Connect with</p><div className="sidebar-socials"><a href={site.github} aria-label="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" /></svg></a><a href={site.linkedin} aria-label="LinkedIn"><span aria-hidden="true">in</span></a><a href={`mailto:${site.email}`} aria-label="Email"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></svg></a></div>
          <p className="sidebar-location">Lagos, Nigeria</p>
        </div>
      </div>
    </header>
  );
}
export function Footer() {
  return <footer className="site-footer"><div className="shell footer-inner"><div><Link href="/" className="wordmark">evelyn<span>.</span></Link><p>Software engineer. Lagos, Nigeria.</p></div><div className="footer-links"><a href={site.github}>GitHub</a><a href={site.linkedin}>LinkedIn</a><a href={`mailto:${site.email}`}>Email</a></div><span className="copyright">© 2026 Evelyn Oviangbede</span></div></footer>;
}
