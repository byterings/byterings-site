"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BGIT_URL, EMAIL, GITHUB_ORG_URL } from "../lib/site";

const links = [["Projects", "/projects/"], ["About", "/about/"], ["Contact", "/contact/"]] as const;
function ThemeToggle() {
  const [theme, setTheme] = useState("dark");
  useEffect(() => { setTheme(document.documentElement.dataset.theme || "dark"); }, []);
  function toggle() { const next = theme === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = next; localStorage.setItem("byterings-theme", next); window.dispatchEvent(new Event("byterings-theme-change")); setTheme(next); }
  return <button className="theme-toggle" type="button" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}><svg viewBox="0 0 24 24" aria-hidden="true">{theme === "dark" ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></> : <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />}</svg></button>;
}
function Logo() {
  const [theme, setTheme] = useState("dark");
  useEffect(() => { const sync = () => setTheme(document.documentElement.dataset.theme || "dark"); sync(); window.addEventListener("byterings-theme-change", sync); return () => window.removeEventListener("byterings-theme-change", sync); }, []);
  return <Link className="brand" href="/" aria-label="ByteRings home"><Image src={`/brand/svg/byterings-horizontal-${theme}.svg`} className="logo" alt="ByteRings" width={180} height={55} unoptimized /></Link>;
}
export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><a className="skip-link" href="#main-content">Skip to content</a><nav className="nav wrap" aria-label="Main navigation"><Logo /><div className={`nav-links ${open ? "is-open" : ""}`}>{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}</div><div className="nav-tools"><a className="github-link" href={GITHUB_ORG_URL} aria-label="ByteRings on GitHub" target="_blank" rel="noreferrer"><GitHubIcon /></a><ThemeToggle /><button className="menu-toggle" type="button" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}><span /><span /></button></div></nav></header>;
}
export function Footer() { return <footer className="footer"><div className="wrap"><div className="footer-main"><div className="footer-brand"><Logo /><p>An independent developer workshop. Building practical tools and sharing useful software.</p></div><div className="footer-col"><span>Explore</span><a href="/projects/">Projects</a><a href="/about/">About ByteRings</a><a href="/contact/">Contact</a></div><div className="footer-col"><span>Elsewhere</span><a href={BGIT_URL}>bgit product site</a><a href={GITHUB_ORG_URL} target="_blank" rel="noreferrer">ByteRings on GitHub</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} ByteRings</span><span>Made independently, with care.</span></div></div></footer>; }
function GitHubIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.68-3.76-1.31-3.76-1.31-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.2 1.15-2.98-.12-.28-.5-1.41.11-2.94 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.66.12 2.94.71.78 1.14 1.76 1.14 2.98 0 4.27-2.6 5.21-5.09 5.49.4.35.75 1.02.75 2.06V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" /></svg>; }
