#!/usr/bin/env python3
"""Build data/lectionary.json (citations only, no text).

usage: build_lectionary.py <Tamil-Catholic-Lectionary/MySQL dir> <output.json>

Source: https://github.com/jayarathina/Tamil-Catholic-Lectionary (Unlicense), whose
citations follow modern (Hebrew psalm) numbering, the same scheme the World English
Bible uses. Output: {"days": {dayId: {type: [ref, ...]}}, "propers": {"MM-DD": {name: {...}}}}
types: p procession gospel, 1 first reading, 2 psalm, 3 second reading, a alleluia verse, 6 gospel.
A ref is "BOOK ch:vv, vv; ch:vv".
"""
import json, re, sys
from pathlib import Path

T = """தொநூ GEN|விப EXO|லேவி LEV|எண் NUM|இச DEU|யோசு JOS|நீத JDG|ரூத் RUT|1சாமு 1SA|2சாமு 2SA|1அர 1KI|2அர 2KI|1குறி 1CH
2குறி 2CH|எஸ்ரா EZR|நெகே NEH|யோபு JOB|திபா PSA|நீமொ PRO|சஉ ECC|இபா SNG|எசா ISA|எரே JER|புல LAM|எசே EZK|தானி DAN|ஓசே HOS
யோவே JOL|ஆமோ AMO|யோனா JON|மீக் MIC|நாகூ NAM|அப HAB|செப் ZEP|ஆகா HAG|செக் ZEC|மலா MAL|தோபி TOB|யூதி JDT|சாஞா WIS|சீஞா SIR
பாரூ BAR|1மக் 1MA|2மக் 2MA|மத் MAT|மாற் MRK|லூக் LUK|யோவா JHN|திப ACT|உரோ ROM|1கொரி 1CO|2கொரி 2CO|கலா GAL|எபே EPH|பிலி PHP
கொலோ COL|1தெச 1TH|2தெச 2TH|1திமொ 1TI|2திமொ 2TI|தீத் TIT|பில PHM|எபி HEB|யாக் JAS|1பேது 1PE|2பேது 2PE|1யோவா 1JN|2யோவா 2JN
3யோவா 3JN|யூதா JUD|திவெ REV|இணை DEU"""
T = dict(x.split() for x in T.replace("\n", "|").split("|"))
TYPE = {0: "p", 1: "1", 2: "2", 3: "3", 5: "a", 6: "6"}
# Corrections, checked against the US lectionary index (see test/reference.test.js)
FIX = json.loads((Path(__file__).parent / "lectionary_fixes.json").read_text())


def ref(s):
    s = s.replace("காண்க", "").split("~")[0]  # "cf."
    if s.startswith("எஸ்(கி)4:17k"):  # Esther's prayer: Greek additions use their own verse numbers
        return "EST 4:29, 31-33, 40-42"
    m = re.match(r"([1-4]?[^\d:(]+)(\(இ\))?:?(\d.*)$", s)
    if not m or m[1] not in T:
        return None
    book, rest = T[m[1]], m[3]
    if m[2]:  # Daniel additions: 1 = the Song in chapter 3, 2 = Susanna (13)
        c, v = rest.split(":")
        rest = "13:" + v if c == "2" else "3:" + re.sub(r"\d+", lambda x: str(int(x[0]) + 23), v)
    rest = re.sub(r"[.,]\s*", ", ", rest)
    return f"{book} " + re.sub(r";\s*", "; ", rest)


def main(src, out):
    src = Path(src)
    rows = {}
    for d, t, r in re.findall(r"\('([^']+)', ([\d.]+), '([^']*)'\)", (src / "liturgy_lectionary_table_readings__list.sql").read_text()):
        t = float(t)
        if d[0] == "_" or d.startswith("IN ") or int(t) not in TYPE:
            continue
        r = ref(r)
        if r:
            rows.setdefault(d, []).append((t, r))
    days = {}
    for d, rs in rows.items():
        for t, r in sorted(rs):
            days.setdefault(d, {}).setdefault(TYPE[int(t)], []).append(r)
    for d, fix in FIX.items():
        if fix:
            days.setdefault(d, {}).update(fix)
        else:
            days.pop(d, None)
    cal = re.findall(r"\((\d+), (\d+), '([^']+)', '[^']*', '([\w-]+)'\)", (src / "liturgy_lectionary_table_generalcalendar.sql").read_text())
    propers = {}
    for m, dd, name, _ in cal:
        for d in [k for k in days if re.sub(r"( - Vigil| [ABC1-4])$", "", k) == name]:
            propers.setdefault(f"{int(m):02}-{int(dd):02}", {})[d] = days.pop(d)
    days = {k: days[k] for k in sorted(days)}
    left = [k for k in days if not re.match(r"[ACELO]W\d", k)]
    print("not dated:", left)
    enc = lambda o: "{\n" + ",\n".join(json.dumps(k) + ":" + json.dumps(v, ensure_ascii=False) for k, v in o.items()) + "\n}"
    Path(out).write_text('{"days":' + enc(days) + ',"propers":' + enc(dict(sorted(propers.items()))) + "}\n")
    print(len(days), "days", len(propers), "proper dates")


main(*sys.argv[1:])
