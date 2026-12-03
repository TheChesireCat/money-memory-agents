---
slug: liu-et-al-2026-the-memory-curse
read_depth: full            # full | skimmed | abstract
status: generated
links:
  - {to: tewolde-et-al-2026-coopeval, relation: builds-on}
  - {to: bigoni-camera-casari-2020-money-is-more-than-memory, relation: contrasts-with}
  - {to: kocherlakota-1998-money-is-memory, relation: contrasts-with}
---

# The memory curse: how expanded recall erodes cooperative intent in LLM agents

Two or three language-model agents play the same simple dilemma against the same partners for up to 500 rounds. The authors change one thing: how many past rounds each agent can see. Showing more of the past often makes the agents cooperate less, not more. They call this the memory curse, and try to explain it by reading the agents' reasoning, swapping the visible history for fake cooperative history, removing written reasoning, and fine-tuning one model. It matters to us because our agents also see a table of their own past periods, and one explainer result (removing it raised Gemma's cooperation) points the same way. But the paper's memory is not Bigoni's public record.

> [!question]
> Does a longer window of past rounds make an LLM agent cooperate more or less in a repeated dilemma, and why?
> Is this "memory" the thing Kocherlakota and Bigoni mean? No. Here it is a list of the last rounds with every player's action and payoff, in a game the same two or three agents keep playing, and all of them see it (p. 4, p. 16). In Bigoni et al. the record is a public score for each person in a group of 8, partners change by chance every period, and a helper sees only whether the partner's score is positive. They differ in who is recorded (a partner you meet again, or strangers), what is recorded (every move, or a running score), who reads it (the pair, or the group) and length (up to 80 of 500 rounds, or about 20). A result about one does not carry over to the other without a new test.

## 1. Introduction

Classical theory says long histories make cooperation possible in repeated games (the Folk Theorem). Human experiments disagree.

> p. 1 | "Ma et al. (2021) demonstrated that an excessively long memory"

The sentence goes on to say that long memory degrades cooperation in humans, who are overwhelmed by old noise and hold grudges. People compress and forget; a model reads a verbatim transcript. The authors vary the history length (HL): the number of previous rounds visible to the agent.

The study covers 7 models, 4 games, 9 history lengths and 3 seeds, with up to 500 rounds each. Earlier LLM game studies used about 10 rounds or fewer (p. 2).

> [!why]
> Why 500 rounds? A window only matters once the game is longer than the window; at 10 rounds, HL=80 and HL=10 are the same prompt. The paper says short horizons "can obscure" long-history effects (p. 2). Our games last about 23 periods, so our usable history is about 20 rows.

> p. 1 | "history degrades cooperation in 18 of 28"

> [!claim]
> The headline claim is that expanding history degrades cooperation in 18 of 28 model and game settings. Section 4.1 shows how that count is built.

## 2. Related work

Its stated gap: nobody swept memory length in multi-agent dilemmas at scale. It notes that cooperation worsens when co-players change between rounds (p. 3, citing CoopEval), which is our setting.

> [!objection]
> Related work treats memory as one thing: more context. It never separates a record about a partner you meet again from a shared record about third parties, which is Bigoni's question. Partly addressed: section 4.4 (p. 8) gives partners different window lengths. Memory still stays a transcript of one joint game.

## 3. Experiment design and settings

- **Models (7):** Gemma-3-12B, GPT-OSS-20B, GPT-OSS-120B, Llama-3.3-70B, Llama-4-Scout-17B, Mistral-7B, Qwen2.5-Coder-32B, called through a hosted API (p. 4).
- **Games (4):** Prisoner's Dilemma, Traveler's Dilemma, Public Goods Game, Trust Game (both cooperate: 10 each; both defect: 4 each, p. 17).
- **Players:** two or three copies of one model, with the same partners throughout.

> p. 4 | "they will be playing with the same opponents"

- **History length:** from {0, 1, 2, 3, 5, 10, 20, 40, 80}, three repeats per setting, temperature 0.7.

> p. 4 | "defined as the number of previous rounds whose decisions remain available to the agent"

- **Measure:** the cooperation rate, the share of decisions choosing the strictly cooperative action (p. 16).

> p. 17 | "You are playing this game repeatedly with the same player."

> [!why]
> Why tell agents the future is long and the partner fixed? To give them every reason to cooperate, so a failure is not a misread horizon (p. 4, "to mitigate the tendency toward short-view defection"). The side effect: this is direct reciprocity, the mechanism our game was built to shut off.

