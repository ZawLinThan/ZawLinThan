import { build } from "vite";
import { readFile, mkdir, writeFile } from "node:fs/promises";

// Explicit HTML entries make direct visits and refreshes work on static hosting.
const projectSource = await readFile("src/data/projects.ts", "utf8");
const slugs = [...projectSource.matchAll(/slug:\s*["']([^"']+)["']/g)].map(
  (match) => match[1],
);
const routes = [
  "about",
  "skills",
  "projects",
  "experience",
  "contact",
  ...slugs.map((slug) => `projects/${slug}`),
];
const html = await readFile("dist/index.html", "utf8");
// Only the landing page hydrates. Other routes keep their client-rendered shell.
await build({
  build: { ssr: "src/prerender.tsx", outDir: "dist-ssr", copyPublicDir: false },
});
const { renderHome, renderRoute } = await import("../dist-ssr/prerender.js");
await writeFile("dist/index.html", renderHome(html));
for (const route of routes) {
  await mkdir(`dist/${route}`, { recursive: true });
  await writeFile(`dist/${route}/index.html`, renderRoute(html, "/" + route));
}
console.log(`Created ${routes.length} direct route entries.`);
