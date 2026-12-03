---
slug: bigoni-camera-gallo-2026-money-and-social-exclusion-in-networks
read_depth: full
status: generated
links:
  - {to: bigoni-camera-casari-2020-money-is-more-than-memory, relation: builds-on}
  - {to: camera-casari-bigoni-2013-money-and-trust-among-strangers, relation: copies-design-of}
  - {to: kocherlakota-1998-money-is-memory, relation: cites}
  - {to: bigoni-camera-gallo-2025-money-and-social-exclusion-in-networks-esi-wp, relation: extends}
  - {to: gracia-lazaro-et-al-2012-heterogeneous-networks-do-not-promote-cooperation, relation: contrasts-with}
  - {to: arruda-gracia-lazaro-aleta-moreno-2026-collective-cooperation-without-individual-fidelity, relation: contrasts-with}
---

# Money and social exclusion in networks (February 2026 version)

Bigoni, Camera and Gallo run a lab experiment on a helping game played by strangers who are linked in a network. A player faces several partners at once, and a player who was not helped can cut the link to the person who refused. The paper asks whether a token that can be traded for help does better or worse than two ways of punishing by exclusion: cutting a link forever (ostracism) or for one round (time-out). It repeats the comparison with 8 people and with 16. Tokens and time-out do about equally well among 8, and tokens are clearly best among 16. It is the closest human experiment to our step on fixed networks of 16 agents, and its account of why money wins in large groups is testable on language-model agents.

A word on what "network" means here, because it differs from our use. A society of $2n$ players (8 or 16, so $n$ = 4 or 8) is split into two halves of $n$. It starts as a complete bipartite graph: every player is linked to all $n$ players on the other half and to nobody on their own half (p. 7). It is not a structured topology such as a ring or a hub. The graph loses links in two ways: consumers cut links forever in every treatment (links are never added, p. 9), and in Time-out they can also suspend a link for one round, after which it returns (p. 10). Each supergame restarts from a complete graph with a fresh random grouping (p. 9). So the paper is about networks that fall apart (or do not) under different institutions, not about different shapes.

## 1. Introduction

> p. 2 | "temporary social exclusion loses effectiveness in supporting cooperation as societies grow large"

The authors name three institutions: permanent exclusion, temporary exclusion and monetary exchange. Their first hypothesis is about scale. Excluding someone requires remembering who behaved badly, and that burden grows with the number of partners, so they expect time-out to weaken in large societies. Money needs no such memory, so it should not weaken.

> p. 3 | "money does not seem to act as a carrier of information about past conduct"

They cite Bigoni, Camera and Casari (2020) and Camera and Casari (2014) for it (footnote 2). Kocherlakota says money is redundant where free-riders can be identified. The authors answer that in the lab money still beats a record-based mechanism, so it must do more than carry a record.

> [!claim]
> In large societies, monetary exchange is a better substitute for social exclusion than social exclusion itself. The mechanism offered is that money avoids two costs of exclusion: it does not destroy links, and it does not require monitoring many partners.

> [!objection]
> The two costs are bundled. Every treatment still allows cutting, so the experiment can show that tokens leave the network intact, but not whether money wins because it keeps links, because it is cheaper to use, or both. The monitoring burden is inferred from the pattern of results (section 5.1), not measured.

> [!definition]
> Producer: moves first in a round and decides whether to help. Consumer: is helped or not, then decides which links to keep. Roles swap every round. Neighbor: a player you are currently linked to.

> p. 5 | "players can avoid dealing with specific counterparts as the game progresses"

The authors call two features novel: every interaction involves several counterparts, and players can avoid specific ones. They say earlier designs (Camera, Casari and Bigoni 2013; Bigoni, Camera and Casari 2020, among others) confined players to "pairwise interactions with a fixed set of counterparts", so exclusion could not be used as a sanction (p. 5).

> [!why]
> Why add link cutting at all? Kocherlakota-style theory asks whether money is redundant given other ways of punishing. If subjects cannot punish a specific person, money has no rival. Cutting gives it one in the same game. The paper's own answer is that earlier designs left no room for exclusion or for endogenous coalitions (p. 5). That suits the question of substitutes versus complements.

