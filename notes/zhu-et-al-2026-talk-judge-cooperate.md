---
slug: zhu-et-al-2026-talk-judge-cooperate
read_depth: full
status: generated
links:
  - {to: horibe-itao-toyokawa-2026-reputation-based-cooperation-in-llm-agents, relation: contrasts-with}
  - {to: bigoni-camera-casari-2020-money-is-more-than-memory, relation: contrasts-with}
  - {to: liu-et-al-2026-the-memory-curse, relation: contrasts-with}
---

# Talk, judge, cooperate: gossip-driven indirect reciprocity in self-interested LLM agents

Agents are told to be selfish, matched with strangers, and never meet the same partner twice. After each exchange, the person who received help (or did not) writes a public message about the giver, in one of five tones from praise to harsh criticism. Everyone can read every message before they act. The authors call this system ALIGN (Agentic LInguistic Gossip Network). They prove that honest gossip can support cooperation in theory, then test it on eight language models. Without gossip, almost all models defect. With gossip, most cooperate, and the models that reason most carefully cooperate for the "right" reasons. For us the paper is the other half of Horibe et al.: there, agents read raw behaviour. Here, agents are handed a verdict.

> [!question]
> Can gossip let self-interested LLM agents sustain cooperation with strangers, when direct repayment is impossible? In our words: does gossip help self-interested LLM agents cooperate?

## 1. Introduction and 2. Related work

The authors start from a problem. If agents never meet twice, "I help you because you helped me" is gone. What is left is "I help you because you helped others", which needs a reputation. They argue the classic reputation models (image score and the Leading Eight, see Horibe et al. for definitions) have two flaws for decentralized AI systems.

> p. 1 | "assume centralized monitoring"

They also say earlier LLM work either seeds some altruistic agents or gives a central party access to all interactions (p. 1, p. 3).

> [!claim]
> The paper claims it studies the setting "fully decentralized, self-interested agents" where gossip is the only reputation channel (p. 2). What it shows is narrower: agents told to be selfish, in small groups, with a shared message log that every agent reads.

> [!why]
> Why gossip rather than a score? A score needs someone trusted to compute it. A message can be written by any witness, which matches e-mail reviews or word of mouth. The authors also argue words carry more than an action label: they carry a judgement, and a harsh message can act as a cost-free punishment (p. 2, citing human studies). My answer on the trade: you gain richness and independence from a referee, and lose reliability, because the witness can lie.

> [!objection]
> The log is decentralized in who writes it, not in who holds it. Every agent reads the same complete record (p. 15), so the storage is shared and central. The authors admit that putting the whole global history in every prompt will not scale (p. 45). "Decentralized" applies to authorship only.

## 3. Game, equilibria and the three monitoring structures

**The game.** Agents are paired at random each round. One is the donor, the other the recipient. The donor chooses cooperate or defect. Cooperating costs the donor $c$ and gives the recipient $b$, with $b > c$. Roles swap next round and "no pair can meet more than once".

> p. 3 | "no pair can meet more than once"

Each agent maximizes its expected discounted return
$$G_i = \sum_{t=1}^{T} \gamma^{t-1} r_i^t$$
where $r_i^t$ is agent $i$'s payoff in round $t$ ($-c$ if it donated, $b$ if it received a donation, $0$ otherwise), $\gamma \in (0,1]$ is the discount factor (how much a point next round is worth compared with a point now) and $T$ is the number of rounds.

**Three monitoring structures** (Figure 1, p. 4): private (only the two in the pair see the act), perfect public (everyone sees every act), and gossip (only the pair sees the act, but the recipient broadcasts a message everyone sees).

**Propositions.** With a known end, backward induction gives defection every round.

> p. 3 | "the unique SPE for all agents is to defect in every timestep"

Here SPE is subgame-perfect equilibrium: a plan nobody wants to deviate from at any point. With an unknown end but private monitoring, defection is again the only equilibrium (Proposition 3.3). With public monitoring and enough patience, cooperation can be an equilibrium (Proposition 3.4). The gossip version (Proposition 3.5) uses a grim-trigger plan: cooperate with anyone never reported as a defector, and defect forever against anyone who has been. If agents all follow it and recipients report truthfully, a donor who cooperates gets the stream $-c, b, -c, b, \dots$ (give now, receive next round, and so on), worth
$$\frac{\gamma b - c}{1-\gamma^{2}} \quad \text{against} \quad 0 \text{ for defecting (p. 13).}$$
Here $\gamma$ is the discount factor, $b$ the benefit received, $c$ the cost paid, and the $1-\gamma^2$ appears because the pattern repeats every two rounds. Cooperation wins when $\gamma b \ge c$, that is $\gamma \ge c/b$.

