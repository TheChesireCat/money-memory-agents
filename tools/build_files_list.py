# Write files.json: every file the site needs offline, as paths relative to the site root.
# Run after adding papers or notes:  python3 tools/build_files_list.py
import json, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
keep = ["./", "index.html", "read.html", "explainer.html", "proposal.html", "papers.json", "manifest.webmanifest", "sw.js"]
for folder in ["assets", "papers", "notes", "viewer"]:
    keep += sorted(str(p.relative_to(root)) for p in (root / folder).rglob("*") if p.is_file() and not p.name.startswith("."))
keep = [k for k in keep if k == "./" or (root / k).exists()]
(root / "files.json").write_text(json.dumps(keep, indent=0) + "\n")
print(len(keep), "files,", round(sum((root / k).stat().st_size for k in keep if k != "./") / 1e6, 1), "MB")
