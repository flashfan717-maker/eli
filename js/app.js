// Routing, navigation and events.
import { applySize } from "./ui.js";
import { todayIso } from "./calendar.js";
import * as V from "./views.js";
import { db, save } from "./store.js";

const ROUTES = { today: V.today, readings: V.readings, rosary: V.rosary, prayers: V.prayers, prayer: V.prayerView, more: V.more, bible: V.bible, calendar: V.calendar, saints: V.saints, stations: V.stations,
  novenas: V.novenas, novena: V.novena, confession: V.confession, examen: V.examen, mass: V.mass, faith: V.faith, journal: V.journal, options: V.options, support: V.support };
const TABS = [
  ["today", "Today", '<circle cx="12" cy="12" r="9.2"/><circle cx="12" cy="12" r="2.8"/><path d="M12 2.8v6.4M12 14.8v6.4M2.8 12h6.4M14.8 12h6.4"/>'],
  ["readings", "Readings", '<path d="M12 6C9.5 4.2 6 4 3 4.6v14c3-.6 6.500-.4 9 1.400 2.500-1.800 6-2 9-1.400v-14C18 4 14.500 4.200 12 6zM12 6v14"/>'],
  ["rosary", "Rosary", '<circle cx="12" cy="8" r="5.700" stroke-dasharray=".1 3.480" stroke-width="3" stroke-linecap="round"/><path d="M12 14v8M9.500 17h5"/>'],
  ["prayers", "Prayers", '<path d="M12 2.500c3.500 4 4.500 6 4.500 8.200a4.500 4.500 0 0 1-9 0C7.500 8.500 8.500 6.500 12 2.500zM9 18h6v3.500H9zM12 15v3"/>'],
  ["more", "More", '<path d="M4 6.500h16M4 12h16M4 17.500h16"/>'],
];
const TAB_OF = { prayer: "prayers", stations: "more", novena: "more" };
const main = document.getElementById("main"), nav = document.getElementById("nav");
let route = "", shown = todayIso(), run = 0;

function drawNav(name) {
  const cur = TAB_OF[name] || (TABS.some((t) => t[0] === name) ? name : "more");
  nav.innerHTML = `<a class="brand" href="#today">Lumen</a>` + TABS.map(([h, l, p]) => `<a href="#${h}" ${h === cur ? 'aria-current="page"' : ""}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linejoin="round" aria-hidden="true">${p}</svg>${l}</a>`).join("");
}
function paintSeason(iso) {
  const c = V.day(iso).color;
  document.documentElement.dataset.lit = c;
  const m = document.querySelector("meta[name=theme-color]");
  if (m) m.content = getComputedStyle(document.documentElement).getPropertyValue("--field").trim();
}

async function show({ keep = false, focus = null } = {}) {
  const raw = location.hash.slice(1), [name, ...args] = (raw && raw !== "main" ? raw : "today").split("-"), view = ROUTES[name] || V.today, me = ++run;
  if (!keep) { V.leave(); V.resetNovenaDay(); if (route.split("-")[0] === "confession" && name !== "confession") V.clearTicks(); }
  route = raw; shown = todayIso();
  const viewed = name === "readings" && args.length === 3 ? args.join("-") : shown;
  let html;
  try { html = await view(args); } catch (e) {
    console.error(e);
    html = `<section class="band"><h1>This page could not be opened</h1><p class="sub" style="margin-top:14px">Check your connection and try again. The Rosary, the prayer book and the Gospels work offline once the app has been opened before.</p><button class="btn" data-act="retry">Try again</button></section>`;
  }
  if (me !== run) return;
  try { paintSeason(viewed); } catch { paintSeason(shown); }
  main.innerHTML = html;
  drawNav(ROUTES[name] ? name : "today");
  if (V.playing()) await V.drawStep();
  if (name === "bible" && args[2]) { await V.drawChapter(); main.querySelector(`[data-v="${+args[2]}"]`)?.scrollIntoView({ block: "center" }); }
  else if (!keep) { scrollTo(0, 0); if (booted) main.focus({ preventScroll: true }); }
  if (focus) document.getElementById(focus)?.focus({ preventScroll: true });
  booted = true;
}
let booted = false;
V.setRefresh((id) => { const f = id || document.activeElement?.id; return show({ keep: true, focus: f || null }); });

const TYPED = new Set(["pq", "sq", "jdraft"]), CHANGED = new Set(["rule", "pickdate", "chapter", "tr", "opt", "optlatin", "ruleset", "tick"]);
document.addEventListener("click", (e) => {
  const v = e.target.closest?.(".vs"); if (v) { if (!String(getSelection())) V.acts.verse(+v.dataset.v); return; }
  const b = e.target.closest?.("[data-b]"); if (b) return V.acts.bead(b.dataset.b);
  const link = e.target.closest?.("a[data-tr]"); if (link) { db.settings.bible = link.dataset.tr === "drc" ? "drc" : "web"; save(); return; }
  const el = e.target.closest?.("[data-act]"); if (!el || el.tagName === "FORM") return;
  const a = el.dataset.act;
  if (a === "skip") { e.preventDefault(); main.focus(); return; }
  if (a === "retry") return show();
  if (!TYPED.has(a) && !CHANGED.has(a)) V.acts[a]?.(el);
});
document.addEventListener("change", (e) => { const a = e.target.dataset?.act; if (CHANGED.has(a)) V.acts[a](e.target); });
document.addEventListener("input", (e) => { const a = e.target.dataset?.act; if (TYPED.has(a)) V.acts[a](e.target); });
document.addEventListener("submit", (e) => { e.preventDefault(); V.acts[e.target.dataset.act]?.(e.target); });
document.addEventListener("keydown", (e) => {
  if (!V.playing() || e.target.matches("input,textarea,select,summary") || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === "ArrowRight") V.acts.next(); else if (e.key === "ArrowLeft") V.acts.prev();
});
addEventListener("hashchange", () => show());
// The app may stay open overnight: move to the new day when it is looked at again.
document.addEventListener("visibilitychange", () => { if (!document.hidden && shown !== todayIso() && !V.playing()) show(); });

applySize();
show();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => { /* a sandboxed or insecure page: the app works online only */ });
