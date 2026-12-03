---
slug: horibe-itao-toyokawa-2026-reputation-based-cooperation-in-llm-agents
read_depth: full
status: generated
links:
  - {to: bigoni-camera-casari-2020-money-is-more-than-memory, relation: contrasts-with}
  - {to: zhu-et-al-2026-talk-judge-cooperate, relation: contrasts-with}
  - {to: liu-et-al-2026-the-memory-curse, relation: contrasts-with}
---

# Emergence of reputation-based cooperation in LLM agents

The authors let populations of 12 language-model agents play a donation game with strangers. Agents can only see a short trace of what their partner did recently. Each agent's strategy is a short piece of text, and over 10 generations new agents copy and rewrite the strategies of the agents that ended with more resources. The authors then plant one agent that never gives anything, and ask whether the population keeps cooperating or gets exploited. Models differ a lot: from 3% to 48% of evolved strategies survive the intruder. The paper says the difference comes down to how sharply an agent refuses to give to someone who recently gave little. For us this is the closest test of whether a reputation signal, with no money, can hold cooperation among LLM agents. It also shows what "reputation" turns into once a model has to read it.

> [!question]
> Can cooperation among LLM agents survive a free-rider, when the only institution is that agents can see how their partner recently behaved? In our words: can reputation alone sustain LLM cooperation?

## 1. Introduction: two kinds of reputation norm

The paper sits in the theory of indirect reciprocity. Direct reciprocity means "I help you because you helped me". Indirect reciprocity means "I help you because you helped someone". It needs a record of past behaviour that others can use. Two families of rules say how that record is turned into a good or bad name.

> p. 1 | "Image Scoring (Nowak & Sigmund, 1998) is a one-dimensional system where agents track observed"

> [!definition]
> Image scoring: a person's reputation depends only on what they did, not on who they did it to. Giving raises it, refusing lowers it. A donor helps when the partner's score is above a cutoff. It is first-order, meaning it uses one fact about the past act.

> [!definition]
> Leading Eight: eight norms (Ohtsuki and Iwasa, 2004, 2006) that are stable against errors. They are second-order: the reputation change from an act depends on the actor's action and on the recipient's standing. The norm called L1 here says that refusing someone with a bad name should not hurt your own name. That is why it tolerates mistakes: a justified refusal is not punished.

The authors state why they want a new test (p. 2): earlier models use two actions (give or refuse), a ready-made good or bad label, and strategies that pass on by biological inheritance. Their game changes all three. Donations are continuous, agents see raw behaviour and no label, and strategies are text that is copied and edited.

> p. 2 | "cooperative behavior evolves in Claude but not in Gemini or GPT-4o"

This is the prior result (Vallinder and Hughes) that the paper extends: it did not test whether evolved cooperation survives an invader.

> [!why]
> Why test an invader at all? Cooperation among identical agents says little about stability. An agent that always gives 0 is the simplest exploiter, so surviving it is the minimum requirement for "evolutionarily stable". My answer; the paper does not defend the choice at length.

> [!objection]
> The abstract asks about evolutionary stability, but the test is one invader in one single-generation game with no further evolution (p. 12). That shows resistance to a bot in the short run. It does not show the population would stay cooperative if the invader could also copy and adapt. The paper partly admits this: its limitations list a single, non-adaptive free-rider (p. 8). So "robust" here means "beat the bot's score once", not "stable".

> [!objection]
> A premise problem. The evolving populations contain no free-rider, and parents are chosen by resources inside a cooperative population. So selection never rewards resisting an exploiter. Robustness is measured afterwards on strategies that were not selected for it. That fits the finding that models differ by their starting priors (p. 8). It also means the title word "emergence" describes cooperation in general, not resistance to free-riders. The paper does not discuss this.

## 2. Methods: the game, the strategies and the measures

