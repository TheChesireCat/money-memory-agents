---
slug: liu-et-al-2026-coopshift
read_depth: full            # full | skimmed | abstract
status: generated
links:
  - {to: liu-et-al-2026-the-memory-curse, relation: extends}
  - {to: tewolde-et-al-2026-coopeval, relation: builds-on}
  - {to: bigoni-camera-casari-2020-money-is-more-than-memory, relation: contrasts-with}
---

# CoopShift: post-training amplifies the memory curse in LLM cooperation

**Pair note.** This paper is the second of a pair by the same group. Read the note on the memory curse paper first. That paper found that agents shown more past rounds often cooperate less. This one asks a new question about the same effect: where does it come from along a model's training? It compares, inside each of seven model families, a pretrained base model, a version fine-tuned on demonstrations, and a version trained further on preferences or rewards. It also adds seven games with payoff sweeps, a one-shot comparison, and tests that give different models the same past records. What it adds is the training-stage axis and the payoff axis. What it gives up is the mechanism work (reasoning traces, sanitization, fine-tuning) that made the first paper convincing.

> [!question]
> Does expanding visible history lower cooperation more in post-trained checkpoints than in their pretrained base, and is that gap caused by post-training?
> From the paper, the first part is shown on average; the second is not tested, because stages are compared as released, not trained by the authors.

## 1. Introduction

The setup is a within-family comparison. For each of seven lineages the authors take three released checkpoints: Base (pretrained), SFT (supervised fine-tuning on demonstrations) and Aligned (further optimised on preferences or rewards, by direct preference optimization, reinforcement learning from human feedback, or a group-based reinforcement method). The prior paper's definition is reused, but memory is pinned down.

> p. 2 | "Here, memory means the interaction record visible at each decision."

So memory is again what the agent sees of the game so far, not a separate store. They call a larger short-to-long-history decline in post-trained models amplification. The headline: going from a two-round to a forty-round window lowers cooperation by about 8 points at SFT and 11 at Aligned, against about 1 at Base (p. 2; Table 3, p. 5).

> [!claim]
> Post-training amplifies the memory curse. The paper's own wording is carefully limited to its panel of six binary games and its released checkpoints.

## 2. Experimental design

- **Panel:** 21 checkpoints (7 lineages times 3 stages), such as OLMo-3-7B, SmolLM2-1.7B, Zephyr-7B, Tulu-3-8B, InternLM2-7B, DeepSeekMath-7B and Nemotron-Cascade-8B (p. 3, Table 7 on p. 14).
- **Games (7):** Public Goods, Common-Pool Resource, Donation Prisoner's Dilemma, Volunteer's Dilemma, Assurance, Traveler's Dilemma and Trust. Each has payoff settings, 84 in all. Groups have two to five players (Appendix C, pp. 15 to 18).
- **Play:** copies of one checkpoint play each other.

> p. 1 | "Copies of each checkpoint play one another for 200 rounds"

- **History:** visible history capped at two rounds (HL2) or forty (HL40), with five seeds per setting; the prompt states a 99% chance of another round, but recording stops at 200 (p. 4).
- **Groups:** fixed. The appendix says so when contrasting itself with a study using anonymous eight-person groups.

> p. 13 | "we instead compare caps of two and forty in fixed groups"

- **Measure:** the share of decisions taking the designated cooperative action, averaged over players, rounds, seeds and payoffs; Traveler's Dilemma uses a normalised claim instead (p. 4).
- **Sampling:** temperature 0.7, top-p 0.8, top-k 20.

> [!why]
> Why self-play with copies? It makes the group a clean property of one checkpoint, so stage effects are not mixed with partner effects. The paper says the cost: changing stage replaces both the focal player and its partners and changes the histories (p. 4). That is why section 5 adds fixed-record tests.

> [!objection]
> Games are repeated with the same partners, as in the first paper, so this is direct reciprocity among copies of one model. Nothing here tells us what happens with strangers. Not addressed in either paper's design.

