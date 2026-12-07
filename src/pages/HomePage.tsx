import { Link } from "react-router-dom";
import folioChat from "../assets/folio/chatPage.png";
import ActionIcon from "../components/ActionIcon";
import Hero from "../components/Hero";
import ProjectGrid from "../components/ProjectGrid";
import PageMeta from "../components/PageMeta";
import TechStack from "../components/TechStack";
import { projects } from "../data/projects";

const featuredProjectSlug = "folio"; 
const featuredProject = projects.find(({ slug }) => slug === featuredProjectSlug);
const selectedProjectsArr = new Set(["fieldwork", "xplain-it"]);  
const selectedProjects = projects
  .filter(({ slug }) => selectedProjectsArr.has(slug));

const HomePage = () => {
  return (
    <>
      <PageMeta
        title="Computer Science at Georgia Tech"
        description="AI and full-stack projects by Zaw Lin Than. Seeking internships and co-ops."
      />
      <Hero />
      <section className="wrap section home-projects">
        <div className="section-heading">
          <div>
            <h2>Selected work</h2>
          </div>
          <Link className="text-link" to="/projects">
            All projects
          </Link>
        </div>
        {featuredProject && (
          <article className="home-feature">
            <div className="home-feature-image">
              <img
                src={folioChat}
                alt="Folio workspace showing a chat about uploaded course materials"
                width={2432}
                height={1500}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="home-feature-copy">
              <span className="eyebrow home-feature-label">
                Featured project
              </span>
              <h3>Folio</h3>
              <p>A centralized AI-powered study assistant.</p>
              <p>
                Led a six-person team and developed the asynchronous document
                processing and retrieval pipeline.
              </p>
              <TechStack items={featuredProject.stack} />
              <Link className="text-link" to={`/projects/${featuredProjectSlug}`}>
                View Folio case study <ActionIcon name="arrow" />
              </Link>
            </div>
          </article>
        )}
        <ProjectGrid projects={selectedProjects} headingLevel="h3" />
      </section>
    </>
  );
};

export default HomePage;