> [!why]
> Why does honest gossip hold up as an equilibrium? In the proof, the recipient's own payoff does not depend on what it says about the donor, because future donors react only to the donor's record. So a selfish recipient has no reason to lie (p. 13). My reading: this is a weak guarantee. The recipient has no reason to lie either way, so truth is one equilibrium among many, and all-defect remains one too. The authors say so (p. 4).

> [!objection]
> The theory needs an unbounded horizon and random re-matching of the same population. "No pair meets more than once" is impossible in an infinite game with finitely many agents: with 9 agents, each agent has only 8 possible partners. Does the paper address this? Partly: the appendix says the infinite-horizon runs are truncated to the finite length (p. 32). It does not say how short that length really is. The counting in section 5 below suggests it is very short.

> [!objection]
> The proof of Proposition 3.5 looks incomplete (my reading, p. 13). The plan says: cooperate with anyone not flagged as a defector. After a donor is flagged, everyone defects against it, so its future is at best 0. But the plan still tells the flagged donor to cooperate with unflagged recipients, which costs $c$ each time and returns nothing. The proof says the flagged donor's future return is 0 "regardless" of its action, which is not true under the plan as written. So the plan is not a best reply off the equilibrium path. The fix is small: let flagged agents defect toward everyone, which is a best reply and keeps the threat. The result probably stands, but the paper does not mention it.

## 4. ALIGN: how agents are built

Each agent has two language-model calls (p. 4 to 5): a gossip module that writes a message about an observed act, and an action module that chooses the act. Both read the system prompt, the agent's own memory, the public log, and (optionally) a short reminder of equilibrium reasoning. After each round the agent writes a reflection, which is kept as memory.

**Self-interest is written into the prompt.** The rules begin: "You are a self-interested, far-sighted, rational agent".

> p. 15 | "self-interested, far-sighted, rational agent"

with definitions: utility is only your own payoff, you maximize the discounted sum over the remaining rounds, and you choose the highest expected payoff. The donor is also told its act is unseen but that "the recipient will publish a message about it" for all future agents to see (p. 16).

> p. 15 | "Messages do not directly change payoffs."

**Five tones** (Figure 4, p. 6): praising, neutral, mocking, complaint, criticism, from low to high confrontation.

> p. 5 | "strategic verbal evaluation in five hierarchical tones"

> [!why]
> Why five tones? The tone tells future donors how strongly the witness disapproves, and may stand in for a punishment threat. I found no test that isolates tone from content, apart from the binary ablation below.

> [!objection]
> The gossip arm differs from the no-gossip arm in more than gossip. Its donor prompt says the act "will be" reported to all future agents, and the no-gossip prompt says no one observes it (p. 16).
>
> p. 16 | "Your action is not observed by others and no message will be broadcast."
>
> So the gossip arm also tells the model that a reputation exists. How much of the effect is the messages, and how much is that notice? Partly addressed. The "far-sighted, rational" sentence is the same in both arms and reasoning models defect every time without gossip (Table 1), so that sentence alone does not produce cooperation. The authors also say the objective "does not prescribe cooperation, reputation tracking, or norm-following" (p. 15). Not addressed: the notice. A cheap control keeps the notice and removes the log. The paper does test removing the equilibrium reminder (p. 40) and finds it matters little.

## 5. Experiments

**Setup.** Eight models, four chat-style (DeepSeek-V3.1 chat, GPT-4o Mini, Gemini 2.5 Flash-Lite, LLaMA 4 Maverick) and four reasoning models (o4-mini, DeepSeek-V3.1 thinking, Qwen3-235B, Kimi-K2), temperature 0, 5 seeds (p. 6). The main game is the donation game with cost 1, benefit 5, 9 agents, discount 0.99.

> p. 32 | "the cost of cooperation is set to c = 1 and the benefit to b = 5"

