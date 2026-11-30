export const SITE_URL = "https://byterings.com";
export const SITE_NAME = "ByteRings";
export const GITHUB_ORG_URL = "https://github.com/byterings-dev";
export const BGIT_REPO_URL = `${GITHUB_ORG_URL}/bgit`;
export const OWNER_NAME = process.env.NEXT_PUBLIC_OWNER_NAME || "Chaitanya Kulkarni";
export const OWNER_PHONE = process.env.NEXT_PUBLIC_OWNER_PHONE || "9518583056";
export const OWNER_LOCATION = process.env.NEXT_PUBLIC_OWNER_LOCATION || "Pune";
export const EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "byterings@gmail.com";
export const BGIT_URL = "https://bgitcli.com";

export const projects = [{
  name: "bgit",
  slug: "bgit",
  tagline: "Manage multiple Git identities without the usual configuration headaches.",
  description: "A free, open source Git identity manager available as a CLI and Desktop app for Windows, macOS, and Linux.",
  status: "Published",
  license: "MIT",
  url: BGIT_URL,
  repo: BGIT_REPO_URL,
  logo: "/img/bgit-logo.png",
  screenshot: "/img/bgit-desktop-preview.webp",
}];

export function organizationJsonLd() {
  return { "@context": "https://schema.org", "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/`, logo: `${SITE_URL}/brand/svg/byterings-horizontal-dark.svg`, email: EMAIL, sameAs: [GITHUB_ORG_URL, BGIT_URL] };
}
export function websiteJsonLd() {
  return { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` };
}
