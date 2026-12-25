import type { Skill } from "../data/skills";
import SkillTile from "./SkillTile";

const core = new Set([
  "Python",
  "Java",
  "C++",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "PostgreSQL",
  "Redis",
  "BullMQ",
  "scikit-learn",
  "pandas",
  "NumPy",
  "Git",
  "GitHub Actions",
  "Postman",
]);

const SkillCategory = ({
  title,
  skills,
  stack,
  showAll,
  onShowAll,
}: {
  title: string;
  skills: Skill[];
  stack: ReadonlySet<string>;
  showAll: boolean;
  onShowAll: () => void;
}) => {
  const preview = skills.filter((skill) => core.has(skill.name));
  return (
    <section className="skill-category">
      <h3>{title}</h3>
      {showAll ? (
        <ul className="skill-tiles">
          {skills.map((skill) => (
            <SkillTile
              key={skill.name}
              skill={skill}
              highlighted={stack.has(skill.name.toLowerCase())}
            />
          ))}
        </ul>
      ) : (
        <div className="skill-list">
          {preview.map((skill) => (
            <span key={skill.name}>{skill.name}</span>
          ))}
          {preview.length < skills.length && (
            <button
              type="button"
              className="skills-toggle"
              aria-expanded="false"
              aria-controls="skill-categories"
              aria-label="More skills across all categories"
              onClick={onShowAll}
            >
              More <span aria-hidden="true">+</span>
            </button>
          )}
        </div>
      )}
    </section>
  );
};
export default SkillCategory;
