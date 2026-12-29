// Every screen. A view returns HTML; actions are in app.js or registered in `acts`.
import { db, save, load, exportData, importData, persistent } from "./store.js";
import { liturgicalDay, readingsFor, todayIso, addDays, iso, utc, parseIso, easter, RANKS, WD } from "./calendar.js";
import { SAINTS } from "./saints.js";
import { BOOKS, BOOK, GROUPS, book, pick, prettyRef, parseRef } from "./bible.js";
import { PRAYERS, PRAYER, CATS } from "./prayers.js";
import { MYSTERIES, mysteryFor, CHAPLETS, stepText, STATIONS, NOVENAS, EXAMEN, EXAMINATION, CONFESSION, FAITH, MASS } from "./devotions.js";
import { rose } from "./rose.js";
import { SUPPORT, supportReady } from "./config.js";
import { esc, longDate, MONTHS, COLORS, SEASONS, toast, copy, scripture, plain, prayer, plainPrayer, speak, hush, sayBtn, sizeBtns, applySize, pills } from "./ui.js";

export const opts = () => ({ region: db.settings.region, ascension: db.settings.ascension, epiphany: db.settings.epiphany, corpus: db.settings.corpus });
export const day = (d) => liturgicalDay(d, opts());
const lect = () => load("data/lectionary.json");
const okDate = (s) => /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(parseIso(s)) && iso(parseIso(s)) === s && s > "1970-01-01" && s < "2200-01-01";
const weekdayOf = (d) => new Date(parseIso(d)).getUTCDay();
export const acts = {};
let refresh = () => {};
export const setRefresh = (f) => { refresh = f; };
const go = (h) => { location.hash = h; };
const page = (title, sub, body, top = "") => `<header class="field band">${top}<h1>${title}</h1>${sub ? `<p class="sub" style="margin:10px 0 0;max-width:44em">${sub}</p>` : ""}</header>${body}`;
const back = (h, l) => `<p style="margin:0 0 12px"><a href="#${h}">${l}</a></p>`;
const chev = `<span class="go" aria-hidden="true">›</span>`;

// ---- Today ---------------------------------------------------------------

export const RULE = {
  morning: ["Morning offering", "prayer-morning-offering"], gospel: ["Read the Gospel", "readings"], angelus: ["Angelus", "prayer-angelus"], mass: ["Go to Mass", "mass"],
  rosary: ["Rosary", "rosary"], mercy: ["Divine Mercy Chaplet", "rosary-mercy"], reading: ["Read the Bible", "bible"], examen: ["Evening examen", "examen"],
};
const doneOn = (d) => db.done[d] || [];
export function markDone(k, d = todayIso()) { if (!doneOn(d).includes(k)) { db.done[d] = [...doneOn(d), k]; save(); } }

const inEaster = (d) => ["easter"].includes(day(d).season);
function prayNow(d) {
  const h = new Date().getHours(), m = MYSTERIES[mysteryFor(weekdayOf(d))];
  if (h >= 4 && h < 10) return ["Begin the day", "Give God the whole of it before it starts.", "prayer-morning-offering", "Pray the Morning Offering"];
  if (h >= 11 && h < 14) return inEaster(d) ? ["Midday", "In Easter time the Regina Caeli takes the place of the Angelus.", "prayer-regina-caeli", "Pray the Regina Caeli"] : ["Midday", "At noon the Church stops to remember that the Word became flesh.", "prayer-angelus", "Pray the Angelus"];
  if (h === 14 || h === 15) return ["The hour of mercy", "At three o’clock we remember the Lord’s death for us.", "rosary-mercy", "Pray the Chaplet"];
  if (h >= 21 || h < 4) return ["Before you sleep", "Five quiet minutes with God over the day that is ending.", "examen", "Pray the Examen"];
  return [`The ${m.name} Mysteries`, `Today’s Rosary: ${m.list.map((x) => x.name.replace(/^The /, "")).join(", ")}.`, "rosary", "Pray the Rosary"];
}
const novenaStart = (n, y) => (n.start[0] === "E" ? iso(easter(y) + parseInt(n.start.slice(1), 10) * 864e5) : `${y}-${n.start}`);
function novenaLine(d) {
  const active = Object.entries(db.novenas).map(([id, s]) => { const n = NOVENAS.find((x) => x.id === id), k = Math.round((parseIso(d) - parseIso(s.start)) / 864e5) + 1; return n && k >= 1 && k <= 9 ? { n, k } : null; }).filter(Boolean)[0];
  if (active) return `<div class="card"><h3>${active.n.name}</h3><p class="sub" style="margin:6px 0 12px">Day ${active.k} of 9: ${esc(active.n.days[active.k - 1].t)}</p><a class="btn sm" href="#novena-${active.n.id}">Pray day ${active.k}</a></div>`;
  const y = +d.slice(0, 4), soon = NOVENAS.map((n) => ({ n, s: novenaStart(n, y) })).filter(({ s }) => s >= d && s <= addDays(d, 4))[0];
  return soon ? `<div class="card"><h3>${soon.n.name}</h3><p class="sub" style="margin:6px 0 12px">${soon.s === d ? "Begins today." : `Begins ${longDate(soon.s, false)}.`} ${soon.n.about}</p><a class="btn sm" href="#novena-${soon.n.id}">See the novena</a></div>` : "";
}
const cycle = (l) => `Sunday cycle ${l.sundayCycle}, weekday year ${l.weekdayCycle === "1" ? "I" : "II"}`;
const saintHtml = (s) => `<div class="saint"><h3>${esc(s.name)}</h3><span class="sub"><i class="dot c-${s.color}"></i>${s.commemoration ? "Commemoration" : RANKS[s.rank]}</span>${s.bio ? `<p>${esc(s.bio)}</p>` : ""}</div>`;
const flags = (l) => (l.obligation ? `<span class="flag">Holy day of obligation</span>` : "") + (l.fast ? `<span class="flag">${l.fast}</span>` : "") + (l.penance ? `<span class="flag">Friday, a day of penance</span>` : "");

export async function today() {
  const d = todayIso(), l = day(d), sets = readingsFor(l, await lect());
  const g = sets[0]?.r["6"]?.[0];
  let gospel = "";
  if (g) {
    const runs = pick(await book(g.slice(0, 3)), g), t = plain(runs), cut = t.length > 420 ? t.slice(0, t.indexOf(" ", 380)) + "…" : t;
    gospel = `<section class="band"><div class="head"><h2>Today’s Gospel</h2><span class="sub">${prettyRef(g)}</span></div><p class="quote" style="max-width:36em">${esc(cut)}</p><a class="btn" href="#readings">Read today’s readings</a></section>`;
  }
  const p = prayNow(d), saints = [...(l.bio ? [l] : []), ...l.others], done = doneOn(d);
  const wk = [...Array(7)].map((_, i) => addDays(d, i - 6));
  return `<header class="field band hero">${rose(l.color, l.season)}<div class="say"><span>${longDate(d)}</span><h1>${esc(l.name)}</h1>
<p class="sub">${SEASONS[l.season]}${RANKS[l.rank] && l.rank !== "D" ? `, ${RANKS[l.rank].toLowerCase()}` : ""}. Vestments: ${COLORS[l.color].toLowerCase()}. ${cycle(l)}.</p>${flags(l)}
<div class="row"><a class="btn" href="#${p[2]}">${p[3]}</a><a class="btn q" href="#calendar">Calendar</a></div></div></header>
${gospel}
<section class="band tint"><div class="cols"><div><h2>My day of prayer</h2>
<div style="margin-top:8px">${db.rule.map((k) => RULE[k] && `<div class="check"><input type="checkbox" id="r-${k}" data-act="rule" data-k="${k}" ${done.includes(k) ? "checked" : ""}><label for="r-${k}">${RULE[k][0]}</label><a href="#${RULE[k][1]}">Open</a></div>`).join("")}</div>
<div class="week" aria-label="The last seven days">${wk.map((x) => { const n = db.rule.length ? doneOn(x).filter((k) => db.rule.includes(k)).length / db.rule.length : 0; return `<span><i><b style="width:${Math.round(n * 100)}%"></b></i>${x === d ? "Today" : WD[weekdayOf(x)].slice(0, 3)}</span>`; }).join("")}</div>
<a class="link" style="display:inline-block" href="#options">Change my list</a></div>
<div><h2>${esc(p[0])}</h2><p class="quote" style="margin-top:10px">${esc(p[1])}</p>${novenaLine(d)}</div></div></section>
${saints.length ? `<section class="band"><h2>${saints.length > 1 ? "Saints and feasts today" : "Saint or feast today"}</h2>${saints.map(saintHtml).join("")}</section>` : `<section class="band"><h2>Next in the calendar</h2>${nextFeast(d)}</section>`}`;
}
function nextFeast(d) {
  for (let i = 1; i < 60; i++) { const x = addDays(d, i), l = day(x), s = l.bio ? l : l.others[0]; if (s?.bio) return `<p class="sub" style="margin:8px 0 0">${longDate(x, false)}</p>${saintHtml(s)}`; }
  return "";
}
acts.rule = (el) => {
  const d = todayIso(), k = el.dataset.k;
  db.done[d] = el.checked ? [...new Set([...doneOn(d), k])] : doneOn(d).filter((x) => x !== k);
  save(); refresh(el.id);
};

