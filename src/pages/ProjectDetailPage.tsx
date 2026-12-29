import ProjectAward from "../components/ProjectAward";
import { Workflow } from "../components/ProjectPreview";
import CampusDemo from "../components/CampusDemo/CampusDemo";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";
import StatusBadge from "../components/StatusBadge";
import TechStack from "../components/TechStack";
import ProjectGallery from "../components/ProjectGallery";
import PageMeta from "../components/PageMeta";
import NotFoundPage from "./NotFoundPage/NotFoundPage";
import ActionIcon from "../components/ActionIcon";

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined;

  if (!project) return <NotFoundPage />;

  const previousProject =
    projectIndex > 0 ? projects[projectIndex - 1] : undefined;
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : undefined;

  const hasGallery = Boolean(project.screenshots.length || project.video);
  const overview = (
    <section className="detail-section">
      <h2>{project.focus ?? "About the project"}</h2>
      <p>{project.description}</p>
    </section>
  );

  return (
    <article className="wrap page project-detail-page">
      <PageMeta
        title={project.title}
        description={project.summary}
        image={project.screenshots[0]}
      />
      <header className="project-heading">
        <div className="project-meta">
          <Link className="back-link" to="/projects">
            <ActionIcon name="previous" /> All projects
          </Link>
          <StatusBadge status={project.date} />
        </div>
        <div className="project-intro">
          <div>
            <div className="project-title-row">
              <h1 data-project-title="">{project.title}</h1>
              <p className="eyebrow">{project.category}</p>
            </div>
            <p className="muted">{project.summary}</p>
            <TechStack items={project.stack} />
            <ProjectAward award={project.award} />
            {project.note && (
              <p className="project-note" role="note">
                <ActionIcon name="info" />
                {project.note}
              </p>
            )}
          </div>
          {(project.websiteUrl || project.githubUrl.length > 0) && (
            <div className="project-links">
              {project.websiteUrl && (
                <a
                  className="button"
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit site
                </a>
              )}
              {project.githubUrl.map((url, index) => {
                const label =
                  project.githubUrl.length === 2
                    ? index === 0
                      ? "Frontend"
                      : "Backend"
                    : "GitHub";

                return (
                  <a
                    className="button project-github-link"
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${label} GitHub repository`}
                    key={url}
                  >
                    <ActionIcon name="github" />
                    <span>{label}</span>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </header>

      {slug === "waddleworks" && <CampusDemo detail />}
      <div className={hasGallery ? "detail-grid with-gallery" : "detail-grid"}>
        <div className="detail-column">
          {hasGallery ? (
            <ProjectGallery
              key={project.slug}
              screenshots={project.screenshots}
              video={project.video}
            />
          ) : (
            overview
          )}
          {project.workflow && (
            <Workflow
              workflow={project.workflow}
              preview={!hasGallery}
            />
          )}
        </div>
        <div className="detail-column">
          {hasGallery && overview}
          <section className="detail-section">
            <h2>
              {project.focus
                ? "Engineering decisions"
                : "Key features & contributions"}
            </h2>
            <ul className="feature-list">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          {project.review && (
            <section className="detail-section">
              <h2>What I’d test next</h2>
              <p>{project.review}</p>
            </section>
          )}
        </div>
      </div>
      {(previousProject || nextProject) && (
        <nav className="project-pager" aria-label="Adjacent projects">
          {previousProject && (
            <Link className="pager-link" to={`/projects/${previousProject.slug}`}>
              <ActionIcon name="previous" />
              <span>
                <strong>{previousProject.title}</strong>
              </span>
            </Link>
          )}
          {nextProject && (
            <Link
              className="pager-link pager-next"
              to={`/projects/${nextProject.slug}`}
            >
              <span>
                <strong>{nextProject.title}</strong>
              </span>
              <ActionIcon name="next" />
            </Link>
          )}
        </nav>
      )}
    </article>
  );
};

export default ProjectDetailPage;
