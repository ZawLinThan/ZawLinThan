import Arrow from "./Arrow";
import { useState, useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { skillGroups, spokenLanguages } from "../data/skills";
import SkillCategory from "./SkillCategory";

const shortTitles: Record<string, string> = {
  "movie-player": "Movie Player",
  "cryptocurrency-portfolio": "Crypto Portfolio",
  "modified-pomodoro-timer": "Pomodoro Timer",
};
const skills = skillGroups.flatMap((group) => group.skills);
const mobile = globalThis.matchMedia?.("(max-width: 640px)");
function subscribeToMobile(onChange: () => void) {
  mobile.addEventListener("change", onChange);
  return () => mobile.removeEventListener("change", onChange);
}

export default function SkillsSection({
  onFind,
}: {
  onFind: (name: string) => void;
}) {
  const isMobile = useSyncExternalStore(
    subscribeToMobile,
    () => mobile.matches,
    () => false,
  );
  const [expanded, setExpanded] = useState(false);
  function toggleStacks() {
    setExpanded(!expanded);
    document.getElementById("skills")?.focus();
  }
  const [slug, setSlug] = useState("");
  const project = projects.find((item) => item.slug === slug);
  const showAll = !isMobile || expanded || !!project;
  const stack = new Set(project?.stack.map((item) => item.toLowerCase()));
  const matches = skills.filter((skill) =>
    stack.has(skill.name.toLowerCase()),
  ).length;
  return (
    <section
      id="skills"
      className="wrap block-section"
      tabIndex={-1}
      aria-labelledby="skills-heading"
    >
      <div className="skills-heading">
        <h2 id="skills-heading">Skills</h2>
        <div className="skills-project">
          <label htmlFor="skills-project">Highlight skills by project</label>
          <select
            id="skills-project"
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
          >
            <option value="">All projects</option>
            {projects.map((item) => (
              <option key={item.slug} value={item.slug}>
                {shortTitles[item.slug] ?? item.title.split(/ +[-|] +/)[0]}
              </option>
            ))}
          </select>
          {project && (
            <>
              <span className="skills-count">
                <span role="status">
                  {project && matches + " of " + skills.length + " skills"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSlug("");
                    document.getElementById("skills-project")?.focus();
                  }}
                >
                  Clear
                </button>
              </span>
              <Link to={"/projects/" + project.slug}>
                View project <Arrow />
              </Link>
            </>
          )}
        </div>
      </div>
      {isMobile && expanded && !project && (
        <button
          type="button"
          className="skills-toggle"
          aria-expanded="true"
          aria-controls="skill-categories"
          onClick={toggleStacks}
        >
          Show core skills <span aria-hidden="true">−</span>
        </button>
      )}
      <div
        id="skill-categories"
        className="skill-categories"
        data-compact={showAll ? undefined : true}
        data-filtered={project ? true : undefined}
      >
        {skillGroups.map((group) => (
          <SkillCategory
            key={group.title}
            {...group}
            onFind={onFind}
            stack={stack}
            showAll={showAll}
            onShowAll={toggleStacks}
          />
        ))}
      </div>
      <div className="spoken">
        <h3>Spoken languages</h3>
        <dl>
          {spokenLanguages.map(({ name, level }) => (
            <div className="skill-tile" key={name}>
              <dt>{name}</dt>
              <dd>{level}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
