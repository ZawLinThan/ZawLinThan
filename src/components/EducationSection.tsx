import ResumeViewer from "./ResumeViewer";
import { education } from "../data/education";

const courses = [
  "Data Structures & Algorithms",
  "Database Systems",
  "Linear Algebra",
  "Discrete Math",
  "Multivariable Calculus",
  "Digital System Design",
];

const EducationSection = () => (
  <section
    className="wrap block-section"
    id="education"
    aria-labelledby="education-title"
  >
    <h2 id="education-title">Education</h2>
    <ul className="education-list">
      {education.map((e) => (
        <li key={e.institution}>
        <div className="education-heading">
          <h3> {e.institution} </h3>
          <p className="education-dates">
            <time> {e.duration} </time>
          </p>
        </div>
        <div className="education-details">
          <p> {e.degree} </p>
          <p className="education-gpa">
            GPA <strong> {e.gpa} </strong>
          </p>
        </div>
        {e.threads && <p> {e.threads} </p>}
        <ResumeViewer
          documentTitle= {e.institution + " transcript"} 
          previewUrl={e.transcript.previewUrl}
          downloadUrl={e.transcript.downloadUrl}
          downloadFilename={e.transcript.downloadFilename}
          documentLabel="transcript"
          triggerLabel={"Show " + e.institution + " transcript"}
        >
          Show transcript 
        </ResumeViewer>
      </li>
      ))}
    </ul>
    <div className="coursework">
      <h3>Completed coursework</h3>
      <ul>
        {courses.map((course) => (
          <li key={course}>{course}</li>
        ))}
      </ul>
    </div>
  </section>
);

export default EducationSection;
