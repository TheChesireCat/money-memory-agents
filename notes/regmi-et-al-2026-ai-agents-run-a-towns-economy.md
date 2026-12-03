---
slug: regmi-et-al-2026-ai-agents-run-a-towns-economy
read_depth: full            # full | skimmed | abstract
status: generated           # always "generated"; the human changes it to "checked"
links:
  - {to: bigoni-camera-casari-2020-money-is-more-than-memory, relation: contrasts-with}
---

# But how would AI agents run a town's economy?

Regmi, Pudasaini and Phakami Pun put 100 language-model agents into a simulated town based on the Lakeside district of Pokhara, Nepal. Agents work shifts, run or visit shops, set prices and pay each other, for up to 26 simulated weeks. The question is whether money entering the town moves through it. The answer is mostly no. This is a set-aside paper for us: it never compares money against memory.

## 1 to 2. Introduction and related work

Most agent-society studies run a day or two of simulated time. The authors want aggregates (wages, prices, wealth) in an economy where every unit of money is tracked.

> p. 1 | "Every rupee is accounted"

> [!why]
> Why a conserved ledger? It lets them split a revenue change exactly into more shops trading and more revenue per shop, and follow a cash gift unit by unit. This is the paper's best idea.

## 3 to 5. Environment, design and validation

The town has 762 registered places, 100 agents and 19 fixed tools (p. 2). "Persistent memory" means private notes an agent writes and searches. A pulse is 60 simulated minutes, so two weeks is 336 pulses. Seven arms change one thing at a time (arrival rate, a cash transfer, a duplicate map, no memory, a swapped model, two longer runs). Of 98 runs, 91 are used (p. 2).

> p. 2 | "9 seeds is too few to rely on between-seed asymptotics"

The authors list what changed from the plan, a habit worth copying. An offline recomputation checks that total money equals the sum of balances at every pulse (p. 4). The economy is not fully closed: a tourist inflow account and a government sink are ledgered (p. 2). Two of 19 checks are not clean (p. 3, Table 1).

> [!check]
> The model is written "Qwen3.8-27B-FP8" (p. 2; FP8 means 8-bit weights) and "Qwen3.8-27B" in Figure 1 (p. 3). I could not confirm that a model with this name exists, so I report it as written.

## 6 to 8. Money enters the firm and stops

Raising the tourist arrival rate 12 times (6.0 against 0.5 per hour) raises business revenue 4.62 times. That splits into 1.50 times more shops trading and 3.07 times more revenue per shop (p. 5, Table 4). Wages move 1.03 times (p = 0.42) and 0.3 percent of menu items are ever repriced (p. 1). The authors blame rare use of the price tool and a sticky starting menu, and have not separated the two (p. 4, p. 8).

> [!question]
> The abstract's 12 times is the ratio of arrival rates in this sweep. Figure 1 shows 14 times the tourists present in a separate transient shock condition (p. 3). They are different treatments, not a mismatch.

A cash gift of 5,000 rupees to 20 of 100 agents is 96.7 percent still held 311 pulses later. The marginal propensity to consume (the share of a windfall spent) is 3.3 percent from wealth and 4.0 percent from spending, against 0.2 to 0.5 for human households (p. 4). Neither estimate is distinguishable from zero.

> p. 4 | "These agents are, in aggregate, savers rather"

> [!objection]
> The human range comes from tax-rebate studies of real households, and the paper does not argue the windows match. Because the estimate is not distinguishable from zero, read it as "no detectable spending", a contrast of direction more than of size. This is my reading.

Wealth rank looks frozen over 2 weeks (correlation 0.964, 9 runs) but relaxes to 0.832 at 12 weeks (4 runs) and 0.752 in one 26-week run (p. 6, Table 5).

> [!objection]
> The horizon claim rests on 5 long runs, and the 26-week curve is one path. The authors say so (p. 4) and lean on every 12-week run falling below every 2-week run. That is fair, but it gives no size for the effect.

## 9. What matters: model, not memory

Removing the memory tools moves no headline outcome detectably (6 matched seeds). Swapping the language model moves every outcome (9 seeds).

> p. 5 | "Model identity: everything moves."

> [!objection]
> The memory null is weak, as the authors say (p. 8). It tests private notes, not a public record of what others did. The placebo duplicate map is not clean either: it moves economic tool failure by 15.5 percent (p = 0.031, p. 7, Table 6), more than memory removal does. So the noise floor for tool use is not zero.

> [!objection]
> "Model, not memory" compares unlike interventions: replacing the whole decision maker against withdrawing three optional tools. The second model also needed three serving fixes, one of which had corrupted 16 to 35 percent of its actions (p. 3). Some of the gap may be engineering. This is my reading.

Social tools fail 94 to 97 percent of the time on both models. The dominant logged reason is a conversation limit the authors built.

> p. 6 | "The cap is our design"

## 10 to 12. Discussion, limits and data

All four results point to one failure: agents earn, hold and do not spend. The authors propose a test they did not run, a reminder to owners that raising wages is an option (p. 8). Data and analysis code are released (p. 8).

## What the paper does not show

It has no helping game and no cooperation measure. It has no with-money against without-money condition, so it cannot say what money adds. Its memory is a private notebook, so it does not test Kocherlakota's idea. It never mentions reciprocity, reputation or free-riders (I searched the text). It is one town and one seed pool.

## Questions it leaves open

1. Would hoarding survive if agents had a reason to pass money on? The only proposed test targets wages, not windfall spending.
2. Does horizon matter for cooperation games too?

## For our project

> [!ours]
> Nothing here tests money against memory, so it stays at one line in our explainer. Ledger check: I found the ticket total asserted only at setup (initial_balances in the environment code), not after each period. A per-period assertion, reported as they do, is cheap.

> [!ours]
> Our counterpart to their spending rate is how often Blue offers a ticket in the two-step game: 11 to 50 percent on Gemma and 36 to 83 percent on Qwen across supply (step 6b). Their 3 to 4 percent is a reference, not a target.

> [!ours]
> Their horizon result says a short game can look frozen. Our Money line falls from 50 to 60 percent to about 20 percent within five periods. One 60-period run per model would show whether it keeps falling or settles. Fix the settling criterion first.

## How it connects

**Bigoni, Camera and Casari 2020.** The papers use money in opposite ways. Ours asks what a scarce token does to cooperation among strangers when a public record is the rival. This paper takes money as a given currency in a market and asks whether it circulates. The shared lesson is method: say which design choices are yours (their cap, our prompt reminders) before reading behaviour as a finding.
