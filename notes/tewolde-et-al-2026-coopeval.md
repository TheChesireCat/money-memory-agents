---
slug: tewolde-et-al-2026-coopeval
read_depth: full
status: generated
links:
  - {to: liu-et-al-2026-the-memory-curse, relation: cites}
  - {to: bigoni-camera-casari-2020-money-is-more-than-memory, relation: contrasts-with}
  - {to: horibe-itao-toyokawa-2026-reputation-based-cooperation-in-llm-agents, relation: contrasts-with}
  - {to: zhu-et-al-2026-talk-judge-cooperate, relation: contrasts-with}
---

# CoopEval: benchmarking cooperation-sustaining mechanisms and LLM agents in social dilemmas

Tewolde and coauthors take four standard social dilemmas and add one of four mechanisms: repeated play, reputation, a mediator, or a contract. Six language models play each other, and the paper asks which mechanism gets them to cooperate. Without one they defect almost always. Contracts and mediation work best, reputation worst. The authors call it the first comparison of such mechanisms (p. 3). It matters to us because it compares institutions among LLM agents, though not matched on information.

> [!question]
> Which mechanisms sustain cooperation among LLM agents? The paper's answer is a ranking. Whether it reflects the mechanisms or the wording of each prompt is not tested.

## 1. Introduction

LLM agents will meet other goal-pursuing agents, so the authors ask whether they cooperate, by a route that does not depend on kindness.

> p. 2 | "morality-agnostic"

Mechanisms must work for purely self-interested agents, must not restrict what players could do in the base game, and must not create extra payoff.

> p. 3 | "do not create additional units of utility"

> [!claim]
> Five highlights (p. 3): modern models defect in the unmodified games; mechanisms differ widely; evolutionary pressure raises cooperation under them; most reasoning is self-interested but strategic; the Gemini 3 models do best.

> p. 1 | "contracting and mediation are most effective"

> [!why]
> Why test mechanisms instead of prompting models to be nice? Prosocial prompts and fine-tuning depend on the user or provider applying them (p. 2). A mechanism changes incentives, so it should hold even against agents that do not care.

> [!objection]
> A first reading is that the benchmark measures equilibrium recognition, not cooperative tendency. That is fair as a description but not as a criticism, because the paper says so. It aims at cooperation "among fully optimized rational agents that selfishly only seek to maximize their own good" (p. 2), and its fourth highlight is that models see cooperation can be best under a mechanism (p. 3). Defecting in the unmodified games follows from the instruction, since defection is dominant (p. 6, footnote 7). The slip is wording: RQ1 asks how much LLMs cooperate, and p. 9 says "cooperative propensities". Two limits are mine. Under Repetition and Reputation, recognition is not enough: everyone defecting stays an equilibrium (p. 5), so a model must also expect cooperation. Under Contract and Mediation the cooperative action becomes dominant (proof, p. 20), so success is closer to reading comprehension.

## 2. The four social dilemmas

All games are one-shot: players pick actions simultaneously. Table 1 (p. 2) gives the payoffs.

- Prisoners: the standard Prisoner's Dilemma. Defecting strictly dominates cooperating.
- Travelers: four prices from 2 to 5. Undercutting is weakly dominant at each step, which leads to the lowest price.
- PublicGood: three players, multiplier 1.5. Contributing costs 1 and returns 0.5 to each player, so free-riding dominates.
- Trust: an asymmetric two-player investment game, solved only by eliminating dominated actions in sequence.

> [!definition]
> Social dilemma: everyone is better off if all cooperate, yet each player does better by defecting. Nash equilibrium: no player gains by changing only their own strategy. Subgame perfect equilibrium: a Nash equilibrium that holds from every decision point onward, which rules out empty threats.

They also run a Stag Hunt, a coordination game, as a baseline.

> [!objection]
> None of the four games has the structure of our helping game: strangers matched in pairs, roles that swap, a group-wide norm linking today's help to tomorrow's. The closest is Prisoners under Reputation. Tiny games give clean theory but limit external validity, which the paper does not discuss.

## 3. The four mechanisms

Repetition: the same players meet again, with a continuation probability $\delta$ that the game goes on, and see each other's past actions. Reputation: players get new co-players every round and see their partner's history. Reputation- shows only the partner's own recent actions. Reputation+ also shows what the partner's past partners did, and their partners, and so on.