> p. 6 | "network-based punishment mechanisms are unavailable because the network is fixed and links cannot be removed"

Footnote 5 says experiments on fixed networks find no systematic link between structure and cooperation (p. 6).

> [!ours]
> Our step 6c is the fixed-network case. It has 16 agents and five networks: everyone meets everyone, a random network of 4 partners each, a ring of 4, two communities joined by 4 links, and hub and spoke. Agents cannot cut links. Our everyone-meets-everyone cell has the same possible-partner graph as their large starting network (8 partners per side), but a Red meets one Blue per period, while their producer plays all neighbors at once. The authors treat fixed networks as a known null and put their effort into links that can be cut. So this paper gives no prediction for our ring or hub. It points to a manipulation we have not run: letting agents cut.

## 2. The game and the three treatments

### 2.1 The repeated game

> p. 7 | "Players cannot see the ID of their neighbors"

The two halves of $n$ players are called even and odd. Odd players are producers in odd rounds and consumers in even rounds, and the reverse for even players, so each half only ever deals with the other. Each player starts with $n$ neighbors.

Each round, every player gets an endowment of $10n$ points. Then two stages:

1. Each producer chooses Help or Do not help, once, and the choice applies to all of her neighbors.
2. Each consumer sees what each of his producer neighbors did, and for each neighbor chooses to keep or cut the link.

The payoffs (p. 8, Table 1), with $n$ the producer's number of neighbors:

| | Do not help | Help |
|---|---|---|
| Producer earns | $10n$ | 0 |
| Each consumer neighbor earns | $-10$ | 20 |

In the general version (p. 13, Table 3) the numbers are $a$ and $k$, with $k > a > 0$. The experiment uses $a = 10$ and $k = 2a$.

> p. 8 | "it neither creates nor destroys surplus"

Do not help is zero-sum: the producer gains $10$ per neighbor and each neighbor loses $10$. Help creates surplus: each neighbor gains $20$. Total surplus in a fully connected, fully cooperative round is $20n^2$.

> [!definition]
> Realized efficiency: the fraction of that maximum surplus the group actually achieves in a round. It falls for two reasons: producers who do not help, and links that are missing (cut or suspended), because no surplus can be created on a missing link.

> p. 8 | "Consumers see their payoff and the choices of all of their producer neighbors"

Information is the key design choice. A consumer sees what each current neighbor did, but neighbors sit in scrambled positions with no IDs (p. 7), so nobody can be followed across rounds. You can cut a link to someone you just saw defect, but cannot recognise them later.

> p. 9 | "every participant plays at least 18 rounds and, on average, about 20 rounds"

After round 18, each round is followed by another with probability 0.70. A session has four supergames (a supergame is one complete game with a fresh random regrouping), and payment is for one randomly chosen supergame. Points convert at $1 per 50 points with 8 people and $1 per 100 with 16, so expected earnings do not depend on size (p. 9).

> [!ours]
> Our games last at least 20 periods and then continue with probability 0.75, and in each period a Red meets exactly one Blue. Their producer makes one broadcast choice for all neighbors and cannot help one and refuse another. In our prompts each pair is separate.

### 2.2 The three treatments

> p. 10 | "there is random rationing"

- Ostracism (the baseline): links can be cut forever.
- Time-out: consumers can also suspend a link for one round. If a link is suspended in round $t$, it is absent in round $t+1$ and back in round $t+2$.
- Tokens: each consumer starts with $n$ tokens, producers with none. Producers get a third action, Trade. Under Trade, the computer takes one token from each consumer neighbor who has one, and that neighbor is helped. A consumer neighbor with no token is not helped, and the producer earns the Do not help payoff on that link. If a consumer has fewer tokens than the producers asking, the computer rations his tokens at random. Total token supply is $n^2$ and fixed.

> p. 15 | "The computer does not provide information about token holdings of neighbors"

In the Tokens treatment the computer does not show a player the holdings of their neighbors, so a producer choosing Trade does not know which neighbors can pay. Tokens cannot be read off a neighbor as a signal of past conduct. They act only through the Trade rule.

