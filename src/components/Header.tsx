import { useLayoutEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import ResumeViewer from "./ResumeViewer";
import ActionIcon from "./ActionIcon";
import portrait from "../assets/zaw-lin-than-thumbnail.jpg";

const sections = ["projects", "experience", "skills", "about", "contact"];
function useActiveSection() {
  const { pathname } = useLocation();
  const [active, setActive] = useState("");
  useLayoutEffect(() => {
    if (pathname !== "/") return;
    const targets = sections.map((id) => document.getElementById(id)!);
    const header = document.querySelector(".site-header-shell")!;
    const update = () => {
      const bottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const offset =
        header.getBoundingClientRect().bottom +
        Math.min(120, window.innerHeight * 0.18);
      const current = targets.findLast(
        (el) => el.getBoundingClientRect().top <= offset,
      );
      setActive(bottom ? "contact" : (current?.id ?? ""));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);
  return pathname.startsWith("/projects")
    ? "projects"
    : pathname === "/"
      ? active
      : "";
}

export default function Header() {
  const active = useActiveSection();
  return (
    <div className="site-header-shell">
      <header className="portfolio-nav wrap">
        <Link to="/" className="wordmark">
          <img src={portrait} width="38" height="38" alt="" />
          Zaw Lin Than
        </Link>
        <nav aria-label="Main navigation">
          {sections.map((id) => (
            <Link
              key={id}
              to={"/#" + id}
              aria-current={active === id ? "location" : undefined}
            >
              {id[0].toUpperCase() + id.slice(1)}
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
}
