import { readFile, writeFile } from "node:fs/promises";

const build = new URL("./dist/", import.meta.url);
const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
let html = await read("dist/index.html");
html = html.replace(/<script id="local-gift-launcher">[\s\S]*?<\/script>\s*/, "");

const module = /<script type="module" crossorigin src="([^"]+)"><\/script>/;
const stylesheet = /<link rel="stylesheet" crossorigin href="([^"]+)">/;
const modulePath = html.match(module)?.[1];
const stylesheetPath = html.match(stylesheet)?.[1];
if (!modulePath || !stylesheetPath) throw new Error("The gift build needs one Vite entry script and stylesheet.");

const source = await readFile(new URL(modulePath, build), "utf8");
const css = await readFile(new URL(stylesheetPath, build), "utf8");
const escapeClose = (value, tag) => value.replace(new RegExp(`</${tag}`, "gi"), (match) => match.replace("/", "\\/"));
html = html
  .replace(module, () => `<script type="module">${escapeClose(source, "script")}</script>`)
  .replace(stylesheet, () => `<style>${escapeClose(css, "style")}</style>`);

const notices = await Promise.all([
  "LICENSE",
  "src/rose/LICENSE",
  "node_modules/three/LICENSE",
  "node_modules/@fontsource/space-grotesk/LICENSE",
].map(read));
html = html.replace("</body>", () => `<!-- Third-party license notices\n${notices.join("\n\n")}\n-->\n</body>`);
await writeFile(new URL("../A Rose in 117 Languages.html", import.meta.url), html);
