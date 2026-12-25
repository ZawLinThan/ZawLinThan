import { useRef, useState } from "react";
import fullPortrait from "../assets/zaw-lin-than.jpg";
import portrait from "../assets/zaw-lin-than-thumbnail.jpg";
import CampusDemo from "./CampusDemo";
import HomeActions from "./HomeActions";
export default function Hero() {
  const [showMap, setShowMap] = useState(false);
  const viewer = useRef<HTMLDialogElement>(null);
  return (
    <section className="intro wrap" aria-labelledby="hero-title">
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
            <h1 id="hero-title">
              <span>Zaw Lin Than</span>
            </h1>
          </div>
        </div>
        <p className="headline">
          <span>I build Full Stack apps and AI tools for learning.</span>
        </p>
        <p>
          I’m a Computer Science student at <strong>Georgia Tech</strong>. I led
          a six-person team at GT WebDev to build Folio, an AI study assistant.
        </p>
        <ul className="hero-facts" aria-label="Quick facts">
          <li>4.00 GPA</li>
          <li>Graduating May 2028</li>
          <li>AI &amp; Internetworks</li>
          <li>Atlanta, GA</li>
        </ul>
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
