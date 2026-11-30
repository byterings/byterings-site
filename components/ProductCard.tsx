import type { projects } from "../lib/site";
import { ThemeImage } from "./ThemeImage";
export function ProductCard({ project }: { project: (typeof projects)[number] }) {
  return <article className="product-card"><a href={`/projects/${project.slug}/`} className="product-card-link"><ThemeImage darkSrc={project.logo} lightSrc="/img/bgit-logo-light.png" alt={`${project.name} logo`} width={184} height={72} /><span className="project-label"><span className="status-dot" />{project.status} · {project.license}</span><h2>{project.name}</h2><p>{project.tagline}</p><span className="text-link">Explore {project.name} <span>↗</span></span></a></article>;
}
