import Dropdown from "./Dropdown";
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
const projectOptions = [
  { value: "all", label: "All projects" },
  ...projects.map(({ slug, title }) => ({
    value: slug,
    label: shortTitles[slug] ?? title.split(/ +[-|] +/)[0],
  })),
];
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
  const [slug, setSlug] = useState("all");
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
        <div>
          <h2 id="skills-heading">Skills</h2>
          <p className="skills-hint">
            <span aria-hidden="true">❯</span> Select a skill to explore related
            projects
          </p>
        </div>
        <div
          className="skills-project"
          data-selected={project ? true : undefined}
        >
          <Dropdown
            id="skills-project"
            label="Highlight skills by project"
            options={projectOptions}
            value={slug}
            onValueChange={setSlug}
          />
          {project && (
            <>
              <span className="skills-count" role="status">
                {matches} {matches === 1 ? "skill" : "skills"}
              </span>
              <Link
                to={"/projects/" + project.slug}
                aria-label={`View ${project.title}`}
              >
                View <Arrow />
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
