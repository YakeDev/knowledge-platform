import { ArrowUpRight, Rss, Settings } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/geist";
import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/400.css";
import "./globals.css";
import { ThemeToggle } from "@/components/theme";
import { site, siteUrl } from "@/lib/site";
const base = siteUrl();
export const metadata: Metadata = {
  title: { default: "YAKEDEV — Understand. Build. Explore. Research.", template: "%s | YAKEDEV" },
  description: site.description,
  ...(base ? { metadataBase: new URL(base), alternates: { types: { "application/rss+xml": "/rss.xml" } } } : {}),
  openGraph: { type: "website", siteName: site.name, locale: "fr_FR" },
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="fr" data-theme="dark" suppressHydrationWarning><body>
    <script dangerouslySetInnerHTML={{__html:'try{if(localStorage.getItem("yakedev-theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}'}}/>
    <a className="skip-link" href="#main">Aller au contenu</a>
    <header className="site-header"><div className="shell header-inner">
      <Link className="brand" href="/" aria-label="YAKEDEV, accueil">YAKEDEV<span>.</span></Link>
      <nav aria-label="Navigation principale"><Link href="/library">Bibliothèque</Link><Link href="/graph">Knowledge Graph</Link><Link href="/paths">Parcours</Link><Link href="/lab">Research Lab</Link><Link href="/resources">Ressources</Link><Link href="/about">À propos</Link></nav>
      <ThemeToggle/>
    </div></header>
    <main id="main" className="shell">{children}</main>
    <footer className="shell footer"><div><Link className="brand" href="/">YAKEDEV<span>.</span></Link><p>Understand. Build. Explore. Research.</p></div><div className="footer-links"><Link href="/about">À propos</Link><Link href="/studio"><Settings size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/> Studio</Link><a href="https://github.com/YakeDev/knowledge-platform" rel="noopener noreferrer">GitHub <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></a>{base && <a href="/rss.xml"><Rss size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/> RSS</a>}</div></footer>
  </body></html>;
}
