import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer, Header } from "../components/SiteChrome";
import { JsonLd } from "../lib/seo";
import { organizationJsonLd, websiteJsonLd } from "../lib/site";
import "./styles.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://byterings.com"),
  title: { default: "ByteRings – Developer Tools & Open Source Software", template: "%s | ByteRings" },
  description: "ByteRings builds practical developer tools and open source software, including bgit, a Git identity manager for CLI and Desktop.",
  icons: { icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon-32.png", sizes: "32x32", type: "image/png" }, { url: "/favicon-16.png", sizes: "16x16", type: "image/png" }], apple: "/apple-touch-icon.png", shortcut: "/favicon.ico" },
  manifest: "/site.webmanifest",
};
const themeScript = `(()=>{const media=matchMedia('(prefers-color-scheme: light)');const apply=()=>{try{const t=localStorage.getItem('byterings-theme');document.documentElement.dataset.theme=t||(media.matches?'light':'dark')}catch{document.documentElement.dataset.theme='dark'}window.dispatchEvent(new Event('byterings-theme-change'))};apply();media.addEventListener('change',()=>{try{if(!localStorage.getItem('byterings-theme'))apply()}catch{apply()}})})()`;
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /><link rel="sitemap" type="application/xml" href="/sitemap.xml" /><meta name="theme-color" content="#F8F7FC" media="(prefers-color-scheme: light)" /><meta name="theme-color" content="#0D0A17" media="(prefers-color-scheme: dark)" /><link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /><link rel="preload" href="/fonts/jakarta-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /></head><body><Header /><main id="main-content">{children}</main><Footer /><JsonLd data={[organizationJsonLd(), websiteJsonLd()]} /></body></html>;
}