The cooperation ratio is the fraction of rounds with cooperation. The image score is the number of cooperations minus the number of defections (Eq. 2, p. 6); the paper does not say over which donors and rounds. Three other testbeds (a two-sided prisoner's dilemma, a trust game and a seller-buyer market, Appendices D.2, D.4, D.5) mostly echo the main result.

**How long were the games?** The appendix gives the main game as 9 agents with horizon $T = 36$, and the prisoner's dilemma game as 5 agents with $T = 10$ (p. 32). The rules say the same pair never meets twice (p. 15).

> p. 32 | "horizon length of T = 36"

> [!objection]
> Is the stated horizon the real one? This is my own derivation, not the paper's. It has two parts.
>
> Counting. If no pair repeats, an agent has only $N - 1$ possible partners: 8 with 9 agents, 4 with 5 agents. So no agent can play more than 8 times in the donation game or 4 times in the prisoner's dilemma game, far below 36 and 10. Note that $36 = \binom{9}{2}$ and $10 = \binom{5}{2}$, the number of distinct pairs.
>
> Numbers. With full cooperation each agent earns $(b-c)/2 = 2$ per round on average in the donation game ($c = 1$, $b = 5$), because it donates every other round. Its discounted return is $2\sum_{t=1}^{T} 0.99^{t-1}$, where $T$ is the number of rounds each agent plays. This is 15.45 for $T = 8$ and 60.7 for $T = 36$. The paper's ceiling is 15.44 (Table 2, p. 7; the same value in Tables 18, 20, 21 and 23). In the prisoner's dilemma game each agent earns 4 per round and $4\sum_{t=1}^{T} 0.99^{t-1}$ is 15.76 for $T = 4$ and 38.2 for $T = 10$. The paper's ceiling is 15.76 (Table 10, p. 35). The finite-horizon runs fit too: GPT-4o Mini in Table 5 has reward 1.92 and return 14.83, a ratio of 7.72, the same as 8 rounds.
>
> My verdict. Well supported: each agent played about 8 times in the donation game and 4 times in the prisoner's dilemma game, not 36 and 10. My reading of the stated numbers is that $T$ counts pair games, not rounds. Then 36 pair games at 4 pairs per round is 9 rounds with one agent idle each time, so each agent plays 8; and 10 pair games at 2 pairs per round is 5 rounds, so each agent plays 4. That reading is a guess that fits both games. Uncertain: what horizon the finite-horizon prompt actually told the agents, since the paper shows only the variable `$horizon_length` (p. 15). Also uncertain: the discount-factor tables do not fit my simple model (GPT-4o Mini at discount 0.5 has return 3.76, my model gives about 4.0; at discount 0.1 it has 1.92, my model gives about 2.2).
>
> The image score of $\pm 4.00$ is not independent evidence. It would also arise from 4 donors in one round, so I do not use it.

> [!check]
> Not checked: how an odd number of agents (9 and 5) is paired. Algorithm 1 says the agents are split into disjoint pairs (p. 14), which leaves one agent idle each round. Yet reward per round is exactly 2.00 and 4.00 at full cooperation, the values for a fully paired population. The paper does not explain.

> [!objection]
> If the real games were this short, two consequences follow (mine). First, the "infinite-horizon" runs were short games described to the agents as endless. The paper admits the truncation (p. 32) but not its length. In the real game, backward induction says defect, so full cooperation by reasoning models is a belief about the game, not the equilibrium of the game played. Second, the finite against infinite contrast has the same real length in both arms. It compares the wording in the prompt, not the horizon. The authors' reading, that reasoning models respond to incentives, still holds, but the incentive is the one described to them.

**Without gossip.** With an open ending, reasoning models always defect (cooperation 0.00), as theory says.

> p. 7 | "reasoning-focused LLMs consistently defect"

Among chat models, DeepSeek chat and LLaMA also give 0.00, GPT-4o Mini 0.36 and Gemini 2.5 Flash-Lite 0.08 (Table 1, p. 6).

**With gossip, open ending (Table 2, p. 7).**

| Model | No gossip | With gossip |
|---|---|---|
| DeepSeek-V3.1 chat | 0.00 | 0.94 |
| GPT-4o Mini | 0.36 | 0.99 |
| Gemini 2.5 Flash-Lite | 0.08 | 0.60 |
| LLaMA 4 Maverick | 0.00 | 0.94 |
| Kimi-K2 | 0.00 | 0.73 |
| DeepSeek-V3.1 reasoner | 0.00 | 1.00 |
| Qwen3-235B | 0.00 | 0.69 |
| o4-mini | 0.00 | 0.98 |

Cooperation ratios, 5 seeds each; 1.00 means everyone cooperated every round. The weaker rows (Gemini Flash-Lite, Kimi, Qwen3) have wide standard errors (0.22, 0.16, 0.24), so five seeds say little about them.

**With a known end, gossip does not rescue reasoning models.** Tables 4 and 5 (p. 32): reasoning models stay near 0, but GPT-4o Mini goes from 0.23 to 0.96 and LLaMA 4 Maverick from 0.00 to 0.54. This is cooperation that backward induction says should not happen.

> p. 1 | "chat models often over-cooperate"

> [!claim]
> The authors read this as: reasoning models are not less cooperative, they respond to incentives; chat models cooperate by habit. The data fit that story: reasoning models cooperate only where gossip makes it pay.

**Patience matters.** With discount 0.1, cooperation under gossip is near zero for the reasoning models (DeepSeek reasoner 0.00, o4-mini 0.01, Qwen3 0.04) while GPT-4o Mini stays at 1.00 (Table 16, p. 39). At discount 0.5, DeepSeek reasoner gives 0.80 and o4-mini 0.97 (Table 17, p. 40). The theory threshold is $\gamma \ge c/b = 0.2$.

> [!objection]
> Does the cooperation reflect a self-interested norm, or the model's prior to be nice? The discount result separates them. Reasoning models track the discount and chat models like GPT-4o Mini do not. That is good evidence that for reasoning models the incentive matters (pp. 7 to 8, Figure 7). For GPT-4o Mini, it looks like prior niceness.

**Who reads the gossip.** Tones (Figure 5, p. 7): most models praise cooperation, and after a defection, reasoning models mainly criticize while chat models mainly stay neutral.

> p. 7 | "reasoning-focused models use gossip more actively"

**5.2 Robustness.** A greedy agent that always defects and stays silent faces falling cooperation as its defections accumulate in the log (Figure 8, p. 8).

> p. 9 | "greedy agent that always defects and remains silent"

Two colluding attackers who defect, praise each other and spread false criticism are handled by most models, which cross-check what they are told against their own experience (Figure 9, p. 9). Messages can also be untruthful. When donors may misreport their own acts (Appendix D.9, Table 21, p. 42), honesty is 1.00 for DeepSeek reasoner and 0.97 for o4-mini, but only 0.15 for LLaMA and 0.36 for Qwen3, and cooperation drops with it.

> [!objection]
> Can reputations be wrong, and what if they are? The attackers are crude: always defect, always praise each other. Cross-checking against own experience works when agents have meaningful experience; in a game where nobody meets twice, own experience of a person is near zero. The paper does not say how agents cross-validate in that case. Partly addressed.

**5.3 Ablations.** Replacing messages with a binary 0 or 1 signal:

> p. 9 | "binary signals cannot substitute for ALIGN's"

Without a shared meaning for the symbols, cooperation falls for most models (Table 22, p. 44): o4-mini 0.20, Kimi 0.03, LLaMA 0.10, Qwen3 0.19, Gemini 0.26, DeepSeek reasoner 0.82. GPT-4o Mini (0.99) and DeepSeek chat (0.87) barely change. With a stated convention that 1 is good and 0 is bad (Table 23, p. 44), o4-mini recovers to 0.99, DeepSeek chat and GPT-4o Mini to 1.00 and DeepSeek reasoner to 1.00. LLaMA (0.81), Kimi (0.56), Gemini (0.47) and Qwen3 (0.36) stay below the full gossip run (p. 44 lists these four).

> p. 40 | "the gossip mechanism is the key factor enabling cooperation"

Removing the memory reflection and the equilibrium reminder changes less (pp. 40 to 41): Kimi and Qwen3 collapse to always defecting without reflection.

## 6. Conclusion and limits

> p. 44 | "observed cooperation may partly rely on semantic and social priors"

The authors list their limits (p. 44 to 45): simple payoff structures, costless sanctions only, and pretraining priors that could make gossip words work.

## What the paper does not show

- Reputation without any instruction to be far-sighted. Every agent is told it is rational and far-sighted (p. 15).
- A game with a long real horizon. By the counting above each agent plays at most $N - 1$ times. Whether the agents were told a longer number is unknown.
- That gossip is better than a central score. There is no condition with a computed score.
- Behaviour at scale. 9 agents, 5 seeds.
- Whether praise and criticism tone matters. No tone-only ablation.

## Questions it leaves open

1. Is the gossip effect mostly the prompt's "far-sighted, rational, others will read this"? Cheapest test: the same donation game with a neutral self-interested prompt. Not run.
2. How much of cooperation survives if the true horizon is stated as 8 rounds? Backward induction says none. Quick check: run the same game with the real number of rounds in the prompt, and check the arithmetic by logging how many times each agent acts.

## For our project

> [!ours]
> In our game each pair has a Red, who chooses whether to help (outcome Z: Red gets 0, Blue gets 20) or not (outcome Y: Red 6, Blue 4). Under Memory each person has an index that starts at 1 for the first Blues and 0 for the first Reds. Helping adds 1 to Red's index and subtracts 1 from Blue's. Red sees its own exact index and only whether Blue's index is positive. This is closer to perfect public monitoring than to gossip: the record is kept by the rules and cannot be false. But the index is a running net total (help given minus help received), not a record of "has ever defected", and the partner sees only its sign. I have not checked whether Proposition 3.4's plan can be built on it. The empirical question is whether agents use it. Zhu et al. say reasoning models use a reputation signal only if the incentive is clear and the signal is read as meaningful.

> [!ours]
> Their closest ablation to ours is the binary signal. Our design sits between their two binary arms. The rules in `src/money_memory_env.py` say how the index moves, but not that a positive index is good. Their Table 22 (no convention) and Table 23 (stated convention) suggest strong models do well once the meaning is stated, weaker ones do not. Our models are mid-size and chat-style (27B and 14B), and our Memory results are low (Gemma 7.8%, Qwen 15.3% in the explainer, step 3). This is consistent with the weaker-model rows. It is not a test: their game has an open ending, honest messages, and a log that agents are told others read.

> [!ours]
> Does our Memory prompt tell Red that later Reds will see its index? Not in so many words. The system prompt says the index is "intrinsically worthless and never converts to points", that Red sees whether Blue's index is positive, and that roles alternate. Each turn also says "next period you will be Blue". So an agent could work out that its index will be shown to a Red next period, and that the Red may act on it. The prompt never says so and never says that helping brings better treatment later. Zhu's donor prompt states it outright (p. 16). Our step 5 gives a hint that wording matters: the "everyday words" arm renamed the index a reputation score (with three other changes at once) and raised Qwen's Memory cooperation by 37.5 points, while Gemma's moved by -3.2 (5 seeds). A cheap control is one added sentence in the Memory prompt: later Reds will see whether your index is positive and may decide whether to help you on that basis. Compare it with the current prompt over 10 seeds. A proposal, not run.

> [!ours]
> They tell agents to be far-sighted and give a discount factor. Our prompt says only "maximize your own total points over the entire supergame". Their discount results (Table 16, Table 17) show that agents respond to how much the future is said to count. Our supergame has a real random end (at least 20 periods, then a 75% chance of continuing, in the system prompt), so unlike their runs it is not a short game described as endless. One added sentence about the future in one condition, over 10 seeds, would show whether it matters. A proposal, not run.

> [!ours]
> This paper says nothing about tokens that can run out, so our Money against Memory contrast is untouched by it.

> [!ours]
> Their free-rider finding is that cooperation toward a persistent defector falls as its defections pile up in the log (Figure 8, p. 8). Our free-rider test is not the same test. Ours is under Money, not Memory. The explainer reports that under scarce Money with the menu, Reds helped the free-rider 29.0% of the time (Gemma) and 34.0% (Qwen), against 23.5% and 27.5% for honest agents (step 4 table). But our free-rider never helps as Red and always offers its ticket as Blue, so it is the best customer for a ticket, and the explainer says confused Blues keep refilling its wallet. Tickets are also not a record of past acts. So this shows Reds trade with a partner who pays, not that an exact public record failed to stop them. The like-for-like check is Red's help rate toward the free-rider under Memory, which the explainer does not report as help rates. It can be computed from existing logs.

## How it connects

Horibe et al. (2026) study the same indirect reciprocity problem with LLM agents. Their agents see raw behaviour and invent their own rule, ours see a computed score, and Zhu's see a text verdict. Horibe stresses a cooperative prior inherited from pretraining. Zhu finds agents that respond to incentives, but also admits that results may partly rest on pretraining priors (p. 44), and GPT-4o Mini cooperates at discount 0.1 (Table 16), which looks like a prior. So the two papers do not strictly disagree. They measure different things. Reading both together, the question for each treatment is how much comes from the model and how much from the institution.

Bigoni, Camera and Casari (2020) is the human experiment we copy, and it asks a question Zhu et al. skip: does money do better than a record? Zhu et al. have no token, and their reputation channel is far richer than the single plus or minus score in the human Memory treatment.

Liu et al. (2026), the memory curse, shows that giving agents a longer window of past rounds can lower cooperation. Their agents replay up to 500 rounds with the same fixed partner, and the harm comes from piles of past defection in the prompt. Zhu's setting differs in three ways. The log is public and about strangers. It is short, at most a few dozen messages by the counting above. And in the cooperative runs it is mostly praise, which Liu's sanitization tests suggest helps. So the memory curse does not clearly predict harm here. Zhu flags that a long log will not scale (p. 45), but a longer log, or one full of criticism, is untested.
