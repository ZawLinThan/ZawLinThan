import { useEffect, useRef } from "react";
import * as Separator from "@radix-ui/react-separator";
import { ArcherContainer, ArcherElement } from "react-archer";
import { CodeXml, Sigma } from "lucide-react";
import ResumeViewer from "./ResumeViewer";
import { education } from "../data/education";
import { courses } from "../data/courses";

function CourseGroups() {
  const groups = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    if (!motion.matches || typeof IntersectionObserver === "undefined") return;

    // Observe each subject separately because the trees stack on smaller screens.
    const trees = Array.from(groups.current!.children);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          if (intersectionRatio < 0.5) continue;
          observer.unobserve(target);
          const nodes = target.querySelectorAll(".course-tree li");
          const originDuration = 220;
          target.querySelector(".course-origin")?.animate(
            [{ transform: "scale(0)" }, { transform: "scale(1)" }],
            { duration: originDuration, easing: "cubic-bezier(.2,.8,.4,1.4)" },
          );
          const duration = 750;
          target.querySelectorAll(".course-branch path").forEach((path, i) => {
            const delay = originDuration + i * 95;
            path.setAttribute("pathLength", "1");
            path.animate(
              [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
              { duration, delay, easing: "ease-in-out", fill: "backwards" },
            );
            nodes[i]?.animate(
              [{ opacity: 0 }, { opacity: 1 }],
              { duration: 260, delay: delay + duration, easing: "ease-out", fill: "backwards" },
            );
          });
          target.removeAttribute("data-waiting");
        }
      },
      { threshold: 0.5 },
    );

    function stop() {
      observer.disconnect();
      trees.forEach((tree) => tree.removeAttribute("data-waiting"));
    }

    trees.forEach((tree) => {
      tree.setAttribute("data-waiting", "");
      observer.observe(tree);
    });
    motion.addEventListener("change", stop);
    return () => {
      stop();
      motion.removeEventListener("change", stop);
    };
  }, []);

  return (
    <div className="course-groups" ref={groups}>
      {Object.entries(courses).map(([subject, titles]) => (
        <ArcherContainer
          key={subject}
          strokeColor="var(--branch)"
          strokeWidth={1.6}
          endMarker={false}
        >
          <div className="course-tree">
            <ArcherElement
              id={subject}
              relations={titles.map((targetId) => ({
                targetId,
                className: "course-branch",
                sourceAnchor: "right",
                targetAnchor: "left",
              }))}
            >
              <h4>
                {subject === "Mathematics" ? (
                  <Sigma aria-hidden="true" />
                ) : (
                  <CodeXml aria-hidden="true" />
                )}
                {subject}
                <span className="course-origin" aria-hidden="true" />
              </h4>
            </ArcherElement>
            <ul role="list">
              {titles.map((title) => (
                <ArcherElement key={title} id={title}>
                  <li>{title}</li>
                </ArcherElement>
              ))}
            </ul>
          </div>
        </ArcherContainer>
      ))}
    </div>
  );
}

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
        {e.threads && <p> Threads: {e.threads} </p>}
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
      <h3>
        Relevant Coursework
        <Separator.Root decorative asChild>
          <span />
        </Separator.Root>
      </h3>
      <CourseGroups />
    </div>
  </section>
);

export default EducationSection;
