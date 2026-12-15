import { useState } from "react";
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
export default function SkillsSection() {
  const [slug, setSlug] = useState("");
  const project = projects.find((item) => item.slug === slug);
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
            <option value="">All skills</option>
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
              <Link to={"/projects/" + project.slug}>View project ↗</Link>
            </>
          )}
        </div>
      </div>
      <div
        className="skill-categories"
        data-filtered={project ? true : undefined}
      >
        {skillGroups.map((group) => (
          <SkillCategory key={group.title} {...group} stack={stack} />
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