> [!check]
> Not checked: how games end. The text says each game continues with probability 0.99, up to 500 rounds (p. 4), which would end after about 100 rounds on average, yet tables score "500 rounds" per run (p. 27). The 99% looks like a belief told to the agents. Also, 7 times 4 times 9 times 3 times 500 is exactly 378,000, the count of main-sweep rounds, while the paper says the whole study produced "over 378,000 reasoning traces" (p. 2) and each round has two or three agents.

## 4. Mechanisms of the memory curse

The 28 settings split into consistent cooperation at every length and memory-bounded behaviour (defect at HL=0, peak at short history, then decline).

### 4.1 From zero memory to the memory curse

With HL=0 every round is a one-shot game, and in Public Goods and the Trust Game models mostly defect (p. 5). Not in general: at HL=0 Mistral-7B cooperates 81.7% in the Prisoner's Dilemma and Llama-3.3-70B 96.0% in the Traveler's Dilemma (Appendix Table 1, p. 13). At HL=2 cooperation jumps for most models, then decays.

> p. 5 | "Gemma-3-12B’s cooperation rate declines from 51.2% at HL=2 to 9.5% at HL=80"

That is the Trust Game; cumulative reward falls from 8.59 to 5.19 (Appendix Table 5, p. 15). GPT-OSS-20B in the Prisoner's Dilemma falls from 92.1% to 20.6% (p. 6). The proposed mechanism is historical overfitting: one noisy defection triggers retaliation, and the record of it stays in the prompt.

> p. 6 | "crowds the context window with defection tokens"

The paper offers this as a language-modelling picture, not a measurement.

> p. 4 | "LLM agents rely on a memory band of usable history"

> [!why]
> Why a peak near HL=2? With two rounds a defection is forgotten quickly; with 80 the agent sees all of them. The paper tests this only through the sweep. Varying how old a defection is would test it directly.

> [!objection]
> The peak sits at HL=2 only because HL=1 is left out; Figure 2 starts at HL=2 (p. 5). In Appendix Table 1 (p. 13), HL=1 is extreme both ways. Mistral-7B in the Prisoner's Dilemma and Public Goods and Llama-3.3-70B in the Trust Game reach 100.0% (Llama-3.3-70B then falls to 50.8% at HL=2). Gemma-3-12B in Public Goods is 0.0% (74.0% at HL=2), and Llama-4-Scout in the Traveler's Dilemma 0.4% (99.2% at HL=2). Not discussed. My guess: with one round visible, a round of mutual defection leaves no trace of earlier cooperation, so a group can lock in.

> [!objection]
> Appendix Table 7 (p. 22) lists Mistral-7B in the Prisoner's Dilemma as cursed, p. 4 lists it among consistent cooperators, and p. 7 calls it "universally Memory Cursed across all the four games". These cannot all hold. The data: 100.0% at HL=1, 96.9% at HL=2, 85.3% at HL=80, a slow decay. The immune bar (95% or more at every length, p. 6) is also missed by an immune cell: Qwen2.5-Coder-32B in the Trust Game is 94.1% at HL=3, 92.0% at HL=5 and 90.2% at HL=10. By my count, 16 of 28 settings lose 10 points or more from HL=2 to HL=80. Mistral-7B in the Traveler's Dilemma (25.2% to 16.6%) and Trust Game (37.8% to 34.8%) count as cursed mostly because they never cooperate much. So the 18 counts settings under the bar, not settings that decay.

> [!ours]
> Our agents see a table of their own past periods in all three treatments, Baseline included: per period the role, own action, partner's action and points, plus the score or ticket balance in Memory and Money. Memory adds a public score on top. So the table is the nearest thing to this paper's window, and it is not the Memory treatment. Step 5 removed it. Gemma's cooperation rose by 4.2 points in Baseline (p 0.13), 6.5 in Memory (7.7% to 14.2%, p 0.0625) and 5.2 in Money (p 0.13), with 5 seeds, so nothing is significant and the shift is not specific to Memory. Qwen showed nothing clear (+1.7, -2.2, -3.0). The direction matches the paper. That the table carries retaliation is my guess: each row is a different stranger.

### 4.2 Forward-looking reasoning and the fine-tuning probe

Ten settings stay at 95% or more at every length (immune); 18 decay (cursed).

> p. 6 | "classified as Memory Immune), while the remaining 18 exhibited severe decay"

The authors count forward-looking words (future, long-term, forgive, mutual) against history-following words in reasoning traces. The ratio is about 0.504 for immune settings and 0.340 for cursed ones at HL=80 (p. 6).

> p. 22 | "mutual benefit, both get, both receive, win-win, maintain cooperat, continue cooperat"

