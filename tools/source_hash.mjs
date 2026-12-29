// Fingerprint of everything that goes into Open-Lumen.html, so a test can tell when it is out of date.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
const root = new URL("../", import.meta.url), dir = (d) => readdirSync(new URL(d, root)).sort().map((f) => d + f);
export function sourceHash() {
  const h = createHash("sha256");
  for (const f of ["index.html", "app.css", "icons/icon.svg", "data/lectionary.json", ...dir("js/"), ...dir("fonts/"), ...dir("data/bible/web/"), ...dir("data/bible/drc/")]) h.update(f).update(readFileSync(new URL(f, root)));
  return h.digest("hex").slice(0, 16);
}