// ---- Readings ------------------------------------------------------------

let pickSet = {}, pickAlt = {}, spoken = {};
const SECTION = { p: "Gospel at the Procession", 1: "First reading", 2: "Responsorial psalm", 3: "Second reading", a: "Gospel acclamation", 6: "Gospel" };
export async function readings(args) {
  const d = okDate(args.join("-")) ? args.join("-") : todayIso(), l = day(d), sets = readingsFor(l, await lect());
  const si = Math.min(pickSet[d] || 0, sets.length - 1), set = sets[si];
  if (d === todayIso()) markDone("gospel");
  let body = `<p>No readings are listed for this day.</p>`;
  spoken = {};
  if (set) {
    const items = set.list ? set.list.map(([t, r]) => [t, [r], t === "Gospel"]) : ["p", "1", "2", "3", "a", "6"].filter((k) => set.r[k]).map((k) => [k === "2" && !set.r[k][0].startsWith("PSA") ? "Responsorial canticle" : SECTION[k], set.r[k], k === "6"]);
    const html = await Promise.all(items.map(async ([title, refs, gos], i) => {
      const id = `${d}/${si}/${i}`, ref = refs[pickAlt[id] || 0] || refs[0];
      try {
        const runs = pick(await book(ref.slice(0, 3)), ref);
        spoken[i] = `${title}. ${prettyRef(ref).replace(/:.*/, "")}. ${plain(runs)}`;
        return `<article class="reading${gos ? " gospel" : ""}"><div class="head" style="margin:0"><h2>${title}</h2>${sayBtn(String(i))}</div><p class="ref"><a href="#bible-${ref.slice(0, 3)}-${parseRef(ref).parts[0][0]}">${prettyRef(ref)}</a></p>
${refs.length > 1 ? `<div class="row" style="margin-bottom:16px">${refs.map((r, j) => `<button class="btn q sm" data-act="alt" data-id="${id}" data-j="${j}" aria-pressed="${r === ref}">${prettyRef(r)}</button>`).join("")}</div>` : ""}<div class="scr">${scripture(runs)}</div></article>`;
      } catch { return `<article class="reading"><h2>${title}</h2><p class="ref">${prettyRef(ref)}</p><p>This text could not be loaded. Check your connection and try again.</p></article>`; }
    }));
    body = html.join("");
  }
  return `<header class="field band"><div class="datebar"><a class="btn q sm" href="#readings-${addDays(d, -1)}" aria-label="Previous day">‹</a><input type="date" id="rd" value="${d}" data-act="pickdate" aria-label="Date"><a class="btn q sm" href="#readings-${addDays(d, 1)}" aria-label="Next day">›</a>${d !== todayIso() ? `<a class="btn q sm" href="#readings">Today</a>` : ""}</div>
<h1>${esc(l.name)}</h1><p class="sub" style="margin:10px 0 0">${longDate(d)}. ${l.weekday && l.rank !== "S" ? `${esc(l.weekday.name)}. ` : ""}${cycle(l)}.</p>${flags(l)}</header>
<section class="band"><div class="row" style="margin-bottom:26px">${sets.length > 1 ? sets.map((s, i) => `<button class="btn q sm" data-act="set" data-d="${d}" data-i="${i}" aria-pressed="${i === si}">${esc(s.label || "Weekday")}</button>`).join("") : ""}${sizeBtns()}</div>
${l.readingsNote ? `<p class="card">This celebration may have readings of its own. The weekday readings are shown.</p>` : ""}${body}
<p class="sub" style="max-width:42em;border-top:1px solid var(--line);padding-top:18px">Text: World English Bible, Catholic Edition. The translation read at your parish will differ, and its verse numbers are sometimes one or two apart, most often in the psalms.</p></section>`;
}
acts.pickdate = (el) => { if (okDate(el.value)) go(`readings-${el.value}`); };
acts.set = (el) => { pickSet[el.dataset.d] = +el.dataset.i; refresh(); };
acts.alt = (el) => { pickAlt[el.dataset.id] = +el.dataset.j; refresh(); };
acts.say = (el) => { const v = spoken[el.dataset.say]; if (v) speak(el.dataset.say, v.t || v, v.lang); };
acts.size = (el) => { db.settings.size = Math.min(1.7, Math.max(0.8, +(db.settings.size + 0.1 * el.dataset.d).toFixed(1))); save(); applySize(); };

// ---- Bible ---------------------------------------------------------------