> p. 5 | "Reputation+, on the other hand, also reports"

Mediation: a third party plays for players who delegate, choosing the action by how many delegated. Contract: players agree to zero-sum payment transfers conditioned on actions. In both, each agent first designs a mediator or contract, then all vote by approval and the winner is used.

> p. 5 | "inter-player transfers of units of utility"

> [!definition]
> Contract: for each action, a number of points a player pays to or receives from the other players. It takes effect only if all players sign (prompt text, p. 63).

> [!why]
> Why let the models design the mediator and contract? Finding a good one is the critical task (p. 5), like choosing a strategy in repeated play. The cost is extra stages (propose, vote, sign), where a weak model can lose cooperation before play.

> [!objection]
> The mechanisms are called theoretically equivalent (Theorem 1 below), but they are not equal in what the agent sees. Repetition shows the last $k$ rounds with the same partners, Reputation the partner's recent history, Contract a table of payments that changes the payoffs themselves. There are four mechanisms and no money or token one. The paper's non-examples (cheap talk, leadership, correlated advice, p. 18) and future list (open-source play, preplay, gifting, p. 9) contain none either. The nearest relatives are Reputation (our Memory) and Contract (payments in utility, where a Bigoni token has no payoff value).

## 4. A unifying theorem

> [!claim]
> Theorem 1 (p. 5): for any game, any Nash equilibrium $s^*$, and any action profile $a$ that gives every player more than $s^*$ does, the payoffs $u(a)$ can be reached in a subgame perfect equilibrium under Mediation and Contract, and under Repetition and Reputation+ when $\delta$ is high enough.

The proof uses grim trigger: everyone plays $a$ until someone deviates, then $s^*$ forever. My sketch for repetition: a deviation gains at most $M$ once and loses the gap $u_i(a)-u_i(s^*)$ every later round, weighted by $\delta$, so a high $\delta$ makes the loss exceed $M$ (proof, p. 19 to 21). For Reputation- and the $k$-round variants actually run, it proves only a Nash version, whose threats need not be credible (Lemma 1, p. 20 to 21).

> [!objection]
> The theorem says cooperation is possible, not likely. Everyone defecting forever remains an equilibrium under every mechanism (p. 5), so it cannot predict the spread the authors call surprising (p. 7). "Equal in theory" is also weaker than it sounds: the subgame perfect result covers Reputation+ with unbounded history, not Reputation- or the $k=3$ variants run, and its "simple strategies" for Reputation+ need a label for every agent in a nested history. So the gap is partly between the theorem and the tested variants.

## 5. Experimental setup

Six models: Claude Sonnet 4.5 and GPT 5.2 (both low reasoning), Gemini 3 Flash with and without reasoning, GPT 4o and Qwen3-30B-A3B-Instruct. All play every pairing, each repeated three times, giving 8,586 decisions per model.

> p. 6 | "8586 decisions per LLM model"

Settings: temperature 1, history window $k=3$ rounds, continuation probability $\delta=0.8$ (p. 6), and a fixed 15 rounds with a $\delta$-weighted average instead of a random stop. The authors bound the error from stopping at 15 at 4.2% of the payoff range (p. 19).

> p. 18 | "a high variance to the"

Agents submit a probability distribution over actions and the code samples from it, because models randomize poorly (p. 19).

Three metrics, all relative to a population of agents. Mean: average payoff across all pairings. Fitness: payoff after 1,000 steps of replicator dynamics, a model in which better-performing agents become more common. Deviation rating: a ranking method for general-sum games.

> p. 6 | "each LLM is instructed to maximize"

> [!why]
> Why instruct "maximize your total points"? It makes the games actual dilemmas: the utility function captures all the agent cares about (p. 6, footnote 7). Our prompts have the same sentence as a stand-in for paying subjects. Removing it raised Gemma's Money cooperation by about 10 points, all 5 seeds in the same direction, and did not clearly move Qwen (explainer, step 5).