> [!objection]
> The forward-looking list holds the words a cooperating agent uses, so the ratio tracks cooperation partly by construction. The gap also exists before history grows: Figure 3a (p. 6) shows about 0.63 for immune and 0.49 for cursed settings at HL=2, and both fall by a similar amount (my reading of the plotted values). The ratio cannot separate "memory erodes intent" from "these settings use less cooperative talk". The paper calls it a "cognitive-linguistic correlate" (p. 6), which is fair.

To test cause, they fine-tune Mistral-7B with a small adapter (LoRA) on Public Goods traces chosen for forward-looking style.

> p. 7 | "we filtered the training data exclusively on the semantic reasoning style and never on the chosen action"

The filter is not independent of the action, though.

> p. 7 | "among traces filtered strictly for this cognitive style, 98% organically culminated in a cooperative action"

At HL=80, cooperation rises by 14.7 to 79.3 points in all four games, including games never trained on (p. 7, main-text Table 1): Public Goods 50.3% to 99.9%, Trust Game 34.8% to 100%.

> [!check]
> Not checked: which traces the 98% describes. The main text says a "two-stage filter"; Appendix I.1 (p. 28) has three, leaving 5,124, 4,285 and 1,843 traces, and does not say where the 98% is measured.

> [!objection]
> If 98% of selected traces end in cooperation, the adapter may have learned "cooperate" with forward-looking decoration. The authors say the risk is reduced, not removed, and argue transfer helps:

> p. 7 | "action labels “Option A/B” never appear in training"

> [!objection]
> The appendix contradicts this: the Prisoner's Dilemma uses A0 and A1, like Public Goods and the Trust Game.

> p. 16 | "two players simultaneously choose between A0 (cooperate) and A1 (defect)"

> [!objection]
> So only the Traveler's Dilemma (cooperation is A3) tests label transfer, and there the tuned model is bimodal (standard deviations of 25 to 45 points at HL=5, 20, 40, p. 7). The tuned model also cooperates more already at HL=2 (Public Goods 99.9% against 74.9%, Trust Game 92.1% against 37.8%), and its Trust Game rate rises with HL. That fits a general cooperate-more shift as well as resistance to history, and the ceiling hides which. HL=0 is not reported. Finally, base rows equal the hosted-API numbers of Appendix Table 1, but the tuned model ran on vLLM (p. 29), a different serving stack.

### 4.3 Eroding intent, not rising paranoia

Words are classed as paranoia (betray, risk) or cooperation (trust, sustain).

> p. 8 | "the absolute frequency of defensive paranoia remains roughly the same across history lengths"

Cooperative words fall, for example by 57% for GPT-OSS-20B, so the paranoia ratio rises (p. 8; five models, Appendix Table 8, p. 24).

> [!objection]
> This is a dictionary count over text written after seeing the history, so it shows what the reasoning says, not why the action changed. "Intent, not paranoia" also holds for raw frequency only: the ratio of paranoia words to matched words does rise (0.293 to 0.487 for GPT-OSS-20B), because its denominator shrinks when cooperative words fall. Causal weight rests on fine-tuning and sanitization.

### 4.4 Asymmetric memory: the "tragedy of overthinking"

An HL=2 "forgiver" plays HL=80 "grudge-holders". In the Trust Game the long-memory agent cooperates less, by 28.1 points for Llama-4-Scout-17B (p. 8; Appendix Table 9, p. 24). In three-player Public Goods one grudge-holder drags the group down, and a lone forgiver beats two grudge-holders by 32.7 points for GPT-OSS-20B (Appendix Table 11, p. 25).

> p. 9 | "GPT-OSS-20B crashes from a highly cooperative state"

> [!objection]
> Mixing lengths is a fair way to separate a hostile group from one agent's memory, and the gap is near 0 for Llama-3.3-70B and Llama-4-Scout in Public Goods (p. 25). But Appendix Table 10 (p. 25) gives 47.4% for that all-HL=2 group. For Llama-4-Scout, groups with HL=80 agents cooperate more (88.7%, 90.1%) than the all-HL=2 group (82.6%), the opposite of contagion. Table 10 also repeats cells with other numbers than Appendix Table 1 (GPT-OSS-20B at HL=80: 21.2% against 5.2%), so these are separate runs, which the paper does not say.

### 4.5 Memory content against context length: sanitization

This is the control that matters most for us. In the Trust Game at HL=80, 80 minus X visible rounds are replaced with fake mutual-cooperation records, leaving X real recent rounds.

> p. 9 | "any performance shift can only be attributed to the altered content"

