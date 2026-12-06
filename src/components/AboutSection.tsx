import EducationSection from "./EducationSection";
import ProfilePhoto from "./ProfilePhoto";
import SectionLabel from "./SectionLabel";
const AboutSection = () => {
  return (
    <section id="about" className="about wrap section">
      <div className="about-introduction">
        <ProfilePhoto />
        <div className="about-details">
          <SectionLabel as="h1" number="01">
            About Me
          </SectionLabel>
          <div className="about-body">
            <p className="about-lead">
              I’m pursuing a B.S. in Computer Science at Georgia Tech,
              concentrating in Artificial Intelligence and Information
              Internetworks.
            </p>
            <p>
              From AI research pipelines to real-time messaging, I enjoy turning
              ideas into working software. As a project manager at GT WebDev,
              I’m also leading a team building an AI study assistant. I’m
              seeking <span className="underline">an internship or co-op</span>{" "}
              where I can contribute and keep growing.
            </p>
          </div>
        </div>
      </div>
      <EducationSection />
    </section>
  );
};

export default AboutSection;