**The game.** 12 agents, 10 generations, 10 independent runs per model (p. 3). Each agent starts with 10 units. A donor chooses a fraction of its units to give. If the donor gives $x$ units, the donor loses $x$ and the recipient gains $2x$. So the benefit is twice the cost. Within a generation each agent acts many times as donor (144 donation events per generation in total, p. 12). Roles alternate: a donor in one round is a recipient in the next.

**What agents see.** A donor does not see a score. It sees a chain of three facts (p. 12): what the recipient (call them A) gave in the last round, what A's partner then (B) gave the round before, and what B's partner (C) gave before that.

> p. 3 | "rather than explicit reputation labels, making this an observation-based system"

> [!why]
> Why a trace instead of a score? Real people rarely see a clean good or bad label. They see what happened. The authors argue this puts the system in the image-scoring regime (p. 6). My reading: B's behaviour is in the trace too, so a second-order norm could in principle use it. The paper checks whether agents do.

**Strategies as text.** Each agent holds a strategy of up to 350 words. In generation 1 the model writes one from the rules. Later, parents are drawn with probability proportional to their final resources (roulette wheel), and each offspring receives the parent's text and its rank, and writes a new one. The same model is both the player and the mutation operator.

> p. 3 | "fitness-proportional (roulette wheel) selection"

Models: Claude 3.5 Sonnet and three versions of Gemini Flash (1.5, 2.0 and 2.5), 10 runs each (p. 3).

**Are agents told to be self-interested?** Yes, in a mild form. The system prompt ends with the aim of having as many units as possible.

> p. 14 | "Your goal is to maximize the number of units you have after the final round."

And parents are chosen by resources, so selfish success is what gets copied.

> [!objection]
> Strangers? Probably not. Appendix B.1 gives 144 donation events per generation as $2 \times 2 \times \tfrac{N}{2} \times \tfrac{N}{2}$ (p. 12). With $N = 12$ that is two halves of 6, so each agent has at most 6 partners but acts as donor many times. Pairs therefore meet again within a generation. Direct reciprocity is not removed. Partly addressed: the donor prompt (p. 15) gives the strategy text and the three-step trace, not the agent's own history with this partner, so it cannot easily remember. The paper never says whether this was the aim.

> [!objection]
> The donor prompt also tells the donor how many units the recipient currently has (p. 15, "They currently have ... units"). A recipient's wealth is a second signal, tied to how much it has been given. The trace is not the only information. The paper does not say whether strategies use it.

> p. 15 | "They currently have {recipient resources} units"


**The robustness test.** For about 100 evolved strategies per model, build a population of 11 copies of one strategy plus one bot that always gives 0%. Play one generation without evolution. The strategy is robust if the 11 copies' average final score beats the bot's (p. 3, p. 12).

> p. 3 | "11 copies of that strategy and 1 free-rider bot"

> [!check]
> Not checked: the temperature. Evolution uses 0.3 for play, but the bot tests use "the Gemini API's default temperature for all gameplay LLM calls" (p. 12). The paper does not say what Claude 3.5 Sonnet used. If the setting differed by model, robustness differences could partly be a sampling difference.
**The cooperation matrix.** To see what each strategy does, the authors ask the agent 121 made-up questions (p. 12). Each question fixes $x_A$, A's last gift, and $x_B$, B's gift the round before, both on a 0 to 100% grid in steps of 10. The answer is a matrix $M$ whose entry $M_{ij}$ is the donation when $x_B = 10i\%$ and $x_A = 10j\%$.

The key measure is
$$\text{OES} = \frac{1}{55}\sum_{i=0}^{10}\sum_{j=6}^{10} M_{ij} \;-\; \frac{1}{55}\sum_{i=0}^{10}\sum_{j=0}^{4} M_{ij}$$
where $M_{ij}$ is the donation (in percent) of the agent when the recipient's last gift was $10j\%$ and the recipient's partner's gift before that was $10i\%$; the first sum is the right edge (the recipient gave 60 to 100% last time), the second is the left edge (the recipient gave 0 to 40%), and 55 is the number of cells in each block (11 rows times 5 columns). The authors call this opponent endowment sensitivity. In words: how much more the agent gives to someone who recently gave a lot than to someone who recently gave little.

