import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import ResumeViewer from "./ResumeViewer";
import ActionIcon from "./ActionIcon";
import portrait from "../assets/zaw-lin-than-thumbnail.jpg";

const Header = () => (
  <div className="site-header-shell">
    <header className="portfolio-nav wrap">
      <Link to="/" className="wordmark">
        <img src={portrait} width="38" height="38" alt="" />
        Zaw Lin Than
      </Link>
      <nav aria-label="Main navigation">
        {["Projects", "Experience", "About", "Contact"].map((label) => (
          <Link key={label} to={"/#" + label.toLowerCase()}>
            {label}
          </Link>
        ))}
      </nav>
      <div>
        <ThemeToggle />
        <ResumeViewer className="nav-resume">
          Résumé <ActionIcon name="download" />
        </ResumeViewer>
      </div>
    </header>
  </div>
);
export default Header;
