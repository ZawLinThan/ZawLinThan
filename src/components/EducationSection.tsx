import ActionIcon from "./ActionIcon";
import ResumeViewer from "./ResumeViewer";
import SectionLabel from "./SectionLabel";

const georgiaTechTranscriptFilename = "Zaw_Lin_Than_GT_Transcript.pdf";
const santaMonicaTranscriptFilename = "Zaw_Lin_Than_SMC_Transcript.pdf";
const georgiaTechTranscript =
  import.meta.env.BASE_URL + georgiaTechTranscriptFilename;
const santaMonicaTranscript =
  import.meta.env.BASE_URL + santaMonicaTranscriptFilename;

const EducationSection = () => (
  <section
    className="about-education"
    id="education"
    aria-labelledby="education-title"
  >
    <div className="section-heading">
      <div>
        <SectionLabel id="education-title">Education</SectionLabel>
      </div>
    </div>
    <ul className="education-list">
      <li>
        <div className="education-heading">
          <h3>Georgia Tech</h3>
          <p className="education-dates">
            <time dateTime="2026-08">Aug 2026</time> –{" "}
            <time dateTime="2028-05">May 2028</time> (Expected)
          </p>
        </div>
        <div className="education-details">
          <p>Bachelor of Science in Computer Science</p>
          <p className="education-gpa">
            GPA <strong>4.00</strong>
          </p>
        </div>
        <ResumeViewer
          documentTitle="Georgia Tech transcript"
          previewUrl={georgiaTechTranscript}
          downloadUrl={georgiaTechTranscript}
          downloadFilename={georgiaTechTranscriptFilename}
          documentLabel="transcript"
          triggerLabel="Show Georgia Tech transcript"
        >
          Show transcript <ActionIcon name="arrow" />
        </ResumeViewer>
      </li>
      <li>
        <div className="education-heading">
          <h3>Santa Monica College</h3>
          <p className="education-dates">
            <time dateTime="2024-01">Jan 2024</time> –{" "}
            <time dateTime="2026-06">Jun 2026</time>
          </p>
        </div>
        <div className="education-details">
          <p>Associate of Science in Computer Science</p>
          <p className="education-gpa">
            GPA <strong>4.00</strong>
          </p>
        </div>
        <ResumeViewer
          documentTitle="Santa Monica College transcript"
          previewUrl={santaMonicaTranscript}
          downloadUrl={santaMonicaTranscript}
          downloadFilename={santaMonicaTranscriptFilename}
          documentLabel="transcript"
          triggerLabel="Show Santa Monica College transcript"
        >
          Show transcript <ActionIcon name="arrow" />
        </ResumeViewer>
      </li>
    </ul>
  </section>
);

export default EducationSection;
