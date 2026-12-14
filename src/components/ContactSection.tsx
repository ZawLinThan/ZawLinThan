import ResumeViewer from "./ResumeViewer";
import ActionIcon from "./ActionIcon";
export default function ContactSection() {
  return (
    <section tabIndex={-1} id="contact" className="block-section">
      <div className="wrap">
        <h2>Let’s talk.</h2>
        <p>I’m open to software engineering internships and co-ops.</p>
        <div className="contact-actions">
          <a href="mailto:zthan3@gatech.edu">zthan3@gatech.edu</a>
          <a href="https://www.linkedin.com/in/zaw-lin-than-88541b192">
            LinkedIn <ActionIcon name="arrow" />
          </a>
          <a href="https://github.com/ZawLinThan">
            GitHub <ActionIcon name="arrow" />
          </a>
          <ResumeViewer>
            Résumé <ActionIcon name="download" />
          </ResumeViewer>
        </div>
      </div>
    </section>
  );
}
