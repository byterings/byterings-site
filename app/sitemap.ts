import type { MetadataRoute } from "next";
import { statSync } from "node:fs";
import { join } from "node:path";
import { SITE_URL } from "../lib/site";
import notes from "../content/notes.json";
const publishedNotes = notes.filter((note) => !note.draft);
export const dynamic = "force-static";
const routes: [string, string][] = [["/", "app/page.tsx"], ["/projects/", "app/projects/page.tsx"], ["/projects/bgit/", "app/projects/bgit/page.tsx"], ["/about/", "app/about/page.tsx"], ["/contact/", "app/contact/page.tsx"], ...publishedNotes.map((note) => [`/notes/${note.slug}/`, `app/notes/${note.slug}/page.tsx`] as [string, string])];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(([path, file]) => {
  let lastModified: Date;
  try { lastModified = statSync(join(process.cwd(), file)).mtime; }
  catch { lastModified = new Date(); }
  return { url: `${SITE_URL}${path}`, lastModified };
}); }
