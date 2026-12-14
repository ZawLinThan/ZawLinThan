import { skillGroups, spokenLanguages } from "../data/skills";
import SkillCategory from "./SkillCategory";
export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="wrap block-section"
      tabIndex={-1}
      aria-labelledby="skills-heading"
    >
      <h2 id="skills-heading">Skills</h2>
      <div className="skill-categories">
        {skillGroups.map((group) => (
          <SkillCategory
            key={group.title}
            {...group}
            fullWidth={group.title === "Programming Languages"}
          />
        ))}
      </div>
      <div className="spoken">
        <h3>Spoken languages</h3>
        <dl>
          {spokenLanguages.map(({ name, level }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{level}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
