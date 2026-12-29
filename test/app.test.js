import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { liturgicalDay, readingsFor, addDays, easter, iso } from "../js/calendar.js";
import { BOOKS, BOOK, parseRef, pick } from "../js/bible.js";
import { PRAYERS, PRAYER } from "../js/prayers.js";
import { MYSTERIES, CHAPLETS, STATIONS, NOVENAS, MASS } from "../js/devotions.js";
import { SAINTS } from "../js/saints.js";
import { SUPPORT, supportReady } from "../js/config.js";

const json = (p) => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url)));
const lect = json("data/lectionary.json"), cache = {};
const web = (c) => (cache[c] ??= json(`data/bible/web/${c}.json`));
const name = (d, o) => liturgicalDay(d, o).name;
const gospel = (d, o) => readingsFor(liturgicalDay(d, o), lect)[0].r["6"][0];

test("Easter", () => {
  for (const d of ["2024-03-31", "2025-04-20", "2026-04-05", "2027-03-28", "2038-04-25", "2008-03-23"]) assert.equal(iso(easter(+d.slice(0, 4))), d);
});

test("movable feasts and transfers", () => {
  const cases = {
    "2026-02-18": "Ash Wednesday", "2026-05-17": "The Ascension of the Lord", "2026-06-07": "The Most Holy Body and Blood of Christ", "2026-11-22": "Our Lord Jesus Christ, King of the Universe",
    "2026-11-29": "First Sunday of Advent", "2027-01-03": "The Epiphany of the Lord", "2024-01-08": "The Baptism of the Lord", "2024-04-08": "The Annunciation of the Lord",
    "2024-12-09": "The Immaculate Conception of the Blessed Virgin Mary", "2023-03-20": "Saint Joseph, Spouse of the Blessed Virgin Mary", "2008-03-15": "Saint Joseph, Spouse of the Blessed Virgin Mary",
    "2022-06-23": "The Nativity of Saint John the Baptist", "2022-06-24": "The Most Sacred Heart of Jesus", "2022-12-30": "The Holy Family of Jesus, Mary and Joseph",
    "2026-05-25": "The Blessed Virgin Mary, Mother of the Church", "2025-11-02": "The Commemoration of All the Faithful Departed", "2026-12-12": "Our Lady of Guadalupe",
  };
  for (const [d, n] of Object.entries(cases)) assert.equal(name(d), n, d);
  assert.equal(name("2026-05-14", { ascension: "thursday" }), "The Ascension of the Lord");
  assert.equal(name("2026-06-04", { corpus: "thursday" }), "The Most Holy Body and Blood of Christ");
  assert.equal(name("2027-01-06", { epiphany: "fixed" }), "The Epiphany of the Lord");
  assert.equal(liturgicalDay("2026-12-12", { region: "GEN" }).rank, "W");
});

test("colours, cycles, fasting and holy days", () => {
  const c = (d) => liturgicalDay(d).color;
  assert.deepEqual(["2026-12-13", "2026-03-15", "2026-04-03", "2026-05-24", "2026-07-08", "2026-12-26"].map(c), ["p", "p", "r", "r", "g", "r"]);
  assert.equal(liturgicalDay("2026-11-28").sundayCycle, "A");
  assert.equal(liturgicalDay("2026-11-29").sundayCycle, "B");
  assert.match(liturgicalDay("2026-04-03").fast, /fasting/);
  assert.match(liturgicalDay("2026-02-27").fast, /meat/);
  assert.equal(liturgicalDay("2027-03-19").fast, undefined); // Saint Joseph on a Friday of Lent
  assert.equal(liturgicalDay("2026-08-15").obligation, false); // a Saturday in the US
  assert.equal(liturgicalDay("2026-08-15", { region: "GEN" }).obligation, true);
  assert.equal(liturgicalDay("2026-12-08").obligation, true);
});

