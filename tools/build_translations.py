"""
build_translations.py - keeps data/translations.xlsx and the site in step.

Run it from anywhere:  python3 tools/build_translations.py

It does two things every time:

  1. Refreshes the spreadsheet's English column from the site itself
     (assets/js/i18n.js and the config blocks build.py writes into
     assets/js/main.js). New text gets a new row, reworded text is flagged
     for the translators, and text the site no longer uses moves to the
     "No longer used" sheet with its translations kept.

  2. Writes assets/js/translations.js from the language columns, which is
     what the page reads. Never edit that file by hand.

Run tools/build.py first if you changed sensor_configuration_v2.xlsx, so
the English this script reads is current. Needs Node.js (to read the
JavaScript) and openpyxl.

ADDING A LANGUAGE
Add a line to LANGUAGES below and run this script. It adds the column to
the spreadsheet. The language shows up in the site's menu as soon as its
column has at least one translation.
"""

import json
import os
import re
import subprocess
import sys

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHEET_FILE = os.path.join(ROOT, "data", "translations.xlsx")
OUT_JS = os.path.join(ROOT, "assets", "js", "translations.js")
EXTRACT = os.path.join(ROOT, "tools", "i18n_extract.js")

# code: used in the sheet header and saved as the reader's choice
# column: the spreadsheet heading
# menu: how the language names itself in the site's menu
# html_lang: the page's lang attribute. it decides fonts and screen reader
#            voices, and it is how the browser tells Japanese from Chinese.
LANGUAGES = [
    {"code": "es", "column": "Spanish · Español", "menu": "Español", "html_lang": "es"},
    {"code": "hmn", "column": "Hmong · Hmoob", "menu": "Hmoob", "html_lang": "hmn"},
    {"code": "ja", "column": "Japanese · 日本語", "menu": "日本語", "html_lang": "ja"},
    {"code": "zh", "column": "Chinese (Simplified) · 简体中文", "menu": "简体中文", "html_lang": "zh-Hans"},
]

MAIN = "Translations"
UNUSED = "No longer used"
GUIDE = "How to use"
CHANGED_FLAG = "ENGLISH CHANGED: check the translations on this row, then delete this line."

KEY_H, SECTION_H, EN_H, NOTES_H = "Key (do not edit)", "Section", "English", "Notes for translators"


def header_for(lang):
    return f"{lang['column']} ({lang['code']})"


def fail(msg):
    sys.exit(msg)


def english_rows():
    try:
        out = subprocess.run(["node", EXTRACT], capture_output=True, text=True, check=True)
    except FileNotFoundError:
        fail("Node.js is needed to read the site's English text. Install it from nodejs.org.")
    except subprocess.CalledProcessError as e:
        fail("Reading the English text failed:\n" + e.stderr)
    return json.loads(out.stdout)


def code_of(header):
    m = re.search(r"\(([a-zA-Z-]+)\)\s*$", str(header or ""))
    return m.group(1) if m else None


def read_existing():
    """key -> {"en", "notes", "section", code: text}, from both sheets."""
    rows = {}
    if not os.path.isfile(SHEET_FILE):
        return rows
    lock = os.path.join(os.path.dirname(SHEET_FILE), "~$" + os.path.basename(SHEET_FILE))
    if os.path.exists(lock):
        fail("translations.xlsx is open in Excel. Save and close it, then run this again.")
    wb = load_workbook(SHEET_FILE)
    for name in (MAIN, UNUSED):
        if name not in wb.sheetnames:
            continue
        ws = wb[name]
        head = [c.value for c in ws[1]]
        for values in ws.iter_rows(min_row=2, values_only=True):
            rec = dict(zip(head, values))
            key = rec.get(KEY_H)
            if not key:
                continue
            entry = {"en": rec.get(EN_H) or "", "notes": rec.get(NOTES_H) or "", "section": rec.get(SECTION_H) or ""}
            for h, v in rec.items():
                code = code_of(h)
                if code and v not in (None, ""):
                    entry[code] = str(v)
            rows[key] = entry
    return rows


def auto_notes(en):
    notes = []
    tags = sorted(set(re.findall(r"</?([a-z]+)", en)))
    if tags:
        notes.append("Keep the HTML tags (" + ", ".join(f"<{t}>" for t in tags)
                     + ") and their links as they are; translate only the words between them.")
    ph = sorted(set(re.findall(r"\{[A-Za-z0-9_]+\}", en)) - {"{s}"})
    if "{s}" in en:
        notes.append("{s} only adds an English plural 's'; leave it out if your language does not need it.")
    if ph:
        notes.append("Keep " + ", ".join(ph) + " exactly as written; the page fills it in.")
    return " ".join(notes)


def check(key, en, text, code, problems):
    for ph in set(re.findall(r"\{[A-Za-z0-9_]+\}", en)) - {"{s}"}:
        if ph not in text:
            problems.append(f"{code} {key}: missing {ph}")
    if len(re.findall(r"<a\b", en)) != len(re.findall(r"<a\b", text)):
        problems.append(f"{code} {key}: the number of links differs from the English")


def style_sheet(ws, widths):
    head_fill = PatternFill("solid", fgColor="1F4E5F")
    key_fill = PatternFill("solid", fgColor="F3F5F7")
    line = Border(bottom=Side(style="thin", color="D0D7DE"))
    for c in ws[1]:
        c.font = Font(bold=True, color="FFFFFF")
        c.fill = head_fill
        c.alignment = Alignment(vertical="center", wrap_text=True)
    for row in ws.iter_rows(min_row=2):
        for c in row:
            c.alignment = Alignment(vertical="top", wrap_text=True)
            c.border = line
        row[0].fill = key_fill
        row[0].font = Font(color="6B7280", size=9)
        row[1].fill = key_fill
    for i, w in enumerate(widths):
        ws.column_dimensions[chr(65 + i)].width = w
    ws.row_dimensions[1].height = 32
    ws.freeze_panes = "D2"
    ws.auto_filter.ref = ws.dimensions


