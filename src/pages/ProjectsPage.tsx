import Arrow from "../components/Arrow";
import ProjectLink from "../components/ProjectLink";
import SectionHeading from "../components/SectionHeading";
import ProjectGrid from "../components/ProjectGrid";
import PageMeta from "../components/PageMeta";
import { projects, type Project } from "../data/projects";

function ProjectRow({ project }: { project: Project }) {
  return (
    <ProjectLink
      className="project-row"
      slug={project.slug}
      data-project-card=""
    >
      <strong data-project-title="">{project.title}</strong>
      <span>{project.summary}</span>
      <small>{project.date ?? project.status}</small>
      <Arrow />
    </ProjectLink>
  );
}

const archive = projects.filter((p) => p.group === "Archive");
const ProjectsPage = () => {
  return (
    <div className="wrap page">
      <PageMeta
        title="Projects"
        description="Explore projects in AI, full-stack development, and algorithms."
      />
      <SectionHeading label="" title="Things I’ve built.">
        <p>
          {projects.length} projects across AI, full-stack development, and
          algorithms.
        </p>
      </SectionHeading>
      {(["Featured", "In development", "More projects"] as const).map(
        (group) => {
          const items = projects.filter((p) => p.group === group);
          return (
            <section key={group} className="project-group">
              <h2>{group}</h2>
              {group === "Featured" ? (
                <ProjectGrid projects={items} headingLevel="h3" />
              ) : (
                items.map((p) => <ProjectRow key={p.slug} project={p} />)
              )}
            </section>
          );
        },
      )}
      <details className="disclosure wrap-archive">
        <summary>Coursework & smaller projects ({archive.length})</summary>
        {archive.map((p) => (
          <ProjectRow key={p.slug} project={p} />
        ))}
      </details>
    </div>
  );
};

export default ProjectsPage;
