import ActionIcon from "./ActionIcon";
import ResumeViewer from "./ResumeViewer";

const ContactSection = () => {
  return (
    <section id="opportunities" className="opportunities wrap">
      <div className="opportunities-content">
        <div>
          <div className="availability">Open to internships &amp; co-ops</div>
          <h1>
            Let's work together<span className="accent">.</span>
          </h1>
        </div>
        <p>
          I’m looking for opportunities to bring my curiosity and computer
          science education to real-world challenges.
          <br />
          <br />
          Interested in artificial intelligence, connected systems, and the
          problems in between.
        </p>
      </div>
      <div className="contact-links">
        <a
          className="button"
          href="mailto:zthan3@gatech.edu?cc=zawlinthan2005@gmail.com"
        >
          zthan3@gatech.edu <ActionIcon name="arrow" />
        </a>
        <ResumeViewer className="home-action home-action-resume">
          <span>View résumé</span>
        </ResumeViewer>
        <a
          className="social-action"
          href="https://github.com/ZawLinThan"
          target="_blank"
          rel="noreferrer"
        >
          <ActionIcon name="github" />
          <span>GitHub</span>
          <ActionIcon name="arrow" />
        </a>
        <a
          className="social-action"
          href="https://www.linkedin.com/in/zaw-lin-than-88541b192"
          target="_blank"
          rel="noopener noreferrer"
        >
          <ActionIcon name="linkedin" />
          <span>LinkedIn</span>
          <ActionIcon name="arrow" />
        </a>
      </div>
    </section>
  );
};

export default ContactSection;
