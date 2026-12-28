import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { useState } from "react";
import { Link } from "react-router-dom";
import ActionIcon from "../components/ActionIcon";
import Arrow from "../components/Arrow";
import ProjectLink from "../components/ProjectLink";
import SectionHeading from "../components/SectionHeading";
import ProjectGrid from "../components/ProjectGrid";
import PageMeta from "../components/PageMeta";
import { projects, type Project } from "../data/projects";

const filters = [
  { id: "all", label: "All", match: () => true },
  {
    id: "ai",
    label: "AI & ML",
    match: (p: Project) =>
      p.category.startsWith("AI") || p.category === "Machine learning",
  },
  {
    id: "fullstack",
    label: "Full Stack",
    match: (p: Project) => p.category.toLowerCase().startsWith("full stack") || p.category.toLowerCase().includes("full stack"),
  },
  {
    id: "algorithms",
    label: "Algorithms & DS",
    match: (p: Project) => {
      const category = p.category.toLowerCase();
      return category.includes("algorithms") || category.includes("data structures");
    },
  },
] as const;

function ProjectRow({ project }: { project: Project }) {
  return (
    <ProjectLink
      className="project-row"
      slug={project.slug}
      data-project-card=""
    >
      <strong data-project-title="">{project.title}</strong>
      <span>{project.summary}</span>
      <small>{project.date}</small>
      <Arrow />
    </ProjectLink>
  );
}

const ProjectsPage = () => {
  const [activeFilter, setActiveFilter] =
    useState<(typeof filters)[number]["id"]>("all");
  const currentFilter =
    filters.find((f) => f.id === activeFilter) ?? filters[0];
  const filtered = projects.filter(currentFilter.match);
  const archive = filtered.filter((p) => p.group === "Archive");
  const isFiltered = activeFilter !== "all";

  return (
    <div className="wrap page projects-page">
      <PageMeta
        title="Projects"
        description="Explore projects in AI, full-stack development, and algorithms."
      />
      <Link className="back-link" to="/#projects">
        <ActionIcon name="previous" /> Back
      </Link>
      <SectionHeading label="" title="Things I’ve built." />
      <ToggleGroup.Root
        type="single"
        className="project-filters"
        value={activeFilter}
        onValueChange={(value) => {
          const next = filters.find((filter) => filter.id === value);
          if (next) setActiveFilter(next.id);
        }}
        aria-label="Filter projects by focus area"
      >
        {filters.map((filter) => (
          <ToggleGroup.Item key={filter.id} value={filter.id}>
            {filter.label}
            <span>{projects.filter(filter.match).length}</span>
          </ToggleGroup.Item>
        ))}
      </ToggleGroup.Root>
      {(["Featured", "In development", "More projects"] as const).map(
        (group) => {
          const items = filtered.filter((p) => p.group === group);
          if (!items.length) return null;
          return (
            <section key={`${activeFilter}-${group}`} className="project-group">
              <h2>{group}</h2>
              {group === "Featured" ? (
                <ProjectGrid projects={items} />
              ) : (
                items.map((p) => <ProjectRow key={p.slug} project={p} />)
              )}
            </section>
          );
        },
      )}
      {archive.length > 0 && (
        <details
          className="disclosure wrap-archive"
          key={activeFilter}
          open={isFiltered}
        >
          <summary>
            Coursework &amp; smaller projects ({archive.length})
          </summary>
          {archive.map((p) => (
            <ProjectRow key={p.slug} project={p} />
          ))}
        </details>
      )}
    </div>
  );
};

export default ProjectsPage;
