import ActionIcon from "./ActionIcon";
import { Link } from "react-router-dom";
export default function HomeActions() {
  return (
    <div className="hero-links">
      <Link to="/#projects">View projects ↓</Link>
      <Link to="/#terminal">
        <span aria-hidden="true">&gt;_</span> Terminal
      </Link>
      <a aria-label="GitHub" href="https://github.com/ZawLinThan">
        <ActionIcon name="github" />
      </a>
      <a
        aria-label="LinkedIn"
        href="https://www.linkedin.com/in/zaw-lin-than-88541b192"
      >
        <ActionIcon name="linkedin" />
      </a>
      <a aria-label="Email" href="mailto:zthan3@gatech.edu">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="2" y="4" width="20" height="16" rx="3" />
          <path d="m3 6 9 7 9-7" />
        </svg>
      </a>
    </div>
  );
}
