import { randomUUID } from "node:crypto";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ command }) => {
  const version = command === "build" ? randomUUID() : "";

  return {
    define: { __BUILD_VERSION__: JSON.stringify(version) },
    plugins: [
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
