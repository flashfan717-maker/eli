// Builds Open-Lumen.html, the whole app in one file that opens with a double-click.
// npm run build (uses npx to fetch esbuild)
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { sourceHash } from "./source_hash.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const text = (p) => readFileSync(root + p, "utf8"), b64 = (p) => readFileSync(root + p).toString("base64");
const js = execFileSync("npx", ["--yes", "esbuild@0.25.0", "js/app.js", "--bundle", "--format=iife", "--charset=utf8", "--target=es2022"], { cwd: root, encoding: "utf8", maxBuffer: 1 << 26 });
const css = text("app.css").replace(/url\((fonts\/[^)]+)\)/g, (_, f) => `url(data:font/woff2;base64,${b64(f)})`);
const files = ["data/lectionary.json", ...["web", "drc"].flatMap((t) => readdirSync(`${root}data/bible/${t}`).map((f) => `data/bible/${t}/${f}`))];
const data = files.map((f) => `<script type="application/json" id="${f}">${text(f).trim().replace(/</g, "\\u003c")}</script>`).join("\n");

const swap = (s, a, b) => { if (!s.includes(a)) throw new Error(`index.html changed: ${a}`); return s.replace(a, () => b); };
let html = text("index.html");
html = swap(html, '<link rel="manifest" href="manifest.webmanifest">\n', `<meta name="lumen-source" content="${sourceHash()}">\n`);
html = swap(html, 'href="icons/icon.svg"', `href="data:image/svg+xml;base64,${b64("icons/icon.svg")}"`);
html = swap(html, '<link rel="apple-touch-icon" href="icons/icon-180.png">\n', "");
html = swap(html, '<link rel="stylesheet" href="app.css">', `<style>\n${css}</style>`);
html = swap(html, '<script type="module" src="js/app.js"></script>', `${data}\n<script>window.LUMEN_STANDALONE = true;\n${js.replace(/<\/script/gi, "<\\/script")}</script>`);
writeFileSync(`${root}Open-Lumen.html`, html);
console.log(`Open-Lumen.html, ${(Buffer.byteLength(html) / 1e6).toFixed(1)} MB`);
