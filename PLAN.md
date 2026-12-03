# Reader design plan

Status: approved 2026-12-02 for all papers; being built. Site: https://thechesirecat.github.io/money-memory-agents/

## Goal
Read the 15 papers in `papers/` closely, on a laptop or a phone, with internet or without (the flight). Each paper sits beside its notes. One index page lists the papers and shows how they connect.

## Pages
- **`index.html`, the library.** The papers grouped as in the README (close reads, one-question reads, framing). Each entry shows the title, authors, year, read depth and the one-line question it answers. Below the list is a diagram drawn with Graphviz in the browser (viz.js): papers are nodes, and labelled edges say how they relate, e.g. "tests Kocherlakota 1998", "copies the design of Gracia-Lázaro 2012", "network version of Bigoni 2020".
- **`read.html?p=<slug>`, the reader.** One page for every paper. The slug is the PDF file name without `.pdf`.

## Layout
| Width | Layout |
|---|---|
| 1000px and wider | Two columns: the PDF on the left (about 55%), notes on the right |
| 700 to 1000px | The PDF full width; notes in a drawer that slides in from the right |
| Under 700px (phones) | Two tabs, **Paper** and **Notes**. Each note has a "p. 4" link that switches to Paper at that page |

## Style
The notes column, and the index page, copy the plain style of https://thechesirecat.github.io/learned-computation/ :
- White page, black Libertinus Serif, a 50rem column, and h2 headings with a black rule.
- Plain bordered tables with grey header rows. As on that site, table rows stack into blocks on phones so nothing scrolls sideways.
- Equations in LaTeX, rendered with KaTeX as on that site (`$…$` inline, `$$…$$` displayed). Displayed equations scroll sideways on their own instead of breaking the page.
- Figures as plain images with small captions.
- One light theme. The fonts are served from the repo.

**Callouts** reuse that site's Question block: a 3px black rule on the left and a bold lead word. In the notes they are written as Markdown callouts, which GitHub also displays:

```markdown
> [!question]
> Does a public record do everything money does?
```

| Callout | Lead word | Use |
|---|---|---|
| `question` | Question. | What the paper asks, or what we still want to know |
| `claim` | Claim. | What the paper says it shows, with its page |
| `definition` | Definition. | A term or symbol at first use |
| `ours` | For our project. | What this means for our experiments |
| `why` | Why this way? | Why the authors made a design choice, with our best answer |
| `objection` | Objection. | A doubt about a premise or inference, followed by an attempted answer |
| `check` | Not checked. | Something we haven't verified against the paper yet |

All of them keep the same black-and-white look: only the lead word changes, never the colour.

## The PDF viewer
Reuse catCafe's PDF.js viewer (`SelfStudy/viewer/`, PDF.js 4.0.379) and its message shim. The shim already sends `viewerReady`, `pageChanged`, `selectionText` and `pageText`, and accepts `openFile`, `setPage`, `requestCurrentPage`, `requestSelectionText` and `requestPageText`. Add one message, `highlightQuote`, which runs PDF.js's own phrase search to mark a quote on its page. Copy the viewer without its `.map` files (about 7 MB smaller).

Sync between the columns:
- Scrolling the PDF moves the notes to the first note on that page and marks it.
- Clicking a note's page link sends `setPage`, then `highlightQuote`.
- Selecting text in the PDF shows "copy as quote", which builds a note anchor to paste into the notes file.

## Notes format
One Markdown file per paper, `notes/<slug>.md`, rendered in the browser (marked for Markdown, KaTeX for maths, both from cdnjs):

```markdown
---
title: Money is more than memory
authors: Bigoni, Camera, Casari
year: 2020
pdf: papers/bigoni-camera-casari-2020-money-is-more-than-memory.pdf
read_depth: full          # abstract | skimmed | full
status: generated         # generated | checked
links:
  - {to: kocherlakota-1998-money-is-memory, relation: tests}
---

## The question
> p. 2 | "Theory views money as a crude monitoring system"

Their claim, in our words, and why it matters for us.
```

- An anchor is a page and an exact quote, the same idea as Hypothesis's quote selector. It still works if the PDF is re-rendered.
- A note whose status is `generated` shows a banner, "generated notes, not yet checked", until you change it to `checked`.
- The `links` lists build the diagram on the index page.
- A small check script confirms every quote really appears on its stated page (using the PDF's text), so no generated note can cite a sentence that isn't there.

## Offline
The site is an installable web app (a manifest plus a service worker). A **Save for offline** button on the index caches every PDF (about 20 MB), note, font, script and the viewer, and shows progress. After that it opens without a connection, on the phone's home screen or in the laptop browser.

## How the notes are written
Sonnet agents write the notes, one paper or pair of papers each, following `NOTES_GUIDE.md`: read the whole paper, explain it section by section, question its premises and design choices, try to answer each question, and say what it means for our project. A second set of Sonnet agents then red-teams each file against the PDF. Every quote is checked against its page by `tools/check_notes.py`.

## Order of work
1. Skeleton, the viewer and one paper (Bigoni, Camera and Casari 2020) with notes that you check on a laptop and a phone.
2. Notes for the other five close reads.
3. The index diagram and offline saving.
4. Notes for the remaining papers.

## Not included
No accounts, comments or note editing in the browser: notes are edited as Markdown in the repo. No dark theme.
