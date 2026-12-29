// Data files (cached in memory) and the person's own data (kept only in this browser).
const mem = new Map();
export function load(path) {
  const inPage = document.getElementById(path); // Open-Lumen.html carries its data with it
  if (inPage && !mem.has(path)) mem.set(path, Promise.resolve(JSON.parse(inPage.textContent)));
  if (!mem.has(path)) {
    mem.set(path, fetch(path).then((r) => { if (!r.ok) throw new Error(`${path}: ${r.status}`); return r.json(); })
      .catch((e) => { mem.delete(path); throw e; }));
  }
  return mem.get(path);
}

const KEY = "lumen.v1";
const BLANK = { settings: { region: "US", ascension: "sunday", epiphany: "sunday", corpus: "sunday", size: 1, latin: false, bible: "web" },
  favs: [], rosary: null, log: {}, novenas: {}, journal: [], marks: [], rule: ["morning", "gospel", "rosary", "examen"], done: {}, last: null, draft: "" };

function read() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY)) || {};
    return { ...structuredClone(BLANK), ...d, settings: { ...BLANK.settings, ...d.settings } };
  } catch { return structuredClone(BLANK); }
}
export const db = read();
export let persistent = true;
export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(db)); persistent = true; } catch { persistent = false; }
}
export const exportData = () => JSON.stringify(db, null, 1);

const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
// Accepts only a backup whose parts have the shapes this app writes.
export function importData(text) {
  const d = JSON.parse(text);
  if (!isObj(d) || !isObj(d.settings)) throw new Error("not a backup");
  for (const k of Object.keys(BLANK)) {
    if (!(k in d)) continue;
    const want = BLANK[k];
    if (Array.isArray(want) ? !Array.isArray(d[k]) : isObj(want) ? !isObj(d[k]) : typeof want === "string" && typeof d[k] !== "string") throw new Error(`bad ${k}`);
  }
  const size = Number(d.settings.size);
  d.settings.size = size >= 0.8 && size <= 1.7 ? size : 1;
  for (const k of Object.keys(BLANK)) if (k in d) db[k] = k === "settings" ? { ...BLANK.settings, ...d.settings } : d[k];
  save();
}
