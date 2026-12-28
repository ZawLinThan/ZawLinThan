import { useRef } from "react";
import Terminal, { type TerminalHandle } from "../components/Terminal";
import ProjectImage from "../components/ProjectImage";
import { CampusMapDefinitions } from "../components/CampusDemo/CampusDemo";
import { useScrollReveals } from "../useScrollReveals";
import { Workflow } from "../components/ProjectPreview";
import ProjectAward from "../components/ProjectAward";
import ProjectLink from "../components/ProjectLink";
import { Link } from "react-router-dom";
import Arrow from "../components/Arrow";
import Hero from "../components/Hero";
import SkillsSection from "../components/SkillsSection";
import AboutSection from "../components/AboutSection";
import ContactSection from "../components/ContactSection";
import HonorsSection from "../components/HonorsSection";
import PageMeta from "../components/PageMeta";
import TechStack from "../components/TechStack";
import { projects } from "../data/projects";
import ExperienceSection from "../components/ExperienceSection/ExperienceSection";
import EducationSection from "../components/EducationSection";

const featured = [
  {
    slug: "folio",
    label: ["GT WebDev", "Project Manager"],
    alt: "Folio study assistant answering a question about a course document",
    copy: "I built the document pipeline that lets students search their course materials and generate flashcards and practice tests.",
  },
  {
    slug: "xplain-it",
    copy: "Students explain their code aloud and instructors review the transcript alongside rubric-based feedback.",
  },
  {
    slug: "fieldwork",
    label: ["In development"],
    copy: "An AI research agent that plans searches, checks sources, and writes reports with citations.",
  },
];

export default function HomePage() {
  const terminal = useRef<TerminalHandle>(null);
  const page = useScrollReveals();
  return (
    <div className="portfolio" ref={page}>
      <PageMeta
        title="Computer Science at Georgia Tech"
        description="Zaw Lin Than — Computer Science student at Georgia Tech focusing on AI and Information Internetworks. Seeking internships and co-ops."
      />
      <Hero />
      <section tabIndex={-1} id="projects" className="wrap block-section">
        <div className="work-title">
          <h2>Selected work</h2>
          <Link to="/projects">
            All projects <Arrow />
          </Link>
        </div>
        <div className="work-list">
          {featured.map(({ slug, label, alt, copy }) => {
            const project = projects.find((item) => item.slug === slug);
            if (!project) return null;

            const screenshot = project.screenshots[0];
            return (
              <article key={slug} data-project-card="">
                {screenshot ? (
                  <ProjectImage
                    variant="home"
                    src={screenshot.src}
                    alt={alt ?? screenshot.alt}
                  />
                ) : (
                  project.workflow && (
                    <Workflow workflow={project.workflow} preview />
                  )
                )}
                <div className="work-copy">
                  {label && (
                    <strong className="meta-row">
                      {label.map((part) => (
                        <span key={part}>{part}</span>
                      ))}
                    </strong>
                  )}
                  <ProjectAward award={project.award} />
                  <h3 data-project-title="">
                    <ProjectLink className="stretched-link" slug={slug}>
                      {project.title} <Arrow />
                    </ProjectLink>
                  </h3>
                  <p>{copy}</p>
                  <TechStack items={project.stack} limit={3} />
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <ExperienceSection />
      <SkillsSection
        onFind={(name) => terminal.current?.prefillSkillSearch(name)}
      />
      <AboutSection>
        <Terminal ref={terminal} />
      </AboutSection>
      <EducationSection />
      <HonorsSection />
      <ContactSection />
      <CampusMapDefinitions />
    </div>
  );
}
