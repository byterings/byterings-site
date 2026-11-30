import { Breadcrumbs, pageMetadata } from "../../lib/seo";
import notes from "../../content/notes.json";
const publishedNotes = notes.filter((note) => !note.draft);
export const metadata = pageMetadata("/notes/", "Notes", "Notes, experiments, and engineering discoveries from ByteRings.", { noindex: publishedNotes.length === 0 });
export default function NotesPage() { return <><section className="page-hero wrap"><div className="section-kicker"><span>Notes</span>Ideas and discoveries</div><h1>Notes from the workshop.</h1><p>Experiments and engineering discoveries will appear here as they are ready.</p></section><section className="wrap page-content prose">{publishedNotes.length ? <ul>{publishedNotes.map((note) => <li key={note.slug}><a href={`/notes/${note.slug}/`}>{note.title}</a></li>)}</ul> : <p>No notes have been published yet.</p>}</section><Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Notes", path: "/notes/" }]} /></>; }
