import { useState } from "react";
import AcademicBackground from "./AcademicBackground";
import { skillGroups } from "../data/skills";
import SkillMarquee from "./SkillMarquee";
import SkillCategory from "./SkillCategory";
import SectionLabel from "./SectionLabel";
const SkillsSection = () => {
  const [paused, setPaused] = useState(false);

  return (
    <section id="skills" className="skills wrap section">
      <div className="skills-heading">
        <SectionLabel as="h1" number="03">
          Toolkit
        </SectionLabel>
        <button
          className="marquee-control"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          aria-label={paused ? "Resume animation" : "Pause animation"}
        >
          {paused ? (
            <svg
              viewBox="0 0 16 16"
              width="16"
              height="16"
              aria-hidden="true"
              fill="currentColor"
            >
              <path d="M4 2.5v11l9-5.5-9-5.5Z" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 16 16"
              width="16"
              height="16"
              aria-hidden="true"
              fill="currentColor"
            >
              <rect x="3.5" y="2.5" width="3" height="11" rx="1" />
              <rect x="9.5" y="2.5" width="3" height="11" rx="1" />
            </svg>
          )}
        </button>
      </div>
      <SkillMarquee
        skills={skillGroups.flatMap((group) => group.skills)}
        paused={paused}
      />
      <div className="skill-categories">
        {skillGroups.map((group) => (
          <SkillCategory
            key={group.title}
            {...group}
            fullWidth={group.title === "Programming Languages"}
          />
        ))}
      </div>
      <AcademicBackground />
    </section>
  );
};

export default SkillsSection;
