import Link from "next/link";
import type { projects } from "../data/projects";

export default function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="card">
      <p className="eyebrow">{project.area}</p>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <Link className="text-link" href={`/projects/${project.id}`}>Read work summary <span aria-hidden="true">↗</span><span className="sr-only"> for {project.title}</span></Link>
    </article>
  );
}
