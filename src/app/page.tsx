import Link from "next/link";
import Hero from "../components/Hero";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

const experience = [
  { id: "medline", name: "Medline", mark: "M", dates: "Mar 2026 – Present" },
  { id: "osg", name: "OSG", mark: "O", dates: "Jan 2025 – Jan 2026" },
  { id: "bosch", name: "Robert Bosch Power Tools", mark: "B", dates: "Jan 2017 – Dec 2024" },
];

export default function Home() {
  return (
    <div className="wrap dashboard">
      <Hero />
      <div className="dashboard-content">
        <section aria-labelledby="experience">
          <div className="section-heading">
            <h2 id="experience">Experience</h2>
            <Link className="section-link" href="/about">View experience ↗</Link>
          </div>
          <div className="experience-grid">
            {experience.map(({ id, name, mark, dates }) => (
              <Link className="panel employer-tile" href={`/about#${id}`} key={id}>
                <span className="employer-mark" aria-hidden="true">{mark}</span>
                <strong>{name}</strong>
                <span>{dates}</span>
              </Link>
            ))}
          </div>
        </section>
        <section aria-labelledby="work">
          <div className="section-heading">
            <h2 id="work">Selected work</h2>
            <Link className="section-link" href="/projects">View all work ↗</Link>
          </div>
          <div className="cards">{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
        </section>
      </div>
    </div>
  );
}