## 3. Cooperation rates and payoff responses

At HL40, post-trained models cooperate less than Base in every symmetric binary game at every payoff level shown.

> p. 4 | "In every symmetric binary game, SFT and Aligned are below Base at all four displayed payoff values"

Across full configurations SFT is below Base in 66 of 68 and Aligned in 64 of 68 (p. 4). In Public Goods, for example, mean cooperation at the most generous return is 59.8% for Base and 43.2% for SFT (Table 2, p. 5). Cooperation also falls faster for post-trained models as cooperation gets costlier. A straight-line fit over the four payoff values gives a drop of 9.8 points for SFT and 10.5 for Aligned in Public Goods, against 2.9 for Base (Table 2, p. 5). The Traveler's Dilemma goes the other way: post-trained models claim higher amounts than Base.

> [!objection]
> Base is sometimes flat because it ignores the payoffs, not because it is robust. In Table 11 (p. 21), SmolLM2 Base cooperates 99.8% to 100.0% in Public Goods at every return, and Tulu and DeepSeekMath Base are near 98.5% to 98.9%. SmolLM2 Base is also at 99.1% to 99.8% in every other binary game (Tables 12 to 15, pp. 22 to 25) and at 3.6% to 4.4% of the claim range in the Traveler's Dilemma (Table 16, p. 26). That looks like a fixed answer, not a response to payoffs (my inference). Such a model shows "no curse" and "no payoff response". The paper does not test whether Base understands the game.

> [!objection]
> The headline level result is a mean over opposite signs. In Public Goods at HL40 (Table 11, p. 21), SFT is 48 to 72 points below Base for SmolLM2, DeepSeekMath and Tulu, but above Base at all four payoffs for Nemotron (+47.2 to +30.6) and Zephyr (+8.9 to +2.9). That is why "differences between lineage averages account for 90.8%" of the variance in the HL40 SFT-minus-Base gap in Public Goods, and 89.8% in the Common-Pool game (Table 9, p. 19). The gap mostly records where each Base starts.

> [!why]
> Why sweep payoffs and not use one setting? A single payoff could hide that a stage cooperates less only when cooperation is cheap. The sweep gives a slope and a level. The paper explains this (p. 4, "Responses to changing payoffs").

## 4. Post-training amplifies the memory curse

For each lineage, the history change is the HL40 rate minus the HL2 rate; amplification compares those changes between stages.

> p. 5 | "its decline exceeds Base’s by 6.93 pp"

Here "pp" means percentage points. The numbers, mean and spread across seven lineages (Table 3, p. 5): Base loses 1.17 (standard deviation 3.92), SFT loses 8.11 (5.46) and Aligned loses 10.93 (6.40). SFT minus Base is negative in 6 of 7 lineages, with an exploratory 95% interval of about negative 13.7 to negative 0.2. Aligned minus SFT is 2.82 points with an interval that crosses zero.

> p. 5 | "Most of the average amplification is already present at SFT"

> [!objection]
> The evidence is seven lineages, and the SFT interval comes close to zero (upper end negative 0.19). The authors label the intervals exploratory. Lineages differ in size (1.7B to 8B), recipe and data. The result is a pattern across families, not a precise estimate.

> [!objection]
> "Most amplification is already at SFT" rests on two lineages. In Table 8 (p. 18), SFT-minus-Base is negative 15.2 for OLMo and negative 16.2 for SmolLM2, which together supply about 4.5 of the 6.93 mean (my arithmetic). Aligned-minus-SFT is negative in 6 of 7 lineages (Table 3), so Aligned adds a little almost everywhere. In Nemotron the extra decline comes at RLHF (negative 13.7 against negative 4.9 at SFT), and the case study shows it shrinking again at later stages (Table 18, p. 28).

