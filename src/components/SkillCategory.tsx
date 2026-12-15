import type { Skill } from "../data/skills";
import SkillTile from "./SkillTile";

const SkillCategory = ({
  title,
  skills,
  stack,
}: {
  title: string;
  skills: Skill[];
  stack: ReadonlySet<string>;
}) => (
  <section className="skill-category">
    <h3>{title}</h3>
    <ul className="skill-tiles">
      {skills.map((skill) => (
        <SkillTile
          key={skill.name}
          skill={skill}
          highlighted={stack.has(skill.name.toLowerCase())}
        />
      ))}
    </ul>
  </section>
);

export default SkillCategory;