test("Gospels on known days", () => {
  const cases = { "2026-12-29": "LUK 2:22-35", "2026-12-25": "JHN 1:1-18", "2026-04-02": "JHN 13:1-15", "2026-04-05": "JHN 20:1-9", "2024-04-07": "JHN 20:19-31", "2026-11-01": "MAT 5:1-12a",
    "2026-02-18": "MAT 6:1-6, 16-18", "2025-07-29": "JHN 11:19-27", "2026-07-22": "JHN 20:1-2, 11-18", "2026-11-28": "LUK 21:34-36", "2026-09-08": "MAT 1:1-16, 18-23" };
  for (const [d, r] of Object.entries(cases)) assert.equal(gospel(d), r, d);
});

test("every day for thirty years has a Gospel, under every setting", () => {
  for (const o of [{}, { region: "GEN", ascension: "thursday", epiphany: "fixed", corpus: "thursday" }]) {
    for (let d = "2020-01-01"; d < "2050-01-01"; d = addDays(d, 1)) {
      const l = liturgicalDay(d, o);
      assert.ok(readingsFor(l, lect)[0]?.r["6"]?.length, `${d} ${l.key} ${l.name}`);
      assert.ok(!l.readingsNote, `${d} ${l.name} has no proper readings`);
      assert.doesNotMatch(l.name, /undefined/);
    }
  }
});

test("every citation resolves to verses in the World English Bible", () => {
  const all = [...Object.values(lect.days), ...Object.values(lect.propers).flatMap(Object.values)].flatMap(Object.values).flat();
  assert.ok(all.length > 3000);
  for (const r of all) {
    const got = pick(web(r.slice(0, 3)), r).flat().map(([c, v]) => `${c}:${v}`);
    for (const [c1, v1, c2, v2] of parseRef(r).parts) assert.ok(got.includes(`${c1}:${v1}`) && got.includes(`${c2}:${v2}`), r);
  }
});

test("both Bibles are complete", () => {
  assert.equal(BOOKS.length, 73);
  for (const [code, , w, d] of json("data/bible/index.json")) {
    for (const [tr, n] of [["web", w], ["drc", d]]) {
      const b = json(`data/bible/${tr}/${code}.json`);
      assert.equal(b.c.length, n);
      b.c.forEach((ch, i) => assert.ok(ch.length > 0, `${tr} ${code} ${i + 1}`));
    }
    assert.ok(BOOK[code]);
  }
});

test("devotions are well formed", () => {
  assert.equal(new Set(PRAYERS.map((p) => p.id)).size, PRAYERS.length);
  for (const m of [...Object.values(MYSTERIES).flatMap((s) => s.list), ...STATIONS]) assert.ok(pick(web(m.ref.slice(0, 3)), m.ref).length, m.name);
  assert.equal(STATIONS.length, 14);
  for (const n of NOVENAS) assert.equal(n.days.length, 9, n.id);
  for (const m of MASS) for (const id of m.p) assert.ok(PRAYER[id], id);
  for (const k of Object.keys(MYSTERIES)) assert.equal(CHAPLETS.rosary.steps(k).filter((s) => s.id === "hail-mary").length, 53);
  assert.equal(CHAPLETS.sorrows.steps().filter((s) => s.id === "hail-mary").length, 52);
  for (const c of Object.values(CHAPLETS)) for (const s of c.steps("joyful")) assert.ok(s.mystery || PRAYER[s.id] || s.en, s.title);
  for (const s of SAINTS) { assert.match(s.date, /^\d\d-\d\d$/); assert.ok("SLFMO".includes(s.rank) && "wrv".includes(s.color) && s.bio, s.name); }
});

test("support is offered only with real payment and cancel links", () => {
  const link = "https://buy.stripe.com/x", manage = "https://billing.stripe.com/p/login/x";
  assert.equal(supportReady({ link, manage }), true);
  for (const s of [{ link: "", manage: "" }, { link, manage: "" }, { link: "javascript:alert(1)", manage }]) assert.equal(supportReady(s), false);
  assert.equal(supportReady(), !!(SUPPORT.link && SUPPORT.manage));
});

test("Open-Lumen.html is up to date (npm run build)", async () => {
  const { sourceHash } = await import("../tools/source_hash.mjs");
  const head = readFileSync(new URL("../Open-Lumen.html", import.meta.url), "utf8").slice(0, 4000);
  assert.ok(head.includes(`content="${sourceHash()}"`));
});
