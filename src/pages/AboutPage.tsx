import { useEffect, useLayoutEffect, useRef, useState } from "react";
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

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % greetings.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="about-greeting">
      <span>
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
        {greetings.map(({ lang, text, language }, i) => (
          <span key={lang} aria-hidden={i !== index}>
            <span lang={lang}>
              {lang === "en" ? text : (
                <>
                  <span className="about-sr">{text}</span>
                  <GreetingInk lang={lang} />
                </>
              )}
            </span>
            <span className="about-sr"> in {language}</span>
          </span>
        ))}
      </span>
    </div>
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

// Keep the finished card in normal flow. Only the intro moves during the
// short stretch of native scroll reserved below it.
function usePortraitMorph() {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const intro = ref.current!;
    const card = intro.querySelector("figure")!;
    const route = intro.querySelector<SVGPathElement>("#about-flight-route")!;
    const plane = intro.querySelector<SVGGElement>(".about-airplane")!;
    const length = route.getTotalLength();
    const motion = matchMedia(
      "(width > 760px) and (prefers-reduced-motion: no-preference)",
    );
    let distance = 0;
    let target = 0;
    let progress = 0;
    let velocity = 0;
    let frame = 0;
    let previousTime = 0;

    function render() {
      // Keep moving into the last part of the scroll. The spring eases the landing.
      const eased = progress * progress * (2 - progress);
      // Sample the painted curve itself. Look a little ahead and behind the
      // plane so its heading changes smoothly through the bends.
      const along = length * eased;
      const point = route.getPointAtLength(along);
      const before = route.getPointAtLength(along - 12);
      const after = route.getPointAtLength(along + 12);
      const angle = Math.atan2(after.y - before.y, after.x - before.x);
      plane.style.transform = `translate(${point.x}px, ${point.y}px) rotate(${angle}rad)`;

      intro.style.setProperty("--open", String(1 - eased));
    }

    function animate(now: number) {
      // Critically damped motion keeps wheel steps continuous at any refresh rate.
      const dt = Math.min(0.05, Math.max(0, now - previousTime) / 1000);
      previousTime = now;
      // Give a large wheel step a longer approach without resetting velocity.
      const rate = 32 / (1 + 2 * Math.abs(progress - target));
      const decay = Math.exp(-rate * dt);
      const delta = progress - target;
      const slope = velocity + rate * delta;
      progress = target + (delta + slope * dt) * decay;
      velocity = (velocity - rate * slope * dt) * decay;

      if (Math.abs(progress - target) < 0.0001 && Math.abs(velocity) < 0.005) {
        progress = target;
        velocity = 0;
        frame = 0;
      } else {
        frame = requestAnimationFrame(animate);
      }
      render();
    }

    function update() {
      const travel = Math.max(0, Math.min(distance, scrollY));
      if (target === travel / distance) return;
      target = travel / distance;
      // Keep the header aligned with native scroll, smoothing only its contents.
      intro.style.setProperty("--travel", `${travel}px`);
      if (!frame) {
        previousTime = performance.now();
        frame = requestAnimationFrame(animate);
      }
    }

    function stop() {
      window.removeEventListener("scroll", update);
      cancelAnimationFrame(frame);
      frame = 0;
      velocity = 0;
    }

    function measure() {
      stop();
      delete intro.dataset.morph;
      plane.style.removeProperty("transform");
      if (!motion.matches) return;

      // Leave room for the tilted card and rays in the right gutter.
      const bounds = intro.getBoundingClientRect();
      const gutter = document.documentElement.clientWidth - bounds.right;
      const height = innerHeight - (bounds.top + scrollY);
      const growth = Math.min(
        0.39,
        (height - card.offsetHeight - 70) / card.offsetHeight,
        Math.max(0.1, (gutter - 24) / card.offsetWidth),
      );
      if (growth < 0.04) return;

      const drop = Math.min(125, (height - card.offsetHeight) * 0.38);
      const extraWidth = growth * card.offsetWidth;
      const shift = Math.min(extraWidth * 0.38, gutter - extraWidth * 0.6 - 14);
      distance = Math.round(drop * 5);
      intro.dataset.morph = "";
      intro.style.setProperty("--distance", `${distance}px`);
      intro.style.setProperty("--growth", String(growth));
      intro.style.setProperty("--shift", `${shift}px`);
      intro.style.setProperty("--drop", `${drop}px`);
      target = Math.max(0, Math.min(1, scrollY / distance));
      progress = target;
      intro.style.setProperty("--travel", `${progress * distance}px`);
      render();
      window.addEventListener("scroll", update, { passive: true });
    }

    measure();
    window.addEventListener("resize", measure);
    motion.addEventListener("change", measure);
    return () => {
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", measure);
      stop();
    };
  }, []);

  return ref;
}

export default function AboutPage() {
  const intro = usePortraitMorph();
  return (
    <article className="wrap page about-page" aria-labelledby="about-heading">
      <PageMeta
        title="About"
        description="About Zaw Lin Than — Computer Science student at Georgia Tech building full-stack apps and AI tools for learning."
      />

      <Link className="back-link" to="/#about">
        <ActionIcon name="previous" /> Back
      </Link>
      <header className="about-intro" ref={intro}>
        <div className="about-introduction">
          <h1 id="about-heading">
            <span>
              Zaw
              <svg aria-hidden="true" viewBox="0 0 160 15" fill="currentColor">
                <path d="M2 11Q63 -5 153 4Q166 7 154 9Q83 4 6 15Q0 15 2 11Z" />
              </svg>
            </span>{" "}
            Lin Than
          </h1>
          <p className="about-lead">
            Hi! I'm Zaw Lin Than — Zaw is fine, and considerably easier to fit on a name tag.
            I grew up in Myanmar, earned my associate degree at Santa Monica College, and now study Computer Science at <a className="about-inline-link" href="https://www.gatech.edu/">Georgia Tech</a>.
          </p>
          <p className="about-lead">
            My focuses are now on Artificial Intelligence and Information Internetworks. Each move taught me something new about starting over, and it's why I like building software that helps people find their footing a little faster.
          </p>
          <svg
            className="about-flight"
            viewBox="0 0 860 146"
            aria-hidden="true"
            fill="none"
          >
            <path
              id="about-flight-route"
              d="M244.65 94.35 C294.97 79.16 341.36 60.53 390 73 C507 103 527 145 627 95 C710 54 800 56 860 -30"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="10 12"
            />
            <g className="about-airplane" transform="translate(244.65 94.35) rotate(-16.8)">
              <path
                transform="scale(0.75)"
                stroke="var(--background)"
                strokeWidth="16"
                strokeLinejoin="round"
                paintOrder="stroke"
                fill="currentColor"
                d="M43 0 Q42-5 29-5 H12 L-10-39 H-18 L-9-5 L-29-3 L-38-14 H-43 L-39 0 L-43 14 H-38 L-29 3 L-9 5 L-18 39 H-10 L12 5 H29 Q42 5 43 0"
              />
            </g>
          </svg>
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
