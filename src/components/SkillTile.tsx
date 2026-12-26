import type { Skill } from "../data/skills";

const SkillTile = ({
  skill,
  highlighted,
  onFind,
}: {
  skill: Skill;
  highlighted: boolean;
  onFind: (name: string) => void;
}) => (
  <li>
    <button
      type="button"
      className="skill-tile"
      data-highlighted={highlighted || undefined}
      aria-label={`Find projects using ${skill.name}${highlighted ? ", used in selected project" : ""}`}
      onClick={() => onFind(skill.name)}
    >
      <span className="skill-symbol">
        <img
          loading="lazy"
          src={`/skill-icons/${skill.icon}.svg`}
          alt=""
          width="24"
          height="24"
        />
      </span>
      <span className="skill-details">{skill.name}</span>
      {highlighted && (
        <span className="skill-check" aria-hidden="true">
          ✓
        </span>
      )}
    </button>
  </li>
);

export default SkillTile;