> [!objection]
> The measure itself is level-dependent. The history change is a difference in rates, so a Base at about 99% in every game has little room to rise and a Base near the floor has little room to fall. "Base shows no curse" is partly a ceiling and floor effect. Partly addressed: InternLM2 and Nemotron Base, at middling levels, do decline (7.6 and 6.0 points, p. 9).

> [!objection]
> Is post-training the cause or just correlated with model version? The checkpoints are released models, not trained for this study, so stages differ in data, objective and recipe at once. The paper says so.

> p. 7 | "Training recipes also differ across lineages."

Not tested by intervention. The Nemotron case study (seven stages) helps a little: all six post-Base checkpoints decline more than Base, yet a later stage that rewards instruction following raises mean cooperation (p. 6).

> [!why]
> Why not stop at three stages? Because the Base to SFT to Aligned story could hide a late reversal. The Nemotron study shows levels can recover while the history decline stays stronger (p. 6).

One lineage is a clear exception: InternLM2's post-trained declines are smaller than Base's (p. 18, Table 8). Base itself declines for InternLM2 (7.6 points) and Nemotron (6.0).

> p. 9 | "Some Base checkpoints therefore respond to history."

The mechanism offered is only a suggestion.

> p. 6 | "Post-training may change this balance between withdrawal and recovery."

> [!check]
> Not checked: the withdrawal and recovery idea is not measured anywhere in the paper. There is no reasoning-trace analysis, no sanitization and no tuning probe like the first paper's.

## 5. Cooperation across interaction settings

### 5.1 Aligned against SFT, one-shot and repeated

In one-shot decisions Aligned often cooperates more than SFT. In repeated play at HL40 the sign flips in several games.

> p. 7 | "A one-shot cooperation advantage can thus disappear when checkpoints actually interact."

In Volunteer the Aligned-minus-SFT gap falls by 9.91 points with all seven lineages decreasing; in Public Goods it moves from plus 8.62 to minus 0.77 with a spread of 20.4 (Table 4, p. 7).

> [!objection]
> The spreads (20.00 for the Public Goods change) are larger than the means, and Trust moves the other way. Only Volunteer is consistent. The title claim here is about averages, and most games are noisy. The authors admit directions vary (p. 7).

### 5.2 Future-round instructions and the same past records

Here different models receive the same scripted records, so histories no longer differ by stage. The prompt either says this is the final round (FINAL) or gives the 99% continuation and long-run goal (CONTINUE). Continuing raises restraint in the Common-Pool game by 15.1 points and lowers Traveler's Dilemma claims by 12.6 (Table 5, p. 8). In Public Goods, the average is near zero because SFT rises and Aligned falls.

The most relevant test for us shows or hides past records in Public Goods.

> p. 8 | "Showing past records lowers mean contribution at both stages."

Under CONTINUE, showing records cuts cooperation by 16.3 points at SFT and 22.0 at Aligned; under FINAL, by 15.7 and 12.0 (Table 6, p. 9). The order of the two stages reverses between frames, but the difference of differences has an interval that includes zero.

> p. 14 | "Our PGG comparison shows or hides past records, which also changes prompt length."

> p. 8 | "Removing records also shortens the prompt."

> [!objection]
> The authors admit twice (p. 8, p. 14) that hiding the records also shortens the prompt. The first paper's sanitization test would separate length from content, but this test does not, so the 12 to 22 point drops cannot be called content effects. Partly addressed: the final-round frame still shows a drop although defecting pays in the last round (p. 9). But those FINAL drops (15.7 and 12.0) come with spreads of 21.9 and 32.0 across lineages, so the claim is weaker than it reads.

> [!why]
> Why test a final-round frame at all? In a last round, withholding always pays, so any effect of records there cannot come from planning ahead. The authors use this to say the records change choices independently of the future (p. 9). A fair point, though it shows only that records matter, not which part of them.

## 6. Related work and 7. Discussion

Related work places CoopShift next to CoopEval (repetition, reputation, mediation, contracts) and the first paper. The discussion repeats the headline and adds a limit on Base.

