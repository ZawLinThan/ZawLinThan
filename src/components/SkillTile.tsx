import type { Skill } from "../data/skills";

const SkillTile = ({ skill }: { skill: Skill }) => (
  <li className="skill-tile">
    <span className="skill-symbol">
      <img
        src={`/skill-icons/${skill.icon}.svg`}
        alt=""
        width="24"
        height="24"
      />
    </span>
    <span className="skill-details">{skill.name}</span>
  </li>
);

export default SkillTile;
