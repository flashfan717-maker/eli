// Small rendering helpers shared by the views.
import { db } from "./store.js";

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export { MONTHS };
export const longDate = (iso, year = true) => { const [y, m, d] = iso.split("-").map(Number); return `${["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][new Date(Date.UTC(y, m - 1, d)).getUTCDay()]}, ${d} ${MONTHS[m - 1]}${year ? " " + y : ""}`; };
export const COLORS = { g: "Green", v: "Violet", r: "Red", w: "White", p: "Rose" };
export const SEASONS = { advent: "Advent", christmas: "Christmas", ordinary: "Ordinary Time", lent: "Lent", triduum: "Sacred Triduum", easter: "Easter" };

let timer;
export function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("on");
  clearTimeout(timer); timer = setTimeout(() => t.classList.remove("on"), 2600);
}
export async function copy(text, done = "Copied") {
  try { await navigator.clipboard.writeText(text); toast(done); } catch { toast("Copying was blocked. Select the text to copy it."); }
}

// Runs of [chapter, verse, text] to HTML. "\n" starts a line of poetry, "¶" a paragraph.
export function scripture(runs, { tap = false, marks = null, on = null } = {}) {
  return runs.map((run) => {
    const blocks = [];
    let lastC = run[0]?.[0];
    for (const [c, v, text] of run) {
      if (v === 0) { blocks.push(["psq", esc(text)]); continue; }
      const key = `${c}:${v}`, cls = tap ? ` class="vs${on?.has(v) ? " on" : ""}${marks?.has(key) ? " mk" : ""}" data-v="${v}"` : "";
      text.split(/(?=[\n¶])/).forEach((bit, i) => {
        const type = bit[0] === "\n" ? "l" : bit[0] === "¶" ? "p" : null, body = esc(bit.replace(/^[\n¶]+/, ""));
        if (!body) return;
        const num = i === 0 ? `<sup>${c !== lastC ? `${c}:` : ""}${v}</sup>` : "";
        const html = `<span${cls}>${num}${body}</span>`;
        if (type || !blocks.length || blocks.at(-1)[0] === "psq") blocks.push([type || "p", html]);
        else blocks.at(-1)[1] += " " + html;
      });
      lastC = c;
    }
    return `<div class="run">${blocks.map(([t, h]) => (t === "p" ? `<p>${h}</p>` : `<span class="${t}">${h}</span>`)).join("")}</div>`;
  }).join("");
}
export const plain = (runs) => runs.map((r) => r.filter((x) => x[1]).map((x) => x[2].replace(/[\n¶]+/g, " ").trim()).join(" ")).join(" … ");

export function prayer(text, lang = "en") {
  const h = text.split("\n").map((l) => {
    if (!l.trim()) return `<div class="gap"></div>`;
    if (l.startsWith("# ")) return `<p class="rub">${esc(l.slice(2))}</p>`;
    const m = l.match(/^([VR])\. (.*)/);
    return m ? `<p class="${m[1].toLowerCase()}"><span class="vr">${m[1]}.</span>${esc(m[2])}</p>` : `<p>${esc(l)}</p>`;
  }).join("");
  return `<div class="pray" lang="${lang}">${h}</div>`;
}
export const plainPrayer = (t) => t.split("\n").filter((l) => !l.startsWith("# ")).join("\n");

// Reading aloud, with the device's own voice.
export const canSpeak = "speechSynthesis" in window;
let speaking = null;
export function speak(key, text, lang = "en-US") {
  const same = speaking === key;
  hush();
  if (same) return;
  speaking = key;
  // Short pieces: some browsers stop after about fifteen seconds of one utterance.
  const bits = text.match(/[^.!?;:…]+[.!?;:…”’"]*\s*/g) || [text];
  bits.forEach((b, i) => {
    const u = new SpeechSynthesisUtterance(b);
    u.lang = lang; u.rate = 0.92;
    if (i === bits.length - 1) u.onend = () => { if (speaking === key) { speaking = null; paint(); } };
    speechSynthesis.speak(u);
  });
  paint();
}
export function hush() { speaking = null; if (canSpeak) speechSynthesis.cancel(); paint(); }
function paint() { document.querySelectorAll("[data-say]").forEach((b) => { b.textContent = b.dataset.say === speaking ? "Stop" : "Listen"; }); }
export const sayBtn = (key) => (canSpeak ? `<button class="btn q sm" data-act="say" data-say="${key}">Listen</button>` : "");

export const sizeBtns = () => `<button class="btn q sm" data-act="size" data-d="-1" aria-label="Smaller text">A−</button><button class="btn q sm" data-act="size" data-d="1" aria-label="Larger text">A+</button>`;
export const applySize = () => document.documentElement.style.setProperty("--fs", db.settings.size);
export const pills = (act, list, cur, extra = "") => list.map(([v, l]) => `<button class="btn q sm" data-act="${act}" data-v="${esc(v)}" ${extra} aria-pressed="${v === cur}">${esc(l)}</button>`).join("");