let sel = new Set(), query = "", searching = 0;
const TR = { web: "World English Bible", drc: "Douay-Rheims" };
// Douay-Rheims numbers the psalms as the Greek and Latin Bibles do.
const psToDrc = (n) => (n <= 8 || n >= 148 ? n : n <= 10 ? 9 : n <= 113 ? n - 1 : n <= 115 ? 113 : n === 116 ? 114 : n <= 146 ? n - 1 : 146);
const psToWeb = (n) => (n <= 8 || n >= 148 ? n : n === 9 ? 9 : n <= 112 ? n + 1 : n === 113 ? 114 : n <= 115 ? 116 : n <= 145 ? n + 1 : 147);
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const ALT = { songofsolomon: "SNG", canticleofcanticles: "SNG", ecclesiasticus: "SIR", apocalypse: "REV", psalm: "PSA", actsoftheapostles: "ACT", revelations: "REV", matt: "MAT", philippians: "PHP" };
export function findRef(q) {
  const m = q.trim().match(/^([1-3]?\s*[a-z .]+?)\.?\s*(\d+)?(?:\s*[:., ]\s*(\d+))?(?:\s*[-–]\s*\d+)?$/i);
  if (!m) return null;
  const n = norm(m[1]);
  const b = BOOKS.find((x) => norm(x.name) === n || norm(x.ab) === n || x.code.toLowerCase() === n) || (ALT[n] && BOOK[ALT[n]]) || (n.length > 2 && BOOKS.find((x) => norm(x.name).startsWith(n)));
  return b && { code: b.code, c: +m[2] || 1, v: +m[3] || 0, hasNum: !!m[2] };
}
export async function bible(args) {
  const [code, ch, vs] = args;
  if (!BOOK[code]) return bibleHome();
  const tr = db.settings.bible, data = await book(code, tr), n = data.c.length, c = Math.min(Math.max(1, +ch || 1), n), B = BOOK[code];
  if (!ch) return page(B.name, `${n} ${n === 1 ? "chapter" : "chapters"}`, `<section class="band"><div class="nums">${data.c.map((_, i) => `<a href="#bible-${code}-${i + 1}">${i + 1}</a>`).join("")}</div></section>`, back("bible", "All books"));
  db.last = { code, c }; save(); markDone("reading");
  sel = new Set(vs ? [+vs] : []);
  const i = BOOKS.indexOf(B), prev = c > 1 ? `${code}-${c - 1}` : i ? `${BOOKS[i - 1].code}` : "", next = c < n ? `${code}-${c + 1}` : i < 72 ? `${BOOKS[i + 1].code}-1` : "";
  spoken = { ch: `${B.name}, chapter ${c}. ${plain([data.c[c - 1].map(([v, t]) => [c, v, t])])}` };
  const other = code === "PSA" && tr === "drc" && psToWeb(c) !== c ? `<p class="card">Psalm ${c} here is Psalm ${psToWeb(c)} in most modern Bibles.</p>` : "";
  return page(`${code === "PSA" ? "Psalm" : B.name} ${c}`, "", `<section class="band"><div class="row" style="margin-bottom:24px"><select id="bch" data-act="chapter" data-code="${code}" aria-label="Chapter">${data.c.map((_, k) => `<option value="${k + 1}" ${k + 1 === c ? "selected" : ""}>Chapter ${k + 1}</option>`).join("")}</select><select id="btr" data-act="tr" aria-label="Translation">${Object.entries(TR).map(([k, t]) => `<option value="${k}" ${k === tr ? "selected" : ""}>${t}</option>`).join("")}</select>${sayBtn("ch")}${sizeBtns()}</div>${other}
<div class="scr" id="chap">${chapterHtml(code, c, data)}</div><div id="selbar"></div>
<div class="row" style="margin-top:28px;justify-content:space-between">${prev ? `<a class="btn q" href="#bible-${prev}">Previous</a>` : "<span></span>"}${next ? `<a class="btn" href="#bible-${next}">Next</a>` : ""}</div></section>`, back("bible", "All books"));
}
const markSet = (code, c) => new Set(db.marks.filter((m) => m.code === code && m.c === c && (m.tr || "web") === db.settings.bible).map((m) => `${c}:${m.v}`));
const chapterHtml = (code, c, data) => scripture([data.c[c - 1].map(([v, t]) => [c, v, t])], { tap: true, marks: markSet(code, c), on: sel });
export async function drawChapter() {
  const { code, c } = db.last, data = await book(code, db.settings.bible), el = document.getElementById("chap");
  if (!el) return;
  el.innerHTML = chapterHtml(code, c, data);
  const bar = document.getElementById("selbar"), vs = [...sel].sort((a, b) => a - b);
  bar.innerHTML = vs.length ? `<div class="bar"><span>${BOOK[code].name} ${c}:${vs.join(", ")}</span><button data-act="mark">${vs.every((v) => markSet(code, c).has(`${c}:${v}`)) ? "Remove bookmark" : "Bookmark"}</button><button data-act="copyv">Copy</button><button data-act="unsel">Clear</button></div>` : "";
}
acts.verse = (v) => { sel.has(v) ? sel.delete(v) : sel.add(v); drawChapter(); };
acts.unsel = () => { sel.clear(); drawChapter(); };
const selText = async () => { const { code, c } = db.last, data = await book(code, db.settings.bible), vs = [...sel].sort((a, b) => a - b); return { vs, text: vs.map((v) => (data.c[c - 1].find((x) => x[0] === v)?.[1] || "").replace(/[\n¶]+/g, " ").trim()) }; };
acts.copyv = async () => { const { vs, text } = await selText(), { code, c } = db.last; copy(`${text.join(" ")}\n${BOOK[code].name} ${c}:${vs.join(", ")} (${TR[db.settings.bible]})`); };
acts.mark = async () => {
  const { code, c } = db.last, tr = db.settings.bible, { vs, text } = await selText(), has = markSet(code, c), all = vs.every((v) => has.has(`${c}:${v}`));
  if (all) db.marks = db.marks.filter((m) => !(m.code === code && m.c === c && (m.tr || "web") === tr && vs.includes(m.v)));
  else vs.forEach((v, i) => { if (!has.has(`${c}:${v}`)) db.marks.unshift({ code, c, v, tr, t: text[i].slice(0, 160) }); });
  save(); sel.clear(); drawChapter(); toast(all ? "Bookmark removed" : "Bookmarked");
};
acts.chapter = (el) => go(`bible-${el.dataset.code}-${el.value}`);
acts.tr = (el) => {
  const from = db.settings.bible; db.settings.bible = el.value; save();
  if (db.last?.code === "PSA" && from !== el.value) { const n = (el.value === "drc" ? psToDrc : psToWeb)(db.last.c); if (n !== db.last.c) return go(`bible-PSA-${n}`); }
  refresh();
};
function bibleHome() {
  const L = db.last;
  return page("The Bible", "All seventy-three books of the Catholic canon, in two public-domain translations.", `<section class="band">
<form class="find" data-act="bsearch"><input id="bq" type="search" value="${esc(query)}" placeholder="John 3:16, or a word or phrase" aria-label="Find a passage or a word"><button class="btn">Find</button></form><div id="hits"></div>
${L && BOOK[L.code] ? `<p><a class="btn" href="#bible-${L.code}-${L.c}">Continue ${BOOK[L.code].name} ${L.c}</a></p>` : ""}
${db.marks.length ? `<details style="margin-bottom:24px"><summary>Bookmarks (${db.marks.length})</summary><ul class="list">${db.marks.map((m) => `<li><a href="#bible-${esc(m.code)}-${+m.c}-${+m.v}" ${m.tr ? `data-tr="${esc(m.tr)}"` : ""}><span><b>${esc(BOOK[m.code]?.name || "")} ${+m.c}:${+m.v}</b><small>${esc(m.t || "")}</small></span></a></li>`).join("")}</ul></details>` : ""}
${GROUPS.map((g) => `<div class="grp"><h2 style="margin-bottom:8px">${g.name}</h2><div class="books">${g.books.map((b) => `<a href="#bible-${b.code}">${b.name}</a>`).join("")}</div></div>`).join("")}</section>`);
}
acts.bsearch = async () => {
  query = document.getElementById("bq").value.trim();
  const r = findRef(query), out = document.getElementById("hits"), run = ++searching;
  if (!query) { out.innerHTML = ""; return; }
  if (r && (r.hasNum || norm(query) === norm(BOOK[r.code].name))) return go(`bible-${r.code}${r.hasNum ? `-${r.c}${r.v ? `-${r.v}` : ""}` : ""}`);
  const words = query.toLowerCase().replace(/[’']/g, "’"), tr = db.settings.bible, hits = [];
  let total = 0, failed = 0;
  const order = [...BOOKS.slice(46), ...BOOKS.slice(0, 46)];
  for (let i = 0; i < order.length; i += 6) {
    if (run !== searching || !out.isConnected) return;
    out.innerHTML = `<p class="sub">Searching ${TR[tr]}, ${i} of 73 books…</p>`;
    await Promise.all(order.slice(i, i + 6).map(async (b, j) => {
      let d; try { d = await book(b.code, tr); } catch { failed++; return; }
      d.c.forEach((ch, c) => ch.forEach(([v, t]) => { const s = t.replace(/[\n¶]+/g, " ").trim(); if (v && s.toLowerCase().replace(/'/g, "’").includes(words)) { total++; if (hits.length < 400) hits.push([i + j, b, c + 1, v, s]); } }));
    }));
  }
  if (run !== searching || !out.isConnected) return;
  hits.sort((a, b) => a[0] - b[0] || a[2] - b[2] || a[3] - b[3]);
  const hi = (s) => { const at = s.toLowerCase().replace(/'/g, "’").indexOf(words); return esc(s.slice(0, at)) + `<mark>${esc(s.slice(at, at + words.length))}</mark>` + esc(s.slice(at + words.length)); };
  out.innerHTML = `<div class="grp"><h2>${total ? `${total} ${total === 1 ? "verse" : "verses"}` : "Nothing found"}</h2><p class="sub">“${esc(query)}” in the ${TR[tr]}${hits.length > 60 ? ", first 60 shown, New Testament first" : ""}${failed ? `. ${failed} books could not be loaded` : ""}</p><ul class="list">${hits.slice(0, 60).map(([, b, c, v, s]) => `<li><a href="#bible-${b.code}-${c}-${v}"><span><b>${b.name} ${c}:${v}</b><small>${hi(s)}</small></span></a></li>`).join("")}</ul></div>`;
};

// ---- Rosary --------------------------------------------------------------

function beadPos(kind) {
  const C = CHAPLETS[kind], pos = { m: [200, 338, 9] }, loop = C.loop.flatMap((n, i) => (i % 2 ? [1] : Array(n).fill(0)));
  const gap = 0.24, w = loop.map((b) => (b ? 1.9 : 1)), sum = w.reduce((a, b) => a + b, 0);
  let acc = 0;
  loop.forEach((b, i) => { const a = Math.PI / 2 - gap - ((acc + w[i] / 2) / sum) * (Math.PI * 2 - gap * 2); acc += w[i]; pos[`l${i}`] = [200 + 168 * Math.cos(a), 176 + 160 * Math.sin(a), b ? 9.5 : 6.6]; });
  const P = C.pendant.length;
  C.pendant.forEach((b, i) => { pos[`p${i}`] = [200, 364 + (P - 1 - i) * 21 + (i === 0 ? 5 : 0) - (i === P - 1 ? 1 : 0), b ? 9.5 : 6.6]; });
  pos.x = [200, 364 + P * 21 + 30, 0];
  return { pos, loop: loop.length };
}
function beadSvg(kind, steps, i) {
  const { pos } = beadPos(kind), last = {};
  steps.forEach((s, k) => { if (s.bead !== "x") last[s.bead] = k; });
  const X = pos.x, now = steps[i].bead, cls = (b) => (b === now ? "now" : b === "x" ? (i > 1 ? "done" : "") : last[b] < i ? "done" : "");
  const pts = Object.keys(pos).filter((k) => k[0] === "l").map((k) => pos[k].slice(0, 2).map((n) => n.toFixed(1)).join(" "));
  return `<svg class="beads" viewBox="16 4 368 ${X[1] + 44}" role="img" aria-label="Rosary beads, step ${i + 1} of ${steps.length}"><path class="cord" d="M200 338L${pts.join("L")}L200 338V${X[1]}"/>
<path class="b ${cls("x")}" data-b="x" d="M193 ${X[1] - 26}h14v16h17v13h-17v30h-14v-30h-17v-13h17z"/>
${Object.entries(pos).filter(([k]) => k !== "x").map(([k, [x, y, r]]) => `<circle class="b ${cls(k)}" data-b="${k}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${k === now ? r + 3 : r}"/>`).join("")}</svg>`;
}
let play = null, wake = null;
const wakeOn = async () => { try { wake ??= await navigator.wakeLock.request("screen"); wake.addEventListener?.("release", () => { wake = null; }); } catch { wake = null; } };
export const leave = () => { hush(); play = null; try { wake?.release(); } catch { /* already released */ } wake = null; };
export async function rosary(args) {
  const k = args[0], kind = MYSTERIES[k] ? "rosary" : CHAPLETS[k] && k !== "rosary" ? k : null, d = todayIso();
  if (!kind) {
    const t = mysteryFor(weekdayOf(d)), M = MYSTERIES[t], R = db.rosary, on = R && R.date === d && R.i > 0;
    const n = Object.entries(db.log).filter(([x]) => x.slice(0, 7) === d.slice(0, 7)).reduce((a, [, v]) => a + (v.rosary || 0), 0);
    return `<header class="field band"><div class="cols" style="align-items:center"><div><span>Today, ${WD[weekdayOf(d)]}</span><h1 style="margin:8px 0 14px">The ${M.name} Mysteries</h1><ol class="steps">${M.list.map((m) => `<li style="padding-bottom:9px"><span style="font-family:var(--ui)">${m.name}</span></li>`).join("")}</ol><div class="row" style="margin-top:8px"><a class="btn" href="#rosary-${t}">Pray the Rosary</a>${on ? `<a class="btn q" href="#rosary-${esc(R.k)}">Continue where I stopped</a>` : ""}</div>${n ? `<p class="sub" style="margin:16px 0 0">You have prayed ${n} ${n === 1 ? "Rosary" : "Rosaries"} this month.</p>` : ""}</div>${beadSvg("rosary", CHAPLETS.rosary.steps(t), 0)}</div></header>
<section class="band"><div class="cols"><div><h2>All the mysteries</h2>${Object.entries(MYSTERIES).map(([id, m]) => `<a class="set" href="#rosary-${id}"><b>${m.name}</b><small>${m.days}</small></a>`).join("")}</div>
<div><h2>Chaplets</h2>${Object.entries(CHAPLETS).filter(([id]) => id !== "rosary").map(([id, c]) => `<a class="set" href="#rosary-${id}"><b>${c.name}</b><small>${c.about}</small></a>`).join("")}<a class="set" href="#stations"><b>Stations of the Cross</b><small>Fourteen stations, from Pilate’s court to the tomb.</small></a></div></div></section>
<section class="band tint"><h2 style="margin-bottom:16px">How to pray the Rosary</h2><ol class="steps two"><li>Hold the crucifix, make the Sign of the Cross and say the Apostles’ Creed.</li><li>On the first large bead pray the Our Father, then three Hail Marys for faith, hope and charity, and a Glory Be.</li><li>Announce the first mystery and pray the Our Father on the next large bead.</li><li>Pray ten Hail Marys while you think about the mystery. The words keep time while the heart looks at Christ.</li><li>End the decade with the Glory Be and the Fatima Prayer. Do the same for all five mysteries.</li><li>Finish with the Hail, Holy Queen and the Sign of the Cross.</li></ol></section>`;
  }
  const steps = CHAPLETS[kind].steps(MYSTERIES[k] ? k : "joyful");
  const R = db.rosary;
  play = { k, kind, steps, i: R && R.k === k && R.date === d ? Math.min(R.i, steps.length - 1) : 0 };
  wakeOn();
  return `<section class="field band player" id="player"></section>`;
}
export async function drawStep() {
  const el = document.getElementById("player");
  if (!el || !play) return;
  const { steps, i, k, kind } = play, s = steps[i], me = play, latin = db.settings.latin, prev = steps.slice(0, i + 1).filter((x) => x.mystery).at(-1);
  const total = steps.filter((x) => x.mystery).length;
  let body;
  if (s.mystery) {
    const m = s.mystery;
    let runs = []; try { runs = pick(await book(m.ref.slice(0, 3)), m.ref); } catch { /* the meditation still shows */ }
    if (play !== me || play.i !== i) return;
    spoken = { step: `${m.name}. ${m.med} ${plain(runs)}` };
    body = `<span class="sub">${CHAPLETS[kind].word[0].toUpperCase() + CHAPLETS[kind].word.slice(1)} ${s.n + 1} of ${total}</span><h2>${m.name}</h2><p class="quote">${m.med}</p>${m.fruit ? `<p><b>Fruit of the mystery:</b> ${m.fruit.toLowerCase().replace("mary", "Mary").replace("jesus", "Jesus").replace("god", "God").replace("holy spirit", "Holy Spirit")}</p>` : ""}<details><summary>${prettyRef(m.ref)}</summary><div class="scr" style="padding-bottom:14px">${scripture(runs)}</div></details>`;
  } else {
    const t = stepText(s, latin);
    spoken = { step: { t: plainPrayer(t).replace(/^[VR]\. /gm, ""), lang: latin && t !== stepText(s) ? "it-IT" : "en-US" } };
    const inD = s.d !== undefined && prev ? `${prev.mystery.name}${s.note ? `, ${s.note}` : ""}` : s.d !== undefined ? `Decade ${s.d + 1}, ${s.note || "large bead"}` : s.note || "";
    body = `<span class="sub">${inD || "&nbsp;"}</span><h2>${s.title}</h2>${prayer(t, latin && t !== stepText(s) ? "la" : "en")}`;
  }
  const end = i === steps.length - 1;
  el.innerHTML = `<div>${beadSvg(kind, steps, i)}</div><div><div class="row" style="justify-content:space-between;margin-bottom:10px"><a href="#rosary">Close</a><span class="row">${kind === "rosary" || latin ? `<button class="btn q sm" data-act="latin" aria-pressed="${latin}">Latin</button>` : ""}${sayBtn("step")}</span></div><div class="now-p" aria-live="polite">${body}</div>
<div class="ctl"><button class="btn q" data-act="prev" ${i ? "" : "disabled"}>Back</button><button class="btn" id="next" data-act="next">${end ? "Amen" : "Next"}</button></div></div>`;
  db.rosary = { k, i, date: todayIso() }; save();
}
export const playing = () => !!play;
acts.next = () => {
  if (!play) return;
  hush();
  if (play.i === play.steps.length - 1) return finish();
  const a = play.steps[play.i], b = play.steps[++play.i];
  try { if (a.bead !== b.bead) navigator.vibrate?.(b.mystery ? [18, 60, 18] : 12); } catch { /* not supported */ }
  drawStep().then(() => { document.getElementById("next")?.focus({ preventScroll: true }); if (b.mystery) scrollTo(0, 0); });
};
acts.prev = () => { if (play && play.i) { hush(); play.i--; drawStep(); } };
acts.bead = (b) => { if (!play) return; const i = play.steps.findIndex((s) => s.bead === b); if (i >= 0) { hush(); play.i = i; drawStep(); } };
acts.latin = () => { db.settings.latin = !db.settings.latin; save(); play ? (hush(), drawStep()) : refresh(); };
function finish() {
  const d = todayIso(), key = play.kind, name = CHAPLETS[key].name;
  db.log[d] = { ...db.log[d], [key]: (db.log[d]?.[key] || 0) + 1 }; db.rosary = null; save();
  if (key === "rosary" || key === "mercy") markDone(key);
  const l = day(d); leave();
  document.getElementById("main").innerHTML = `<header class="field band hero">${rose(l.color, l.season)}<div class="say"><h1>Amen</h1><p class="quote">You have finished the ${name}. Stay a moment in the quiet before you go.</p><div class="row"><a class="btn" href="#today">Back to today</a><a class="btn q" href="#journal">Write in my journal</a></div></div></header>`;
}

// ---- Prayers -------------------------------------------------------------

let pq = "";
const litanyRow = (p) => `<li><a href="#prayer-${p.id}"><span><b>${p.t}</b>${p.lt ? `<small lang="la">${p.lt}</small>` : ""}</span>${chev}</a></li>`;
const matchPrayer = (q) => PRAYERS.filter((p) => `${p.t} ${p.lt} ${p.en}`.toLowerCase().includes(q.toLowerCase()));
function prayerList() {
  if (pq) { const r = matchPrayer(pq); return `<h2>${r.length ? `${r.length} ${r.length === 1 ? "prayer" : "prayers"}` : "No prayer matches"}</h2><ul class="list two">${r.map(litanyRow).join("")}</ul>`; }
  const f = db.favs.map((i) => PRAYER[i]).filter(Boolean);
  return (f.length ? `<div class="grp"><h2>My favourites</h2><ul class="list two">${f.map(litanyRow).join("")}</ul></div>` : "") + CATS.map((c) => `<div class="grp"><h2>${c}</h2><ul class="list two">${PRAYERS.filter((p) => p.cat === c).map(litanyRow).join("")}</ul></div>`).join("");
}
export const prayers = async () => page("Prayer book", "", `<section class="band"><div class="find"><input id="pq" type="search" data-act="pq" value="${esc(pq)}" placeholder="Search prayers in English or Latin" aria-label="Search prayers"></div><div id="plist">${prayerList()}</div></section>`);
acts.pq = (el) => { pq = el.value.trim(); document.getElementById("plist").innerHTML = prayerList(); };
export async function prayerView(args) {
  const p = PRAYER[args.join("-")];
  if (!p) return prayers();
  const la = db.settings.latin && p.la, fav = db.favs.includes(p.id);
  if (["morning-offering", "angelus", "regina-caeli"].includes(p.id)) markDone(p.id === "morning-offering" ? "morning" : "angelus");
  spoken = { pr: { t: plainPrayer(p.en).replace(/^[VR]\. /gm, "") } };
  const more = PRAYERS.filter((x) => x.cat === p.cat && x !== p).slice(0, 6);
  return page(p.t, p.lt && !la ? `<span lang="la">${p.lt}</span>` : "", `<section class="band"><div class="row" style="margin-bottom:24px">${p.la ? `<button class="btn q sm" data-act="latin" aria-pressed="${!!la}">Latin</button>` : ""}<button class="btn q sm" data-act="fav" data-id="${p.id}" aria-pressed="${fav}">${fav ? "Favourite" : "Add to favourites"}</button>${sayBtn("pr")}<button class="btn q sm" data-act="copyp" data-id="${p.id}">Copy</button>${sizeBtns()}</div>
<div class="duo${la ? " two" : ""}">${prayer(p.en)}${la ? prayer(p.la, "la") : ""}</div></section>${more.length ? `<section class="band tint"><h2>${p.cat}</h2><ul class="list two">${more.map(litanyRow).join("")}</ul></section>` : ""}`, back("prayers", "Prayer book"));
}
acts.fav = (el) => { const id = el.dataset.id; db.favs = db.favs.includes(id) ? db.favs.filter((x) => x !== id) : [...db.favs, id]; save(); refresh(); };
acts.copyp = (el) => { const p = PRAYER[el.dataset.id]; copy(`${p.t}\n\n${plainPrayer(p.en)}${db.settings.latin && p.la ? `\n\n${p.lt}\n\n${plainPrayer(p.la)}` : ""}`); };

// ---- More ----------------------------------------------------------------

export async function more() {
  const G = [["Scripture and calendar", [["bible", "The Bible", "All 73 books, searchable, in two translations"], ["calendar", "Liturgical calendar", "Seasons, colours, feasts and holy days for any year"], ["saints", "Saints", "Short lives of the saints through the year"]]],
    ["Devotions", [["stations", "Stations of the Cross", "The way from Pilate’s court to the tomb"], ["rosary-mercy", "Divine Mercy Chaplet", "For three o’clock, or any hour"], ["novenas", "Novenas", "Nine days of prayer, with your place kept"], ["examen", "Evening examen", "Look back over the day with God"]]],
    ["Sacraments", [["confession", "Confession", "Examination of conscience and what to say"], ["mass", "Guide to the Mass", "What happens, why, and the Latin responses"]]],
    ["Learn and keep", [["faith", "Basics of the faith", "Commandments, sacraments, works of mercy and more"], ["journal", "Prayer journal", "Intentions, thanks and answered prayers, kept private"], ["options", "Settings", "Region, text size, offline use, backup"], ...(supportReady() ? [["support", "Support Lumen", `Optional, ${SUPPORT.price} a month`]] : [])]]];
  return page("More", "", `<section class="band"><div class="cols">${G.map(([t, l]) => `<div><h2>${t}</h2><ul class="list">${l.map(([h, a, b]) => `<li><a href="#${h}"><span><b>${a}</b><small>${b}</small></span>${chev}</a></li>`).join("")}</ul></div>`).join("")}</div><p class="sub" style="margin:28px 0 0">To find a church and Mass times near you, see <a href="https://masstimes.org">masstimes.org</a>.</p></section>`);
}

export async function support() {
  if (!supportReady()) return more();
  return page("Support Lumen", "Everything in the app is free, and stays free, whether you give or not.", `<section class="band"><p class="quote" style="max-width:34em">If Lumen helps you pray and you would like to help its maker keep it going, you can give ${SUPPORT.price} a month.</p>
<div class="row"><a class="btn" href="${SUPPORT.link}" target="_blank" rel="noopener">Give ${SUPPORT.price} a month</a><a class="btn q" href="${SUPPORT.manage}" target="_blank" rel="noopener">Manage or cancel</a></div>
<p class="sub" style="max-width:42em;margin-top:22px">It renews each month until you cancel, which you can do at any time. Payment is handled by Stripe on its own page, and Lumen never sees your card. Your support goes to the app’s maker. It is not a gift to the Church or to a charity, and is not tax-deductible.</p></section>`, back("more", "More"));
}

export async function calendar(args) {
  const t = todayIso(), okm = /^\d{4}$/.test(args[0]) && +args[0] > 1970 && +args[0] < 2200 && +args[1] >= 1 && +args[1] <= 12, y = okm ? +args[0] : +t.slice(0, 4), m = okm ? +args[1] : +t.slice(5, 7);
  const first = utc(y, m, 1), pad = new Date(first).getUTCDay(), n = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const mm = (Y, M) => (M < 1 ? `${Y - 1}-12` : M > 12 ? `${Y + 1}-1` : `${Y}-${M}`);
  const ds = [...Array(n)].map((_, i) => day(iso(first + i * 864e5)));
  const big = ds.filter((l) => "SLF".includes(l.rank) || l.obligation || (l.fast && l.fast.startsWith("Day")));
  const E = easter(y), key = [["Ash Wednesday", E - 46 * 864e5], ["Easter Sunday", E], ["Ascension", E + (opts().ascension === "sunday" ? 42 : 39) * 864e5], ["Pentecost", E + 49 * 864e5], ["Christ the King", null], ["First Sunday of Advent", null]];
  const adv = (() => { let x = utc(y, 12, 24); while (new Date(x).getUTCDay()) x -= 864e5; return x - 21 * 864e5; })();
  key[4][1] = adv - 7 * 864e5; key[5][1] = adv;
  return page(`${MONTHS[m - 1]} ${y}`, "", `<section class="band"><div class="cal">${WD.map((w) => `<b>${w.slice(0, 3)}</b>`).join("")}${"<i></i>".repeat(pad)}${ds.map((l, i) => { const s = l.rank !== "W" ? l : l.others[0]; return `<a class="k-${l.color}${l.rank === "W" ? " w" : " s"}" href="#readings-${l.date}" ${l.date === t ? 'aria-current="date"' : ""} aria-label="${i + 1} ${MONTHS[m - 1]}: ${esc(l.name)}"><strong>${i + 1}</strong><span>${s ? esc(s.name) : ""}</span></a>`; }).join("")}</div>
<p class="sub" style="margin-top:14px">${["g", "v", "p", "r", "w"].map((c) => `<span style="white-space:nowrap;margin-right:16px"><i class="dot c-${c}"></i>${COLORS[c]}</span>`).join("")}</p></section>
<section class="band tint"><div class="cols"><div><h2>Feasts and holy days this month</h2><ul class="list">${big.map((l) => `<li><a href="#readings-${l.date}"><span><b>${esc(l.name)}</b><small>${longDate(l.date, false)}${l.obligation ? ", holy day of obligation" : l.fast ? `, ${l.fast.toLowerCase()}` : ""}</small></span>${chev}</a></li>`).join("") || `<li class="item">None this month</li>`}</ul></div>
<div><h2>Key dates of ${y}</h2><ul class="list">${key.map(([k, x]) => `<li><a href="#readings-${iso(x)}"><span><b>${k}</b><small>${longDate(iso(x), false)}</small></span>${chev}</a></li>`).join("")}</ul></div></div></section>`,
  `<div class="datebar"><a class="btn q sm" href="#calendar-${mm(y, m - 1)}" aria-label="Previous month">‹</a><a class="btn q sm" href="#calendar-${mm(y, m + 1)}" aria-label="Next month">›</a><a class="btn q sm" href="#calendar">This month</a><a class="btn q sm" href="#calendar-${y - 1}-${m}">${y - 1}</a><a class="btn q sm" href="#calendar-${y + 1}-${m}">${y + 1}</a></div>`);
}

let sq = "";
const saintList = (m) => {
  const L = SAINTS.filter((s) => !s.region || s.region === db.settings.region).filter((s) => (sq ? `${s.name} ${s.bio}`.toLowerCase().includes(sq.toLowerCase()) : +s.date.slice(0, 2) === m));
  return L.map((s) => `<div class="saint"><h3>${esc(s.name)}</h3><span class="sub"><i class="dot c-${s.color}"></i>${+s.date.slice(3)} ${MONTHS[+s.date.slice(0, 2) - 1]}, ${RANKS[s.rank].toLowerCase()}</span><p>${esc(s.bio)}</p></div>`).join("") || `<p>No saint matches “${esc(sq)}”.</p>`;
};
let sm = 0;
export async function saints(args) {
  sm = +args[0] >= 1 && +args[0] <= 12 ? +args[0] : +todayIso().slice(5, 7);
  return page("Saints", "", `<section class="band"><div class="find"><input id="sq" type="search" data-act="sq" value="${esc(sq)}" placeholder="Search by name, place or patronage" aria-label="Search saints"></div><div class="row" style="margin-bottom:22px;gap:6px">${MONTHS.map((x, i) => `<a class="btn q sm" href="#saints-${i + 1}" ${i + 1 === sm ? 'style="background:var(--field);color:var(--on)" aria-current="page"' : ""}>${x.slice(0, 3)}</a>`).join("")}</div><div class="two" id="slist">${saintList(sm)}</div></section>`, back("more", "More"));
}
acts.sq = (el) => { sq = el.value.trim(); document.getElementById("slist").innerHTML = saintList(sm); };

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV"];
export async function stations(args) {
  const n = +args[0];
  if (!(n >= 1 && n <= 14)) return page("Stations of the Cross", "Walk with Jesus from the court of Pilate to the tomb. The Way of the Cross is prayed above all on the Fridays of Lent. Move from station to station if you can, or pray where you are.", `<section class="band"><a class="btn" href="#stations-1">Begin</a><ul class="list two" style="margin-top:22px">${STATIONS.map((s, i) => `<li><a href="#stations-${i + 1}"><span style="font:500 28px/1 var(--title);width:58px;color:var(--acc);flex:none">${ROMAN[i]}</span><b>${s.name}</b></a></li>`).join("")}</ul></section>`, back("more", "More"));
  const s = STATIONS[n - 1], runs = pick(await book(s.ref.slice(0, 3)), s.ref);
  return `<header class="field band"><p style="margin:0 0 10px"><a href="#stations">All stations</a></p><div class="row" style="flex-wrap:nowrap;gap:clamp(18px,4vw,50px);align-items:center"><span class="big" aria-hidden="true">${ROMAN[n - 1]}</span><h1>${s.name}</h1></div></header>
<section class="band"><div class="cols"><div>${prayer("V. We adore thee, O Christ, and we bless thee,\nR. because by thy holy Cross thou hast redeemed the world.")}<p class="quote" style="margin-top:20px">${s.med}</p>${prayer(s.pray)}<p class="sub" style="margin-top:14px">Our Father. Hail Mary. Glory Be.</p></div><div><h3>${prettyRef(s.ref)}</h3><div class="scr" style="margin-top:12px">${scripture(runs)}</div></div></div>
<div class="row" style="justify-content:space-between;margin-top:26px">${n > 1 ? `<a class="btn q" href="#stations-${n - 1}">Previous</a>` : "<span></span>"}${n < 14 ? `<a class="btn" href="#stations-${n + 1}">Next station</a>` : `<a class="btn" href="#today">Finish</a>`}</div></section>`;
}

export async function novenas() {
  const d = todayIso(), y = +d.slice(0, 4);
  const next = NOVENAS.map((n) => { const s = novenaStart(n, y); return { n, s: addDays(s, 8) >= d ? s : novenaStart(n, y + 1) }; }).sort((a, b) => (a.s < b.s ? -1 : 1));
  return page("Novenas", "Nine days of prayer for one intention, after the example of the apostles and Mary between the Ascension and Pentecost. You may start on any day.", `<section class="band"><ul class="list two">${next.map(({ n, s }) => { const a = db.novenas[n.id], k = a ? Math.round((parseIso(d) - parseIso(a.start)) / 864e5) + 1 : 0; return `<li><a href="#novena-${n.id}"><span><b>${n.name}</b><small>${k >= 1 && k <= 9 ? `You are on day ${k}` : `Traditionally from ${longDate(s)}`}</small></span>${chev}</a></li>`; }).join("")}</ul></section>`, back("more", "More"));
}
let nd = 0;
export async function novena(args) {
  const n = NOVENAS.find((x) => x.id === args.join("-"));
  if (!n) return novenas();
  const d = todayIso(), a = db.novenas[n.id], k = a ? Math.round((parseIso(d) - parseIso(a.start)) / 864e5) + 1 : 0, live = k >= 1 && k <= 9, show = nd || (live ? k : 1), D = n.days[show - 1], done = a?.done || [];
  return `<header class="field band">${back("novenas", "All novenas")}<h1>${n.name}</h1><p class="sub" style="margin:10px 0 0;max-width:44em">${n.about}</p><div class="days">${n.days.map((_, i) => `<button class="${done.includes(i + 1) ? "done" : ""}" data-act="nday" data-n="${i + 1}" ${i + 1 === show ? 'aria-current="true"' : ""} aria-label="Day ${i + 1}${done.includes(i + 1) ? ", prayed" : ""}">${i + 1}</button>`).join("")}</div>${a ? `<p class="sub" style="margin:0">Started ${longDate(a.start)}. ${done.length} of 9 days prayed. ${live ? "" : k > 9 ? "The nine days are over." : ""}</p>` : `<button class="btn" data-act="nstart" data-id="${n.id}">Start today</button>`}</header>
<section class="band"><h2>Day ${show}: ${D.t}</h2>${D.x ? `<p class="quote" style="margin-top:12px;max-width:34em">${D.x}</p>` : ""}<div style="margin-top:18px">${prayer(n.prayer)}</div><div class="row" style="margin-top:20px">${a ? `<button class="btn" data-act="ndone" data-id="${n.id}" data-n="${show}">${done.includes(show) ? "Mark as not prayed" : `I prayed day ${show}`}</button><button class="btn q" data-act="nstop" data-id="${n.id}">${k > 9 ? "Clear this novena" : "Stop this novena"}</button>` : ""}${n.id === "divine-mercy" ? `<a class="btn q" href="#rosary-mercy">Pray the Chaplet</a>` : ""}</div></section>`;
}
acts.nday = (el) => { nd = +el.dataset.n; refresh(); };
acts.nstart = (el) => { db.novenas[el.dataset.id] = { start: todayIso(), done: [] }; nd = 0; save(); refresh(); toast("Started. Your place will show on Today."); };
acts.ndone = (el) => { const a = db.novenas[el.dataset.id], n = +el.dataset.n; a.done = a.done.includes(n) ? a.done.filter((x) => x !== n) : [...a.done, n]; save(); refresh(); };
acts.nstop = (el) => { const id = el.dataset.id, old = db.novenas[id]; delete db.novenas[id]; save(); refresh(); undo("Novena cleared", () => { db.novenas[id] = old; }); };
export const resetNovenaDay = () => { nd = 0; };

const ticks = new Set(); // never saved anywhere
export async function confession() {
  return page("Confession", "Come back, however long it has been. What you say is held under the seal of confession for ever.", `<section class="band"><div class="cols"><div><h2 style="margin-bottom:6px">Examination of conscience</h2><p class="sub">Tick what you want to remember. Your marks are never saved, and they vanish when you close or reload the app.</p>${EXAMINATION.map(([c, q], i) => `<details ${i === 0 ? "open" : ""}><summary>${i + 1}. ${c}</summary>${q.map((x, j) => `<div class="check" style="border:0;padding:7px 0"><input type="checkbox" id="e${i}-${j}" data-act="tick" data-k="${i}-${j}" ${ticks.has(`${i}-${j}`) ? "checked" : ""}><label for="e${i}-${j}" style="font-weight:400">${x}</label></div>`).join("")}</details>`).join("")}<button class="link" data-act="untick">Clear all marks</button></div>
<div><h2 style="margin-bottom:16px">What to do and say</h2><ol class="steps">${CONFESSION.map(([a, b]) => `<li><b>${a}.</b> ${b}</li>`).join("")}</ol><div class="card"><h3 style="margin-bottom:10px">Act of Contrition</h3>${prayer(PRAYER["act-of-contrition"].en)}</div></div></div></section>`, back("more", "More"));
}
acts.tick = (el) => { el.checked ? ticks.add(el.dataset.k) : ticks.delete(el.dataset.k); };
acts.untick = () => { ticks.clear(); refresh(); };
export const clearTicks = () => ticks.clear();

export async function examen(args) {
  const i = +args[0];
  if (!(i >= 1 && i <= 5)) return page("Evening examen", "A prayer of Saint Ignatius for the end of the day. Take two or three minutes over each step.", `<section class="band"><ol class="steps">${EXAMEN.map(([a, b]) => `<li><b>${a}.</b> ${b}</li>`).join("")}</ol><a class="btn" href="#examen-1">Begin</a></section>`, back("more", "More"));
  const [t, x] = EXAMEN[i - 1];
  if (i === 5) markDone("examen");
  return `<section class="field band" style="min-height:calc(100vh - 84px);display:grid;align-content:center"><p class="sub">Step ${i} of 5</p><h1>${t}</h1><p class="quote" style="max-width:30em;margin:20px 0 30px">${x}</p><div class="row">${i > 1 ? `<a class="btn q" href="#examen-${i - 1}">Back</a>` : ""}${i < 5 ? `<a class="btn" href="#examen-${i + 1}">Next</a>` : `<a class="btn" href="#prayer-visit-we-beseech">Pray the night blessing</a><a class="btn q" href="#today">Amen</a>`}</div></section>`;
}

export async function mass() {
  return page("Guide to the Mass", "The parts of the Mass, what each one means, and the people’s responses in Latin with their sense in English.", `<section class="band">${MASS.map((m) => `<div class="grp" style="border-top:1px solid var(--line);padding-top:24px"><div class="cols"><div><h2>${m.t}</h2><p class="sub">${m.posture}</p><p class="quote" style="font-size:20px">${m.x}</p>${m.p.length || m.readings ? `<div class="row">${m.readings ? `<a class="btn sm" href="#readings">Today’s readings</a>` : ""}${m.p.map((id) => `<a class="btn q sm" href="#prayer-${id}">${PRAYER[id].t}</a>`).join("")}</div>` : ""}</div><div>${m.say.map(([v, r, e]) => `<div style="margin-bottom:16px">${prayer(`V. ${v}\nR. ${r}`, "la")}<p class="sub" style="margin:0">${e}</p></div>`).join("")}</div></div></div>`).join("")}<p class="sub" style="margin-top:20px">Kneeling and standing vary a little from country to country. The full English text of the Roman Missal is under copyright, so use the missal or card in your church for the exact words.</p></section>`, back("more", "More"));
}
export const faith = async () => page("Basics of the faith", "", `<section class="band">${FAITH.map((f, i) => `<details ${i === 0 ? "open" : ""}><summary><span style="font:500 24px/1.1 var(--title)">${f.t}</span></summary><p class="sub">${f.src}</p><ol class="steps">${f.list.map((x) => `<li style="padding-bottom:11px">${x}</li>`).join("")}</ol></details>`).join("")}</section>`, back("more", "More"));

// ---- Journal -------------------------------------------------------------

let undoFn = null;
function undo(msg, f) { undoFn = () => { f(); save(); refresh(); }; const t = document.getElementById("undo"); if (t) { t.innerHTML = `<div class="bar"><span>${msg}</span><button data-act="undo">Undo</button></div>`; } }
acts.undo = () => { undoFn?.(); undoFn = null; };
const KINDS = { ask: "Asking for", thanks: "Giving thanks for", note: "Thinking about" };
let jk = "ask";
export async function journal() {
  const J = db.journal;
  return page("Prayer journal", persistent ? "Kept only in this browser. No one else can read it, and it is not backed up unless you copy it from Settings." : "This browser is not saving data, so what you write here will be lost when you close the page.", `<section class="band"><form data-act="jadd"><div class="row" style="margin-bottom:12px">${pills("jk", Object.entries(KINDS), jk, 'type="button"')}</div><textarea id="jt" data-act="jdraft" aria-label="What is on your heart" placeholder="What is on your heart?">${esc(db.draft)}</textarea><div style="margin:10px 0 24px"><button class="btn">Save</button></div></form><div id="undo"></div>
${J.length ? J.map((e) => `<article class="entry${e.ans ? " ans" : ""}"><span class="sub">${KINDS[e.k] || "Note"}, ${longDate(okDate(String(e.d)) ? e.d : todayIso())}${e.ans && okDate(String(e.ans)) ? `. <b>Answered ${longDate(e.ans, false)}</b>` : ""}</span><p>${esc(e.t)}</p><div class="row">${e.k === "ask" ? `<button class="link" data-act="jans" data-id="${esc(e.id)}">${e.ans ? "Not answered yet" : "Mark as answered"}</button>` : ""}<button class="link" data-act="jdel" data-id="${esc(e.id)}">Delete</button></div></article>`).join("") : `<p class="quote">Nothing written yet. Start with one person you want to pray for today.</p>`}</section>`, back("more", "More"));
}
acts.jk = (el) => { jk = el.dataset.v; refresh(); };
acts.jdraft = (el) => { db.draft = el.value; save(); };
acts.jadd = () => { const t = document.getElementById("jt").value.trim(); if (!t) return; db.journal.unshift({ id: Date.now().toString(36), d: todayIso(), k: jk, t }); db.draft = ""; save(); refresh(); toast(persistent ? "Saved" : "This browser is not saving data"); };
acts.jans = (el) => { const e = db.journal.find((x) => x.id === el.dataset.id); if (e) { e.ans = e.ans ? null : todayIso(); save(); refresh(); } };
acts.jdel = (el) => { const i = db.journal.findIndex((x) => x.id === el.dataset.id); if (i < 0) return; const [e] = db.journal.splice(i, 1); save(); refresh().then(() => undo("Entry deleted", () => db.journal.splice(i, 0, e))); };

// ---- Settings ------------------------------------------------------------

const sel2 = (id, label, note, list) => `<div class="opt"><label for="o-${id}">${label}<small>${note}</small></label><select id="o-${id}" data-act="opt" data-k="${id}">${list.map(([v, l]) => `<option value="${v}" ${db.settings[id] === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>`;
let armed = false;
export async function options() {
  armed = false;
  const sw = "serviceWorker" in navigator && navigator.serviceWorker.controller;
  return page("Settings", "", `<section class="band"><div class="cols"><div>
<fieldset><legend>Calendar</legend>${sel2("region", "Region", "Adds the saints and holy days of your country.", [["US", "United States"], ["GEN", "General calendar"]])}${sel2("epiphany", "Epiphany", "", [["sunday", "Sunday, 2 to 8 January"], ["fixed", "6 January"]])}${sel2("ascension", "Ascension", "Some US provinces, among them Boston, New York and Philadelphia, keep Thursday.", [["sunday", "Sunday"], ["thursday", "Thursday"]])}${sel2("corpus", "Corpus Christi", "", [["sunday", "Sunday"], ["thursday", "Thursday"]])}</fieldset>
<fieldset><legend>Reading</legend><div class="opt"><span><b style="font-weight:500">Text size</b></span><span class="row">${sizeBtns()}</span></div><div class="opt"><label for="o-latin">Show Latin<small>In the prayer book and Rosary, where a Latin text exists.</small></label><input type="checkbox" id="o-latin" data-act="optlatin" ${db.settings.latin ? "checked" : ""}></div>${sel2("bible", "Bible translation", "For the Bible reader. Mass readings use the World English Bible.", Object.entries(TR))}</fieldset>
<fieldset><legend>My day of prayer</legend>${Object.entries(RULE).map(([k, [l]]) => `<div class="check"><input type="checkbox" id="u-${k}" data-act="ruleset" data-k="${k}" ${db.rule.includes(k) ? "checked" : ""}><label for="u-${k}">${l}</label></div>`).join("")}</fieldset></div>
<div><fieldset><legend>Offline</legend>${window.LUMEN_STANDALONE ? `<p>This copy holds the whole app and both Bibles, and works without a connection.</p>` : sw ? `<p>The app, the calendar and the Gospels already work without a connection.</p><button class="btn q" data-act="offline" id="off">Save the whole Bible (about 10 MB)</button>` : `<p>Offline use needs the installed version of the app, opened from its own address in a browser.</p>`}</fieldset>
<fieldset><legend>Backup</legend><p>Your journal, bookmarks and progress live only in this browser. Copy them somewhere safe, or paste a copy to restore it here.</p><div class="row"><button class="btn q" data-act="backup">Copy my data</button></div><textarea id="imp" aria-label="Paste a backup" placeholder="Paste a backup here" style="margin:12px 0"></textarea><div class="row"><button class="btn q" data-act="restore">Restore this backup</button><button class="btn q" data-act="wipe">Erase everything</button></div></fieldset>
<fieldset><legend>About the texts</legend><p>Scripture is from the World English Bible, Catholic Edition, and the Douay-Rheims (Challoner), both in the public domain. The day’s readings are the citations of the Roman lectionary, shown in the World English Bible. It is not the translation approved for Mass, but it is a faithful way to prepare or to pray at home.</p><p>The prayers are traditional. Meditations, saints’ lives and prayers marked “written for this app” were newly written, and have no imprimatur. For dates that bind you, such as holy days and fasting, your diocese has the last word.</p><p>Fonts: Grenze Gotisch, Alegreya and Alegreya Sans, under the SIL Open Font License.</p></fieldset></div></div></section>`, back("more", "More"));
}
acts.opt = (el) => { db.settings[el.dataset.k] = el.value; save(); refresh(el.id); };
acts.optlatin = (el) => { db.settings.latin = el.checked; save(); };
acts.ruleset = (el) => { const k = el.dataset.k; db.rule = Object.keys(RULE).filter((x) => (x === k ? el.checked : db.rule.includes(x))); save(); };
acts.backup = () => copy(exportData(), "Copied. Paste it into a note to keep it.");
acts.restore = () => { try { importData(document.getElementById("imp").value); applySize(); refresh(); toast("Restored"); } catch { toast("That is not a backup from this app. Nothing was changed."); } };
acts.wipe = (el) => { if (!armed) { armed = true; el.textContent = "Tap again to erase everything"; return; } try { localStorage.removeItem("lumen.v1"); } catch { /* nothing stored */ } location.reload(); };
acts.offline = async (el) => {
  el.disabled = true; let n = 0, bad = 0;
  const all = BOOKS.flatMap((b) => ["web", "drc"].map((t) => `data/bible/${t}/${b.code}.json`));
  for (let i = 0; i < all.length; i += 8) { await Promise.all(all.slice(i, i + 8).map((u) => fetch(u).then((r) => (r.ok ? n++ : bad++), () => bad++))); el.textContent = `Saving ${n} of ${all.length}…`; }
  el.textContent = bad ? `${bad} books were not saved. Try again.` : "Saved for offline use"; el.disabled = !bad;
};
