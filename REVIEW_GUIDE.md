# How to red-team a notes file

Another agent wrote each notes file in `notes/` from `NOTES_GUIDE.md`. Your job is to attack it, then fix it. Assume it has errors until you have checked. Read the guide first: the format rules still apply.

## Read the paper yourself first
Read the whole PDF (`pdftotext papers/<slug>.pdf -` for reading order, `pdftotext -layout` for tables; pages are separated by form feeds) **before** reading the notes, so the notes don't steer what you see. Use the Read tool on PDF pages to see figures and tables when the text is garbled.

## What to check
1. **Accuracy.** Every number, result, design detail and quote against the PDF. Every page reference ("p. 12", "Table 3") points at the right place. Equations are correct and every symbol is defined. Any claim the PDF does not support is either removed or put in a `check` callout.
2. **Shows, claims, infers.** What the paper demonstrates (data, proofs), what it claims, and what the note-writer inferred must stay separate. The writer's own reconstructions must be labelled as theirs.
3. **The questioning.** The notes must not just summarize. For each section, ask:
   - Are the `why` and `objection` callouts the important ones, or easy ones? Add the strongest objection the writer missed.
   - Is each objection fair? If the paper does address it somewhere (another section, a footnote, an appendix), say so with the page and soften or remove the objection.
   - Is each attempted answer sound? Fix weak reasoning.
   - Are premises questioned, not just methods? E.g., is the theory being tested the right one, is the measured quantity the one that matters?
4. **Our project.** Check every `ours` callout against `projects/agent-networks/class-project/explainer/template.html` (our experiments and results). Correct any wrong description of our design or numbers. Remove `ours` callouts that are vague; sharpen useful ones into a concrete control, comparison or design choice.
5. **Coverage.** Every section of the paper that matters is covered, in order, and nothing important is skipped (key tables, robustness checks, appendices that are in the PDF).
6. **Links.** The `links` in the front matter are correct and the relation reads "this paper ▸ relation ▸ that paper". Statements about other papers must be true of those papers (their notes and PDFs are in the repo).
7. **Writing.** Plain language, short sentences, no filler or hype, no em dashes, no `->`. Every term defined at first use.

## How to fix
- Edit the notes file directly. Keep `status: generated`.
- Keep it within the length band in `NOTES_GUIDE.md`. If you add, cut something weaker.
- Run `python3 tools/check_notes.py notes/<slug>.md` until it prints ok.
- Do not edit any other file and do not commit.

## Report
List what you changed, grouped as: factual errors fixed, objections added or strengthened, objections softened or removed (with the page where the paper addresses them), our-project corrections, and anything still unresolved that the human should look at.
