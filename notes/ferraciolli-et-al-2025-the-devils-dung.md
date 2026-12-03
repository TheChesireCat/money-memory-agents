---
slug: ferraciolli-et-al-2025-the-devils-dung
read_depth: full            # full | skimmed | abstract
status: generated           # always "generated"; the human changes it to "checked"
links:
  - {to: kocherlakota-1998-money-is-memory, relation: builds-on}
  - {to: camera-casari-bigoni-2013-money-and-trust-among-strangers, relation: builds-on}
  - {to: bigoni-camera-casari-2020-money-is-more-than-memory, relation: builds-on}
---

# The devil's dung? Money as a mechanism of generalized reciprocity in human societies

Ferraciolli, Renzini, Araújo and Squazzoni ask whether money can be a strategy that wins an evolutionary contest. They simulate 500 agents who play a helping game with random partners and copy whichever strategy earns more. One of the five strategies is "help only if the partner hands over a token". It spreads in almost every setting they try, and it keeps cooperation high without anyone tracking anyone's history. The twist is that giving everyone a very large pile of tokens destroys the effect. For us it is the one paper that predicts a downside of too many tickets, which our ticket-supply step looked for and did not find.

> [!question]
> Why does more money help up to a point and then wreck cooperation, and is our supply near that point?

## 1. Introduction: money as a token of delayed reciprocity

The authors start from Nowak's five rules for the evolution of cooperation (kin selection, direct reciprocity, indirect reciprocity, network reciprocity, group selection). Direct reciprocity means "I help you if you helped me". Indirect reciprocity means "I help you if you have a good reputation". Both need memory. For help between strangers they propose money as a sixth rule.

> p. 4 | "that have no intrinsic value and confer no evolutionary advantage by themselves"

A token is worth nothing in payoff terms. It matters only because money users help you when you hold one. Our tickets are worth nothing in points either.

> [!why]
> Why add an evolutionary tournament at all? Lab experiments cannot show that a token strategy survives against rivals that cheat or free-ride. The authors built the tournament so that success of money is "not driven by a lack of plausible alternatives" (p. 5 to 6). That is fair, but the rivals are of the authors' own design, so the test is only as hard as they are.

The introduction also says tokens work as "social memory", citing Kocherlakota (1998). The lab paper asks whether money beats a public record. This paper treats money as a record and asks about its stability.

## 2. The model

**Agents and game.** There are $N = 500$ agents (p. 5). At each time step every agent is paired with a randomly chosen partner and decides whether to help. Helping costs the helper $c$ and gives the partner $b$, with $b > c > 0$.

> p. 6 | "multiple agents may occasionally decide whether to help the same counterpart"

So matching is not one-to-one: one agent can be chosen by several others and collect several gifts. In our game each Red meets exactly one Blue per period.