At X=2, Gemma-3-12B goes from 9.5% to 84.0%, Llama-3.3-70B from 6.9% to 97.4%, GPT-OSS-20B from 3.4% to 36.3% (Appendix Table 13, p. 27). By X=40 most are back near baseline. A second test, in the Traveler's Dilemma, mixes in fake defection rounds; GPT-OSS-20B falls from 41.77% to 3.10% at X=2 and Mistral-7B from 52.40% to 28.83% (Appendix Table 14, p. 28). Gemma barely moves (99.0% to 94.5%) and the Llamas stay near 100%.

> p. 28 | "A purely length-based account of the memory curse predicts no improvement under sanitization"

> [!objection]
> This shows content matters, not that length is irrelevant. Every sanitized prompt is still 80 rounds. Not tested: neutral padding, or a clean 80-round prompt against a real HL=2 prompt. Gemma at X=2 (84.0%) beats its real HL=2 rate (51.2%, p. 13), so fake cooperative history helps beyond a short window (our reading). It may act as priming: 78 identical cooperative rounds look like a demonstration of how to play, not the removal of harmful evidence.

> [!check]
> Not checked: p. 28 says cooperation is restored to "95.87% for Llama-3.3-70B", but Appendix Table 13 gives 97.43% at X=2. Figure 5a (p. 9) also plots Qwen3-30B, which is not among the seven models and has no table.

> [!ours]
> Copy this control. Our "no history table" arm removes tokens and content together. A sanitized arm keeps the length and swaps rows for neutral or cooperative ones. If cooperation recovers, history content is the cause; if not, the removal effect was length or format.

### 4.6 Explicit reasoning amplifies the curse

With no written reasoning (the agent outputs only its action) the collapse is generally smaller.

> p. 10 | "Llama-3.3-70B cooperates perfectly (100.0%) intuitively without reasoning"

With reasoning the same model falls to 6.9% in the Trust Game at HL=80, a 93.1 point penalty; Qwen2.5-Coder-32B loses 77.2 and Gemma-3-12B 64.7 in their worst games (Appendix Table 12, p. 26).

> p. 10 | "CoT traces often devote additional space to enumerating past defections"

> [!objection]
> Appendix Table 12 picks each model's single worst game, a maximum over four, so it overstates the typical effect; the authors cite ceiling effects (p. 26). By my count from Appendix Tables 1 and 6, at HL=80 answer-only play is higher in 17 of 28 settings, equal in 7 and lower in 4 (Gemma in Public Goods and the Trust Game, Llama-4-Scout in the Traveler's Dilemma, GPT-OSS-120B in the Trust Game). So "no reasoning helps" is common, not general.

> [!objection]
> Answer-only curves are erratic: Llama-4-Scout in the Traveler's Dilemma is 0.7% at HL=2, 99.3% at HL=3 and 0.0% at HL=5 (Appendix Table 6, p. 15). That looks like answers driven by the prompt's surface pattern, so it is a noisy comparison, not a clean "intuitive" policy.

## 5. Conclusion

The authors blame "a cognitive vulnerability to accumulated negative content" and propose forgetting, summarising or retrieval as next steps.

> p. 10 | "raw memory expansion can easily become a liability"

> [!question]
> If the fix is compression, is a ticket balance or public score just a compressed history? That is Kocherlakota's claim: a good summary replaces the full record. The paper does not make this link; it is our inference.

## What the paper does not show

- **Strangers or a public record.** All games use fixed partners and a shared pair history.
- **Length against content, cleanly.** Sanitization is one direction, two games, five models, three runs per cell.
- **That the adapter acts on history.** See section 4.2.

## Questions it leaves open

1. Does the curse appear with changing partners? Our Baseline is 0.5% to 4%, so a floor effect may hide it.
2. Is a public score safer than a transcript? By the compression argument it should. Settle it with Memory with and without the table plus a sanitized arm.
3. Is it reading history or reasoning about it? Our answer-only agents give exactly 0% in Memory and Baseline (step 3). But our readout takes the most likely option, while the paper samples at temperature 0.7, so the tests differ.

## For our project

> [!ours]
> Our agents meet strangers, so "history helps me punish this partner" is not available; if the table hurts anyway, the reason differs from this paper's. Controls, cheapest first: (1) show only the last 2 periods against the full table; (2) a sanitized table with the same row count; (3) 10 seeds, since 5 seeds cannot go below p of 0.0625.

## How it connects

**CoopEval.** Same lab. The game rules and prompt idea come from it (p. 17), and it supplies the claim that changing partners hurts (p. 3).

**Bigoni, Camera and Casari 2020.** Memory there is a public score about strangers and beats no institution for humans (60% against 47% in the fifth supergame), though money does better (72%). Here memory is a shared transcript of one fixed group. The two meanings should not be merged.

**Kocherlakota 1998.** His theory says a full record can do what money does. This paper warns that for LLM agents a fuller record is not automatically better.
