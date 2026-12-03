---
slug: camera-casari-bigoni-2013-money-and-trust-among-strangers
read_depth: full            # full | skimmed | abstract
status: generated
links:
  - {to: bigoni-camera-casari-2020-money-is-more-than-memory, relation: contrasts-with}
  - {to: kocherlakota-1998-money-is-memory, relation: contrasts-with}
---

# Money and trust among strangers

This is a five-page lab experiment from 2013. Groups of 2, 4, 8 or 32 people play a repeated helping game in which every round they meet a stranger. The first result is that cooperation falls as the group grows, even though the payoffs and the public information stay the same at every size. The second result is that when the group also has worthless tokens, people start selling help for a token on their own, and cooperation no longer falls with group size. The cost is that people stop giving help for free, so cooperation is worse when no token can be traded. We care because this is the first experiment in the line that ends with the paper we replicate, and step 6a of our project (4 to 32 agents) follows its design.

The PDF is the five-page article only. The supporting information (instructions, full regressions, the model's maths) is not in it, so some details are marked as not checked.

## Introduction. Two questions, and why group size

The paper asks (i) whether large groups build cooperative norms as easily as small ones, and (ii) how money changes behaviour among strangers.

> p. 1 | "The treatment variable is the group"

The treatment variable is group size, $n = 2, 4, 8, 32$ people in one group. Everything else is held fixed on purpose.

> [!why]
> Why vary group size and not something else? The authors say field evidence is ambiguous because many factors move with group size: small groups have lower payoffs from cooperation but better monitoring and easier talk. The experiment removes these confounds with the same payoffs, the same public information and no communication (p. 1). The paper does not say why 2, 4, 8 and 32. My guess: doubling steps spread evenly on a log scale, 2 is the case with a fixed partner, and 32 is about the largest group a session of 32 or 64 people can fill (p. 4).

> p. 1 | "there is a random stopping rule"

Two features separate this design from older group-size studies: the interaction is impersonal (strangers) and the end date is random. Older studies lacked one or the other, or had monitoring that weakened with size (p. 1 to p. 2).

## 1. The game and the two conditions

Each condition (Control and Tokens) is run at each size. Players pair up each round, one as producer and one as consumer.

> p. 2 | "player starts with 8 consumption units"

Each player starts with 8 consumption units (CUs, the in-game points paid out in dollars at the end). The consumer has no decision in the Control condition. The producer chooses whether to help.

> p. 2 | "6 CUs to the producer, creating a social surplus"

Helping gives the consumer 12 CUs and costs the producer 6 CUs (p. 2), a social surplus of $12 - 6 = 6$ CUs. "Cooperation" is any round where the producer helps.

Figure 1 (p. 2) shows the payoffs, producer first. No help: 8 and 8. Help given as a gift: 2 and 20, which is $8 - 6$ and $8 + 12$. Trade, a token exchanged for help: also 2 and 20. A donation, where the consumer hands over a token and gets no help: 8 and 8. Tokens never enter the CU payoffs. So 8 is each person's base payoff per encounter, not a one-off stock. The text only says "starts with 8", so reading the 8 as a per-round base is my reading of the figure. The figure draws the trade outcome as one large block, so which exact menu pairs end in trade is not readable from it.

If everyone always helps, a person is producer half the time and consumer half the time, so earns $\tfrac12(20) + \tfrac12(2) = 11$ per round against 8 if nobody helps. That gain of 3 per round (37.5%) is my arithmetic from the figure.

> [!why]
> Why a benefit of 12 against a cost of 6? Neither number is justified in the text. The paper's design requirement is that payoffs from cooperation are invariant to group size and that full cooperation is an equilibrium at every size (p. 2). The particular numbers are not tested. They do matter for comparison: in our explainer's 2020 game the same full cooperation lifts pay from 5 to 10 per period, a gain of 100%, so cooperation is far more profitable there than in 2013 (8 to 11).

> p. 2 | "Identities are undisclosed,"

Identities are undisclosed, so nobody can reward or punish a specific person. After each round the number of defections (not helping) in the group is made public (p. 2).

> p. 2 | "93% probability that an additional round will take place"

The length of a game is random. Players know they will play three rounds, and then from round 3 on there is a 93% chance that another round follows (p. 2). The paper says the average is 17 rounds in a group.

> [!check]
> From the stated rule, three guaranteed rounds plus a geometric tail give $3 + 0.93/0.07 \approx 16.3$ rounds. The paper's 17 matches a continuation probability of $14/15 \approx 0.933$, which rounds to 93%, since then $3 + 14 = 17$. So the two are consistent if 93% is rounded. This is my reconstruction. The wording "from round 3 on" is also ambiguous about whether round 3 itself is guaranteed.

### The supergame is an equilibrium of strangers

> [!definition]
> Social norm (grim trigger). A producer helps as long as every producer in the group helps. If anyone is ever seen to defect, everybody stops helping for good. An equilibrium is a set of strategies where no one gains by changing alone. The paper states that this norm is an equilibrium with 100% cooperation, and that it is sustainable at any group size because defections are public (p. 2).

My own check on the numbers. A producer who defects saves 6 CUs once. If everyone else then stops helping for good, a person earns 8 per round instead of 11 (the payoffs from Figure 1, see section 1), a loss of 3 per round. After round 3 the expected number of further rounds is $0.93/0.07 \approx 13.3$, so the expected loss is about $3 \times 13.3 \approx 40$ CUs. Since 40 is far above 6, nobody wants to break the norm, and $n$ does not appear in the inequality, which is the authors' point that monitoring matters, not size. Two caveats. Early rounds are guaranteed, so the loss there is larger still. And the norm needs everyone to stop helping after one defection by anyone, so a single mistake among 32 people ends cooperation for all, which makes it fragile in large groups (the authors say money is more robust to mistakes, p. 4).

### The Tokens condition

> p. 2 | "she can choose to sell help in"

In the Tokens condition the producer has a third option, to sell help in exchange for a token. The consumer can do nothing, hand over a token for nothing (a transfer), or offer a token for help. Both choose at the same time and cannot talk (p. 2). Help is received after a trade or a gift.

> p. 2 | "intrinsically worthless; they have no"

Tokens are intrinsically worthless: they have no reference to outside currencies and cannot be redeemed for CUs or dollars. The design adds equilibria, removes none and adds none that pays more than full cooperation, so trading is theoretically unnecessary (p. 2).

> p. 2 | "by endowing every first-round consumer with"

Supply: every first-round consumer gets two tokens. Half the group are consumers (p. 2), so a group of $N$ holds about $N/2 \times 2 = N$ tokens, one per person. This is my arithmetic from two stated facts, and the paper never states tokens per person. In our notation of tickets per person, $\mu = M/N$, 2013 is $\mu = 1$ and our main runs are $\mu = 0.5$ (4 tickets for 8 agents, explainer step 6). The authors reason that a larger supply would depress the value of tokens and a smaller one would limit trades. The share $\tau$ in the evolutionary model (section 5) is a different quantity.

> [!why]
> Why two tokens per first-round consumer? The only stated reason is the sentence above. The supply was not varied, so sensitivity is unknown. Our step 6b varies tickets per person from 0.25 to 2, which the 2013 paper did not do. By the arithmetic above, our main runs (half a ticket per person) are scarcer than the 2013 humans.

Not every meeting allows a trade.

> p. 2 | "leaves a subject without tokens"

A consumer without a token cannot buy help, so in that encounter trade is impossible and the options are the same as in the Control condition. Buying help twice in a row leaves a subject without tokens even if that person always cooperates (p. 2). The authors say this makes tokens at best a noisy proxy for an image score, meaning a public tally of who has helped (p. 2).

> p. 2 | "at best may serve as a noisy proxy"

> [!why]
> Why make some encounters impossible to trade by design? It lets the authors compare helping with and without the option to be paid, in the same sessions (p. 2). It also builds in the liquidity constraint (a consumer can run out of money), which Bigoni et al. (2020) later made a main treatment.

## 2. Larger groups cooperate less

> p. 2 | "to 49.1% in groups of 4, to 34.2% in groups of 8"

In the Control conditions, the cooperation rate falls from 70.7% in groups of 2, to 49.1% in groups of 4, to 34.2% in groups of 8, and to 28.5% in groups of 32 (p. 2, Fig. 2). The decline is significant in a linear regression (P < 0.0001, Table 1).

Table 1 (p. 3) reports the regression of cooperation frequency on group size and its square, with dummies for cycles 2 to 4, and standard errors that allow correlation inside a session. For the Control conditions the linear term is $-0.079$ and the squared term $+0.002$, with 199 observations and $R^2 = 0.245$. The unit of observation is the cooperation frequency of one group in one cycle (a cycle is one complete run of rounds, see Methods).

> [!check]
> Whether the size-32 groups enter Table 1 is not stated. Fig. 2 plots all four sizes and the text says the effect is significant across them, so I assume they do. If so, size 32 is the fifth cycle in every session and has no cycle dummy of its own (see the objection in Methods). Also, from 448 subjects in 10 sessions of 32 or 64, I get 4 sessions of 64 and 6 of 32, hence at most 14 groups of 32, yet the test at $n = 32$ reports $n = 21$ (p. 3). I could not reconcile these. The supporting information probably explains it.

The three ordinary explanations are tested by design.

> p. 3 | "as the primary explanation for the"

First, monitoring. The authors say the information about the group is equally accurate at every size, because everyone sees the number of defections. So they rule out monitoring difficulties as the primary explanation for the decline (p. 3).

> [!objection]
> Monitoring is equally accurate in a technical sense: the count of defections is exact. But a count is not knowing who defected. In a group of 32, "3 defections" is a weaker prompt for blame than in a group of 4. The paper addresses monitoring only in the sense that the information is available, not whether it is easy to act on.

> p. 3 | "100% when n = 2, to 3.2% when"

Second, frequency of interaction. The probability of meeting the same person in two consecutive rounds falls from 100% at $n = 2$ to 3.2% at $n = 32$ (p. 3). This equals $1/(n-1)$, which is $1/31 \approx 3.2\%$ at 32, and it assumes the partner is drawn uniformly from the other $n-1$ people. Roles are then assigned inside the pair. If instead roles were fixed first and a producer were paired only with a consumer, the figure would be $2/n = 6.3\%$ at 32, which is not the paper's number. So the match with 3.2% supports the uniform-pairing reading. Identities are hidden for $n > 2$, so direct reciprocity is not possible there (p. 1). At $n = 2$ the partner is always the same person, so direct reciprocity is possible there.

> p. 3 | "large groups are more likely to be heterogeneous than"

Third, miscoordination. Large groups drawn from a mixed population are more likely to be heterogeneous and so less likely to share one rule (p. 3). The paper offers this as the likely reason.

> [!question]
> How robust is the decline? It is monotone across four sizes and significant in the regression (Table 1). But there are 199 group-cycles from five sessions per condition, and the size-32 data all come from the last cycle (p. 4). Cycles end at the same moment for every group in a session (p. 5), so one random stopping draw is shared by all groups in a cycle. That lowers the number of independent observations further, which is why the standard errors cluster by session.

## 3. Money preserves cooperation as groups get larger

> p. 3 | "When participants can engage in monetary trade, cooperation"

When trade is possible, cooperation does not fall with group size. The average is 52.1%, with equal weight on each size (p. 3). The disaggregated line in Fig. 2 shows no significant difference across sizes (P > 0.10, 199 observations; Table 1).

In large groups the possibility of trade also raises cooperation: at $n = 32$ it is 28.5% in Control and 51.7% in Tokens when trade is possible (P = 0.015, p. 3).

> p. 3 | "individuals cooperate significantly less in the"

But in pairs ($n = 2$), people cooperate significantly less with tokens: 54.0% against 70.7% in Control (P < 0.01, p. 3). So tokens help only in large groups: money repairs a problem small groups do not have (my words).

> [!objection]
> The token result is "cooperation stays level", not "stays high". At 52.1%, token groups are below the pairs without tokens (70.7%) and above Control only at $n = 32$. The flat line is also two forces: about 52% when trade is possible, very low (13.9% on average, at most 17.2% at any size, p. 3) when it is not. The overall Tokens rates are 45.2%, 38.3%, 32.8% and 34.0% for $n = 2, 4, 8, 32$ (p. 3), so overall cooperation still falls from 2 to 8. "Money preserves cooperation" is a statement about trade-possible encounters. Also, "no significant difference" is weak evidence of flatness: the trade-possible size coefficient is $-0.016$ with a standard error of $0.022$ and $R^2 = 0.028$ (Table 1), five sessions per condition.

> [!check]
> The paper says the overall rate is higher in Tokens than in Control "only when the group is sufficiently large". By its own numbers Tokens beat Control at 32 (34.0 against 28.5) but not at 8 (32.8 against 34.2). Averaged over the four sizes the overall Tokens rate is 37.6% against 45.6% in Control (my arithmetic from the paper's figures). Whether the gap at 32 is significant is in the supporting information, not on these pages.

## 4. Money displaces norms of voluntary help

> p. 3 | "money increases a sense of"

The authors suggest that using money "increases a sense of self-sufficiency", changing motives and attitudes towards others (p. 3). This is cited, not tested.

When trade is possible, producers stop giving help for free. In Table 2 (p. 4) the producer's plain gift is 0.7% when the consumer does nothing and 4.8% when the consumer transfers or buys, 5.5% in total (my sum). The text says producers mostly help for tokens (50.4%) or not at all (44.0%) (p. 3). Consumers transfer or buy with a token 85.7% of the time and do nothing 14.3% (Table 2).

> p. 3 | "in the Tokens condition (13.9%): when trade is impossible"

The strongest result is the trade-impossible encounter. In the Control condition producers help in 45.6% of rounds (averaged over sizes). In the Tokens condition, when the consumer has no token, the available actions are identical, but producers help in only 13.9% (p. 3). Table 2 shows the same pair of numbers, 0.456 against 0.139.

> [!why]
> Why compare the Control cell with the Tokens, trade-impossible cell? The producer's options and payoffs are identical in the two, so any difference comes from the setting around the decision. This is the paper's cleanest comparison (p. 3). The objection: the groups are different people in different sessions, and trade-impossible encounters are not random. The paper says a consumer who holds tokens is statistically less likely to be a free-rider (p. 4). The reverse, that a consumer without tokens is more likely to be one, is my inference, but it follows. A producer may then refuse because the consumer's type changed, not only because the norm changed. The paper does not separate the two accounts.

> [!question]
> Do tokens help because they carry information, or because they change the game, for instance by making the decision feel like a trade? The paper offers both and does not separate them. Information: a consumer who holds a token is statistically less likely to be a free-rider (p. 4). Framing: with tokens the natural move is quid pro quo, which the authors call a norm of exchange replacing gift giving (p. 4), and the instructions avoided words such as help, cooperation and money (p. 5). The decisive control would be tokens that carry no information (handed out at random each round) or a record that carries the same information in another form. The 2020 Memory treatment is the later version of this control.

## 5. Monetary trade is evolutionarily stable

> p. 3 | "Cooperation never emerges as a stable outcome when"

> [!definition]
> Types. Cooperators always help. Defectors never help. Traders help only in exchange for a token. Replicator dynamics: the share of a type grows from one generation to the next if its payoff is above the average payoff of that generation. A share $\tau \in [0, 1)$ of players in the first generation is given one token each.

The result (p. 3 to p. 4). With only cooperators and defectors, cooperation is never stable. With enough traders it can survive. With the experiment's parameters only four equilibria exist: either a share $\tau$ of traders coexists with $1 - \tau$ defectors, or everyone is the same type. When all three types are present, only two equilibria are stable: all defectors or all traders. Which one is reached depends on $\tau$, which sets the size of each basin of attraction (Fig. 3 uses $\tau = 0.3$).

> p. 4 | "With many tokens, the population is more likely to"

With many tokens, the population is more likely to be invaded by defectors (p. 4). Ferraciolli et al. (2025) make the same prediction, as the explainer notes, and our step 6b tests it with up to 2 tickets per person.

> p. 4 | "is simpler than history-dependent social norms"

The authors also name alternatives: trading is simpler than history-dependent norms (cognitive load), trade can survive within a minority while norms need wide agreement, and money is more robust to random mistakes than norms that rely on community punishment (p. 4).

> [!objection]
> The model needs a large population and a long horizon, which the authors admit are hard to reproduce in an experiment (p. 4). A 32-person group over about 17 rounds is far from both. The authors offer it as interpretation, not evidence, which is the right label. A second point: only three pure types exist (always help, never help, help for a token). Real subjects condition on what they see, as the grim-trigger norm does, and the model does not say how a person picks a type. The full dynamics are in the supporting information, which is not in the PDF.

## 6. Discussion

> p. 4 | "is a bridge between the present and the future"

The authors' central interpretation is that trust is a bridge between the present and the future, and tokens replace it when it is missing (p. 4). In a mix of cooperators and free-riders, a producer fears being exploited. A consumer with a token is less likely to be a free-rider (a statement about data, but the paper gives no number on these pages), and asking for a token stops a free-rider from posing as a cooperator later. The authors compare this to a market for lemons (a market where buyers cannot tell good goods from bad).


> p. 4 | "The resulting social cost was minimal in large groups because"

The social cost: participants replaced norms of voluntary cooperation with a norm of exchange, quid pro quo. The cost of this crowding out was minimal in large groups, because norms of voluntary cooperation were hard to establish there in the first place (p. 4).

## Methods

> p. 4 | "The experiment included 448 undergraduate volunteers"

The experiment included 448 undergraduate volunteers, each in one session only, and each played five cycles (p. 4). They ran 10 sessions of 32 or 64 subjects, five Control and five Tokens. Sessions lasted about 2.5 hours and earnings averaged $27.28.

Each subject played the first four cycles in groups of a fixed size, 2, 4 or 8. The group size was 32 in the last cycle of every session (p. 4).

> p. 4 | "No one ever met the same person in more than one cycle,"

No one met the same person in more than one cycle, except in the last, and group members knew nothing about the choices of other groups in the same session (p. 4). The authors say the large last cycle keeps an early defection from spreading to all groups later.

> [!objection]
> The paper does not discuss experience. If size 32 is always the fifth cycle, size is mixed up with experience. The 2020 paper, as summarised in our explainer, found experience pushing in opposite directions: Baseline fell from 59% in the first game to 47% in the fifth and 29% for experienced subjects, while Money rose from 43% to 72% and 95%. If that happens here, experience lowers Control at 32 and raises Tokens at 32, so the money advantage at 32 looks bigger than the pure size effect. The headline decline in Control is exposed too: part of the fall from 49.1% to 28.5% could be experience. The cycle dummies cover cycles 2 to 4 only (Table 1), so cycle 5 has no dummy and the size terms absorb it. The paper does not say whether the order of sizes 2, 4 and 8 varied across sessions. If it did, the dummies can separate those sizes from experience, but size 32 stays tied to cycle 5. The cheapest control is a size-32 group in cycle 1, or a small group in cycle 5.

> p. 5 | "Neutral language was used to the greatest extent possible"

Neutral language was used to the greatest extent possible, and the words "help", "cooperation" and "money" were never used in the instructions (p. 5). A quiz with hypothetical examples came after the instructions (p. 5).

> [!check]
> The instructions are in the supporting information, not this PDF, so I did not see the exact wording of the options.

## What the paper does not show

- **No direct measure of beliefs or reasons.** It claims trust is the mechanism but only shows choices. Whether tokens signal types or only change the framing is not separated.
- **One token supply, one payoff set.** Neither is varied.
- **Nothing between 8 and 32**, where Tokens overtake Control.
- **No same-information control** such as a public record. Bigoni et al. (2020) add it.
- **Few independent units.** Five sessions per condition (Table 1, p. 3).

## Questions it leaves open

1. **Does the decline with group size come from coordination, or from the loss of direct reciprocity at $n = 2$?** Best attempt: the fall from 2 to 4 is 21.6 points and from 4 to 32 is 20.6 points (49.1% to 28.5%). Part of the first fall is direct reciprocity at $n = 2$, and the second is the part of interest. To settle it: more sizes between 4 and 32, and a session-level look at whether big groups split into cooperators and defectors.
2. **Do tokens help through information or through framing?** Best attempt: both probably play a part. The cheap decisive control is a random token, or a public record with the same signal (the later Memory treatment).
3. **How much of the size-32 result is due to experience?** Best attempt: by the 2020 pattern, experience lowers Control and raises Tokens, so part of the gap is experience. To settle it: size 32 in cycle 1.
4. **Does the result hold for other supplies of tokens?** The model predicts too many tokens hurt (p. 4). The paper gives no data.

## For our project

> [!ours]
> Our step 6a runs 4, 8, 16 and 32 agents with Baseline, Memory and Money, and finds no group-size effect. Gemma Baseline is 2.5%, 1.1%, 1.1% and 0.7% at 4, 8, 16 and 32 agents, Gemma Money 17.5%, 21.4%, 26.6% and 21.3%, and Qwen Money 25.6%, 22.0%, 24.4% and 20.9% (explainer, step 6a). The human Control line falls from 49.1% to 28.5% over the same 4 to 32 range (70.7% in pairs).

> [!ours]
> Why we did not see the decline. The explainer's reading, which I share: our agents have nothing to lose. Baseline is near zero already at size 4, so there is no norm to break down, while the human fall starts from a high level. A flat line near zero does not show the agents ignore size. To test the human mechanism we need agents that cooperate at small size first, for example a prompt that names the norm outright (help as long as everyone else does), or some agents seeded to cooperate.

> [!ours]
> Differences from the 2013 design to keep in mind when comparing numbers. (1) Tokens: one per person in 2013 (my inference above), half a ticket per person in our main runs. (2) Information: 2013 shows the number of defections; our public signal is whether all pairs had the same outcome. (3) Wording: 2013 avoided the words help, cooperation and money; the explainer reports that everyday words lift Qwen by 24 to 38 points. (4) Menu: 2013 is three by three, our 2020-style menu is four by four. (5) Payoffs and horizon: full cooperation pays 11 against 8 per round in 2013 (my reading of Figure 1) and 10 against 5 in our game (explainer). 2013 stops with probability 7% per round after round 3, ours has 20 guaranteed periods and then 25%. (6) Matching: 2013 pairs everyone at random, so the repeat chance is $1/(n-1)$, 3.2% at 32. Ours pairs Reds with Blues in fixed halves, so it is $2/N$, 6.3% at 32 agents (the explainer's Figure 0 shows $1/4$ at 8). (7) Group structure: 2013 groups were fresh each cycle and size 32 came last; our agents play one supergame.

> [!ours]
> Two controls to add. First, the matched supply: read the explainer's step 6b row at one ticket per person (Gemma menu 19.5%, Qwen menu 29.5%, against 24.2% and 25.3% at half a ticket) as the 2013 supply, keeping in mind that each cell has only five seeds. Second, a no-information token (tickets assigned at random each period) to separate information from a change in the game, which this paper could not do. Third, check whether our Money agents give free help to a Blue with no ticket; the 2013 trade-impossible rate (13.9% against 45.6% in Control) is the comparison.

## How it connects

**Bigoni, Camera and Casari (2020), the paper we replicate.** The same authors and the same producer and consumer idea, but a different question. In 2013 the contrast is group size, and tokens against no tokens. In 2020 it is money against a public record of who helped (Memory), at a fixed group size, with scarce tokens and subjects who play several supergames. The missing control in 2013, a record carrying the same information, is what the 2020 paper adds. I list the relation as a contrast because the information, the menus and the payoffs differ.

**Kocherlakota (1998), Money is memory.** This paper does not cite Kocherlakota. Its closest link is the remark that tokens are at best a noisy proxy for an image score, a public tally of past helpfulness (p. 2). In Kocherlakota's theory a full public record can do whatever money does. The 2013 groups see only a count of defections, not who did what, so this is not a test of that theorem. Tokens helping in large groups fits the theory (the count is a weak record) and does not contradict it. The 2020 paper is the proper test.
