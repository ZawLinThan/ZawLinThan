import type { Skill } from "../data/skills";

const SkillTile = ({
  skill,
  highlighted,
}: {
  skill: Skill;
  highlighted: boolean;
}) => (
  <li className="skill-tile" data-highlighted={highlighted || undefined}>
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
      <span
        className="skill-check"
        aria-label="Used in selected project"
        role="img"
      >
        ✓
      </span>
    )}
  </li>
);

export default SkillTile;
