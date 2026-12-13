import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../../data/projects";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  return project && { title: project.title, description: project.summary };
}

export default async function WorkSummary({ params }: Props) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();

  return (
    <article className="wrap section">
      <Link href="/projects" className="text-link">← Selected work</Link>
      <p className="eyebrow detail-label">{project.area}</p>
      <h1 className="page-title">{project.title}</h1>
      <p className="intro">{project.summary}</p>
      <div className="prose">
        <section><h2>Business context</h2><p>{project.context}</p></section>
        <section><h2>My contribution</h2><p>{project.contribution}</p></section>
        <section><h2>How the work was used</h2><p>{project.application}</p></section>
      </div>
    </article>
  );
}
