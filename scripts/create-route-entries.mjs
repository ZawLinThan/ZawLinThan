import { build } from "vite";
import { readFile, mkdir, writeFile } from "node:fs/promises";

await build({
  build: { ssr: "src/prerender.tsx", outDir: "dist-ssr", copyPublicDir: false },
});
const { projectRoutes, renderHome, renderRoute } =
  await import("../dist-ssr/prerender.js");

// Explicit HTML entries make direct visits and refreshes work on static hosting.
const routes = ["about", "skills", "experience", "contact", ...projectRoutes];
const html = await readFile("dist/index.html", "utf8");

// The other direct entries redirect to sections of the homepage.
const urls = ["", "about", ...projectRoutes].map(
  (route) =>
    `  <url><loc>https://www.zawlinthan.me/${encodeURI(route).replaceAll("&", "&amp;")}</loc></url>`,
);
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`,
);
await writeFile(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\n\nSitemap: https://www.zawlinthan.me/sitemap.xml\n",
);

// Only the landing page hydrates. Other routes keep their client-rendered shell.
await writeFile("dist/index.html", renderHome(html));
for (const route of routes) {
  await mkdir(`dist/${route}`, { recursive: true });
  await writeFile(`dist/${route}/index.html`, renderRoute(html, "/" + route));
}
console.log(`Created ${routes.length} direct route entries.`);
