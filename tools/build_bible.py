#!/usr/bin/env python3
"""Build data/bible/{web,drc}/<BOOK>.json and data/bible/index.json.

usage: build_bible.py <webc usfm dir> <DRC.json> <output dir>

  web: World English Bible, Catholic Edition (public domain), USFM from
       https://github.com/jogomu/webc (verbatim copy of eBible.org eng-web-c)
  drc: Douay-Rheims, Challoner revision (public domain), JSON from
       https://github.com/scrollmapper/bible_databases (formats/json/DRC.json)

Each book file is {"c": [chapter, ...]}, a chapter being a list of [verse, text].
In text, "\n" is a poetry line break and a leading "¶" starts a paragraph.
"""
import json, re, sys
from pathlib import Path

BOOKS = """GEN Genesis|EXO Exodus|LEV Leviticus|NUM Numbers|DEU Deuteronomy|JOS Joshua|JDG Judges|RUT Ruth
1SA 1 Samuel|2SA 2 Samuel|1KI 1 Kings|2KI 2 Kings|1CH 1 Chronicles|2CH 2 Chronicles|EZR Ezra|NEH Nehemiah
TOB Tobit|JDT Judith|EST Esther|1MA 1 Maccabees|2MA 2 Maccabees|JOB Job|PSA Psalms|PRO Proverbs|ECC Ecclesiastes
SNG Song of Songs|WIS Wisdom|SIR Sirach|ISA Isaiah|JER Jeremiah|LAM Lamentations|BAR Baruch|EZK Ezekiel|DAN Daniel
HOS Hosea|JOL Joel|AMO Amos|OBA Obadiah|JON Jonah|MIC Micah|NAM Nahum|HAB Habakkuk|ZEP Zephaniah|HAG Haggai
ZEC Zechariah|MAL Malachi|MAT Matthew|MRK Mark|LUK Luke|JHN John|ACT Acts|ROM Romans|1CO 1 Corinthians
2CO 2 Corinthians|GAL Galatians|EPH Ephesians|PHP Philippians|COL Colossians|1TH 1 Thessalonians|2TH 2 Thessalonians
1TI 1 Timothy|2TI 2 Timothy|TIT Titus|PHM Philemon|HEB Hebrews|JAS James|1PE 1 Peter|2PE 2 Peter|1JN 1 John
2JN 2 John|3JN 3 John|JUD Jude|REV Revelation"""
BOOKS = [b.strip().split(" ", 1) for b in BOOKS.replace("\n", "|").split("|")]
USFM = {"EST": "ESG", "DAN": "DAG"}
DRC = {"SNG": "Song of Solomon", "REV": "Revelation of John"}


def clean(s):
    s = re.sub(r"\\(f|x)\s.*?\\\1\*", "", s, flags=re.S)
    s = re.sub(r"\\\+?w\s+([^|\\]*?)(\|[^\\]*)?\\\+?w\*", r"\1", s)
    s = re.sub(r"\\\+?(wj|qs|bk|wh|nd|add)\*?\s?", "", s)
    return s


def parse_usfm(text):
    chapters, verse, para = [], None, ""
    for line in clean(text).splitlines():
        line = line.strip()
        m = re.match(r"\\([a-z]+\d*)\s*(.*)", line)
        tag, rest = (m.group(1), m.group(2).strip()) if m else ("", line)
        if tag == "c":
            chapters.append([]); verse = None; para = ""
        elif not chapters:
            continue
        elif tag in ("p", "m", "pi1", "mi", "nb", "b", "pc", "li1") or re.match(r"q\d", tag):
            para = "\n" if tag[0] in "ql" else ("" if tag == "nb" else "¶")
            if rest and verse:
                verse[1] += (para or " ") + rest; para = ""
        elif tag == "d":
            chapters[-1].append([0, rest])
        elif tag == "v":
            n, _, t = rest.partition(" ")
            n = int(n.split("-")[0])
            verse = [n, (para if para != "\n" or chapters[-1] else "") + t.strip()]
            chapters[-1].append(verse); para = ""
        elif tag == "" and rest and verse:
            verse[1] += (para or " ") + rest; para = ""
        elif tag not in ("ms1", "s1", "sp", "cl", "", "is1", "ip", "mt3"):
            raise SystemExit(f"unhandled \\{tag}: {line[:80]}")
    for ch in chapters:
        for v in ch:
            v[1] = re.sub(r"[ \t]+", " ", v[1]).replace(" \n", "\n").strip(" ")
            assert "\\" not in v[1], v
    return [[v for v in ch if v[1].strip("¶\n ")] for ch in chapters]


def main(webc, drc, out):
    out = Path(out)
    d = {b["name"]: b for b in json.loads(Path(drc).read_text())["books"]}
    index = []
    for code, name in BOOKS:
        f = next(Path(webc).glob(f"*-{USFM.get(code, code)}eng-web-c.usfm"))
        web = parse_usfm(f.read_text("utf-8-sig"))
        dn = DRC.get(code) or re.sub(r"^(\d)", lambda m: "I" * int(m[1]), name)
        dr = [[[v["verse"], v["text"].strip()] for v in c["verses"] if v["text"].strip()] for c in d[dn]["chapters"]]
        for tr, ch in (("web", web), ("drc", dr)):
            p = out / tr / f"{code}.json"
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(json.dumps({"c": ch}, ensure_ascii=False, separators=(",", ":")))
        index.append([code, name, len(web), len(dr)])
    (out / "index.json").write_text("[\n" + ",\n".join(json.dumps(i) for i in index) + "\n]\n")


if __name__ == "__main__":
    main(*sys.argv[1:])