> [!check]
> The paper does not say whether a player sees their own balance. The instructions' worked examples say "you started the period with 8 tokens" (p. 58), which suggests consumers can see theirs, but I cannot confirm it from the text. So "hidden from everyone" would be too strong. What p. 15 supports is that neighbors' balances are hidden.

> [!why]
> Why hide balances? Camera and Casari (2014) found that people do not reward partners just for holding money (p. 3, footnote 2), and hiding balances also keeps the monetary strategy simple: always pick Trade. The paper does not state this reason in the design section; I read it off the footnote.

> [!objection]
> The Trade rule is more than a token. A producer who does not help earns no token, so next round, as a consumer with none, every Trade-playing producer refuses her. That sanction is built into the rule (the paper calls it a targeted, temporary punishment, p. 28). So Tokens bundles a medium of exchange with an automatic enforcement rule, and the paper does not separate them.

The design is between subjects: six cells (two sizes by three institutions), each with 2 sessions of 32 people, so 64 people per cell (p. 10, Table 2).

> p. 11 | "We ran 15 sessions, each with 32 subjects, in September-December 2023"

That is 12 main sessions at Chapman University plus 3 follow-ups. The follow-up (small societies only, experienced subjects) played two more supergames a few weeks later, the second at least 36 rounds long (p. 10 to 11).

## 3. Theory

Three propositions share one logic: take the weakest moment for cooperation, round 18, where the continuation probability is constant at $\delta = 0.70$, and check whether a one-shot producer deviation pays.

> p. 12 | "ostracism is individual in this setup"

The exclusion strategy (Definition 1): start cooperative. A consumer who sees a neighbor refuse cuts that link and keeps helping everyone else. A producer who refuses is then permanently uncooperative. The key point is that punishment is individual. In earlier anonymous matching games it is collective: everyone stops helping. Here each consumer punishes only the defector, cooperation survives in the remaining network, and a punisher ends up better off than the deviator.

> p. 13 | "supports the efficient outcome as a symmetric Subgame Perfect Nash"

Proposition 1: this strategy supports full efficiency as an equilibrium if $\delta \geq \sqrt{2}-1 \approx 0.414$. The proof (p. 41 to 42) compares two payoffs. Staying on path gives the expected payoff $v_p(n)$ of a producer at the start of a round:

$$v_p(n) = \frac{\delta n k}{1-\delta^2} + \frac{y}{1-\delta}.$$

A deviator gets $an$ now and is isolated forever, so she receives only the endowment:

$$\tilde v_p(n) = an + \frac{y}{1-\delta}.$$

Here $n$ is the number of neighbors, $a = 10$ is the per-neighbor take from refusing, $k = 2a$ is the gain to a helped consumer, $y = na$ is the endowment per round, and $\delta$ is the continuation probability. Setting $v_p \geq \tilde v_p$ and substituting $k = 2a$ gives $2\delta/(1-\delta^2) \geq 1$, which gives the threshold. It does not depend on $n$.

Proposition 2 (time-out): the one-round version needs $\delta \geq 0.5$. Proposition 3 (tokens, Trade every round): $\delta \geq 1/3$ (p. 45).

> p. 17 | "the monetary strategy imposes direct losses on deviators"

The authors explain why tokens have the lowest threshold. A producer who deviates earns no token. In the next round, as a consumer with no token, she loses 10 points per neighbor because every Trade-playing producer refuses her, which cancels her whole endowment (p. 44). She is back on path two rounds later. A cut-off deviator in the exclusion strategy has no links, and so loses nothing more from being unlinked (p. 17). Staying in the network with nothing to pay is costlier than being left alone. The loss is one round, not a repeated one.

> [!objection]
> I redid the algebra of Proposition 3 and one printed line is wrong. The proof (p. 44 to 45) writes the condition as $(1-\delta^2)\left(\frac{\delta n k}{1-\delta^2}+\frac{y}{1-\delta}\right) \geq an+y$. The left side simplifies to $\delta n k + (1+\delta)y$. Substituting $k=2a$ and $y=na$ and dividing by $na$ gives $2\delta + 1 + \delta \geq 2$, so $3\delta - 1 \geq 0$ and $\delta \geq 1/3$. The stated threshold $1/3$ is right (at $\delta = 1/3$ the two payoffs are exactly equal). The printed line $\delta^2+\delta-1 \geq 0$ does not follow from the line above it. It would give $\delta \geq (\sqrt5-1)/2 \approx 0.618$, not $1/3$. Nothing else depends on it, and $\delta = 0.70$ clears either number. The same line is in the 2025 version. This is my own check, not the authors'.

