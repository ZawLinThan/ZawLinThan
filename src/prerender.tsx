import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { projects } from "./data/projects";

export const projectRoutes = [
  "projects",
  ...projects.map(({ slug }) => `projects/${slug}`),
];

export function renderRoute(html: string, path: string) {
  const location =
    path.startsWith("/projects") || path === "/about" ? path : "/";
  const markup = renderToString(
    <StaticRouter location={location}>
      <App />
    </StaticRouter>,
  );
  // Move React's head tags into the static HTML for crawlers without JavaScript.
  const metadata: string[] = [];
  const content = markup.replace(
    /<title>[^<]*<\/title>|<meta (?:name="(?:description|twitter:card|twitter:image)"|property="og:[^"]+")[^>]*>|<link rel="canonical"[^>]*>/g,
    (tag) => {
      metadata.push(tag);
      return "";
    },
  );
  html = html.replace("</head>", () => metadata.join("\n") + "</head>");
  if (path !== "/") return html;

  // Both hero columns must be parsed before the browser centers them.
  return html
    .replace(
      "</head>",
      '<link rel="expect" href="#projects" blocking="render"></head>',
    )
    .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`);
}

export function renderHome(html: string) {
  return renderRoute(html, "/");
}
