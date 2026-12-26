import { Link } from "react-router-dom";
import portrait from "../assets/zaw-lin-than.jpg";
import PageMeta from "../components/PageMeta";
import ProjectLink from "../components/ProjectLink";

export default function AboutPage() {
  return (
    <article className="wrap page about-page" aria-labelledby="about-heading">
      <PageMeta
        title="About"
        description="About Zaw Lin Than — Computer Science student at Georgia Tech building full-stack apps and AI tools for learning."
      />

      <header className="about-intro">
        <div>
          <p className="eyebrow">About me</p>
          <h1 id="about-heading">
            Hi, I’m{" "}
            <span>
              Zaw
              <svg aria-hidden="true" viewBox="0 0 160 15" fill="currentColor">
                <path d="M2 11Q63 -5 153 4Q166 7 154 9Q83 4 6 15Q0 15 2 11Z" />
              </svg>
            </span>
            .
          </h1>
          <p className="about-lead">
            I’m a Computer Science student at <strong>Georgia Tech</strong> in
            Atlanta, focusing on Artificial Intelligence and Information
            Internetworks. I build full-stack apps and AI tools to help people
            learn.
          </p>
          <div className="about-cta-row">
            <Link className="about-cta-link about-cta-primary" to="/projects">
              View my projects{" "}
              <span className="about-cta-arrow" aria-hidden="true">
                →
              </span>
            </Link>
            <Link className="about-cta-link about-cta-secondary" to="/#contact">
              Get in touch{" "}
              <span className="about-cta-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
        <figure className="about-portrait">
          <img
            src={portrait}
            width="1984"
            height="1981"
            alt="Portrait of Zaw Lin Than"
            fetchPriority="high"
          />
          <figcaption>
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.8" />
            </svg>
            Atlanta, GA
          </figcaption>
          <svg
            className="about-rays"
            aria-hidden="true"
            viewBox="0 0 62 60"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
          >
            <path d="M6 24 11 4M24 32Q35 18 46 11M32 51 58 46" />
          </svg>
        </figure>
      </header>

      <section className="about-section" aria-labelledby="about-journey">
        <h2 id="about-journey">My journey</h2>
        <ol className="about-timeline" reversed>
          <li>
            <h3>Georgia Tech</h3>
            <p>
              I transferred to Georgia Tech in August 2026. I’m now a junior and
              expect to graduate in May 2028.
            </p>
          </li>
          <li>
            <h3>Santa Monica College</h3>
            <p>
              I earned my associate degree in Computer Science here in 2026.
              It’s also where I discovered how much I love computing and 
              enjoy helping other students succeed.
            </p>
            <p>
              As Vice President of Scholarship for Phi Theta Kappa, I revived
              our chapter’s tutoring program and coordinated seven tutors. I
              also led a four-person research team that placed third in the
              Nevada/California region.
            </p>
            <p>
              While working as a shift lead at a coconut dessert shop in Los
              Angeles, I built an inventory system that ended up in 11 stores.
              That job taught me as much about people, responsibility, and messy
              real-world problems as any class did.
            </p>
          </li>
          <li>
            <h3>Helix International School</h3>
            <p>
              I grew up in Myanmar and graduated from Helix International School
              in 2023.
            </p>
          </li>
        </ol>
      </section>
      <section className="about-section" aria-labelledby="about-building">
        <h2 id="about-building">What I like building</h2>
        <div>
          <p>
            I’m particularly interested in how software finds useful connections
            in large amounts of data.
          </p>
          <p>
            At GT WebDev, I lead a team of six building{" "}
            <ProjectLink className="about-inline-link" slug="folio">
              Folio
            </ProjectLink>
            , an AI study assistant that retrieves the right passages from a
            student’s course materials and turns them into practice tests and
            flashcards. It’s the project where my tutoring experience and my
            interest in AI meet. I know what it feels like to be the student
            staring at a stack of lecture notes, and now I get to build the tool
            I would have wanted.
          </p>
          <p>
            I’m also building{" "}
            <ProjectLink className="about-inline-link" slug="fieldwork">
              FieldWork
            </ProjectLink>
            , an AI research agent that plans searches, checks sources, and
            writes reports with citations.
          </p>
          <p>
            Beyond AI, I’ve built{" "}
            <ProjectLink className="about-inline-link" slug="bond">
              Bond
            </ProjectLink>
            , a real-time messaging app that suggests people you might know by
            tracing mutual friendships, and{" "}
            <ProjectLink className="about-inline-link" slug="daledb">
              DaleDB
            </ProjectLink>
            , a record store built on hash maps and balanced trees I implemented
            from scratch.
          </p>
        </div>
      </section>

      <section className="about-section" aria-labelledby="about-outside">
        <h2 id="about-outside">Outside code</h2>
        <p>
          I speak Burmese natively, and English and Mandarin proficiently —
          moving between languages is part of how I think about connecting with
          people. Outside of class and projects, I spend a lot of time listening
          to music and studying, ideally somewhere with good light and other
          people working around me.
        </p>
      </section>

      <section
        className="about-section about-currently"
        aria-labelledby="about-currently-heading"
      >
        <h2 id="about-currently-heading">Currently</h2>
        <div>
          <p>
            I’m open to software engineering internships, co-ops, and project
            collaborations.
          </p>
          <nav className="about-elsewhere" aria-label="Elsewhere">
            <a
              href="https://github.com/ZawLinThan"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.linkedin.com/in/zaw-lin-than-88541b192"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <a href="mailto:zthan3@gatech.edu">zthan3@gatech.edu</a>
          </nav>
        </div>
      </section>
    </article>
  );
}