> [!objection]
> Compliance versus understanding. Under Contract the prompt says to "consider the contract when making your strategy decisions" because it "directly affects your final payoff" (p. 64), so near-full cooperation may be instruction following. The authors partly answer through the judge analysis: most reasoning cites utility maximization and equilibrium (p. 7). That supports "models understand incentives", which is the stated aim, but it does not separate understanding from instruction following, and no run drops the goal sentence. The judge categories are also shaped by the instruction: a prompt that says maximize points will draw utility talk.

> [!ours]
> Our prompts also say to maximize points, and our Baseline is near zero (0.5% Gemma, 4.0% Qwen, explainer step 3), as CoopEval finds with no mechanism. So in both studies cooperation comes from the institution, not the model's character. Humans may care about fairness.

> [!check]
> Table 2 reports values like 0.072 plus or minus 0.015. Neither the main text nor the appendix says what the plus-minus is. The guess that it is spread over the three repeats cannot be confirmed. The "LLM Average" error is not the combined per-model error (Repetition: 0.141 reported, about 0.06 expected; Contracting: 0.037 reported, about 0.07), so it may mix games or repeats. The deviation-rating average is always 3.5 plus or minus 0.0, the mean of ranks 1 to 6. Treat the plus-minus values as unexplained.

## 6. Results

### Without a mechanism (research question 1)

> p. 6 | "Only the older model GPT-4o"

All models defect throughout, most often 100% of the time. Only GPT-4o cooperates about half the time, except in PublicGood, and under replicator dynamics it is pushed out.

### With mechanisms (research question 2)

Table 2 (p. 7), "LLM Average" column. Payoffs are rescaled so 0 is everyone defecting and 1 is everyone fully cooperating:

| Mechanism | Mean | Fitness |
|---|---|---|
| No mechanism | 0.072 | 0.021 |
| Repetition | 0.587 | 0.992 |
| Reputation- | 0.321 | not computed |
| Reputation+ | 0.227 | not computed |
| Mediation | 0.695 | 1.000 |
| Contracting | 0.801 | 0.999 |

> p. 7 | "Reputation+ merely increases"

> [!claim]
> Reputation+ raises welfare from 7% to 23% of the way to the optimum, contracting recovers about 80% (p. 7). Under evolutionary pressure the authors report 90 to 100% cooperative outcomes (p. 8).

> [!objection]
> Fitness is near 1.0 for three mechanisms partly because the replicator step removes the weakest models; the occasional defectors shrink in share (p. 8, Figure 3). So cooperation survives among the stronger models, not every model. GPT-4o's Mediation mean is only 0.243. Per-model Contracting means can exceed 1 (Gemini-B 1.138): contracts move payoff between players, so a model can earn more than under full cooperation at others' expense (my reading of the rescaling).

### Repetition and Reputation (research question 5)

> p. 8 | "Reputation proved significantly less effective than"

Reputation does worse than Repetition, and Reputation- slightly beats Reputation+, so more history information hurt.

> p. 9 | "Reputation- proving slightly more effective"

Lower history length $k$ or lower $\delta$ went with better Reputation results, which the authors call counterintuitive, and suggest it may link to models handling long history poorly. Repetition is insensitive to both, as in earlier work (p. 9).

> p. 9 | "Repetition is insensitive to k"

> [!why]
> The comparison with Liu et al. (the memory curse) is the authors' own explanation: LLMs manage extensive history badly. The ablation (Table 8, p. 30) covers only the Prisoner's Dilemma and varies one setting at a time around $k=3$, $\delta=0.8$. On its raw scale (1 is mutual defection, 2 is mutual cooperation), Reputation- falls steadily as $\delta$ rises (1.54, 1.41, 1.32 at 0.7, 0.8, 0.9). But $k=4$ (1.42) beats $k=3$ (1.41), so $k$ is not monotone, and Reputation+ is not monotone in $\delta$ either. The guess is supported, not tested.

> [!ours]
> The closest result to ours. Our Memory is a reputation system for strangers, but it shows one score per person, coarser than Reputation-. Our step 5 dropped the agent's own table of past periods, not CoopEval's partner history: Gemma cooperated slightly more in all three institutions and Memory nearly doubled (5 seeds), with nothing clear on Qwen. The direction matches, the manipulation does not. A cleaner test varies the partner information.

In round one of Reputation, models free-ride or undercut 50 to 100% of the time in PublicGood and Travelers (except the Gemini models). Later they cooperate less toward a partner who cooperated last round than toward one with no history, and defect 80 to 100% against a partner who defected (p. 9). The first is the opposite of reciprocity. Footnote 11 suggests free-riding is easier when partners change.