**Strategies.** Each agent follows one of five fixed rules, equally common at the start (p. 7): unconditional cooperators (always help), defectors (never help), direct reciprocators (help unless the partner is on my blacklist), indirect reciprocators (help if the partner's reputation score is positive) and money users (help only if the partner can hand over one token).

> p. 7 | "unconditional cooperation, i.e., they always help their randomly matched partners"

**Money.** Let $B_i(t)$ be the token balance of agent $i$ at step $t$. A money user $i$ with partner $j$ helps if and only if $B_j(t) \ge 1$. If $i$ helps, then

$$B_i(t+1) = B_i(t) + 1, \qquad B_j(t+1) = B_j(t) - 1 .$$

If $i$ refuses, no balance changes (p. 8). The starting stock is set by a liquidity parameter $\lambda$.

> p. 7 | "for values lower than 1 (e.g., 0.5), only the corresponding percentage of agents"

So for $\lambda \ge 1$ every agent starts with $\lambda$ tokens, and for $\lambda < 1$ a random share $\lambda$ of agents start with one token.

**Payoffs and reputation.** The fitness of agent $i$ in a step is

$$f_i = b \cdot h_i - c \cdot a_i ,$$

where $a_i \in \{0,1\}$ says whether $i$ helped, and $h_i$ is the number of agents who chose $i$ as partner and helped. The paper adds 1 to all fitness values so that none is negative (p. 9). Reputation is a score $R_i$ that goes up by one when $i$ helps and down by one when $i$ refuses. It starts at 1 (p. 10).

**Update rule.** Each step, one randomly selected agent may switch strategy.

> p. 9 | "may adopt a new strategy with a probability proportional to the relative fitness"

My reading is that the chance of adopting strategy $k$ is

$$P(k) = \frac{F_k}{\sum_{m} F_m},$$

where $F_k$ is the shifted fitness of strategy $k$ in that step and the sum runs over strategies still present. Fitness is reset every step (p. 9), so selection acts on one noisy round.

> [!check]
> The exact definition of $F_k$ (a sum, a mean, or one sampled agent) is not in the main text. The authors point to supplement pseudocode that is not in this PDF.

**Parameters.** Cost is fixed at $c = 1$. The benefit-cost ratio $r = b/c$ takes nine values from 1.25 to 100. Liquidity $\lambda$ takes 13 values from 0.25 to 500, giving 117 combinations, each run 100 times for 30000 steps (p. 10).

> p. 10 | "each agent is selected on average 60 times to potentially update its strategy"

> [!why]
> Why $N = 500$, 30000 steps and one updater per step? The 60 updates per agent (30000 divided by 500) let the population settle. Sensitivity to $N$ and update speed is not shown in the main text.

> [!objection]
> Are fixed strategies and fitness-proportional imitation reasonable for people? Partly. Switching by payoff is a standard model of cultural change, but people do not switch after one round, and real strategies are mixtures with errors. The authors gave rivals "no memory constraints" and "noise-free" reputations (p. 5) to be generous to them. For LLM agents the fit is worse: an LLM does not imitate winners between games, and it reads a rule from a prompt. What carries over is the payoff structure and the token rule, not the evolutionary engine.

> [!objection]
> Is "indirect reciprocity" here the same as the Memory treatment of the lab paper? It is not. Here only the helper's score moves; the recipient's score is untouched. In the lab Memory treatment, as our explainer describes it, helping raises Red's index and lowers Blue's, the way a ticket would move. The authors stress this difference themselves (p. 20, interdependence). So a win of money over reputation in this model is a win over the Nowak and Sigmund image score, not over a record built to match money.

## 3. Results

**Main result.** The money strategy grows to dominance across nearly all ratios and liquidity values.

> p. 11 | "Even modest initial liquidity"

Even at $\lambda = 0.25$ money users end up dominant over a wide range of ratios (p. 11). A benchmark in the supplement says reciprocity strategies win alone only when $r$ is high enough.

**Cooperation versus liquidity.** Dominance does not mean full cooperation. Cooperation also needs tokens to exist, because a money user refuses a partner with an empty pocket.

> p. 12 | "at extremely high initial liquidity levels, cooperation is fragile"

At $r = 2$ the cooperation rate rises with $\lambda$ and saturates, then collapses (Figure 3, p. 12). The printed cells of Figure 4 (p. 14, ratio 2 column) give a mean final cooperation of 0.21, 0.38, 0.58 and 0.76 for $\lambda$ = 0.25, 0.5, 1 and 2, 0.98 at $\lambda = 20$, 0.57 at $\lambda = 100$ (standard deviation 0.49, so some runs collapse and some do not), and 0.01 at $\lambda = 250$. Figure 3 plots medians, so its box at 100 spans 0 to 1 while the median stays near 0.99. The ratio 3 column is 0.22, 0.38, 0.58, 0.75 at the same four values.

**The two extremes.** 

> p. 13 | "these agents behave as unconditional cooperators"

With $\lambda = 0$ no one holds a token, so money users never help and behave like defectors. With $\lambda \to \infty$ every partner always has a token, so money users help everyone and behave like unconditional cooperators. Only in between does the token act as a filter.

> p. 13 | "they are the only ones who demand them"

Why the filter works: only money users ask for tokens, so tokens drain toward them. Money users then help each other and stop helping outsiders. The authors call this a circuit and compare it to a "green beard" signal (p. 13).

> p. 16 | "The rate at which this happens is inversely proportional to the total liquidity."

Here "this" is the draining of the non-money strategies' tokens. Early on, money users act like cooperators and get help from reciprocators, and the circuit forms only once those pockets run dry. Larger $\lambda$ means a longer wait.

**Why too much money hurts.**

> p. 13 | "With excessive liquidity, token ownership no longer reflects previous cooperative actions"

Write an agent's balance as $B_i(t) = B_i(0) + g_i(t) - r_i(t)$, where $g_i$ counts the times $i$ helped a partner as a money user and $r_i$ the times a money user helped $i$. This is my notation. The balance only says something about past help through $g_i - r_i$. If the endowment $B_i(0)$ is large, a defector's balance looks as good as a helper's, so money users help it for free until its endowment drains. My reading is that defecting then pays, and agents switch to it before the drain finishes.

> p. 13 | "At high benefit-cost ratios, even substantial levels of liquidity do not undermine cooperation"

> [!why]
> Why does a high $r$ protect against excess money? The paper does not explain it. The drain time is about $\lambda$ steps at any $r$, so $r$ can only act through selection strength. My guess: with $c = 1$ and fitness shifted by 1, a large $b$ makes the one unit of cost a tiny share of fitness, so selection toward defecting is weak. This is my inference, not a result, and it predicts weak selection in both directions. In Figure 4 cooperation is already down to 0.22 at $\lambda = 35$ for $r = 1.25$, but only 0.32 at $\lambda = 250$ for $r = 3$ and 0.46 at 500 for $r = 5$, which fits.

> [!check]
> Figure 3 has 16 liquidity points, including 0.1, 0.75 and 3, which are not in the list of 13 values on p. 10 (Figure 4 has only the 13). The paper does not explain the extras, so the text list is incomplete or the figure used extra runs. I read the median at 0.1, 0.75 and 3 as roughly 0.09, 0.48 and 0.83 from the plot.

**Robustness and "stability".**

> p. 17 | "strategy takes sufficient time to recognize money users as defectors"

Money users partly win by exploiting a delay: they look like cooperators long enough to be helped, then stop helping outsiders. The authors say forcing half of them to defect has no lasting effect and unconditional cooperators cannot invade (p. 15, supplement figures).

> [!objection]
> The abstract calls money an "evolutionary stable strategy". The paper shows this only by simulation, over chosen parameters and five chosen rivals, and its heat map shows no stability at high liquidity. A fair reading is "stable in a wide band of liquidity". The main support is in the supplement, which I could not see.

## 4. Discussion

> p. 21 | "an oversupply of money in the system disrupts the information signal that tokens carry"

The authors move the problem from person to institution: inflation, counterfeiting and who controls supply become sources of defection. They also say money relieves memory (p. 21).

> p. 19 | "money itself should be seen as a generalized reciprocity mechanism"

**Is money a record here?** Partly. The paper treats tokens as ledger marks (p. 4) and social memory (p. 19). But a token is a running count of help given minus help received, bounded below by zero, and the starting stock records nothing. So money is a record plus noise, and $\lambda$ sets the noise level.

> [!question]
> Does money differ from memory only by being scarce? In this model the money rule is "help if the partner has a token", and what separates it from "help if the partner's score is positive" is that the recipient's balance falls when helped and cannot go below zero. The image score of the paper never falls for the recipient. So the model cannot say whether the lab advantage of money comes from depletion, because its memory rule is a different kind of score.

> p. 20 | "agents voluntarily agree to an exchange"

The authors add that money gives control: agents choose to trade, while reputation is set by others.

## What the paper does not show

It does not test people or language models. It has no finite-horizon version: 30000 steps is far from 20 to 23 periods. It does not vary group size (500 throughout). Its reputation rule differs from the lab Memory treatment. Stability claims rest on a supplement that is not in this PDF.

## Questions it leaves open

1. When is a free-rider fully supplied in a short game? My count: roles swap each period, so an agent is Blue about 10 times in 20 periods and about 11.5 in the expected 23. A free-rider with 10 to 12 tickets can pay on every Blue turn, and Reds who sell help for a ticket never refuse one. That is when the free-rider stops being cut off, near 10 tickets per person. It is my count, not the paper's threshold. It cannot be that threshold: the paper's collapse moves with $r$ (cooperation is 0.22 at $\lambda = 35$ for $r = 1.25$ but 0.98 at 100 for $r = 3$), while my count ignores $r$. The paper's collapse also needs many strategy revisions, which our game lacks. I would expect a free-rider helped on every Blue turn at that supply, and make no claim yet about a fall in cooperation.
2. Does the effect need imitation? Our agents do not copy winners. Excess tickets could still help the free-rider, who is helped once per starting ticket in our two-step game (0, 10, 10, 20, 20 percent as supply rises, per the explainer). That path needs no evolution.

## For our project

> [!ours]
> Map ticket supply onto $\lambda$ with care. Our supply is $\mu = M/N$ tickets per person. Step 6b ran $\mu$ = 0.25, 0.5, 1, 1.5 and 2, so four of the paper's 13 values plus one between. Three differences matter. First, the paper gives a share $\lambda < 1$ of agents one token at random. Our code (initial_balances) hands out $M = \mu N$ tickets round-robin starting with the initial Blues. So $\mu = 0.5$ is one ticket per initial Blue and none for Reds, and $\mu = 0.25$ is two tickets on two Blues. For whole $\mu$ this equals the paper's rule. For $\mu = 1.5$ the paper has no rule; ours gives Blues 2 and Reds 1. Second, our first recipients are the holders, so period 1 starts better than a random half would. Third, a paper agent can be a recipient every step, ours every other period, so per recipient our supply is about $2\mu$ (my reading).

> [!ours]
> Benefit-cost ratio. The paper's $r = b/c$ is the benefit the recipient gets over the cost the helper pays, each against the no-help outcome (p. 6 to 7). In our game Z moves Red from 6 to 0, so $c = 6$, and Blue from 4 to 20, so $b = 16$. Then $r = 16/6 \approx 2.67$, between the paper's columns 2 and 3. Using the gross 20 would give 3.33, the wrong definition. The pair total rises by $b - c = 10$, as in the explainer. For $\lambda \le 2$ those two columns agree within 0.01, so the exact ratio does not matter there. Our finding (cooperation rises with $\mu$ to 2, no downturn) is what the paper predicts for that range: a consistency check, not a test of the excess-money effect.

> [!ours]
> To test the effect, extend $\mu$ to 5, 10 and 20 in the two-step and menu games and watch the free-rider gap. Write the expectation first: the free-rider helped on every Blue turn from about $\mu = 10$, with no claim on cooperation. If cooperation keeps rising to 20, the short game is too short for the paper's effect.

> [!ours]
> A token records past help only through $g_i - r_i$. A measure for our logs: the correlation between a Blue's ticket count and its past help given. If it falls as supply rises, the record is diluted.

> [!check]
> Not checked: whether Bigoni, Camera and Casari (2020) found a downturn with more tickets. This paper cites it as consistent (p. 21) without saying what it found.

## How it connects

**Kocherlakota 1998.** Source of the idea that money is memory (p. 3, p. 19). This paper uses it loosely and not his model.

**Camera, Casari and Bigoni 2013.** The first lab test of tokens among strangers, cited on p. 3 and p. 5. This paper supplies the evolutionary argument that lab work cannot.

**Bigoni, Camera and Casari 2020.** The experiment we replicate. The authors cite it (p. 21) as consistent with the excess-money effect and take its token rule (one token per help, balances at or above zero) for their simulated strategy, but their reputation rule is not the lab Memory score.
