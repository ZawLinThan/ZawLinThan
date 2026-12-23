import { useState, useEffect } from "react";
import { useInViewMotion } from "../useInViewMotion";
import ResumeViewer from "./ResumeViewer";
import ActionIcon from "./ActionIcon";

const email = "zthan3@gatech.edu";

function EmailLink() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!message) return;
    const id = setTimeout(() => setMessage(""), 2600);
    return () => clearTimeout(id);
  }, [message]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied");
    } catch {
      setMessage("Select the address to copy it.");
    }
  }
  return (
    <div className="contact-email">
      <a href={"mailto:" + email}>{email}</a>
      <button
        onClick={copy}
        aria-label="Copy email address"
        title="Copy email address"
      >
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          stroke="currentColor"
          strokeWidth="1.75"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {message === "Copied" ? (
            <path d="M5 12l5 5L20 6" />
          ) : (
            <>
              <rect x="8" y="8" width="13" height="13" rx="3" />
              <path d="M15 5a2 2 0 0 0-2-2H6a3 3 0 0 0-3 3v7a2 2 0 0 0 2 2" />
            </>
          )}
        </svg>
      </button>
      <span role="status" data-visible={message ? "" : undefined}>
        {message}
      </span>
    </div>
  );
}

function FlightPath() {
  const pathRef = useInViewMotion<SVGSVGElement>(1400);
  return (
    <svg
      ref={pathRef}
      className="contact-flight"
      viewBox="0 0 470 220"
      aria-hidden="true"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        className="flight-trail"
        pathLength={1}
        d="M3 178C70 224 248 163 209 106C180 64 120 142 204 158C247 166 305 130 337 94"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="3 8"
      />
      <circle cx="6" cy="180" r="5" fill="currentColor" />
      <g className="flight-plane" stroke="currentColor" strokeWidth="2.5">
        <path
          d="M318 60L441 19L394 129L368 89L349 109L348 78Z"
          fill="var(--surface)"
        />
        <path d="M348 78L441 19L368 89L349 109Z" fill="var(--accent)" />
        <path
          d="M348 78L441 19L358 84L349 109Z"
          fill="var(--contact-surface)"
        />
        <path d="M358 84L368 89" />
      </g>
    </svg>
  );
}

export default function ContactSection() {
  return (
    <section tabIndex={-1} id="contact" className="block-section">
      <div className="wrap">
        <FlightPath />
        <h2>Let’s talk.</h2>
        <p>
          I’m open to software engineering internships, co-ops and project
          collaborations.
        </p>
        <EmailLink />
        <div className="contact-actions">
          <a
            href="https://www.linkedin.com/in/zaw-lin-than-88541b192"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <ActionIcon name="linkedin" />
          </a>
          <a
            href="https://github.com/ZawLinThan"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ActionIcon name="github" />
          </a>
          <ResumeViewer>
            Résumé <ActionIcon name="document" />
          </ResumeViewer>
        </div>
      </div>
    </section>
  );
}
