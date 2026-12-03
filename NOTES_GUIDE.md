# How to write a notes file

These notes sit beside each PDF in the reader. The person reading them wants to understand each paper deeply (on a flight, without internet), then give a 90-minute talk on which work our project replicates and why. **The notes must not just summarize.** Read the paper closely, ask why it does each thing, question its premises, try to answer those questions, and extend it: what would change if a choice were different, and what it means for our project.

## Our project, in brief
Our class project replicates Bigoni, Camera and Casari (2020), *Money is more than memory*, with LLM agents instead of human subjects. In a helping game among strangers, it compares no institution (Baseline), a public record of who helped (Memory) and tokens (Money). The full write-up of our experiments and results so far is the explainer page source: `../explainer/template.html` (relative to this repo, i.e. `projects/agent-networks/class-project/explainer/template.html`). Read its sections "The paper", "From the lab to a prompt" and "Our experiments, step by step" before writing the "For our project" parts. Our later steps put the game on fixed networks, so network papers matter to us too.

## File and front matter
One file per paper: `notes/<slug>.md`, where `<slug>` is the PDF name in `papers/` without `.pdf` (the list is in `papers.json`).

```markdown
---
slug: bigoni-camera-casari-2020-money-is-more-than-memory
read_depth: full            # full | skimmed | abstract
status: generated           # always "generated"; the human changes it to "checked"
links:
  - {to: kocherlakota-1998-money-is-memory, relation: tests}
---
```

`links` lists the other papers in `papers.json` this one connects to. Use one of these relations, read as "this paper ▸ relation ▸ that paper": `tests`, `extends`, `builds-on`, `copies-design-of`, `contrasts-with`, `applies-to-llms`, `answers`, `cites`. Only link to slugs that exist in `papers.json`.

## Anchors: tie claims to the PDF
An anchor is a one-line block quote with the PDF page and an exact quote:

```markdown
> p. 2 | "Theory views money as a crude monitoring system"
```

- `p. N` is the **PDF page index** as the viewer shows it (the first page of the file is 1), not the journal's printed page number.
- The quote is copied word for word from the paper: 5 to 20 words, inside one paragraph, not crossing a page break or a footnote. Short is better, because the reader highlights it with a text search.
- Put the anchor just before the note that discusses it. Every number, result or claim taken from the paper either has an anchor or a page reference in brackets, e.g. "(p. 14, Table 3)".
- Find pages with `python3 tools/check_notes.py --find papers/<slug>.pdf "phrase"`.

## Callouts
A callout is a block quote whose first line names its kind:

```markdown
> [!objection]
> The Memory treatment shows one score per person, not full histories.
> Kocherlakota's memory is much richer, so a failure of this score is not a failure of memory in his sense.
```

| Kind | Lead word shown | Use it for |
|---|---|---|
| `question` | Question. | What the paper asks, or a question we are left with |
| `claim` | Claim. | What the paper says it shows. Keep it separate from what it actually demonstrates |
| `definition` | Definition. | A term or symbol at first use |
| `why` | Why this way? | Why the authors made a design or modelling choice, with your best answer and whether the paper gives one |
| `objection` | Objection. | A doubt about a premise, method or inference, followed by an attempted answer: does the paper address it (with page), partly, or not at all? |
| `ours` | For our project. | What this means for our LLM experiments: a design choice to copy, a control to add, a result to compare |
| `check` | Not checked. | Something you could not verify from the paper |

## Structure
1. `# <Title>`, then 3 to 5 sentences in plain words: what the paper does and why someone should care.
2. One `##` section per section of the paper, **in the paper's order**, named in plain words with the paper's section number, e.g. `## 2. The game and the four treatments`. Include appendices that matter (instructions, proofs, extra results).
   - Explain slowly: what the authors do, how, and why.
   - Maths in LaTeX (`$…$` inline, `$$…$$` displayed). Define every symbol just below the equation.
   - Each section needs at least one `why`, `objection` or `question` callout. Close reads should have several.
3. `## What the paper does not show`: its limits, honestly stated.
4. `## Questions it leaves open`: each with your best attempt at an answer, or what evidence would settle it.
5. `## For our project`: concrete consequences for our LLM replication.
6. `## How it connects`: one short paragraph per linked paper, matching `links`.

## Writing rules
- Plain language and short sentences. No filler, no hype, no slogan lines.
- **No em dashes** (the checker rejects them). No `->` arrows; use ▸ if you need an arrow.
- Define every term and symbol at first use. No invented abbreviations or bare codes; write names out.
- Never invent numbers. If you are unsure of a figure, use a `check` callout.
- Separate what the paper **shows** (data, proofs), what it **claims**, and what **you infer**. Mark your own inferences as yours.
- Length: close reads 2,500 to 5,000 words; one-question papers 1,500 to 3,000; framing and set-aside papers 600 to 1,200.

## Before you finish
Run `python3 tools/check_notes.py notes/<slug>.md` and fix every ERROR. Warnings about punctuation are fine. Do not edit any other file and do not commit.
