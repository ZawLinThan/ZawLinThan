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
        {project.award && (
          <strong className="card-award">
            <svg
              aria-hidden="true"
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 3h10v6a5 5 0 0 1-10 0zM7 5H3v2a5 5 0 0 0 5 5m9-7h4v2a5 5 0 0 1-5 5m-4 2v6m-4 1h8" />
            </svg>
            {project.award}
          </strong>
        )}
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
