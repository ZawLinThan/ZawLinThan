import { useRef, useState } from "react";
import fullPortrait from "../assets/zaw-lin-than.jpg";
import portrait from "../assets/zaw-lin-than-thumbnail.jpg";
import CampusDemo from "./CampusDemo/CampusDemo";
import HomeActions from "./HomeActions";
import ProjectLink from "./ProjectLink";

export default function Hero() {
  const [showMap, setShowMap] = useState(false);
  const viewer = useRef<HTMLDialogElement>(null);
  return (
    <section id="intro" tabIndex={-1} className="intro wrap" aria-labelledby="hero-title">
      <div>
        <div className="hero-identity">
          <button
            className="portrait-trigger"
            aria-label="View full photo of Zaw Lin Than"
            aria-haspopup="dialog"
            onClick={() => viewer.current?.showModal()}
          >
            <img
              src={portrait}
              fetchPriority="high"
              width="136"
              height="136"
              alt=""
            />
            <svg className="portrait-ring" aria-hidden="true" fill="none">
              <circle
                cx="50%"
                cy="50%"
                r="50%"
                pathLength="1"
                strokeWidth="2"
              />
            </svg>
            <svg
              className="portrait-zoom"
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="10" cy="10" r="7" />
              <path d="M15 15l6 6M7 10h6m-3-3v6" />
            </svg>
          </button>
          <dialog
            className="portrait-viewer"
            ref={viewer}
            aria-label="Photo of Zaw Lin Than"
            onClick={(event) => {
              if (event.target === event.currentTarget)
                event.currentTarget.close();
            }}
          >
            <button
              aria-label="Close photo"
              onClick={() => viewer.current?.close()}
            >
              ×
            </button>
            <img
              src={fullPortrait}
              loading="lazy"
              width="1984"
              height="1981"
              alt="Zaw Lin Than"
            />
          </dialog>
          <div>
            <div className="available">Open to internships &amp; co-ops</div>
            <h1 id="hero-title">Zaw Lin Than</h1>
            <p className="hero-role meta-row">
              <span>
                CS Junior at <strong>Georgia Tech</strong>
              </span>
              <time dateTime="2028-05">May 2028</time>
            </p>
          </div>
        </div>
        <p className="headline">
          I build full-stack apps and AI tools for learning.
        </p>
        <p className="hero-project">
          I led a team of six at GT WebDev to build{" "}
          <ProjectLink slug="folio">Folio</ProjectLink>, a RAG study assistant. 
          I am now working on <ProjectLink slug="fieldwork">FieldWork</ProjectLink>, 
          an AI research agent that turns a question into a report with citations.
        </p>
        <HomeActions />
      </div>
      <div className="map-panel">
        <button
          className="map-toggle"
          aria-expanded={showMap}
          aria-controls="campus-map"
          onClick={() => setShowMap(!showMap)}
        >
          {showMap ? "Hide" : "Try"} the Georgia Tech route planner{" "}
          <span aria-hidden="true">+</span>
        </button>
        <div id="campus-map">
          <div>
            <CampusDemo />
          </div>
        </div>
      </div>
    </section>
  );
}