> [!objection]
> The thresholds are tokens (1/3), ostracism (0.414), time-out (0.5). If they predicted behaviour, tokens would be best and time-out worst at both sizes, yet small groups show them equal, and the thresholds say nothing about size. All three are below 0.70, so each strategy is an equilibrium in every treatment, which is why equal performance is the null (p. 13, 17). The theory does not predict the large-group result. The paper's account is cognitive (section 5.1), so the main result is not a prediction confirmed.

### 3.1 Hypotheses

> p. 17 | "the treatment conditions do not affect cooperation levels, the structure of the network, and realized efficiency"

> p. 18 | "We conjecture that this leads to more extensive disruption of the network"

Hypothesis 1 says treatments do not matter at either size. The reasons to expect otherwise: forgiveness helps (Gallo et al. 2022), tokens add a punishment route (Bigoni et al. 2020), and link-based punishment gets harder as the list of connections grows. Hypotheses 2 and 3 say play in supergame 4 equals play in supergame 1, and in the first supergame of the experienced sessions.

> [!question]
> What would test the monitoring-burden story directly? Change what consumers can see, or give them a history screen. The paper does neither, so the burden is inferred.

## 4. Main results

> p. 20 | "In supergame 4, efficiency reaches 78.9% and 75.5% in Time-out"

The analysis covers supergames 1 ("short run") and 4 ("long run"), rounds before the random stopping rule applies (p. 19). Statistics are panel regressions with a logit link; one observation is one round of one session, with a quadratic time trend (p. 22).

### 4.1 Small societies (8 people)

Result 1 (p. 20): adding tokens or time-out improves long-run efficiency compared with ostracism, mainly through more connectedness.

In supergame 1, efficiency is 40 to 50 percent with no difference across treatments. In supergame 4 it reaches 78.9 percent in time-out and 75.5 percent in tokens, against 62.8 percent in ostracism (p. 20).

> p. 22 | "These two opposite treatment effects counterbalance each other"

In supergame 1 fragmentation is lower in time-out and tokens, which helps, but uncooperativeness is higher, which hurts, and the two cancel (Table 5, p. 23). By supergame 4 both point the same way: less fragmentation and less refusal than in ostracism.

> [!definition]
> Fragmentation: cut or suspended links divided by the number of links in the complete network. Uncooperativeness: the share of producers with at least one link who choose Do not help. Illiquidity: loss from Trade requests that fail because the consumer has no token.

> p. 23 | "the temporary targeted punishment mechanism based on links suspension is sufficient to ensure the establishment of a highly cooperative environment"

> [!objection]
> The statistical base is thin. With two sessions per cell, the 108 observations per regression (18 rounds by 6 sessions) come from six independent sessions, and the authors planned twice as many before funding cuts (p. 66). Rounds within a session are not independent, yet the notes to Tables 5 and 6 report robust standard errors without saying what they cluster on. Only Table B3 clusters by session (p. 47). The 0.000 p-values for tokens against time-out in Table 6 should be read with care. Time-out and tokens in small groups (78.9 against 75.5 percent) are indistinguishable, as the paper says (p. 22).

### 4.2 Large societies (16 people)

Result 2 (p. 23): in the short run time-out is best; in the long run tokens are best.

> p. 23 | "efficiency levels are higher in Time-out (45.9%) than in Tokens and Ostracism"

> p. 24 | "efficiency in Tokens is much higher than both Time-out and Ostracism (85.1%, 63.4%, and 59.2%, respectively)"

In supergame 1 efficiency is 45.9 percent in time-out, 41.1 in tokens and 38.2 in ostracism. In supergame 4 it is 85.1 in tokens, 63.4 in time-out and 59.2 in ostracism. The ranking flips with experience.

> p. 24 | "lowest in Tokens at 8.9% (vs. 19.3% and 25.8% in Time-out and Ostracism)"

