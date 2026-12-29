import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export default function AboutSection({ children }: { children: ReactNode }) {
  return (
    <section tabIndex={-1} id="about" className="wrap block-section bio-grid">
      <div>
        <h2 id="header" tabIndex={-1}>
          About me
        </h2>
        <p>
          I’m a Computer Science student at <a className="about-inline-link" href="https://www.gatech.edu/">Georgia Tech</a> in Atlanta. I’m
          particularly interested in how software finds useful connections in
          large amounts of data — from AI study assistants to real-time apps
          and the data structures underneath.
        </p>
        <p>
          For Folio, the AI study assistant I lead a team of six to build at GT WebDev, 
          that means finding the right passage in a stack of lecture notes and turning 
          it into practice tests and flashcards. For Bond, it means tracing mutual 
          friendships to suggest people you might know. And in DaleDB, it meant building 
          the data structures underneath — hash maps, balanced trees, and an LRU cache — 
          that make those connections fast enough to use.
        </p>
        <Link className="about-more-link" to="/about">
          <span className="about-more-label">More about me</span>
          <span className="about-more-arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
      {children}
    </section>
  );
}
