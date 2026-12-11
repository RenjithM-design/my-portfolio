import { projects, projectsPage, site } from "../data";
import ProjectCard from "../components/ProjectCard";

export const metadata = { title: `Projects · ${site.name}` };

export default function ProjectsPage() {
  return (
    <div className="vw">
      <a className="back" href="/#top">
        ← Home
      </a>
      <div className="vh">
        <h1>
          <span>{projectsPage.titleGrey}</span> {projectsPage.title}
        </h1>
        <p>{projectsPage.text}</p>
      </div>
      <div className="whead" style={{ marginBottom: 20 }}>
        <span className="count">{projects.length} projects</span>
      </div>
      <div className="wgrid">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  );
}
