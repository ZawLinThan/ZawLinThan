import ActionIcon from "./ActionIcon";
import { Link } from "react-router-dom";
export default function HomeActions() {
  return (
    <div className="hero-links">
      <Link to="/#projects">View projects</Link>
      <Link className="terminal-link" to="/#terminal">
        <span aria-hidden="true">&gt;_</span>
        <span className="terminal-label">Terminal</span>
      </Link>
      <a
        className="social-link"
        aria-label="GitHub"
        href="https://github.com/ZawLinThan"
      >
        <ActionIcon name="github" />
      </a>
      <a
        className="social-link"
        aria-label="LinkedIn"
        href="https://www.linkedin.com/in/zaw-lin-than-88541b192"
      >
        <ActionIcon name="linkedin" />
      </a>
    </div>
  );
}