This is the supergame 4 disruption loss. The loss from refusals is 3.3 percent in tokens against 15.0 in ostracism and 17.2 in time-out (p. 24 to 25), so tokens win on both counts.

> p. 26 | "The converse is true in the other treatments"

In supergame 4 efficiency is higher in large than in small groups with tokens, and lower with the other two (p. 26; Table B1, p. 46, gives the effect of being large as +0.095 in tokens, $-0.154$ in time-out, $-0.036$ in ostracism). This is the sharpest evidence for the scale story.

> [!why]
> Why did large-group tokens beat small-group tokens? The paper says only that tokens do not depend on a memory burden that grows with size (p. 25 to 26). Supply does not obviously explain it: each consumer holds $n$ tokens and has $n$ neighbors, so it is one token per link at both sizes (my arithmetic). A larger group might smooth how tokens are spread and cut illiquidity. I could not check this.

> [!check]
> Table 6's printed column headings run Efficiency, Uncooperativeness, Fragmentation, but its notes say Fragmentation is in columns (3) and (4) and Uncooperativeness in (5) and (6). Table 5 has the other order and its notes match. The text of section 4.2 agrees with the headings of Table 6, so I read them that way.

> p. 26 | "we can reject it based on the evidence in Bigoni et al. (2020)"

The authors raise the obvious worry that tokens carry information about past conduct. They say the experiment was not designed to test this, but reject it using the 2020 result that a reputation mechanism did worse than tokens.

> [!objection]
> Is the token result about information or something else? Hidden neighbor balances (p. 15) count against the information story. The paper's own mechanism is a predictable, history-independent rule (p. 29), so coordination and load. But the rejection of information rests on a different experiment, tokens could also work as an automatic enforcement rule (a third reading), and no measure of effort or memory appears.

## 5. Punishment mechanisms and experience

### 5.1 Differences in punishment mechanisms

> p. 27 | "individuals no longer cut links or respond to uncooperative behavior by defecting"

Result 3: with tokens, people stop cutting links or retaliating by defecting. Table 7 (p. 27) sorts reactions to a defection by who is hit (perpetrator or community) and how long (one round or permanent). The authors drop the harshest forms, since they are rare: out of 1,193 first defections seen in a full network, only two consumers cut all links and 39 defected forever afterwards (p. 27, footnote 12). The punishment shares below are for supergame 4 and pool small and large societies (Figure 5 and Table B2, pp. 28 and 46).

> p. 28 | "because a producer who does not help cannot receive any token"

Four reactions remain: defecting next round against everyone (temporary community punishment), cutting the one link (permanent targeted), suspending the link (temporary targeted, in time-out), and choosing Trade, which refuses help to those who earlier did not help (temporary targeted, in tokens).

> p. 29 | "75.5% and 97.6% of cases, respectively"

In ostracism people punish a defection in 39.5 percent of cases. In time-out it is 75.5 percent and in tokens 97.6 percent (p. 29). In time-out, 41.3 percent of the time people suspend the link instead of doing nothing. In tokens, more than 80 percent of punishments are the Trade response.

> p. 29 | "the trade strategy is history-independent and so it is highly predictable"

The paper gives two reasons for the heavy use of Trade. It needs the least thought, since a player reacts identically in and off the equilibrium path. And it is history-independent, so it is predictable, which helps coordination. Suspension is history-dependent: one must watch all neighbors and pick whom to punish, and that load grows with the network.

> p. 30 | "a much stronger negative association between profits and frequency of defection in Tokens"

Figure 6 and Table B3 (p. 47) show defectors earning much less than cooperators in tokens, and less so elsewhere. The interaction coefficients on defection frequency are $-84.40$ for tokens and $-26.00$ for time-out, extra slopes on top of the baseline $-18.12$, so the total slope is about $-102$ in tokens and $-44$ in time-out. The authors read this as money punishing defectors without costing cooperators.

> [!objection]
> The cognitive-load story is about group size, but the punishment mix in Figure 5 and Table B2 is pooled over both sizes. The paper never shows whether Trade is used more in large groups. The size evidence is only the efficiency contrast in Table B1 (p. 46), so "monitoring grows with size, so Trade is used because it is easy" is argued, not shown.

