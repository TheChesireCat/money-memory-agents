# Check notes files against their PDFs.
# For every anchor line  > p. N | "exact quote"  it confirms the quote appears on PDF page N
# (the page index the viewer shows, counting the cover as page 1, not the journal's printed number).
# It also checks the front matter, the callout names, and that there are no em dashes.
#
# Usage:
#   python3 tools/check_notes.py                       # check every notes/*.md
#   python3 tools/check_notes.py notes/<slug>.md       # check one file
#   python3 tools/check_notes.py --find papers/<slug>.pdf "some phrase"   # which pages contain a phrase
# Needs pdftotext (poppler) on the PATH.
import json, pathlib, re, subprocess, sys

root = pathlib.Path(__file__).resolve().parent.parent
CALLOUTS = {"question", "claim", "definition", "why", "objection", "ours", "check"}
REQUIRED = {"slug", "read_depth", "status", "links"}
ANCHOR = re.compile(r'^>\s*p\.\s*(\d+)\s*\|\s*["“](.+?)["”]\s*$')
CALLOUT = re.compile(r'^>\s*\[!([a-z]+)\]')

def page_texts(pdf):
    """One string per PDF page, in viewer page order. Each page holds two extractions joined together:
    reading order (right for two-column papers, where a sentence wraps inside its column) and -layout."""
    run = lambda *a: subprocess.run(["pdftotext", *a, str(pdf), "-"], capture_output=True, text=True, check=True).stdout.split("\f")
    flow, layout = run(), run("-layout")
    return [f + "\n" + l for f, l in zip(flow, layout)]

def norm(s):
    s = s.lower()
    for a, b in {"ﬁ": "fi", "ﬂ": "fl", "ﬀ": "ff", "ﬃ": "ffi", "ﬄ": "ffl", "’": "'", "‘": "'", "“": '"', "”": '"',
                 "–": "-", "—": "-", "−": "-", "­": ""}.items():
        s = s.replace(a, b)
    s = re.sub(r"-\s*\n\s*", "", s)          # words split across lines
    return re.sub(r"\s+", " ", s).strip()

def alnum(s):
    return re.sub(r"[^a-z0-9]", "", norm(s))

def find(pdf, phrase):
    pages = page_texts(pdf)
    hits = [i + 1 for i, t in enumerate(pages) if norm(phrase) in norm(t) or alnum(phrase) in alnum(t)]
    print(f"{phrase!r}: pages {hits or 'none'}")

def check(md, papers):
    text = md.read_text()
    errors, warnings = [], []
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m:
        return [f"{md.name}: no front matter"], []
    front = m.group(1)
    keys = set(re.findall(r"^([a-z_]+):", front, re.M))
    for k in REQUIRED - keys:
        errors.append(f"{md.name}: front matter is missing '{k}'")
    slug = md.stem
    if slug not in papers:
        errors.append(f"{md.name}: no paper with slug '{slug}' in papers.json")
        return errors, warnings
    for target in re.findall(r"to:\s*([a-z0-9-]+)", front):
        if target not in papers:
            errors.append(f"{md.name}: link to unknown slug '{target}'")
    if "—" in text:
        errors.append(f"{md.name}: contains an em dash")
    pages = page_texts(root / "papers" / f"{slug}.pdf")
    n_anchor = 0
    for lineno, line in enumerate(text.splitlines(), 1):
        c = CALLOUT.match(line)
        if c and c.group(1) not in CALLOUTS:
            errors.append(f"{md.name}:{lineno}: unknown callout '{c.group(1)}'")
        a = ANCHOR.match(line)
        if not a:
            continue
        n_anchor += 1
        page, quote = int(a.group(1)), a.group(2)
        if not 1 <= page <= len(pages):
            errors.append(f"{md.name}:{lineno}: page {page} is outside 1..{len(pages)}")
            continue
        if norm(quote) in norm(pages[page - 1]):
            continue
        if alnum(quote) in alnum(pages[page - 1]):
            warnings.append(f"{md.name}:{lineno}: p. {page} matches only when punctuation is ignored: {quote[:60]!r}")
            continue
        other = [i + 1 for i, t in enumerate(pages) if alnum(quote) in alnum(t)]
        where = f"found on page {other}" if other else "not found anywhere"
        errors.append(f"{md.name}:{lineno}: quote not on p. {page} ({where}): {quote[:70]!r}")
    if n_anchor == 0:
        warnings.append(f"{md.name}: no anchors")
    return errors, warnings

if __name__ == "__main__":
    args = sys.argv[1:]
    if args[:1] == ["--find"]:
        find(args[1], args[2]); sys.exit(0)
    papers = {p["slug"] for p in json.loads((root / "papers.json").read_text())["papers"]}
    files = [pathlib.Path(a) for a in args] or sorted((root / "notes").glob("*.md"))
    all_err = 0
    for md in files:
        errors, warnings = check(md, papers)
        for w in warnings: print("warn ", w)
        for e in errors: print("ERROR", e)
        all_err += len(errors)
        print(f"{md.name}: {'ok' if not errors else str(len(errors)) + ' errors'}")
    sys.exit(1 if all_err else 0)
