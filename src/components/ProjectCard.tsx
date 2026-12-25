import ProjectAward from "./ProjectAward";
import ProjectLink from "./ProjectLink";
import type { Project } from "../data/projects";
import TechStack from "./TechStack";
import ProjectPreview from "./ProjectPreview";
import Arrow from "./Arrow";

const ProjectCard = ({
  project,
  headingLevel,
}: {
  project: Project;
  headingLevel: "h2" | "h3";
}) => {
  const Heading = headingLevel;
  return (
    <article className="project-card" data-project-card="">
      <div>
        <div className="project-filebar">
          <span className="eyebrow">{project.category}</span>
          <span>
            {project.date?.replace(/^([A-Za-z]{3})[a-z]+ /, "$1 ") ??
              project.status}
          </span>
        </div>
        <Heading className="project-title" data-project-title="">
          {project.title}
        </Heading>
      </div>
      <ProjectPreview project={project} />
      <div className="project-copy">
        <ProjectAward award={project.award} />
        <p>{project.cardSummary ?? project.summary}</p>
      </div>
      <TechStack items={project.stack} limit={4} />
      <ProjectLink
        className="card-link stretched-link"
        slug={project.slug}
        aria-label={`View ${project.title} project`}
      >
        View project <Arrow />
      </ProjectLink>
    </article>
  );
};

export default ProjectCard;
