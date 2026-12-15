import Head from "next/head";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Code2, Menu, X } from "lucide-react";
import { Github } from "@/components/SocialIcons";
import Footer from "@/components/Footer";
import { assetPath, profile } from "@/data/portfolio";
const navigation = [["About", "about"], ["Projects", "projects"], ["Skills", "skills"], ["Journey", "journey"], ["Contact", "contact"]] as const;
export default function Container({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const title = "Arul C. | Full Stack Developer & IT Student";
  const description = "Arul C. is a B.Tech Information Technology student in Tamil Nadu, India, exploring full-stack development and AI. Discover projects, skills, experience and education.";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }); }, { rootMargin: "-15% 0px -55% 0px", threshold: 0 });
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    document.addEventListener("keydown", onKey); return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  return <>
    <Head>
      <title>{title}</title><meta name="description" content={description} /><meta name="theme-color" content="#0b0b14" /><meta name="author" content={profile.name} />
      <meta property="og:title" content={title} /><meta property="og:description" content={description} /><meta property="og:site_name" content="Arul C. — Portfolio" /><meta property="og:type" content="website" />
      {siteUrl && <meta property="og:url" content={`${siteUrl}/`} />}{siteUrl && <link rel="canonical" href={`${siteUrl}/`} />}
      <meta name="twitter:card" content="summary" /><meta name="twitter:title" content={title} /><meta name="twitter:description" content={description} />
      <link rel="icon" type="image/svg+xml" href={assetPath("/favicon.svg")} /><link rel="manifest" href={assetPath("/manifest.json")} />
    </Head>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="site-header"><div className="shell navigation-bar">
      <a className="brand" href="#home" aria-label="Arul C. home" onClick={() => setOpen(false)}><span className="brand-mark" aria-hidden="true"><Code2 size={22} /></span>arul<span className="brand-period">.</span></a>
      <nav className="desktop-navigation" aria-label="Main navigation">{navigation.map(([label, id]) => <a key={id} href={`#${id}`} className={active === id ? "active" : ""} aria-current={active === id ? "location" : undefined}>{label}</a>)}</nav>
      <div className="header-actions"><a href={profile.github} target="_blank" rel="noopener noreferrer" className="icon-button github-header" aria-label="Arul C. on GitHub (opens in a new tab)"><Github size={20} /></a><a href={assetPath(profile.resume)} download className="button button-small button-outline header-resume">Résumé</a><button className="icon-button menu-toggle" ref={toggle} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close navigation menu" : "Open navigation menu"}>{open ? <X size={24} /> : <Menu size={24} />}</button></div>
    </div>{open && <nav id="mobile-menu" className="mobile-navigation" aria-label="Mobile navigation">{navigation.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? "location" : undefined}>{label}</a>)}<a href={profile.github} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>GitHub profile</a></nav>}</header>
    <main id="main-content" tabIndex={-1}>{children}</main><Footer />
  </>;
}
