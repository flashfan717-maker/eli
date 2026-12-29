// Renders icons/ from the rose window. Needs Playwright: node tools/build_icons.mjs
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import { rose } from "../js/rose.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const svg = rose("r", "ordinary").replace('class="rose"', 'xmlns="http://www.w3.org/2000/svg"');
writeFileSync(new URL("../icons/icon.svg", import.meta.url), svg);
const b = await chromium.launch();
for (const [name, size, pad] of [["icon-192", 192, 0.05], ["icon-512", 512, 0.05], ["icon-180", 180, 0.06], ["icon-maskable-512", 512, 0.12]]) {
  const p = await b.newPage({ viewport: { width: size, height: size } });
  await p.setContent(`<body style="margin:0;background:#43205e;display:grid;place-items:center;height:100vh"><div style="width:${(1 - 2 * pad) * 100}%">${svg}</div>`);
  await p.screenshot({ path: new URL(`../icons/${name}.png`, import.meta.url).pathname });
}
await b.close();