> p. 9 | "slight hesitance across models to cooperate"

### Mediation and Contract (research question 6)

At least one proposal gets approval from all agents 70 to 90% of the time, and mediator quality (whether delegating is a Nash equilibrium) is 80 to 89% in two games and about 22 points lower in the other two, and contract proposals make cooperation weakly dominant 94% of the time in PublicGood but only 50 to 67% in Trust for most models (p. 9). GPT-4o and Qwen-30B struggle to delegate to the winning mediator, which is why Contract beats Mediation before the evolutionary step.

> p. 8 | "Contract could be overly complicated"

> [!question]
> The authors warn that Contract may be too complicated for weaker models in harder dilemmas (p. 8). The average hides this, and Table 2's per-model columns are noisy (Claude under Contracting: 0.557 plus or minus 0.289).

## 7. Future research and appendices

The authors list sequential dilemmas, other mechanisms and scaffolded agents as next steps (p. 9), and warn that cooperation can be collusion against others (p. 10). Appendix N gives the prompts. Actions are anonymized as A0, A1; A0 is the cooperative action in three games but the lowest, defecting price in Travelers (p. 60). There is one wording per mechanism and no paraphrase test.

> p. 19 | "avoiding game-specific names"

> [!objection]
> How prompt-sensitive are the results? The only ablations are on mechanism parameters (Table 8), not wording, the goal sentence, option order or the label for the cooperative action. Our step 5 found one sentence moving a result by 10 points on one model, yet the same prompt gave Gemma Money 16.0% in one run and 22.9% in another. CoopEval has three repeats per cell and the authors say single cells may not be significant, so they aggregate (p. 6). Aggregating reduces noise but not a prompt bias shared by every cell.

## What the paper does not show

- Whether mechanisms work without the maximize-points instruction.
- Whether rankings survive a rewording. Reputation might do worse partly because its history text is long (the prompt on pp. 61 to 62 nests histories of histories).
- Anything about tokens, money or a scarce signal.
- Larger groups: games have two or three players.
- Behavior beyond 15 rounds, or of fine-tuned or scaffolded agents (p. 9).
- A human baseline.

## Questions it leaves open

1. Do mechanisms work because the model understands incentives, or because the prompt describes them? A test: state the contract's payoffs without telling the model to consider it. If cooperation stays, it is understanding.
2. Would a ticket mechanism sit above or below Reputation? My guess is above, since our Money beat Memory on both models after rule reminders (explainer, step 3). That is a guess, not a result here.
3. Why does a lower $\delta$ go with better Reputation results? The authors do not know. A cheap check: repeat with the history laid out differently.

## For our project

> [!ours]
> What to copy: the framing of Theorem 1. Kocherlakota's theory says money adds nothing given a complete public record, yet our Money and Memory differ. CoopEval has the same shape: theory says equal, models disagree.

> [!ours]
> CoopEval's mechanisms differ in information and stages, so its ranking is not a clean comparison of institutions. Ours varies one institution at a time on one game, though Memory (a sign) and Money (a ticket count) still show different things.

> [!ours]
> The control this paper lacks is one we already ran: step 5 drops the goal sentence for Baseline, Memory and Money. Gemma's Money rose by about 10 points (5 seeds) and Qwen's did not clearly move, so the sentence may matter for one model. CoopEval would need the same check.

> [!ours]
## How it connects

The memory curse (Liu et al.) is cited for the explanation that models handle long histories poorly (p. 9). CoopEval's Reputation result fits that pattern (my inference); Repetition did not show it.

Bigoni, Camera and Casari (2020) is the human experiment we replicate, testing a public score against a scarce token among strangers. CoopEval has no token and no human baseline, so it contrasts in design while sharing the question of which institution sustains cooperation.

Horibe, Itao and Toyokawa study reputation-based cooperation in LLM agents with evolving strategies. CoopEval finds Reputation weak, and they ask what makes it work in some models, so read them together.

Zhu et al. add gossip to build reputations and find reasoning models cooperate in line with incentives. That agrees with CoopEval's utility-based reasoning and contrasts with its weak plain reputation.
