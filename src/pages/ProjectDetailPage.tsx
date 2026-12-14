import CampusDemo from "../components/CampusDemo";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";
import StatusBadge from "../components/StatusBadge";
import TechStack from "../components/TechStack";
import ProjectGallery from "../components/ProjectGallery";
import SectionHeading from "../components/SectionHeading";
import PageMeta from "../components/PageMeta";
import NotFoundPage from "./NotFoundPage";
import ActionIcon from "../components/ActionIcon";

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) return <NotFoundPage />;

  return (
    <article className="wrap page project-detail-page">
      <PageMeta title={project.title} description={project.summary} />
      <Link className="back-link" to="/projects">
        ← All projects
      </Link>
      <SectionHeading label={project.category} title={project.title}>
        <p>{project.summary}</p>
      </SectionHeading>

      {slug === "waddleworks" && <CampusDemo detail />}
      <div className="detail-grid">
        <div>
          <section className="detail-section">
            <h2>About the project</h2>
            <p>{project.description}</p>
          </section>
          <section className="detail-section">
            <h2>Key features & contributions</h2>
            <ul className="feature-list">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
        <aside className="project-facts">
          <div>
            <h2>Status</h2>
            <StatusBadge status={project.status} />
            <p>{project.date}</p>
          </div>
          <div>
            <h2>Technologies & frameworks</h2>
            <TechStack items={project.stack} />
          </div>
          {(project.websiteUrl || project.githubUrl.length > 0) && (
            <div>
              <h2>Project links</h2>
              <div className="project-links">
                {project.websiteUrl && (
                  <a
                    className="button"
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Site ↗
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
                      {project.githubUrl.length === 2 && <span>{label}</span>}
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </aside>
      </div>
      <ProjectGallery screenshots={project.screenshots} video={project.video} />
    </article>
  );
};

export default ProjectDetailPage;