GUIDE_LINES = [
    ("How to use this sheet", True),
    ("", False),
    ("Each row is one piece of text shown on the NodeFlow website. Column C is the English the site shows today.", False),
    ("Write the translation in that language's column, on the same row. Leave a cell empty if it is not translated yet; the site shows the English there instead.", False),
    ("Do not change column A (Key). The website uses it to find each translation, so a changed key means that text stays in English.", False),
    ("Follow the Notes column: some text contains links, or {placeholders} that the page fills in with a number or a name.", False),
    ("When the English on a row is reworded, its Notes cell says ENGLISH CHANGED. Check the translations on that row, then delete that line from the note.", False),
    ("Rows the website no longer uses move to the 'No longer used' sheet, with their translations, in case the text comes back.", False),
    ("A language appears in the website's language menu once its column has at least one translation.", False),
    ("", False),
    ("Characters", True),
    ("Every column accepts any script: Spanish accents (á é ñ ¿ ¡), Hmong, Japanese (ひらがな カタカナ 漢字) and Chinese (简体中文). Type or paste them directly.", False),
    ("Hmong: use the Romanized Popular Alphabet (RPA), the Latin-letter spelling most Hmong readers use, as in 'Hmoob'. The final tone letters (b, j, v, s, g, m, d) are part of the spelling.", False),
    ("Chinese: this column is Simplified Chinese. Ask for a Traditional Chinese column if growers need it.", False),
    ("Always save as .xlsx (Excel Workbook). Saving as .csv can break the Japanese and Chinese characters.", False),
    ("", False),
    ("Putting the translations on the website", True),
    ("Run  python3 tools/build_translations.py  from the project folder, then publish the changed files.", False),
]


def write_sheet(rows, unused):
    wb = Workbook()
    guide = wb.active
    guide.title = GUIDE
    for text, bold in GUIDE_LINES:
        guide.append([text])
        c = guide.cell(guide.max_row, 1)
        c.font = Font(bold=bold, size=13 if bold else 11)
        c.alignment = Alignment(wrap_text=True, vertical="top")
    guide.column_dimensions["A"].width = 110

    head = [KEY_H, SECTION_H, EN_H] + [header_for(l) for l in LANGUAGES] + [NOTES_H]
    widths = [30, 18, 60] + [45] * len(LANGUAGES) + [34]
    for title, data in ((MAIN, rows), (UNUSED, unused)):
        if title == UNUSED and not data:
            continue
        ws = wb.create_sheet(title)
        ws.append(head)
        for r in data:
            ws.append([r["key"], r["section"], r["en"]] + [r.get(l["code"], "") for l in LANGUAGES] + [r["notes"]])
        style_sheet(ws, widths)
    wb.active = 1
    wb.save(SHEET_FILE)


def write_js(rows):
    strings = {l["code"]: {} for l in LANGUAGES}
    for r in rows:
        for l in LANGUAGES:
            text = (r.get(l["code"]) or "").strip()
            if text:
                strings[l["code"]][r["key"]] = text
    pack = {
        "languages": [{"code": l["code"], "name": l["menu"], "htmlLang": l["html_lang"]} for l in LANGUAGES],
        "strings": strings,
    }
    body = json.dumps(pack, ensure_ascii=False, indent=1)
    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write("/* generated by tools/build_translations.py from data/translations.xlsx.\n"
                "   do not edit: change the spreadsheet and run the script again. */\n")
        f.write(f"self.NODEFLOW_TRANSLATIONS = {body};\n")
    return {code: len(v) for code, v in strings.items()}


def main():
    english = english_rows()
    old = read_existing()

    rows, problems = [], []
    for e in english:
        prev = old.pop(e["key"], {})
        notes = prev.get("notes") or auto_notes(e["en"])
        translated = any(prev.get(l["code"]) for l in LANGUAGES)
        if prev and translated and prev.get("en") and prev["en"] != e["en"] and CHANGED_FLAG not in notes:
            notes = (CHANGED_FLAG + " " + notes).strip()
        row = {"key": e["key"], "section": e["section"], "en": e["en"], "notes": notes}
        for l in LANGUAGES:
            if prev.get(l["code"]):
                row[l["code"]] = prev[l["code"]]
                check(e["key"], e["en"], prev[l["code"]], l["code"], problems)
        rows.append(row)

    unused = [dict(v, key=k) for k, v in old.items() if any(v.get(l["code"]) for l in LANGUAGES)]

    write_sheet(rows, unused)
    counts = write_js(rows)

    print(f"{len(rows)} rows in {os.path.relpath(SHEET_FILE, ROOT)}")
    for l in LANGUAGES:
        print(f"  {l['menu']:<10} {counts[l['code']]:>4} translated")
    if unused:
        print(f"{len(unused)} rows moved to '{UNUSED}'")
    flagged = sum(1 for r in rows if CHANGED_FLAG in r["notes"])
    if flagged:
        print(f"{flagged} rows marked ENGLISH CHANGED for review")
    for p in problems:
        print("warning:", p)
    print(f"wrote {os.path.relpath(OUT_JS, ROOT)}")


if __name__ == "__main__":
    main()
