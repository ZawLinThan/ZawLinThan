import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Terminal from "../components/Terminal";
import HonorsSection from "../components/HonorsSection";
import PageMeta from "../components/PageMeta";
import TechStack from "../components/TechStack";
import { projects } from "../data/projects";
import { experience, leadership } from "../data/experience";
import chat from "../assets/folio/chatPage.png";

const featured = [
  {
    slug: "folio",
    title: "Folio",
    copy: "I built the document pipeline that lets students search their course materials and generate flashcards and practice tests.",
  },
  {
    slug: "fieldwork",
    title: "FieldWork",
    copy: "An AI research agent that plans searches, checks sources, and writes reports with citations.",
  },
  {
    slug: "xplain-it",
    title: "Xplain-it",
    copy: "An oral assessment tool that placed fourth among roughly 60 teams at HackATL.",
  },
];
function Illustration({ network }: { network: boolean }) {
  return (
    <svg
      className={network ? "research-art" : "speech-art"}
      viewBox="0 0 560 178"
      aria-hidden="true"
    >
      {network ? (
        <>
          {Array.from({ length: 22 }, (_, i) => {
            const a = (i * Math.PI) / 11,
              x = 280 + Math.cos(a) * (i % 2 ? 159 : 215),
              y = 89 + Math.sin(a) * (i % 2 ? 62 : 76);
            return (
              <g key={i}>
                <path
                  stroke="currentColor"
                  fill="none"
                  d={`M280 89 Q ${(x + 280) / 2} 89 ${x} ${y}`}
                />
                <circle cx={x} cy={y} r={(i % 3) + 4} />
              </g>
            );
          })}
          <circle cx={280} cy={89} r={21} />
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
              d={`M${13 + i * 6} ${89 - h}v${2 * h}`}
            />
          );
        })
      )}
    </svg>
  );
}
export default function HomePage() {
  return (
    <div className="portfolio">
      <PageMeta
        title="Computer Science at Georgia Tech"
        description="AI and full-stack projects by Zaw Lin Than. Seeking internships and co-ops."
      />
      <Hero />
      <section tabIndex={-1} id="projects" className="wrap block-section">
        <div className="work-title">
          <h2>Selected work</h2>
          <Link to="/projects">All projects ↗</Link>
        </div>
        <div className="work-list">
          {featured.map(({ slug, title, copy }) => (
            <Link key={slug} to={"/projects/" + slug}>
              {slug === "folio" ? (
                <img
                  src={chat}
                  alt="Folio study assistant answering a question about a course document"
                  width="2432"
                  height="1500"
                />
              ) : (
                <Illustration network={slug === "fieldwork"} />
              )}
              <div>
                {slug === "folio" && (
                  <strong>GT WebDev · Project manager</strong>
                )}
                <h3>
                  {title} <span>↗</span>
                </h3>
                <p>{copy}</p>
                <TechStack
                  items={projects
                    .find((p) => p.slug === slug)!
                    .stack.slice(0, 3)}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section
        tabIndex={-1}
        id="experience"
        className="wrap block-section divided"
      >
        <div>
          <h2>Experience &amp; leadership</h2>
          <Link to="/experience">Full experience ↗</Link>
        </div>
        <div>
          {[...leadership, ...experience].map((item) => (
            <article key={item.title}>
              <small>{item.date}</small>
              <h3>{item.title}</h3>
              <strong>{item.organization}</strong>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section tabIndex={-1} id="about" className="wrap block-section bio-grid">
        <div>
          <h2>About me</h2>
          <p>
            I’m based in Atlanta. I like working on questions like how to find
            the right passage in a stack of lecture notes, or which friends two
            people have in common. I explored both in Folio and Bond.
          </p>
          <h3>Georgia Institute of Technology</h3>
          <p>
            B.S. in Computer Science, expected May 2028
            <br />
            AI &amp; Information Internetworks
          </p>
          <h3>Santa Monica College</h3>
          <p>A.S. in Computer Science, June 2026 · 4.0 GPA</p>
          <Link to="/about">My background ↗</Link>
        </div>
        <Terminal />
        <details>
          <summary>Skills &amp; languages</summary>
          <p>Python, C++, C, Java, JavaScript, TypeScript, SQL</p>
          <p>
            React, Next.js, Node.js, PostgreSQL, Redis, BullMQ, Firebase, Git
          </p>
          <p>Burmese, English and Mandarin</p>
          <Link to="/skills">Full toolkit ↗</Link>
        </details>
      </section>
      <HonorsSection />
      <section tabIndex={-1} className="block-section" id="contact">
        <div className="wrap">
          <h2>Let’s talk.</h2>
          <p>I’m open to software engineering internships and co-ops.</p>
          <a href="mailto:zthan3@gatech.edu">zthan3@gatech.edu</a>
          <a href="https://www.linkedin.com/in/zaw-lin-than-88541b192">
            LinkedIn ↗
          </a>
          <Link to="/contact">Contact details ↗</Link>
        </div>
      </section>
    </div>
  );
}
