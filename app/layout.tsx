import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./styles.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://byterings.com"),
  title: "ByteRings — Build. Experiment. Share.",
  description: "An independent developer workshop building practical tools, exploring ideas, and solving everyday problems through software.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://byterings.com/",
    siteName: "ByteRings",
    title: "ByteRings — Build. Experiment. Share.",
    description: "An independent developer workshop building practical tools and sharing useful software.",
  },
  twitter: {
    card: "summary",
    title: "ByteRings — Build. Experiment. Share.",
    description: "An independent developer workshop building practical tools and sharing useful software.",
  },
  icons: { icon: "/img/favicon.png", shortcut: "/img/favicon.png" },
};

const themeScript = `(()=>{try{const t=localStorage.getItem('byterings-theme');const v=t||((matchMedia('(prefers-color-scheme: light)').matches)?'light':'dark');document.documentElement.dataset.theme=v}catch{document.documentElement.dataset.theme='dark'}})()`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /><link rel="sitemap" type="application/xml" href="/sitemap.xml" /></head><body>{children}</body></html>;
}
