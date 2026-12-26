import { useEffect, useRef, useState } from "react";
import { stops } from "../data/journeyStops";
import JourneyArt from "./JourneyArt";
import { Link } from "react-router-dom";
import portrait from "../assets/zaw-lin-than.jpg";
import ActionIcon from "../components/ActionIcon";
import PageMeta from "../components/PageMeta";
import ProjectLink from "../components/ProjectLink";

const greetings = [
  { lang: "en", text: "Hello!", language: "English" },
  { lang: "my", text: "မင်္ဂလာပါ", language: "Burmese" },
  { lang: "zh-Hans", text: "你好！", language: "Mandarin" },
] as const;

// Hand-lettered versions of the two greetings. Keep the Unicode text accessible.
function GreetingInk({ lang }: { lang: "my" | "zh-Hans" }) {
  if (lang === "my") {
    return (
      <svg aria-hidden="true" viewBox="0 0 326 96" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
        <g transform="translate(10 0) skewX(-6)">
          <path d="M16 46C-2 57 2 87 24 87C48 88 55 56 39 46M11 81C16 67 33 64 39 80"/>
          <path d="M73 88C53 78 58 45 82 44C107 42 111 76 94 86"/>
          <path strokeWidth="6.5" d="M90 8C77-2 67 17 82 20Q88 20 91 23M84 20C68 20 73 40 89 32"/>
          <path d="M147 85C128 93 113 79 118 61C124 37 157 39 159 63C162 93 195 94 201 70C205 53 191 39 171 45M202 66C207 34 245 37 246 62C247 80 232 91 217 85"/>
          <path d="M267 45C248 60 256 89 279 86C303 83 303 55 290 45M283 26C279 0 310-2 313 20Q315 41 315 86"/>
        </g>
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 157 64" fill="currentColor">
      <g transform="translate(5 0) skewX(-5)">
        {/* 你 */}
        <path d="M18 4Q27 5 21 12Q12 26 1 32Q15 14 18 4M12 23Q18 20 18 27L17 54Q15 64 12 57Q10 53 12 44Z"/>
        <path d="M33 4Q40 5 37 11Q29 25 20 28Q30 15 33 4M30 18Q42 16 53 13Q65 12 59 19L49 28L52 19Q35 25 30 22Z"/>
        <path d="M37 25Q45 22 44 30L45 52Q44 67 32 52L39 53Q40 34 37 25M29 33Q35 33 32 39Q29 47 20 49Q27 39 29 33M49 32Q62 39 61 46Q59 52 55 46Z"/>
        {/* 好 */}
        <path d="M81 4Q89 2 86 11L78 35Q98 45 93 51Q91 53 86 47L72 37Q77 23 81 4M66 23Q78 22 91 17Q98 15 96 22Q89 50 68 56Q84 43 90 23L72 29Q67 30 66 23"/>
        <path d="M98 12L119 7Q128 8 123 14L112 25Q124 41 114 57Q111 64 101 51L110 53Q115 39 107 24L116 13Q100 22 98 12M95 32Q112 28 127 26Q134 26 132 31Q110 32 99 37Q95 38 95 32"/>
        <path d="M145 7Q155 3 153 12L147 40Q146 44 144 39Z"/>
        <circle cx="144" cy="52" r="4.4"/>
      </g>
    </svg>
  );
}

function Greeting() {
  const [index, setIndex] = useState(0);
  const { lang, text, language } = greetings[index];
  const next = (index + 1) % greetings.length;
  return (
    <button
      type="button"
      className="about-greeting"
      onClick={() => setIndex(next)}
      title={`Say hello in ${greetings[next].language}`}
    >
      <span aria-live="polite" aria-atomic="true">
        <svg
          width="16"
          height="16"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <circle cx="12" cy="12" r="10" />
          <ellipse cx="12" cy="12" rx="4" ry="10" />
          <path d="M2 12h20" />
        </svg>
        <span lang={lang}>
          {lang === "en" ? text : (
            <>
              <span className="about-sr">{text}</span>
              <GreetingInk lang={lang} />
            </>
          )}
        </span>
        <span className="about-sr">
          {" "}
          in {language}. Switch to {greetings[next].language}
        </span>
      </span>
    </button>
  );
}

function Journey() {
  const route = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (
      !route.current ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("route-drawn");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const segments = route.current.querySelectorAll(".journey-line");
    segments.forEach((segment) => {
      segment.classList.add("route-ready");
      observer.observe(segment);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="about-section about-journey"
      aria-labelledby="about-journey"
    >
      <h2 id="about-journey">My journey</h2>
      <ol ref={route}>
        {stops.map(({ id, place, school, year, paragraphs }, index) => (
          <li key={id}>
            <Link
              className="journey-card"
              to={`#${id}`}
              aria-label={`Read about ${school} in ${place}`}
            >
              <JourneyArt stop={id} />
              <span>
                {place}
                <small>{year}</small>
              </span>
            </Link>
            <div className="journey-track" aria-hidden="true">
              {index < stops.length - 1 && (
                <svg
                  className="journey-line"
                  viewBox="0 0 100 300"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M50 0 C50 64 92 63 61 138 S14 240 50 300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray="5 7"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              )}
            </div>
            <div
              className="journey-story"
              id={id}
              tabIndex={-1}
              role="group"
              aria-labelledby={`${id}-school`}
            >
              <h3 id={`${id}-school`}>{school}</h3>
              {paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function AboutPage() {
  return (
    <article className="wrap page about-page" aria-labelledby="about-heading">
      <PageMeta
        title="About"
        description="About Zaw Lin Than — Computer Science student at Georgia Tech building full-stack apps and AI tools for learning."
      />

      <Link className="back-link" to="/#about">
        <ActionIcon name="previous" /> Back to home
      </Link>
      <header className="about-intro">
        <div>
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
          <Greeting />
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
            <span>Chapter 3 - Georgia Tech</span>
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
          <span aria-hidden="true" className="about-seal">
            ✦ Atlanta ✦<b>ATL</b>Georgia
          </span>
        </figure>
      </header>
      <Journey />
      <section className="about-section" aria-labelledby="about-building">
        <div>
          <h2 id="about-building">What I like building</h2>
          <ProjectLink slug="folio" className="about-preview">
            <img
              width="960"
              height="593"
              loading="lazy"
              src="/project-images/folio/flashcardsPage-960.webp"
              alt="Folio flashcards"
            />
            <span>Explore Folio</span>
          </ProjectLink>
        </div>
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
            I’m currently building{" "}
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
        <div>
          <h2 id="about-outside">Outside code</h2>
          <svg
            className="about-interests"
            viewBox="0 0 156 42"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 6h24v17H14l-7 6v-6H4ZM10 12h12m-12 5h8m15-2h5v17h-4v6l-8-6h-7v-4" />
            <path d="M62 25v-4a16 16 0 0 1 32 0v4m-32 0q0-4 7-4v14q-7 0-7-5zm32 0q0-4-7-4v14q7 0 7-5z" />
            <path d="M118 8q10-2 17 4 7-6 17-4v24q-10-2-17 4-7-6-17-4zM135 12v24m-12-20 7 2m-7 5 7 2m10-7 7-2m-7 9 7-2" />
          </svg>
        </div>
        <p>
          I speak Burmese natively, and English and Mandarin proficiently —
          moving between languages is part of how I think about connecting with
          people. Outside of class and projects, I spend a lot of time listening
          to music and studying, ideally somewhere with good light and other
          people working around me.
        </p>
      </section>
    </article>
  );
}
