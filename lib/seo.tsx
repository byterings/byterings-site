import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./site";

export function pageMetadata(path: string, title: string, description: string, options: { noindex?: boolean; article?: boolean; image?: string } = {}): Metadata {
  const url = `${SITE_URL}${path}`;
  const image = options.image ?? "/og-image.png";
  return {
    title, description,
    alternates: { canonical: path },
    robots: options.noindex ? { index: false, follow: true } : undefined,
    openGraph: { type: options.article ? "article" : "website", locale: "en_US", siteName: SITE_NAME, url, title, description, images: [{ url: image, width: 1200, height: 630, alt: options.image ? "bgit Desktop, the Git identity manager" : "ByteRings — Build. Experiment. Share.", type: "image/png" }] },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image, alt: options.image ? "bgit Desktop, the Git identity manager" : "ByteRings — Build. Experiment. Share." }] },
  };
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: `https://byterings.com${item.path}` })) }} />;
}
