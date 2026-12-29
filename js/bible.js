// Scripture: loading books and resolving lectionary citations.
import { load } from "./store.js";

export const BOOKS = `GEN Genesis Gn|EXO Exodus Ex|LEV Leviticus Lv|NUM Numbers Nm|DEU Deuteronomy Dt|JOS Joshua Jos|JDG Judges Jgs|RUT Ruth Ru|1SA 1_Samuel 1_Sm|2SA 2_Samuel 2_Sm|1KI 1_Kings 1_Kgs|2KI 2_Kings 2_Kgs|1CH 1_Chronicles 1_Chr|2CH 2_Chronicles 2_Chr|EZR Ezra Ezr|NEH Nehemiah Neh|TOB Tobit Tb|JDT Judith Jdt|EST Esther Est|1MA 1_Maccabees 1_Mc|2MA 2_Maccabees 2_Mc|JOB Job Jb|PSA Psalms Ps|PRO Proverbs Prv|ECC Ecclesiastes Eccl|SNG Song_of_Songs Sg|WIS Wisdom Wis|SIR Sirach Sir|ISA Isaiah Is|JER Jeremiah Jer|LAM Lamentations Lam|BAR Baruch Bar|EZK Ezekiel Ez|DAN Daniel Dn|HOS Hosea Hos|JOL Joel Jl|AMO Amos Am|OBA Obadiah Ob|JON Jonah Jon|MIC Micah Mi|NAM Nahum Na|HAB Habakkuk Hb|ZEP Zephaniah Zep|HAG Haggai Hg|ZEC Zechariah Zec|MAL Malachi Mal|MAT Matthew Mt|MRK Mark Mk|LUK Luke Lk|JHN John Jn|ACT Acts Acts|ROM Romans Rom|1CO 1_Corinthians 1_Cor|2CO 2_Corinthians 2_Cor|GAL Galatians Gal|EPH Ephesians Eph|PHP Philippians Phil|COL Colossians Col|1TH 1_Thessalonians 1_Thes|2TH 2_Thessalonians 2_Thes|1TI 1_Timothy 1_Tm|2TI 2_Timothy 2_Tm|TIT Titus Ti|PHM Philemon Phlm|HEB Hebrews Heb|JAS James Jas|1PE 1_Peter 1_Pt|2PE 2_Peter 2_Pt|1JN 1_John 1_Jn|2JN 2_John 2_Jn|3JN 3_John 3_Jn|JUD Jude Jude|REV Revelation Rv`
  .split("|").map((l) => { const [code, name, ab] = l.split(" ").map((x) => x.replace(/_/g, " ")); return { code, name, ab }; });
export const BOOK = Object.fromEntries(BOOKS.map((b) => [b.code, b]));
export const GROUPS = [["Gospels", 46, 50], ["Acts and Letters", 50, 72], ["Revelation", 72, 73], ["Law", 0, 5], ["History", 5, 21], ["Wisdom", 21, 28], ["Prophets", 28, 46]]
  .map(([name, a, b]) => ({ name, books: BOOKS.slice(a, b) }));

export const book = (code, tr = "web") => load(`data/bible/${tr}/${code}.json`);

// "1JN 2:29-3:6; 4:1a, 3" -> { code, parts: [[c1, v1, c2, v2], ...] }
export function parseRef(ref) {
  const code = ref.slice(0, 3), parts = [];
  let ch = 1; // single-chapter books are cited by verse alone
  for (const seg of ref.slice(4).split(/[;,]\s*/)) {
    const ends = seg.trim().split("-").map((e) => {
      const m = e.match(/^(?:(\d+):)?(\d+)?/);
      if (m[1]) ch = +m[1];
      return [ch, m[2] ? +m[2] : null];
    });
    const [a, b = a] = ends;
    if (a[1] === null) continue; // "4a, b": the letter alone adds no verse
    parts.push([a[0], a[1], b[0], b[1] ?? a[1]]);
  }
  return { code, parts };
}

export const prettyRef = (ref) => `${BOOK[ref.slice(0, 3)].name.replace(/^Psalms$/, "Psalm")} ${ref.slice(4)}`.replace(/-/g, "–");
export const shortRef = (ref) => `${BOOK[ref.slice(0, 3)].ab} ${ref.slice(4)}`.replace(/-/g, "–");

// Verses named by a citation, as a list of runs; each run is [[chapter, verse, text], ...].
export function pick(bookData, ref) {
  // The World English Bible prints the closing doxology of Romans at 14:24-26, not 16:25-27.
  if (ref.startsWith("ROM") && /\b16:.*2[5-7]/.test(ref) && !bookData.c[15].some(([v]) => v === 25)) {
    const c = [...bookData.c];
    c[15] = [...c[15], ...c[13].filter(([v]) => v > 23).map(([v, t]) => [v + 1, t])];
    bookData = { c };
  }
  const runs = [], seen = new Set();
  for (const [c1, v1, c2, v2] of parseRef(ref).parts) {
    const run = [];
    for (let c = c1; c <= c2; c++)
      for (const [v, text] of bookData.c[c - 1] || [])
        if (v > 0 && (c > c1 || v >= v1) && (c < c2 || v <= v2) && !seen.has(`${c}:${v}`)) { seen.add(`${c}:${v}`); run.push([c, v, text]); }
    if (run.length) runs.push(run);
  }
  return runs;
}
