# Reader design plan

Status: proposal, waiting for approval. Site: https://thechesirecat.github.io/money-memory-agents/

## Goal
Read the 15 papers in `papers/` closely, on a laptop or a phone, with internet or without (the flight). Each paper sits beside its notes. One index page lists the papers and shows how they connect.

## Pages
- **`index.html`, the library.** The papers grouped as in the README (close reads, one-question reads, framing). Each entry shows the title, authors, year, read depth and the one-line question it answers. Below the list is a network diagram (vis-network, as in the class-project explainer): papers are nodes, and labelled edges say how they relate, e.g. "tests Kocherlakota 1998", "copies the design of Gracia-Lázaro 2012", "network version of Bigoni 2020".
- **`read.html?p=<slug>`, the reader.** One page for every paper. The slug is the PDF file name without `.pdf`.

## Layout
| Width | Layout |
|---|---|
| 1000px and wider | Two columns: the PDF on the left (about 55%), notes on the right |
| 700 to 1000px | The PDF full width; notes in a drawer that slides in from the right |
| Under 700px (phones) | Two tabs, **Paper** and **Notes**. Each note has a "p. 4" link that switches to Paper at that page |

The notes column copies the learned-computation stylesheet: white page, black Libertinus Serif, plain bordered tables, h2 with a black rule, MathJax for maths. There is one light theme. The fonts are served from the repo.

## The PDF viewer
Reuse catCafe's PDF.js viewer (`SelfStudy/viewer/`, PDF.js 4.0.379) and its message shim. The shim already sends `viewerReady`, `pageChanged`, `selectionText` and `pageText`, and accepts `openFile`, `setPage`, `requestCurrentPage`, `requestSelectionText` and `requestPageText`. Add one message, `highlightQuote`, which runs PDF.js's own phrase search to mark a quote on its page. Copy the viewer without its `.map` files (about 7 MB smaller).

Sync between the columns:
- Scrolling the PDF moves the notes to the first note on that page and marks it.
- Clicking a note's page link sends `setPage`, then `highlightQuote`.
- Selecting text in the PDF shows "copy as quote", which builds a note anchor to paste into the notes file.

## Notes format
One Markdown file per paper, `notes/<slug>.md`, rendered in the browser (marked + MathJax from cdnjs):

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

## Order of work
1. Skeleton, the viewer and one paper (Bigoni, Camera and Casari 2020) with notes that you check on a laptop and a phone.
2. Notes for the other five close reads.
3. The index diagram and offline saving.
4. Notes for the remaining papers.

## Not included
No accounts, comments or note editing in the browser: notes are edited as Markdown in the repo. No dark theme.
