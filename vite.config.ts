import { randomUUID } from "node:crypto";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ command }) => {
  const version = command === "build" ? randomUUID() : "";

  return {
    define: { __BUILD_VERSION__: JSON.stringify(version) },
    plugins: [
      {
        name: "portfolio-home-preview",
        apply: "serve",
        async transformIndexHtml(html, { server, originalUrl }) {
          if (!server || originalUrl?.split("?")[0] !== "/") return html;
          const { renderHome } = await server.ssrLoadModule("/src/prerender.tsx");
          return renderHome(html);
        },
      },
      react(),
      tailwindcss(),
      {
        name: "portfolio-build-version",
        apply: "build",
        generateBundle() {
          this.emitFile({
            type: "asset",
            fileName: "build-version.json",
            source: JSON.stringify({ version }),
          });
        },
      },
    ],
  };
});
