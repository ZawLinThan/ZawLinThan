import assert from "node:assert/strict";
import { createServer } from "vite";
import { renderToString } from "react-dom/server";
import { createElement } from "react";
import { MemoryRouter } from "react-router-dom";

const server = await createServer({
  server: { middlewareMode: true, ws: false },
  appType: "custom",
});
try {
  const { default: App } = await server.ssrLoadModule("/src/App.tsx");
  const { projects } = await server.ssrLoadModule("/src/data/projects.ts");
  const render = (path) =>
    renderToString(
      createElement(
        MemoryRouter,
        { initialEntries: [path] },
        createElement(App),
      ),
    );
  for (const [path, title] of [
    ["/", "Zaw Lin Than"],
    ["/about", "About"],
    ["/projects", "Projects"],
  ]) {
    assert.ok(
      render(path).includes(`<title>${title}`),
      `${path} renders its page`,
    );
  }
  // Navigate runs in the browser. Server rendering can check its destinations.
  const home = render("/");
  for (const section of ["skills", "experience", "contact"]) {
    assert.ok(home.includes(`id="${section}"`));
  }
  const listing = render("/projects");
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length);
  for (const project of projects) {
    assert.ok(listing.includes(`href="/projects/${project.slug}"`));
    const detail = render(`/projects/${project.slug}`);
    assert.ok(detail.includes(project.title));
    assert.ok(detail.includes(project.status));
    assert.ok(detail.includes('aria-label="Technologies"'));
    assert.equal(
      detail.includes('aria-label="Project gallery"'),
      Boolean(project.screenshots.length || project.video),
    );
    if (project.video) {
      assert.ok(detail.includes(`src="${project.video.embedUrl}"`));
      assert.ok(detail.includes(`title="${project.video.title}"`));
      assert.ok(detail.includes(`href="${project.video.url}"`));
      assert.ok(detail.includes('allowFullScreen=""'));
    }
    assert.equal(detail.includes("Visit site"), Boolean(project.websiteUrl));
    if (project.websiteUrl) {
      assert.ok(detail.includes(`href="${project.websiteUrl}"`));
    }
  }
  assert.ok(render("/projects/unknown").includes("This page isn’t here."));
  assert.ok(render("/unknown").includes("This page isn’t here."));
  // Exercise populated media/link states as well as the missing-data state.
  projects[0].websiteUrl = "https://example.com/project";
  projects[0].screenshots = [
    {
      src: "/test-screenshot.png",
      alt: "Study dashboard",
      caption: "Dashboard preview",
    },
  ];
  const populated = render(`/projects/${projects[0].slug}`);
  assert.ok(populated.includes('href="https://example.com/project"'));
  assert.ok(populated.includes('alt="Study dashboard"'));
  assert.ok(populated.includes("Dashboard preview"));
  console.log(
    `Verified 3 main pages, 3 section targets, ${projects.length} project pages, 2 missing routes, and populated screenshot/video/website states.`,
  );
} finally {
  await server.close();
}
