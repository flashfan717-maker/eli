// The General Roman Calendar (1969 norms, as amended), computed locally.
import { fixedFor } from "./saints.js";

const DAY = 864e5;
export const utc = (y, m, d) => Date.UTC(y, m - 1, d);
export const iso = (t) => new Date(t).toISOString().slice(0, 10);
export const parseIso = (s) => { const [y, m, d] = s.split("-").map(Number); return utc(y, m, d); };
export const todayIso = (now = new Date()) =>
  `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
export const addDays = (s, n) => iso(parseIso(s) + n * DAY);
const dow = (t) => new Date(t).getUTCDay();
const sundayOnOrBefore = (t) => t - dow(t) * DAY;

export function easter(y) { // Meeus/Jones/Butcher
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = b >> 2, e = b % 4;
  const g = Math.floor((8 * b + 13) / 25), h = (19 * a + b - d - g + 15) % 30;
  const i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
  return utc(y, Math.floor(n / 31), (n % 31) + 1);
}

const ORD = ["", "First", "Second", "Third", "Fourth", "Fifth", "Sixth", "Seventh", "Eighth", "Ninth", "Tenth", "Eleventh", "Twelfth",
  "Thirteenth", "Fourteenth", "Fifteenth", "Sixteenth", "Seventeenth", "Eighteenth", "Nineteenth", "Twentieth"];
const ordinal = (n) => n <= 20 ? ORD[n] : n === 30 ? "Thirtieth" : (n < 30 ? "Twenty-" : "Thirty-") + ORD[n % 10].toLowerCase();
export const WD = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const wk = (p, w, d) => `${p}${String(w).padStart(2, "0")}-${d}${WD[d].slice(0, 3)}`;

export const RANKS = { S: "Solemnity", L: "Feast of the Lord", F: "Feast", M: "Memorial", O: "Optional memorial", D: "Sunday", W: "Weekday" };
export const DEFAULTS = { region: "US", ascension: "sunday", epiphany: "sunday", corpus: "sunday" };

// Key dates of a civil year.
function anchors(y, o) {
  const E = easter(y), xmas = utc(y, 12, 25);
  const advent = sundayOnOrBefore(xmas - DAY) - 21 * DAY;
  const jan6 = utc(y, 1, 6);
  const epiphany = o.epiphany === "sunday" ? sundayOnOrBefore(utc(y, 1, 8)) : jan6;
  const late = o.epiphany === "sunday" && epiphany > jan6;
  const baptism = late ? epiphany + DAY : epiphany + (7 - dow(epiphany)) * DAY;
  return { E, ash: E - 46 * DAY, pentecost: E + 49 * DAY, advent, king: advent - 7 * DAY, xmas, epiphany, baptism,
    ascension: E + (o.ascension === "sunday" ? 42 : 39) * DAY,
    trinity: E + 56 * DAY, corpus: E + (o.corpus === "sunday" ? 63 : 60) * DAY, heart: E + 68 * DAY };
}

// The day of the season, before saints are considered. p = precedence, lower wins.
function temporal(t, o) {
  const y = new Date(t).getUTCFullYear(), a = anchors(y, o), d = dow(t);
  const off = Math.round((t - a.E) / DAY), md = iso(t).slice(5);
  const D = (season, name, key, p, color, rank, x = {}) => ({ season, name, key, p, color, rank, ...x });

  if (t < a.baptism || t >= a.xmas) { // Christmas time
    if (t >= a.xmas) {
      if (md === "12-25") return D("christmas", "The Nativity of the Lord", "Nativity of the Lord", 2, "w", "S");
      const holyFamily = dow(a.xmas) === 0 ? utc(y, 12, 30) : a.xmas + (7 - dow(a.xmas)) * DAY;
      if (t === holyFamily) return D("christmas", "The Holy Family of Jesus, Mary and Joseph", "CW01-HolyFamily", 5, "w", "L");
      const n = Math.round((t - a.xmas) / DAY) + 1;
      return D("christmas", `${ordinal(n)} Day within the Octave of Christmas`, `CW01-Dec${md.slice(3)}`, 9, "w", "W");
    }
    if (t === a.epiphany) return D("christmas", "The Epiphany of the Lord", "CW03-Epiphany", 2, "w", "S");
    if (d === 0 && t < a.epiphany) return D("christmas", "Second Sunday after the Nativity", "CW02-0Sun", 6, "w", "D");
    if (t < a.epiphany) return D("christmas", `${WD[d]} before Epiphany`, `CW02-Jan${+md.slice(3)}`, 13, "w", "W");
    return D("christmas", `${WD[d]} after Epiphany`, `CW03-Day${o.epiphany === "sunday" ? d : Math.min(6, Math.round((t - a.epiphany) / DAY))}`, 13, "w", "W");
  }
  if (t === a.baptism) return D("christmas", "The Baptism of the Lord", "CW04-Baptism", 5, "w", "L");
  if (t >= a.advent) {
    const w = Math.floor((t - a.advent) / DAY / 7) + 1;
    if (d === 0) return D("advent", `${ordinal(w)} Sunday of Advent`, wk("AW", w, 0), 2, w === 3 ? "p" : "v", "D");
    const name = `${WD[d]} of the ${ordinal(w)} Week of Advent`;
    if (md >= "12-17") return D("advent", name, `AW05-Dec${md.slice(3)}`, 9, "v", "W");
    return D("advent", name, wk("AW", w, d), 13, "v", "W");
  }
  if (off >= -46 && off < 0) {
    if (off === -46) return D("lent", "Ash Wednesday", "LW00-3Wed", 2, "v", "W");
    if (off < -42) return D("lent", `${WD[d]} after Ash Wednesday`, wk("LW", 0, d), 9, "v", "W");
    const w = Math.floor((off + 42) / 7) + 1;
    if (off === -7) return D("lent", "Palm Sunday of the Passion of the Lord", "LW06-0Sun", 2, "r", "D");
    if (off === -3) return D("triduum", "Holy Thursday, Mass of the Lord’s Supper", "LW06-4Thu", 1, "w", "T");
    if (off === -2) return D("triduum", "Good Friday of the Passion of the Lord", "LW06-5Fri", 1, "r", "T");
    if (off === -1) return D("triduum", "Holy Saturday", "LW06-6Sat", 1, "v", "T");
    if (off > -7) return D("lent", `${WD[d]} of Holy Week`, wk("LW", 6, d), 2, "v", "W");
    if (d === 0) return D("lent", `${ordinal(w)} Sunday of Lent`, wk("LW", w, 0), 2, w === 4 ? "p" : "v", "D");
    return D("lent", `${WD[d]} of the ${ordinal(w)} Week of Lent`, wk("LW", w, d), 9, "v", "W");
  }
  if (off >= 0 && off <= 49) {
    const w = Math.floor(off / 7) + 1;
    if (off === 0) return D("easter", "Easter Sunday of the Resurrection of the Lord", "EW01-0Sun", 1, "w", "S");
    if (off < 7) return D("easter", `${WD[d]} within the Octave of Easter`, wk("EW", 1, d), 2, "w", "S");
    if (off === 49) return D("easter", "Pentecost Sunday", "EW08-Pentecost", 2, "r", "S");
    if (t === a.ascension) return D("easter", "The Ascension of the Lord", "EW07-Ascension", 2, "w", "S");
    if (d === 0) return D("easter", w === 2 ? "Second Sunday of Easter (Divine Mercy)" : `${ordinal(w)} Sunday of Easter`, wk("EW", w, 0), 2, "w", "D");
    return D("easter", `${WD[d]} of the ${ordinal(w)} Week of Easter`, wk("EW", w, d), 13, "w", "W");
  }
  // Ordinary Time
  const sun = sundayOnOrBefore(t);
  const w = off < 0 ? Math.round((sun - sundayOnOrBefore(a.baptism)) / DAY / 7) + 1 : 34 - Math.round((a.king - sun) / DAY / 7);
  if (t === a.trinity) return D("ordinary", "The Most Holy Trinity", "OW00-Trinity", 3, "w", "S");
  if (t === a.corpus) return D("ordinary", "The Most Holy Body and Blood of Christ", "OW00-CorpusChristi", 3, "w", "S");
  if (t === a.heart) return D("ordinary", "The Most Sacred Heart of Jesus", "OW00-SacredHeart", 3, "w", "S");
  if (t === a.king) return D("ordinary", "Our Lord Jesus Christ, King of the Universe", "OW34-0Sun", 3, "w", "S");
  if (d === 0) return D("ordinary", `${ordinal(w)} Sunday in Ordinary Time`, wk("OW", w, 0), 6, "g", "D", { week: w });
  return D("ordinary", `${WD[d]} of the ${ordinal(w)} Week in Ordinary Time`, wk("OW", w, d), 13, "g", "W", { week: w });
}

const P = { S: 3, L: 5, F: 7, M: 10, O: 12 };

// Solemnities that yield to a higher day are kept on another date.
function transferred(y, o) {
  const a = anchors(y, o), out = {};
  const move = (from, to) => { if (to !== from) { out[iso(from)] = { away: from }; out[iso(to)] = { from }; } };
  const palm = a.E - 7 * DAY;
  const joseph = utc(y, 3, 19);
  if (joseph >= palm && joseph < a.E + 7 * DAY) move(joseph, palm - DAY);
  else if (dow(joseph) === 0 && joseph > a.ash) move(joseph, joseph + DAY);
  const ann = utc(y, 3, 25);
  if (ann >= palm && ann <= a.E + 7 * DAY) move(ann, a.E + 8 * DAY);
  else if (dow(ann) === 0 && ann > a.ash) move(ann, ann + DAY);
  const jb = utc(y, 6, 24);
  if (jb === a.heart) move(jb, jb - DAY);
  else if (jb === a.corpus || jb === a.trinity) move(jb, jb + DAY);
  const imm = utc(y, 12, 8);
  if (dow(imm) === 0) move(imm, imm + DAY);
  return out;
}

const cache = new Map();
export function liturgicalDay(isoDate, opts = {}) {
  const o = { ...DEFAULTS, ...opts };
  const ck = isoDate + JSON.stringify(o);
  if (cache.has(ck)) return cache.get(ck);
  const t = parseIso(isoDate), y = new Date(t).getUTCFullYear(), d = dow(t), a = anchors(y, o);
  const day = temporal(t, o);
  const tr = transferred(y, o)[isoDate];

  let fixed = fixedFor(isoDate.slice(5), o.region).map((s) => ({ ...s, p: P[s.rank], proper: s.date }));
  if (tr?.away) fixed = fixed.filter((s) => s.rank !== "S");
  if (tr?.from !== undefined) {
    const md = iso(tr.from).slice(5);
    fixed.unshift(...fixedFor(md, o.region).filter((s) => s.rank === "S").map((s) => ({ ...s, p: 3, proper: md })));
  }
  if (o.region === "US" && isoDate.slice(5) === "01-22" && d === 0) fixed = fixed.filter((s) => !s.name.startsWith("Day of"));
  if (t === a.pentecost + DAY) fixed.push({ name: "The Blessed Virgin Mary, Mother of the Church", rank: "M", p: 9.5, color: "w", key: "OW00-MaryMotherofChurch", bio: "On the day after Pentecost, Mary is honoured as mother of all who live by her Son’s Spirit. Added to the calendar by Pope Francis in 2018." });
  if (t === a.heart + DAY) fixed.push({ name: "The Immaculate Heart of the Blessed Virgin Mary", rank: "M", p: 10, color: "w", key: "OW00-ImmaculateHeart", bio: "The day after the Sacred Heart, the Church honours the heart that kept all these things and pondered them." });
  const nov = utc(y, 11, 1);
  if (o.region === "US" && t === nov + (((4 - dow(nov)) + 7) % 7 + 21) * DAY)
    fixed.push({ name: "Thanksgiving Day", rank: "O", p: 12, color: "w", bio: "In the United States, a day to give thanks to God for his gifts to the nation and to each household." });

  fixed.sort((x, z) => x.p - z.p);
  // Two obligatory memorials on one day both become optional when one is the Immaculate Heart.
  if (t === a.heart + DAY && fixed.filter((s) => s.rank === "M").length > 1) fixed.forEach((s) => { if (s.rank === "M") { s.rank = "O"; s.p = 12; } });

  const privileged = day.p <= 9 && day.p > 2 && day.rank === "W"; // Lent, 17–24 December, Christmas octave
  let main = { ...day, date: isoDate }, others = [];
  const top = fixed[0];
  if (top && top.p < day.p) {
    main = { ...day, date: isoDate, name: top.name, rank: top.rank, color: top.color, p: top.p, proper: top.proper, properKey: top.key, bio: top.bio, weekday: day };
    others = fixed.slice(1).filter((s) => s.p >= 10 && top.p >= 12);
  } else if (day.rank === "W" && day.p > 2) {
    others = fixed;
  }
  // On an optional day the weekday remains the celebration of the day.
  if (top && main.name === top.name && top.rank === "O") { main = { ...day, date: isoDate }; others = fixed; }
  if (privileged) others = others.map((s) => (s.rank === "M" || s.rank === "O" ? { ...s, rank: "O", commemoration: true } : s));
  main.others = others.filter((s) => s.name !== main.name);

  const ly = t >= a.advent ? y + 1 : y; // liturgical year
  main.sundayCycle = "CAB"[ly % 3];
  main.weekdayCycle = ly % 2 ? "1" : "2";
  main.year = ly;
  Object.assign(main, discipline(main, t, a, o, d));
  cache.set(ck, main);
  return main;
}

function discipline(m, t, a, o, d) {
  const md = m.date.slice(5), out = {};
  const inLent = t >= a.ash && t < a.E;
  if (t === a.ash || t === a.E - 2 * DAY) out.fast = "Day of fasting and abstinence";
  else if (d === 5 && inLent && m.rank !== "S") out.fast = "Abstain from meat";
  else if (d === 5 && m.rank !== "S") out.penance = true;
  const holy = ["Mary, the Holy Mother of God", "The Assumption of the Blessed Virgin Mary", "All Saints"];
  if (d !== 0) {
    if (m.key === "Nativity of the Lord" || m.name.startsWith("The Immaculate Conception") || m.key === "EW07-Ascension") out.obligation = true;
    else if (holy.includes(m.name)) out.obligation = !(o.region === "US" && (d === 1 || d === 6));
    else if (o.region !== "US" && (["CW03-Epiphany", "OW00-CorpusChristi"].includes(m.key) || md === "03-19" || md === "06-29") && m.rank === "S") out.obligation = true;
  }
  return out;
}

// ---- Readings -------------------------------------------------------------

const words = (s) => s.toLowerCase().normalize("NFD").replace(/[^a-z ]/g, " ").split(/\s+/).filter((w) => w.length > 3 && !/^(saint|saints|holy|blessed|virgin|mary|lord|martyr|martyrs|priest|bishop|pope|apostle|apostles|companions|church|doctor|with|great|most|religious|their)$/.test(w));

const ALIAS = { "01-01": "Blessed Virgin Mary, the Mother of God", "09-08": "Birth of the Blessed Virgin Mary", "11-01": "All Saints", "11-02": "All Souls",
  "11-21": "Presentation of the Blessed Virgin Mary", "10-02": "Guardian Angels" };

// Finds the lectionary's entry (or entries) for a dated celebration.
function properEntries(lect, mmdd, name) {
  const at = lect.propers[mmdd] || {};
  const keys = Object.keys(at), want = words(name);
  if (at[ALIAS[mmdd]]) return { at, base: ALIAS[mmdd] };
  const base = (k) => k.replace(/( - Vigil| [ABC1-4])$/, "");
  const bases = [...new Set(keys.map(base))];
  let hit = bases.map((b) => [b, words(b).filter((w) => want.includes(w)).length]).sort((x, y) => y[1] - x[1])[0];
  if (!hit || !hit[1]) return null;
  return { at, base: hit[0] };
}

const merge = (...parts) => {
  const found = parts.filter(Boolean);
  return found.length ? Object.assign({}, ...found) : null;
};

// Memorials whose own Gospel or first reading replaces the weekday's.
const PROPER_MEMORIALS = { "01-26": ["1"], "06-11": ["1"], "07-29": ["6"], "08-29": ["6"], "09-15": ["6", "a"], "10-02": ["6", "a"] };

// Returns [{label, r:{type:[refs]}}], the first being the usual choice.
export function readingsFor(day, lect) {
  const D = lect.days, { sundayCycle: S, weekdayCycle: W } = day;
  const get = (k) => k && merge(D[k], D[`${k} ${S}`], D[`${k} ${W}`]);
  const sets = [];
  const add = (label, r) => { if (r && r["6"]) sets.push({ label, r }); };
  const proper = (mmdd, name) => {
    const e = properEntries(lect, mmdd, name);
    return e && { main: merge(e.at[e.base], e.at[`${e.base} ${S}`]), vigil: e.at[`${e.base} - Vigil`] };
  };

  if (day.key === "Nativity of the Lord") {
    const at = lect.propers["12-25"];
    ["Vigil Mass", "Mass during the Night", "Mass at Dawn", "Mass during the Day"].forEach((l, i) => add(l, merge(at["Nativity of the Lord"], at[`Nativity of the Lord ${i + 1}`])));
    return [sets[3], sets[0], sets[1], sets[2]];
  }
  if (day.key === "LW06-6Sat") {
    // The Easter Vigil pairs each Old Testament reading with its own psalm.
    const V = D["LW06-6Sat"], g = D[`LW06-6Sat ${S}`]["6"][0];
    const at = (t, b) => V[t].find((r) => r.startsWith(b));
    const list = [["First reading", "GEN 1:1"], ["Psalm", "PSA 104"], ["Second reading", "GEN 22:1-18"], ["Psalm", "PSA 16"], ["Third reading", "EXO 14"], ["Canticle", "EXO 15"],
      ["Fourth reading", "ISA 54"], ["Psalm", "PSA 30"], ["Fifth reading", "ISA 55"], ["Canticle", "ISA 12"], ["Sixth reading", "BAR 3"], ["Psalm", "PSA 19"],
      ["Seventh reading", "EZK 36"], ["Psalm", "PSA 42"], ["Epistle", "ROM 6"], ["Psalm", "PSA 118"]].map(([l, b]) => [l, at(/^(Psalm|Cant)/.test(l) ? "2" : "1", b)]);
    return [{ label: "Easter Vigil", r: { 6: [g] }, list: [...list, ["Gospel", g]] }];
  }
  if (day.properKey) add("", merge(get(day.weekday.key), get(day.properKey)));
  else if (day.proper) {
    const p = proper(day.proper, day.name);
    const base = day.weekday && get(day.weekday.key);
    if (day.rank === "M") {
      const own = PROPER_MEMORIALS[day.proper];
      add("Weekday", own && p?.main ? merge(base, Object.fromEntries(own.filter((k) => p.main[k]).map((k) => [k, p.main[k]]))) : base);
      if (p?.main) add("Memorial", p.main);
    } else {
      add("Mass of the day", p?.main || base);
      if (p?.vigil) add("Vigil Mass", p.vigil);
      if (!p?.main) day.readingsNote = true;
    }
  } else {
    add("", get(day.key));
    if (day.key === "EW08-Pentecost") { sets[0].label = "Mass of the day"; add("Vigil Mass", D["EW08-Pentecost - Vigil"]); }
    if (day.key === "LW06-4Thu") { sets[0].label = "Evening Mass"; add("Chrism Mass", D["LW06-4Thu~Chrism"]); }
  }
  for (const s of day.others || []) {
    const p = s.proper && proper(s.proper, s.name);
    if (p?.main) add(s.name, p.main);
  }
  return sets;
}
