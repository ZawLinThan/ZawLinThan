import { useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import ResumeViewer from "./ResumeViewer";

const sections = ["projects", "experience", "skills", "about", "contact"];
function useHeaderScroll() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  useLayoutEffect(() => {
    const targets =
      pathname === "/"
        ? sections
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null)
        : [];
    const header = document.querySelector(".site-header-shell");
    if (!header) return;
    const update = () => {
      const scrollTop = window.scrollY;

      // Ignore tiny scroll reversals near the top while the glass is moving.
      setScrolled((previous) => scrollTop > (previous ? 3 : 12));
      if (!targets.length) return;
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
  const current = pathname.startsWith("/projects")
    ? "projects"
    : pathname === "/about"
      ? "about"
      : pathname === "/"
        ? active
        : "";
  return { active: current, scrolled };
}

function SectionNav({ active }: { active: string }) {
  const { pathname } = useLocation();
  const nav = useRef<HTMLElement>(null);
  const lens = useRef<HTMLSpanElement>(null);
  const glide = useRef<Animation | null>(null);
  const [preview, setPreview] = useState("");
  const highlighted = preview || active;

  useLayoutEffect(() => {
    const bar = nav.current!;
    const glass = lens.current!;
    const link = bar.querySelector<HTMLElement>("[data-highlighted]");
    if (!link) {
      glide.current?.cancel();
      glass.style.left = "";
      glass.style.width = "";
      glass.style.scale = "";
      return;
    }

    let lastX: number;
    let lastWidth: number;

    const align = (animate: boolean) => {
      const bounds = link.getBoundingClientRect();
      const x = bounds.left - bar.getBoundingClientRect().left;
      const width = bounds.width;
      // ResizeObserver also fires on initial observation. Compare unrounded bounds.
      if (x === lastX && width === lastWidth) return;
      lastX = x;
      lastWidth = width;

      // Read the live shape before interrupting a glide, including rapid reversals.
      const style = getComputedStyle(glass);
      const start = parseFloat(style.left);
      const size = parseFloat(style.width);
      const startHeight = parseFloat(style.scale.split(" ")[1]) || 1;
      glide.current?.cancel();
      glass.style.left = x + "px";
      glass.style.width = width + "px";
      if (
        !animate ||
        !size ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;

      const distance = Math.abs(x + width / 2 - start - size / 2);
      const stretch = Math.min(distance * 0.56, (size + width) * 0.55, 64);
      // Keep the squeeze in sync with the stretch, even when reversing mid-glide.
      const frames = Array.from({ length: 25 }, (_, index) => {
        const t = index / 24;
        const swell = Math.sin(Math.PI * t);
        const relaxedHeight = t < 0.5 ? startHeight : 1;
        const height = relaxedHeight + (0.86 - relaxedHeight) * swell ** 2;
        return {
          left: start + (x - start) * t - (stretch * swell) / 2 + "px",
          width: size + (width - size) * t + stretch * swell + "px",
          scale: `1 ${height}`,
        };
      });
      glide.current = glass.animate(frames, {
        duration: 580,
        easing: "cubic-bezier(0.28, 0.14, 0.25, 1)",
      });
    };
    align(true);
    const observer = new ResizeObserver(() => align(false));
    observer.observe(bar);
    observer.observe(link);
    return () => observer.disconnect();
  }, [highlighted]);

  return (
    <nav
      ref={nav}
      aria-label="Main navigation"
      onPointerLeave={() => setPreview("")}
      onBlur={() => setPreview("")}
    >
      <span ref={lens} className="nav-lens" aria-hidden="true" />
      {sections.map((id) => (
        <Link
          key={id}
          to={id === "about" ? "/about" : "/#" + id}
          aria-current={
            active === id
              ? id === "about" && pathname === "/about"
                ? "page"
                : "location"
              : undefined
          }
          data-highlighted={highlighted === id || undefined}
          onPointerEnter={(event) => {
            if (event.pointerType !== "touch") setPreview(id);
          }}
          onFocus={(event) => {
            if (event.currentTarget.matches(":focus-visible")) setPreview(id);
          }}
        >
          {id[0].toUpperCase() + id.slice(1)}
        </Link>
      ))}
    </nav>
  );
}

export default function Header() {
  const { active, scrolled } = useHeaderScroll();
  return (
    <div className="site-header-shell" data-scrolled={scrolled || undefined}>
      <header className="portfolio-nav wrap">
        <Link to="/" className="wordmark">
          <img src="/favicon.svg" width="38" height="38" alt="" />
          Zaw Lin Than
        </Link>
        <SectionNav active={active} />
        <div>
          <ThemeToggle />
          <ResumeViewer className="nav-resume">Résumé</ResumeViewer>
        </div>
      </header>
    </div>
  );
}
