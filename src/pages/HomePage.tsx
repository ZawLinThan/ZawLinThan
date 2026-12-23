import ProjectImage from "../components/ProjectImage";
import { CampusMapDefinitions } from "../components/CampusDemo";
import { useScrollReveals } from "../useScrollReveals";
import { useInViewMotion } from "../useInViewMotion";
import type { CSSProperties } from "react";
import ProjectLink from "../components/ProjectLink";
import { Link } from "react-router-dom";
import Arrow from "../components/Arrow";
import Hero from "../components/Hero";
import ExperienceSection from "../components/ExperienceSection";
import SkillsSection from "../components/SkillsSection";
import AboutSection from "../components/AboutSection";
import EducationSection from "../components/EducationSection";
import ContactSection from "../components/ContactSection";
import HonorsSection from "../components/HonorsSection";
import PageMeta from "../components/PageMeta";
import TechStack from "../components/TechStack";
import { projects } from "../data/projects";
import chat from "../assets/folio/chatPage.png";

const featured = [
  {
    slug: "folio",
    title: "Folio",
    copy: "I built the document pipeline that lets students search their course materials and generate flashcards and practice tests.",
  },
  {
    slug: "xplain-it",
    title: "Xplain-it",
    copy: "Students explain their code aloud and instructors review the transcript alongside rubric-based feedback.",
  },
  {
    slug: "fieldwork",
    title: "FieldWork",
    copy: "An AI research agent that plans searches, checks sources, and writes reports with citations.",
  },
];
function Illustration({ network }: { network: boolean }) {
  const illustration = useInViewMotion<SVGSVGElement>(network ? 1800 : 1300);

  return (
    <svg
      className={network ? "research-art" : "speech-art"}
      ref={illustration}
      data-project-preview=""
      viewBox="0 0 560 178"
      aria-hidden="true"
    >
      {network ? (
        <>
          {Array.from({ length: 22 }, (_, i) => {
            const a = (i * Math.PI) / 11,
              x = Number((280 + Math.cos(a) * (i % 2 ? 159 : 215)).toFixed(4)),
              y = Number((89 + Math.sin(a) * (i % 2 ? 62 : 76)).toFixed(4));
            const connection = `M280 89 Q ${(x + 280) / 2} 89 ${x} ${y}`;
            return (
              <g
                key={i}
                style={{ "--node-delay": `${i * 42}ms` } as CSSProperties}
              >
                <path stroke="currentColor" fill="none" d={connection} />
                <path
                  className="research-signal"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  fill="none"
                  pathLength={1}
                  d={connection}
                />
                <circle
                  className="research-node"
                  cx={x}
                  cy={y}
                  r={(i % 3) + 4}
                />
              </g>
            );
          })}
          <circle className="research-hub" cx={280} cy={89} r={21} />
          <path stroke="white" strokeWidth={3} d="M270 89h20m-10-10v20" />
        </>
      ) : (
        Array.from({ length: 90 }, (_, i) => {
          const h =
            3 +
            Math.sin(i * 0.083) ** 2 * Math.sin(i * 0.45) ** 2 * 56 +
            Math.sin(i * 0.76) ** 2 * 13;
          return (
            <path
              key={i}
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              style={{ "--bar-delay": `${i * 7}ms` } as CSSProperties}
              d={`M${13 + i * 6} ${(89 - h).toFixed(4)}v${(2 * h).toFixed(4)}`}
            />
          );
        })
      )}
    </svg>
  );
}
export default function HomePage() {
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
          {featured.map(({ slug, title, copy }) => (
            <article key={slug} data-project-card="">
              {slug !== "folio" && (
                <Illustration network={slug === "fieldwork"} />
              )}
              <div>
                {slug === "folio" && (
                  <strong>GT WebDev · Project Manager</strong>
                )}
                {slug === "xplain-it" && (
                  <strong>
                    {projects.find((p) => p.slug === slug)?.award}
                  </strong>
                )}
                {slug === "fieldwork" && <strong>In development</strong>}
                <h3 data-project-title="">
                  <ProjectLink className="stretched-link" slug={slug}>
                    {title} <Arrow />
                  </ProjectLink>
                </h3>
                <p>{copy}</p>
                <TechStack
                  items={projects.find((p) => p.slug === slug)!.stack}
                  limit={3}
                />
              </div>
              {slug === "folio" && (
                <ProjectImage
                  variant="home"
                  src={chat}
                  alt="Folio study assistant answering a question about a course document"
                />
              )}
            </article>
          ))}
        </div>
      </section>
      <ExperienceSection />
      <SkillsSection />
      <AboutSection />
      <EducationSection />
      <HonorsSection />
      <ContactSection />
      <CampusMapDefinitions />
    </div>
  );
}
