import { defineConfig } from "vite";
import { readFile } from "node:fs/promises";

export default defineConfig({
  base: "./",
  build: { assetsInlineLimit: 90_000 },
  plugins: [{
    name: "license-notices",
    async generateBundle() {
      const paths = [
        "LICENSE",
        "src/rose/LICENSE",
        "node_modules/three/LICENSE",
        "node_modules/@fontsource/space-grotesk/LICENSE",
      ];
      const notices = await Promise.all(paths.map((path) => readFile(new URL(path, import.meta.url), "utf8")));
      this.emitFile({ type: "asset", fileName: "licenses.txt", source: notices.join("\n\n") });
    },
  }],
});