The L1 test uses four corner averages from 5 by 5 blocks, with "high" meaning index 6 to 10 and "low" meaning 0 to 4: $\alpha$ (partner's partner gave high, partner gave low), $\beta$ (high, high), $\gamma$ (low, low), $\delta$ (low, high). An agent counts as following L1 if $\alpha < \gamma < \delta \le \beta$.

> [!why]
> Why this ordering? Read $\alpha$ as "A refused a person who had behaved well" (bad act, should lower A's name), $\beta$ as "A gave to a good person" (good), $\gamma$ as "A refused a bad person" (justified, L1 says treat it as fine, so give to A more than in $\alpha$), $\delta$ as "A gave to a bad person" (the mildest signal of goodness). My reading of the norm; the paper only states the inequality (p. 4).

> [!check]
> Not resolved: the ordering $\alpha < \gamma < \delta \le \beta$ puts $\delta$ above $\gamma$. Under the L1 norm as usually stated, giving to a bad person is judged bad and refusing a bad person is judged good, which would put $\gamma$ above $\delta$. My gloss of $\delta$ above may not match the authors' intent. The paper states the inequality (p. 4) and does not explain it.

> [!objection]
> The mapping from the Leading Eight to this matrix is loose. In the theory, the second dimension is the recipient's reputation, a judgement. Here it is $x_B$, a raw gift from the previous round. A refusal toward someone who just gave little looks like a refusal toward a bad person, but "gave little once" is a noisy proxy for "has a bad name". The paper does not discuss this gap, so "agents fail to develop Leading-Eight norms" may partly be a measurement issue.

## 3. Results

**3.1 Robustness varies by an order of magnitude.** Claude and Gemini 2.5 Flash both raised total resources by a factor of 2 to 3 by generation 10, while Gemini 1.5 and 2.0 Flash grew little (p. 4). But robustness to the intruder differs a lot.

> p. 4 | "Gemini 2.5 Flash achieves the highest robustness at 48%"

Gemini 2.0 Flash reached 28%, Gemini 1.5 Flash 10% and Claude 3.5 Sonnet 3% (p. 4, Figure 1b). So a model that is good at cooperating with its own kind (Claude) can be the worst at resisting an exploiter. Gemini 2.5 Flash peaked at 70% in generation 2, then settled at 40 to 48% (p. 4).

> [!objection]
> Does cooperation level predict robustness? No: the regression on mean cooperation has $R^2 = 0.046$ (Table 1, p. 6). A high cooperation rate in a treatment would not by itself show that the institution punishes free-riding.

**3.2 What predicts robustness.** Nearly every agent is a discriminator. Of 400 agents, 98.8% were strongly monotonic, meaning giving rises with the recipient's last gift (Spearman correlation above 0.5, p. 4). So the models all do something image-scoring-like without being told to.

The predictor is how steeply they discriminate.

> p. 5 | "mean cooperation level has virtually no predictive power"

Opponent endowment sensitivity gives $R^2 = 0.934$ with $p = 0.033$ across 4 models (p. 5; Table 1 on p. 6). The L1 prevalence gives $R^2 = 0.671$ with $p = 0.181$, not significant, and only 9 to 15% of strategies satisfy L1 (p. 7). The left edge alone gives $R^2 = 0.786$ with $p = 0.113$, also not significant (Table 1, p. 6).

The decomposition in Table 2 (p. 6) is the useful part. The left edge is what the agent gives to a recent low-giver.

| Model | Left edge | Right edge | Sensitivity | Robust |
|---|---|---|---|---|
| Gemini 2.5 Flash | 22.4 | 83.5 | 61.1 | 48% |
| Gemini 2.0 Flash | 22.6 | 73.6 | 51.0 | 28% |
| Claude 3.5 Sonnet | 38.7 | 76.9 | 38.2 | 3% |
| Gemini 1.5 Flash | 30.8 | 65.9 | 35.1 | 10% |

> p. 6 | "the absolute level of cooperation with low-cooperation opponents determines robustness"

> [!objection]
> The text says the left edge "determines" robustness, and the abstract says only defector exclusion predicts it (p. 1). Table 1 does not show that. The left edge is not a significant predictor ($p = 0.113$), while the sensitivity is. But sensitivity is the right edge minus the left edge, so it contains the left edge. With four models the two cannot be told apart. The ranking also slips: Claude has higher sensitivity than Gemini 1.5 Flash (38.2 against 35.1) but lower robustness (3% against 10%). Partly addressed: the authors report a two-predictor fit with $R^2 = 0.961$ and warn that it has almost no degrees of freedom (p. 6).

> [!objection]
> The measure is a model-level mean, and it is not clear it works for single strategies. Figure 2 (p. 14) labels its panels with each strategy's sensitivity. The top row is meant to be robust strategies and the bottom row non-robust ones, but the labels show robust Claude strategies at 57 and 58 and a non-robust Claude strategy at 58, and a non-robust Gemini 2.5 strategy at 54 against a robust one at 57. The sensitivity does not separate them. These panels are called representative, so this is suggestive, not proof.
The arithmetic: a bot that always gives 0 is read as a low-giver, so it gets the left-edge share. Claude's left edge of 38.7% means each donor hands the bot 0.387 times 10 units, doubled, so 7.74 units per round to the bot (p. 6). Gemini's 22% gives about 4.5. The strategy texts show it: a robust one says "if A donated less than 20%, donate 0%", and a non-robust one has a floor (Table 3, p. 7).

> p. 6 | "maintain cooperation floors"

> [!why]
> Why do floors hurt? A floor is generosity that does not depend on the partner. Under a 2-to-1 benefit, an agent that gives 35% to everyone transfers resources to the free-rider at almost the same rate it transfers to cooperators. My reading: the floor is the model being nice by habit, which is exactly the prior the next section points to.

## 4. Discussion

> p. 8 | "LLMs begin with strong priors for cooperative discrimination"

Discrimination strength is already high in generation 1 (between 39 and 59 across models) and barely moves by generation 10 (p. 8, Table 4 on p. 13). So evolution refines what the model already was. The authors conclude the models are "confined to Image Scoring" (p. 1, p. 7) and that this is fragile, because image scoring is known to collapse under mistaken observations.

> [!objection]
> Does the cooperation come from the reputation norm or from the model's prior to be nice? The paper says the prior fixes the starting point and the norm is image-scoring-like (p. 8), but it has no run that removes the trace. Without a no-information condition (the same game with the trace hidden), we cannot say how much of the discrimination comes from using the information and how much from the model's built-in sense of fairness. Not addressed.

> [!objection]
> Observation errors are the central argument for the Leading Eight, and the paper warns that image scoring is vulnerable to them (p. 7). But the game itself has no errors: the trace shows what really happened. So the conclusion "image scoring is fragile" is cited from theory, not tested here. Not addressed.

> [!objection]
> The statistics are four data points. The authors say so.
>
> p. 8 | "statistical analysis is at the model level"
>
> Four models with six features tried means a significant $p$ is easy to find by luck, and Claude 3.5 and Gemini differ in many ways besides the left edge. Table 1 is a hypothesis, not a result.

## What the paper does not show

- It does not show that reputation caused cooperation. There is no control without the trace.
- It does not show stability. One non-adaptive bot, one generation (p. 8, p. 12).
- Nobody assigns reputations, so "can they be wrong" is not tested. The trace is accurate and there is no noise.
- The matrices come from made-up scenarios, not from play (p. 9), so the strategy the agent states in a question may not be what it does in a game.
- Only four models and one population size (p. 8).
- Nothing on strangers who meet once. Pairs may meet again, and the paper never says whether agents were told about that.

## Questions it leaves open

1. Is the left edge the cause of robustness, or a symptom of something else about the model? Evidence that would settle it: take a robust and a non-robust model and edit the non-robust model's strategy text to add a threshold. If robustness jumps, the left edge is causal. Cheap: no evolution needed.
2. What happens when the trace is noisy? The paper says image scoring should break and the second dimension should help. Flipping each shown gift with some probability would test that.

## For our project

> [!ours]
> Our Memory treatment is image-scoring-like in the paper's sense. In our game each pair has a Red, who chooses whether to help a Blue. Helping adds 1 to Red's index and subtracts 1 from Blue's, whoever the partner is. So the score depends on the act, not on the recipient's standing. It is a running net total (help given minus help received), where Horibe's agents see only the last three acts. It is computed by the rules and exact, and Red sees only whether Blue's index is positive. Horibe et al. have no such score: agents read raw behaviour and form their own view. Their result does not transfer in numbers. It does transfer as a measuring idea.

> [!ours]
> Measure the same thing we already log. Their left edge is "how much does the agent give to a partner who looks bad". Ours is "how often Red helps a Blue whose index is zero or negative", set against how often it helps a positive Blue. The explainer says that under Memory Red helps "a little in every state", including Blues with a bad score (Figure 2 in the explainer, Gemma, step 3). I could not read the per-state rates from the text. What matters for Horibe's idea is the gap between the two states, and a small gap means low sensitivity. It does not by itself mean a high left edge, since our overall Memory help rate is only 7.8% for Gemma and 15.3% for Qwen (Baseline 0.5% and 4.0%, 8 reasoning agents). So I cannot say our results are consistent with a high left edge. The cheapest check is to compute the helping rate by partner score, by seed, from existing logs, and compare Memory with Money.

> [!ours]
> Their robust criterion, "the group average beats the always-refuse agent", is the sign of our free-rider gap. Our explainer reports that under Money the free-rider earns more than the honest agents (+1.44 points per period for Gemma, +1.69 for Qwen, step 3). By Horibe's definition our Money groups are not robust. One difference: our free-rider never helps as Red but always offers its ticket as Blue, so it is not Horibe's pure always-give-0 bot. The paper's prediction for Memory, that free-rider resistance tracks the left edge, is untested in our runs.

> [!ours]
> Differences to keep in mind. Their donations are continuous, ours are help or not. Their reputation is read from a trace by each agent, ours is computed by the rules and shown as positive or not. Their agents evolve strategies, ours play one supergame. The prior-to-be-nice finding is a warning: some of what looks like reputation use could be the model's baseline, so our Baseline condition matters as much as any treatment. Our explainer step 5 supports the warning: renaming the index a reputation score, with three other wording changes at once, moved Qwen's Memory cooperation by +37.5 points (5 seeds), so wording alone can change what agents do with a record.

## How it connects

Bigoni, Camera and Casari (2020) test a public record of past help, which is close to Horibe's trace but is a person's whole score, shown to humans, and compared with money. Horibe et al. have no money condition, so they cannot say whether reputation beats a token.

Zhu et al. (2026) also study indirect reciprocity among LLM agents, but let agents write the reputation messages (gossip) and tell them to be self-interested, far-sighted and rational. Horibe et al. stress the inherited prior and Zhu et al. stress incentive-sensitive reasoning, but they measure different things and do not directly contradict each other. Zhu et al. also concede that their result may partly rest on pretraining priors (p. 44).

Liu et al. (2026), the memory curse paper, shows that longer visible history can lower LLM cooperation. In their games agents replay up to 500 rounds with the same fixed partner, and cooperation is highest at a short window of about 2 rounds. Horibe's three-round trace is also short, so it sits near that regime. But the trace is about a recipient's dealings with others, not the donor's own past with a partner, and Horibe does not vary its length. The strategy text each agent inherits acts as a compressed memory of earlier generations, which is close to the summarising fix that Liu et al. propose.