### 5.2 The effect of experience

> p. 31 | "In large societies, the availability of tokens speeds up this learning process"

Result 4: all treatments learn; in large groups tokens learn fastest; efficient play persists in sessions a few weeks later. Table 8 compares supergame 4 with supergame 1 (p. 31).

> [!check]
> Table 8 (p. 31) has headings in the order efficiency, fragmentation, uncooperativeness, but its notes name columns 3 and 4 uncooperativeness and 5 and 6 fragmentation. I rely on the headings and the text. Also, the text cites "Table B4 col. 6" for fewer cuts in tokens (p. 33), but column 6 is uncooperativeness. Tokens fragmentation is column 9 (−0.089), which I take to be meant.

> [!objection]
> The follow-up is one session of 32 per treatment, invited back without notice (p. 10 to 11). At most half of the original 64 per cell could return, and who returned is not random. So the comparison mixes experience with selection of returners. The paper does not discuss this.

> [!question]
> Why does experience not help time-out? Neither disruption nor refusal falls for it in the follow-up (p. 34), and the paper offers no reason. My guess, not shown: suspension depends on who suspended whom, so learning is slow.

> p. 33 | "a statistically significant increase in efficiency in Ostracism and Tokens"

Efficiency rises with experience in ostracism (+0.141, 5 percent level) and in tokens (+0.056, only the 10 percent level), with no significant gain in time-out (Table B4, p. 47). In tokens some illiquidity persists, from a few defectors who hold no tokens (pp. 33 to 34). The longer supergame of at least 36 rounds does not change play (footnote 13, Figure B1).

## 6. Concluding remarks

> p. 34 | "Temporary social exclusion supports cooperation more effectively than permanent exclusion"

> [!objection]
> "In societies of any size" is stronger than Table 6. In large societies the time-out effect on efficiency in supergame 4 is 0.043 with standard error 0.042, not significant (p. 25), and 63.4 against 59.2 percent is the raw gap. Only supergame 1 shows a significant gain there. The introduction itself calls it a "marginal efficiency improvement" (p. 5). The claim holds for small groups and for the early large-group rounds.

The conclusions: temporary exclusion beats permanent exclusion at any size and matches money in small groups. Money emerges at both sizes, beats permanent exclusion, and beats temporary exclusion in large groups.

> p. 34 | "positive network externality because the higher is the number of monetary traders"

The authors add a theoretical remark: a token is worth more when more people trade with it, which exclusion cannot offer.

> [!objection]
> The policy step is a stretch. The experiment compares tokens with link cutting among strangers who see no names. It does not test a ledger with names and histories. The authors hedge it ("to the extent that our experimental results capture relevant dynamics of field settings").

> p. 35 | "social exclusion mechanisms do not necessarily live up to their potential"

## Appendices

### Appendix C: instructions (pp. 49 to 65)

> p. 55 | "each blue participant has 8 tokens and red participants have 0"

The instructions use colours for roles (red producers, blue consumers) and neutral action labels: X is Help, Y is Do not help, Z is Trade. Tokens cannot be redeemed, created or destroyed. Tokens are never called money; the word "money" appears only in "you will earn money" (p. 50).

> [!ours]
> This is the closest thing to a prompt template for a version with link cutting, the manipulation our step 6c lacks. A Blue would get a table of this period's partners with no names and a keep or cut choice per row. Their instructions never use the word network and say neighbors are scrambled each period (p. 53). Our 6c control showed that one network sentence moved Qwen's Memory by 7 points, so a cut stage should be run with the sentence in both arms.

### Appendix D: pre-analysis plan (p. 66)

> p. 66 | "due to unanticipated funding cuts, only half of those originally planned could be conducted"

Two deviations: half as many sessions as planned, and seven preregistered hypotheses condensed to three (1 to 6 into the first, 7 into the third, the second added afterwards).

## What the paper does not show

- It does not show that tokens work through low cognitive load. That is inferred from the pattern, with no direct measure.
- It does not show that tokens are not information. It leans on a different experiment for that.
- It cannot separate a medium of exchange from the automatic refusal built into Trade.

