import ProjectCard from "../../components/ProjectCard";
import { projects } from "../../data/projects";

export const metadata = { title: "Selected Work" };

export default function Projects() {
  return (
    <section className="wrap section">
      <p className="eyebrow">Professional work summaries</p>
      <h1 className="page-title">Selected work</h1>
      <p className="intro">Reporting, billing, and supply chain analysis from my roles at Medline and Bosch.</p>
      <div className="cards">{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
    </section>
  );
}
