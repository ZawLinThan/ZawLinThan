import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";

export function renderHome(html: string) {
  const markup = renderToString(
    <StaticRouter location="/">
      <App />
    </StaticRouter>,
  );
  // The shell already supplies the title and description in the head.
  const content = markup.replace(
    /<title>.*?<\/title>|<meta name="description"[^>]*>/g,
    "",
  );
  // Both hero columns must be parsed before the browser centers them.
  return html
    .replace(
      "</head>",
      '<link rel="expect" href="#projects" blocking="render"></head>',
    )
    .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`);
}
