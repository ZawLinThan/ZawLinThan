import type { CSSProperties } from "react";
import { useInViewMotion } from "../useInViewMotion";
import ProjectImage from "./ProjectImage";
import { CampusPreview } from "./CampusDemo";
import type { Project } from "../data/projects";

const stepGlyphs = [
  "M7 3h7l4 4v14H6V3h1Zm6 0v5h5M9 12h6m-6 4h6",
  "M9 6 3 12l6 6m6-12 6 6-6 6m-2-14-2 16",
  "M4 5h16v14H4zM4 9h16m-12 5 2 2 4-4",
];

export function Workflow({
  workflow,
  animate = false,
  preview = false,
}: {
  workflow: string[];
  animate?: boolean;
  preview?: boolean;
}) {
  const motion = useInViewMotion<HTMLDivElement>(
    workflow.length * 200 + 500,
    animate,
  );

  return (
    <div
      className="workflow"
      ref={motion}
      data-project-preview={preview ? "" : undefined}
    >
      <ol aria-label="Workflow">
        {workflow.map((step, index) => {
          const row = Math.floor(index / 3);
          const slot = index % 3;
          const forward = row % 2 === 0;
          const column = forward ? slot + 1 : 3 - slot;
          const next =
            index === workflow.length - 1
              ? undefined
              : slot === 2
                ? "down"
                : forward
                  ? "right"
                  : "left";

          return (
            <li
              key={index}
              style={
                {
                  gridRow: row + 1,
                  gridColumn: column,
                  ...(animate ? { "--step-delay": `${index * 200}ms` } : {}),
                } as CSSProperties
              }
              data-next={next}
            >
              <span aria-hidden="true" className="workflow-step">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={stepGlyphs[index % stepGlyphs.length]} />
                </svg>
                {String(index + 1).padStart(2, "0")}
              </span>
              {step}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
export default function ProjectPreview({ project }: { project: Project }) {
  if (project.slug === "waddleworks") {
    return (
      <div className="project-preview" data-project-preview="">
        <CampusPreview />
      </div>
    );
  }
  const src = project.screenshots[0]?.src;
  if (!src) return null;
  return (
    <div className="project-preview" data-project-preview="">
      <div className="project-screenshot">
        <ProjectImage variant="card" src={src} alt="" />
      </div>
    </div>
  );
}
