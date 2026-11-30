import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const notes = JSON.parse(fs.readFileSync(path.join(root, 'content/notes.json'), 'utf8'));
const routeDir = path.join(root, 'app/notes/[slug]');
const routeFile = path.join(routeDir, 'page.tsx');
if (notes.some((note) => !note.draft)) {
  fs.mkdirSync(routeDir, { recursive: true });
  fs.writeFileSync(routeFile, `import { notFound } from "next/navigation";\nimport notes from "../../../content/notes.json";\nimport { pageMetadata } from "../../../lib/seo";\nimport { NotesArticleTemplate } from "../../../components/NotesArticleTemplate";\nexport const dynamicParams = false;\nexport async function generateStaticParams() { return notes.filter((note) => !note.draft).map(({ slug }) => ({ slug })); }\nexport async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const note = notes.find((entry) => entry.slug === slug && !entry.draft); return note ? pageMetadata(\`/notes/\${slug}/\`, note.title, note.description, { article: true }) : {}; }\nexport default async function NotePage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const note = notes.find((entry) => entry.slug === slug && !entry.draft); if (!note) notFound(); return <NotesArticleTemplate note={note} slug={slug} />; }\n`);
} else if (fs.existsSync(routeFile)) {
  fs.unlinkSync(routeFile);
}
