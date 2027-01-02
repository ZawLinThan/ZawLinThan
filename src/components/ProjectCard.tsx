import { useEffect, useRef } from "react";
import ProjectAward from "./ProjectAward";
import ProjectLink from "./ProjectLink";
import type { Project } from "../data/projects";
import TechStack from "./TechStack";
import ProjectPreview from "./ProjectPreview";
import Arrow from "./Arrow";

const ProjectCard = ({ project }: { project: Project }) => {
  const copy = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = copy.current;
    if (!content) return;

    // Line breaks change instantly even while the grid width is animating.
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const positions = new WeakMap<
      HTMLElement,
      { top: number; height: number }
    >();
    const observer = new ResizeObserver(() => {
      for (const item of content.querySelectorAll<HTMLElement>(
        ".award, p, .tags, li",
      )) {
        const top = item.offsetTop;
        const height = item.offsetHeight;
        const previous = positions.get(item);
        positions.set(item, { top, height });
        if (!previous || !motion.matches) continue;
        if (previous.top === top && previous.height === height) continue;

        // Keep the slide inside the spacing between text and tags.
        const shift = Math.max(-6, Math.min(6, previous.top - top));
        item.animate(
          [
            { transform: `translateY(${shift}px)`, opacity: 0.55 },
            { transform: "translateY(0)", opacity: 1 },
          ],
          { duration: 220, easing: "ease-out" },
        );
      }
    });
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="project-card" data-project-card="">
      <div>
        <div className="project-filebar">
          <span className="eyebrow">{project.category}</span>
          <span>{project.date?.replace(/^([A-Za-z]{3})[a-z]+ /, "$1 ")}</span>
        </div>
        <h3 className="project-title" data-project-title="">
          {project.title}
        </h3>
      </div>
      <ProjectPreview project={project} />
      <div className="project-copy" ref={copy}>
        <ProjectAward award={project.award} />
        <p>{project.cardSummary ?? project.summary}</p>
        <TechStack items={project.stack} limit={4} />
      </div>
      <ProjectLink
        className="card-link stretched-link"
        slug={project.slug}
        aria-label={`View ${project.title} project`}
      >
        View project <Arrow />
      </ProjectLink>
    </article>
  );
};

export default ProjectCard;
