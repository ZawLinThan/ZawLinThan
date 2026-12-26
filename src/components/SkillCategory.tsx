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
  onFind,
  onShowAll,
}: {
  title: string;
  skills: Skill[];
  stack: ReadonlySet<string>;
  showAll: boolean;
  onFind: (name: string) => void;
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
              onFind={onFind}
              highlighted={stack.has(skill.name.toLowerCase())}
            />
          ))}
        </ul>
      ) : (
        <div className="skill-list">
          {preview.map((skill) => (
            <button
              key={skill.name}
              type="button"
              className="skill-name"
              aria-label={`Find projects using ${skill.name}`}
              onClick={() => onFind(skill.name)}
            >
              {skill.name}
            </button>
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