- It covers one starting network, the complete bipartite graph. It says nothing about rings, hubs or communities.
- It has no record-keeping (Memory) treatment, so it does not re-test money against memory.
- The institutions are assigned, not chosen, and the sample is two sessions per cell.

## Questions it leaves open

1. Does token supply matter here? Each consumer starts with $n$ tokens and has $n$ neighbors, one token per link. My mapping to our terms (tickets per person, step 6b): one token per link is 0.5 per person at both sizes when each Blue meets one Red, which is our current setting. The paper's per-person supply is $n/2$: 2 with 8 people and 4 with 16 (my arithmetic). Our step 6b shows cooperation rising with supply up to 2 per person with no downturn. The paper never varies supply. Test: vary supply in a run with link cutting.
2. What happens if cutting is allowed only under Trade, or tokens are allowed with no cutting? That would separate the money effect from the link-saving effect. The paper has no such cell.

## For our project

- **Our fixed networks are the null case of this paper.** In step 6c agents cannot cut links, so the disruption channel by which ostracism costs surplus is absent. Disruption is about 17 of the 26 points of large-group efficiency gap between tokens and ostracism (loss of 8.9 against 25.8 percent, p. 24). The defection channel remains (loss of 3.3 percent in tokens against 15.0 in ostracism and 17.2 in time-out), and it is what our Memory against Money comparison can still test. Our 6c result that Money sits at 21 to 25 percent in every network fits the footnote 5 null. A faithful test of the paper's headline needs a link-cut stage and a Baseline cell, which 6c also lacks.
- **What a minimal faithful version needs.** Producers choose once for all neighbors. Consumers see each neighbor's choice without identity and choose keep or cut for each. Cuts are permanent. Neighbors' balances are hidden and the third action is Trade (pp. 7 to 11, 15 to 16).
- **Which of our conditions map.** Their Ostracism (no money, no record, cutting) is closest to our Baseline plus a cut stage, and their Tokens to our Money. They have no Memory cell.
- **Hidden balances.** Our Money treatment lets a Red see whether the partner holds a ticket. Theirs does not. A control that hides balances would show whether our effects depend on that visibility.
- **A hypothesis we could test, marked as mine.** Our step 6a already shows no scale penalty for Memory (size from 4 to 32 moves no line), which fits the idea that a monitoring load that hurts humans does not bind agents who see a full table. If a link-cut stage is added, the load story predicts agents suspend as well as they trade at 16, and the enforcement-rule story predicts agents still favour Trade. The two readings predict different things at 16 agents.

## How it connects

**Bigoni, Camera and Casari (2020), Money is more than memory.** The direct ancestor. It supplies the stranger helping game with roles that swap and the finding that tokens beat a record. The 2026 paper borrows its claim that money is not a carrier of information (p. 3) and does not re-test it. Our replication target.

**Camera, Casari and Bigoni (2013), Money and trust among strangers.** The source of the base helping game with worthless tokens and the indefinite horizon. This paper says it modifies that game by adding a network (p. 6).

**Kocherlakota (1998), Money is memory.** The theory the authors set up as the thing to beat: where behaviour can be tracked, money should be unnecessary. They cite it in the introduction and again in the conclusion on blockchain ledgers (pp. 3, 35).

**Bigoni, Camera and Gallo (2025 working paper).** An earlier version with the same design, data and tables. The February 2026 text adds an explicit argument that tokens are not carriers of information, the experiment instructions and a pre-analysis plan appendix. See that note for the differences.

**Gracia-Lázaro et al. (2012), heterogeneous networks.** A fixed-network experiment where links cannot be cut and structure matters little. This paper does not cite it. Its footnote 5 cites Cassar (2007) and Kirchkamp and Nagel (2007) for the same kind of fixed-network finding (p. 6), the case it moves away from. Gracia-Lázaro is the human counterpart of our fixed-network step.

**Arruda et al. (2026), LLM agents on networks.** Not cited here. It reruns a fixed-network human experiment with language models. Both ask whether network structure matters. This paper does not vary shape. What it shows is that a network can lose links when players may cut, which a fixed-network LLM study cannot show (my reading).