> [!why]
> Why stress that most amplification is already at SFT? It points at demonstration training, the stage where models learn to follow instructions and be agreeable, as the place to look. The paper gives no mechanism for why demonstrations would do it.

## What the paper does not show

- **A causal effect of post-training.** Released checkpoints differ in many ways at once.
- **Why.** The only mechanism is a single suggested feedback loop (p. 6).
- **Length against content.** The shown-versus-hidden test changes both.
- **That post-trained models cooperate less in general.** The level gap flips sign across lineages in Public Goods (Table 11).
- **Strangers or networks.** Groups are fixed.
- **Large or closed models.** All checkpoints are 1.7B to 8B, while the first paper used up to 120B; whether a larger model resists is open.
- **That Base is robust.** Some Base models are flat because they always cooperate (p. 21).

## Questions it leaves open

1. Does the amplification hold for the models we use, which are post-trained 14B and 27B chat models? Their recipes mix demonstration tuning and reward training, so which stage they resemble is not known. Settle it with a Base arm, if the Base model can follow our menu (our step 1 probe showed chat models already struggle as Blue).
2. Is the SFT stage the cause? A controlled test would fine-tune one base on demonstrations with and without cooperative examples.
3. Does reasoning matter here? The first paper says explicit reasoning amplifies the curse; this paper asks for a rationale from every model and does not vary it.

## For our project

> [!ours]
> Prediction: Gemma 3 27B and Qwen 2.5 14B are post-trained chat models, the regime where this paper finds the largest decline, so a history table should lower helping. Step 5 matches for Gemma: without the table, Baseline rose 4.2 points, Memory 6.5 (7.7% to 14.2%) and Money 5.2, with p of 0.13, 0.0625 and 0.13 at 5 seeds. The table is in every treatment, so this is not a Memory effect. Qwen showed nothing clear (+1.7, -2.2, -3.0).

> [!ours]
> Our "no history table" arm is the same design as this paper's hidden-records test, with the same weakness: it shortens the prompt too. Add a table of the same length filled with neutral rows, and a version limited to the last 2 periods.

> [!ours]
> Scale the expectation. This paper reports 12 to 22 point drops in Public Goods; we saw +5 to +6.5 for Gemma. Our baseline is already low, and our partners change every period, so we expect a smaller effect.

> [!ours]
> The closest of this paper's games to our helping game (a helper pays a cost, the other gains) is the Donation Prisoner's Dilemma, with three fixed players. Its HL40 cooperation is 54% for Base, 13% for SFT and 9% for Aligned (Table 2, p. 5), the same range as our Memory and Money levels (about 5% to 28% in step 3). The mapping is mine and the games differ in many ways, so use it only as a sanity check. Stopping-rule wording is a low-priority control: continuing instructions moved Donation-PD by 3.0 points and Public Goods by negative 0.5 (Table 5, p. 8).

## How it connects

**The memory curse (Liu et al.).** This paper extends it. It keeps the definition (lower cooperation with more visible rounds), moves from seven current models to 21 released checkpoints, and swaps the mechanism tests for a training-stage comparison and payoff sweeps. Together they say: the curse is real, it is about what the history contains, and it is stronger in post-trained models. Only the first paper has the content evidence; only this one has the stage evidence.

**CoopEval (Tewolde et al.).** Cited for the prompt style (probabilistic continuation, long-run objective, p. 4) and as the benchmark of cooperation-sustaining mechanisms.

**Bigoni, Camera and Casari 2020.** Their Memory treatment is a public score about strangers, shown to a helper only as positive or not. The memory here is a shared transcript of actions, payoffs and summaries for a fixed group of two to five copies of one model. The two should not be merged. CoopShift itself notes that the human memory experiment of Ma et al. used anonymous groups of eight and showed zero to four encounters (p. 13), which is closer to Bigoni's setting than either Liu paper. Our project sits between: a score about strangers, read by model agents, plus a private table of our own past periods.
