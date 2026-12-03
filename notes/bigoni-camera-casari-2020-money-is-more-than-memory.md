---
slug: bigoni-camera-casari-2020-money-is-more-than-memory
read_depth: full
status: generated
links:
  - {to: kocherlakota-1998-money-is-memory, relation: tests}
  - {to: camera-casari-bigoni-2013-money-and-trust-among-strangers, relation: builds-on}
---

# Money is more than memory

Bigoni, Camera and Casari ask a simple question with a hard answer. A famous theory says money is only a crude way of remembering who helped whom, so a public record of past behaviour should do everything money does. They build a lab economy where strangers can help each other. Some groups get a public record, others get tokens that are worth nothing in points. Tokens produce much more cooperation than the record, although the theory treats the two as equivalent. This is the experiment our project replicates with LLM agents.

The PDF in the reader is the September 2015 working paper (39 pages). The journal version is the Journal of Monetary Economics (online 2019, print 2020). The file ends with the reference list. The appendices it cites (A: proofs, B: experienced subjects and Money Unconstrained, C: instructions) are not in it.

> [!check]
> I could not read Appendix A (proofs), Appendix B (Figure B.5, Tables B.5 and B.6, the experienced-subject data) or Appendix C (instructions). What I say about them comes from the main text (pages 9, 12, 28 to 30).

> [!check]
> Our explainer differs from this PDF in six places. I do not know whether it follows the journal version, so none of these says the explainer is wrong.
> (1) Subjects: the explainer says 456; this PDF says 360 (page 12), and Table 1 (page 6) sums to 96 + 96 + 120 + 48. The gap is 96, the size of one more four-session treatment (my arithmetic, not stated in the PDF).
> (2) Treatments: the explainer lists a fifth, "Money + Memory". This PDF has four (page 2) and never mentions it.
> (3) First supergame: the explainer says Memory 55% and Money 43%. These match Figure 1 on page 19 (my reading of the plot: Baseline 59%, Memory 55%, Money 43%). The text gives only Baseline's 59%, and Table 5 gives adjusted coefficients, not these means.
> (4) Money Unconstrained: the explainer says tokens changed hands in 59% of meetings. No such number is in this PDF.
> (5) Sections: the explainer cites "sections 3.1 to 3.4". Here the design is sections 2.1 to 2.3.
> (6) Footnote 8 is cited for the lab history screen. Here it gives minimum and maximum cooperation rates (page 18), and the PDF never describes a history screen. Page 7 says only that actions and outcome "are observed by both agents".
> The explainer also says Memory shows Red at least as much as Money; footnote 7 (page 17) says only that the information differs.

## 1. Introduction: what theory says, and what the test is

> p. 2 | "Theory views money as a crude monitoring system"

The theory is Kocherlakota (1998), with Ostroy and Townsend. Footnote 6 gives the test: tokens are relevant (essential) only if they allow outcomes that could not otherwise be reached.

> p. 15 | "tokens are said to be theoretically relevant (or, essential) only if"

> [!claim]
> Money performs "a richer set of functions" than revealing past behaviour, so a record does not replace it (abstract, page 1; conclusion, page 33). What the experiment shows is narrower: one thin record did worse than tokens in this game.

> [!objection]
> Does this design test Kocherlakota's claim at all? His claim is about feasibility. His abstract says any allocation feasible with money is also feasible with memory, where memory means "full histories of all agents" (Kocherlakota p. 1, and his note in this set). That compares sets of outcomes. It says nothing about which outcome a group reaches. This paper agrees the sets are equal: full cooperation is an equilibrium in every treatment (pages 12 to 15). So the design cannot test feasibility. It tests which equilibrium groups select.
> The paper says so itself. Page 13: the cooperation condition "does not guarantee that it will be realized". Page 15: theory "implicitly assumes that agents coordinate on the best available equilibrium". So the result stands as a finding about coordination, which theory leaves out. It cannot contradict Kocherlakota. The abstract's "does not translate into an empirical equivalence" is true only if equivalence was meant to include behaviour.

> p. 3 | "tokens and record-keeping are theoretically affine"

> [!objection]
> Kocherlakota's memory is complete and public. Memory here is one number per person, and the producer sees only its sign. A failure of this thin record need not be a failure of memory in his sense. The paper answers partly: exact numbers would let people recognise past opponents and end anonymity (page 35). It never runs a richer record.

The introduction previews the mechanism: in Money a positive balance can only be earned by helping someone who holds a token.

> p. 5 | "this automatically implies a sanctioning of free riders"

A free-rider holds no token, so helping one earns nothing. In Memory any help raises the helper's balance.

## 2. Experimental design

### 2.1 and 2.2 The helping game and the supergame

Each period, subjects meet in pairs, one producer and one consumer. The consumer has no action.

> p. 7 | "The dominant strategy is not to help, which we call defection"

Payoffs use $d = 6$, $l = 2$, $g = 20$ (Table 2, page 6): if the producer refuses (Y), the producer gets $d = 6$ and the consumer $d - l = 4$. If the producer helps (Z), the producer gets 0 and the consumer $g = 20$. Helping adds $g - (2d - l) = 10$ points to the pair (page 7). A point is worth 0.03 dollars.

A session has five supergames. In each, a fixed group of eight (four producers, four consumers) plays with roles alternating deterministically, and each consumer meets a random producer each period. A repeat partner has chance $1/4$ (footnote 1).

Twenty periods are certain, then the game continues with probability $\beta = 0.75$, so the expected length is $20 + \beta/(1-\beta) = 23$ (page 7). After each period everyone sees whether outcomes were identical in all four pairs. The authors add this signal to keep the minimum discount factor equal across treatments (page 8).

> p. 8 | "This second statistic provides a form of anonymous public monitoring"

> [!objection]
> The signal says someone defected, not who. That is what a group-wide grim trigger needs. It is a coarse public memory present in every treatment, Baseline included. So Memory adds individual-level information to a design that already has group-level monitoring. The paper does not frame it this way. Baseline still failed, which strengthens Result 1.

A session has 24 subjects in three groups of eight, so fifteen groups over five supergames. No two subjects share a group twice (page 8).

> [!ours]
> We copy the group of eight, alternating roles, random matching and 20 guaranteed periods, analysed as the paper does (page 18). We do not copy the five supergames: each agent plays one, with no experience, and the human effects change sign with experience. Dropping the public signal was inconclusive at 5 seeds: Gemma Money rose 3.5 points (smallest possible $p = 0.0625$), Qwen Money fell 3.0.

### 2.3 The treatments

Table 1 (page 6):

| | Baseline | Money | Memory | Money Unconstrained |
|---|---|---|---|---|
| Token supply | 0 | 4 | 0 | at least 4 |
| Record-keeping | no | no | yes | no |
| Sessions | 4 | 4 | 5 | 2 |
| Subjects | 96 | 96 | 120 | 48 |

One session each of Baseline, Money and Memory used experienced subjects. The 2012 sessions ran at Purdue, the 2014 ones at Chapman.

**Money** adds tokens: each consumer starts a supergame with one, so four per group.

Tokens are worthless in points, move one at a time, and carry over between periods but not supergames. Holdings are unrestricted, unlike the 2013 design (footnote 4, page 9). Four tokens is the minimum for trade always to be possible, and more would lower a token's value (page 11).

**The Money menu (Table 3, page 10).** When a consumer holds a token both sides choose at once. The consumer can keep it (give 0), hand it over regardless (give 1), only if helped (1 for Z), or only if not helped (1 for Y). The producer can refuse (Y), help (Z), help only if paid (Z for 1), or only if not paid (Z for 0). Trade is Z for 1 against 1 for Z.

> [!why]
> Why keep Z for 0 and 1 for Y? So that trading is a choice, not the only thing on offer. If only monetary options existed, "money emerges" would prove nothing. The paper says the bigger menu should raise coordination problems relative to Baseline (page 10).

Subjects cannot create or borrow tokens, so a consumer with none has no move. The paper calls this a liquidity constraint and says it is central (page 10). Subjects see only whether the partner's balance is positive (page 11).

> [!ours]
> Step 6b varies supply. "Fewer is worse" fits our data: cooperation is lowest at 0.25 tickets per person (12.8% on both models, menu game). "More cannot help" is a claim about an equilibrium already at full cooperation, so it is empty when cooperation is 20% to 50%. Ours rises to 2 tickets per person on both models, with one dip (Gemma menu, 24.2% at 0.5 to 19.5% at 1, within 5-seed noise).

**Memory** keeps the Baseline game and adds a public "personal index": 1 for consumers and 0 for producers at the start. If the producer helps, the producer's index rises by 1 and the consumer's falls by 1. Indices can go negative, and producers see only whether the partner's is positive.

**Money Unconstrained** changes only liquidity: a consumer without a token can freely create one for the producer, so balances can go negative as in Memory (page 29).

> [!objection]
> Is Memory's index a fair stand-in for memory? It is generous in one way: it sums all past help, while earlier scoring experiments show only recent actions (page 31). It is thin in others. Only the sign is shown. It is a net balance, so low can mean "never helped" or "was helped a lot". It carries no second-order information (page 31). Footnote 7 admits the two systems carry different information (page 17). It is a fair stand-in for "a coarse anonymous record" and a weak one for Kocherlakota's memory.

> [!objection]
> Does Money win because of information, coordination, framing as trade, or the bigger menu? The paper's answer is coordination plus built-in sanctioning (pages 33 and 34). Information: comparable by design, though footnote 7 says not identical. Framing and habit: Money started below Baseline (page 21). Menu: Money Unconstrained keeps tokens and the full menu, yet did worse than Memory (Result 7), so menu and token framing together do not give Money its edge. What is left is scarcity, read as an automatic sanction (the authors) or as a simpler, more salient rule. No treatment separates those, and none gives Baseline the four-option menu.

Instructions were read aloud, followed by a 25-question quiz (page 12).

> [!ours]
> Our stand-in for the quiz is the step 3 first-person reminders. Step 1 shows why: as Blue, our models chose the trade option only 17% (Qwen) and 42% (Gemma) of the time with the paper's wording. Appendix C is missing, so I cannot compare with human quiz results.

## 3. Theory: full cooperation is an equilibrium in every treatment

**Definition 1 (cooperative strategy).** As a producer, help until you see a defection, then defect forever.

**Proposition 1.** If $\beta \ge \beta^*$, where
$$\beta^* = \frac{d}{g - d + l},$$
the strategy supports full cooperation in sequential equilibrium. Here $\beta$ is the continuation probability read as a discount factor, and $\beta^*$ is the cost of helping over the consumer's net gain. With the design values, $\beta^* = 6/16 = 0.375$ (page 14), well below 0.75.

With $s = 0$ for producer and $s = 1$ for consumer, the paper gives (page 13)
$$v_s = \frac{\beta^{\,1-s}}{1-\beta^2}\, g, \qquad \hat v_0 = \frac{d + \beta(d-l)}{1-\beta^2},$$
where $v_s$ is the equilibrium payoff from period 20 on and $\hat v_0$ is the payoff from defecting once as a producer.

> [!check]
> I re-derived this. $v_1 = g + \beta v_0$ and $v_0 = \beta v_1$ give the paper's $v_s$. Defecting earns $d + \beta(d-l) + \beta^2 d + \dots = \hat v_0$. Then $v_0 \ge \hat v_0$ means $\beta(g - d + l) \ge d$, so $\beta \ge 6/16 = 0.375$. The algebra is right. It covers one-period deviations from the grim strategy only, so "sufficient and necessary" (page 13) holds for that strategy. Page 14 also assumes "reasonable" risk attitudes.

**Money (3.1).** Definition 2 (monetary trade): a consumer with a token hands it over only if helped; a producer with none helps only if paid. Every equilibrium meeting is a trade. The consumer prefers to trade since
$$d - l + \beta(d + \beta v_1) < v_1 = g + \beta(0 + \beta v_1),$$
which holds because $g > d + d - l$. The producer prefers to accept a token if
$$d + \beta(d - l + \beta v_0) < v_0 = 0 + \beta(g + \beta v_0),$$
which holds when $\beta \ge \beta^*$ (page 16). A deviation upsets the token distribution only for two periods. This is Proposition 2.

> [!check]
> I re-derived both. The consumer's inequality reduces to $g > (d - l) + \beta d$, true since $\beta < 1$ and $g = 20 > 2d - l = 10$. The producer's reduces to $\beta g \ge d + \beta(d-l)$, the same $\beta^*$. Both hold.

**Memory (3.2).** Definition 3 (trade strategy): a producer with balance L (0 or below) helps only a consumer with balance H (1 or above). The paper says this copies monetary trade.

> p. 17 | "It immediately follows that the trade strategy supports full cooperation"

> p. 18 | "producers with balance L may be tempted to help someone they should in fact punish"

> [!objection]
> The paper gives no algebra for Memory (Appendix A is missing), and its own text concedes the weak point. My reconstruction, not the paper's: take an off-path producer with balance L who meets a consumer with balance L. The strategy says refuse. Refusing leaves her at L, so next period as a consumer she is not helped (she earns $d - l = 4$, not $g = 20$). Helping costs her $d = 6$ now but lifts her to H. With $\beta = 0.75$ the gain is $\beta(g - (d - l)) = 12$ against a cost of 6, so helping looks strictly better. This assumes she is then helped for sure. Under Definition 3 she is helped only if her next producer has balance L, so the gain is really $12 \times P(\text{next producer has balance L})$, which beats 6 only if that probability is above one half. If so, Definition 3 is not clearly unimprovable off the path, while Definition 2 is: in Money, helping a tokenless consumer earns nothing.
> Then "theoretically affine" means only that full cooperation is also an equilibrium in Memory (through Definition 1), not that the two trade strategies have equal incentives. Check against Appendix A before using this in the talk.

> [!question]
> What would falsify the paper's mechanism? (1) In Memory, producers with a positive own balance should help too often (Table 6 tests this). (2) A Memory variant that updates only when the producer helps a consumer in good standing should match Money. The paper proposes it (page 35) but does not run it. (3) Money Unconstrained should look like Memory (Result 7). The second is the cleanest and untested.

## 4. Results

The paper promises "six main results" (page 18) and numbers seven. Analyses use the first 20 periods, one observation per subject per supergame, inexperienced subjects (except Result 6).

### Result 1: Baseline cooperation is hard

The decline is significant at 5% (Table 4, model 1: $-0.031$, standard error $0.016$, page 20). Footnote 8 gives each treatment's minimum and maximum cooperation rate (Baseline 10% to 85%, Money 23% to 95%, Memory 19% to 100%) without saying whether these are groups or individuals.

> [!ours]
> Our Baseline is 0.5% to 4% (step 3), against 59% for humans in supergame 1. Told to maximise their own points, our agents play the one-shot dominant strategy, so our order sits on a floor.

### Result 2: both institutions beat Baseline in the long run

Table 5 (page 21), supergame 5, relative to Baseline: Money $+0.307$ (1% level), Memory $+0.132$ (5%). The table has no legend; the text ties three stars to 1% and two to 5%, so one star meaning 10% is my inference. Per-supergame trends (Table 4, model 2): Money $-0.031 + 0.106 \approx +0.075$; Memory $-0.031 + 0.045 \approx +0.014$ ($p = 0.099$, page 20).

> p. 21 | "Money and Memory supported lower overall cooperation than Baseline in the short-run"

**Supergame 1, exactly (Table 5, page 21).** Money is $-0.151$ with one star, so significant at 10% only. Memory is $-0.059$, not significant. Money and Memory differ at the 1% level, $p = 0.002$ (table note), with Memory above Money by 0.092. So Memory beats Money in supergame 1, significantly by the paper's own test. Baseline is highest in the point estimates and in Figure 1 (59%, 55%, 43%, my reading). But only Money is distinguishable from Baseline, and only at 10%. The sentence quoted above is true for Money and overstated for Memory. Figure 1 shows Money passing Baseline near supergame 3 (approximate). The table's constant (0.342) is Baseline with controls at zero, not the raw 59%.

> [!objection]
> Is $p = 0.002$ reliable? Errors are clustered by session. The inexperienced data have three Baseline, three Money and four Memory sessions (Table 1 minus experienced sessions): ten clusters. Cluster-robust errors are known to be too small with so few clusters (my addition). The same worry applies to every treatment test in Tables 4 to 6, and the paper does not mention it.

> [!ours]
> Our agents play one supergame, so the closest human condition is supergame 1, where humans show Baseline above Memory above Money. Our agents show the reverse. The explainer compares us with the fifth supergame (47%, 60%, 72%). Plot supergame 1 beside it, or give agents several supergames with a note from earlier games. A talk line saying "the human order replicates" must name which supergame.

### Result 3: Money beats Memory

> p. 22 | "Many producers offered help only in exchange for a token (63%)"

When a trade was feasible, 63% of producers helped only for a token and 82% of consumers paid only for help (footnote 9). The text does not say whether 63% counts producers or decisions. With no tokens to give, producers refused 72% of the time. Backwards trades (a token to a producer who refused) were not observed (page 22). The supergame 5 gap with Memory is significant ($p = 0.014$, Table 5, same ten-cluster caveat). The paper hedges that some equilibrium may be played in Memory.

> [!ours]
> Our Reds match the human producer rule: they sell help for tickets and refuse Blues with none (step 3). Our Blues do not: only about 30% of Gemma Blues chose 1 for Z, against 82% of human consumers. The gap to humans lies on the Blue side.

### Result 4: Money supports trade, Memory does not

Under trade, people alternate between balance 0 as producer and 1 as consumer.

> p. 23 | "about 56% of subjects hold 0 tokens and 38% hold 1 token"

> p. 23 | "only 16% of subjects have a 0 balance and 23% have a unit balance"

These are periods 15 to 20 (Figure 2). My check: four tokens among eight people average 0.5, so the other 6% hold about two each. Tokens circulate without piling up.

Figure 3 plots help where trade says help (solid line) against where it says refuse (dashed). Full trade gives 100% and 0%. The text calls these lines "Figure 2" (page 23), a typo for Figure 3.

> p. 24 | "to 49 percentage points in the last supergame"

The gap is 49 points in Money and 1 in Memory. Table 6 (page 26) gives logit marginal effects on the chance of help. The table lists three balance pairs (producer, consumer): L,H; H,L; H,H. The omitted fourth, L,L, is the reference (my inference; the note does not say). A trade meeting (L,H) raises help by 0.440 in Money and 0.095 in Memory; (H,H) raises it by 0.203 and 0.191. In Memory the (H,H) effect exceeds the trade effect ($p = 0.003$). The 3600 and 4800 observations are 10 per subject-supergame, so they look like producer periods only (my arithmetic).

> p. 25 | "This is evidence that the trade strategy is used in Money but not in Memory"

> [!why]
> Why stress that "trade in Memory requires less coordination than trade in Money" (page 25)? To block "Money is just easier to use". Money is harder (both sides must act) and still wins. This is the paper's strongest design point.

### Result 5: Money removes the incentive to free-ride

Subjects are sorted into five categories by cooperation as producers, with average earnings in each.

In Baseline and Memory earnings are U-shaped and frequent defectors earn most. In Money they rise with cooperation, and frequent defectors are 8% of the population (page 27).

> [!objection]
> Cause or selection? "Cooperators earn more" can arise because cooperative groups produce both. Subjects are classified within each supergame, so group differences are mixed in. The paper does not address this; a within-group comparison would be cleaner.

> [!ours]
> Our scripted free-rider never helps as Red and always offers to pay as Blue. Under Money it earns more than honest agents (+1.44 points per period on Gemma, +1.69 on Qwen), the opposite of Result 5. By help received, Gemma Reds help the free-rider 29.0% of the time against 23.5% for honest agents, Qwen 34.0% against 27.5%. The paper's defectors chose to defect and ours is a script, so this is not like for like.

### 4.1 Experience (Result 6)

Memory reached 55.4%. The Figure 3 gap is 85 points in Money and 8 in Memory, and about 89% of experienced Money subjects were frequent cooperators (page 28). The explainer's 29%, 55% and 95% round correctly.

> [!objection]
> Are the sessions enough? Table 1 shows one experienced session per treatment, with three groups each. The paper's strongest numbers rest on them, and it does not discuss the risk that one session was unusual. The direction agrees with the inexperienced data, which helps.

> [!ours]
> Our reasoning agents reach 22% to 25% under Money. A multi-supergame version, with agents carrying a short note from earlier games, is the direct analogue of the experienced row.

### 4.2 Robustness: Money Unconstrained (Result 7)

The authors remove the liquidity constraint. If it does the work, Money should fall to Memory.

> p. 29 | "Money Unconstrained supported lower cooperation and efficiency than Memory"

Subjects did not adopt trade: they helped consumers with tokens more often, but producers did not condition help on their own balance (pages 29 and 30).

> [!check]
> The main text gives no cooperation level and no test for Money Unconstrained, only the verbal ranking. The introduction says its outcomes "matched those seen in Memory" (page 4), while Result 7 says lower than Memory. I could not check Table B.5.

> [!objection]
> What does Money Unconstrained tell us about scarcity? It differs from Money in one rule and shows the cap on tokens matters. It does not separate scarcity as automatic sanction from scarcity as a simpler, more salient rule. There are only two sessions (48 subjects), both at Chapman. And since it did worse than Memory, it also shows tokens plus the full menu can hurt, which cuts against reading Money's win as a pure token effect.

> [!ours]
> This is the largest disagreement. In step 4, credit (negative balances allowed, our version of Money Unconstrained) more than doubled cooperation with the menu: Gemma from 22.9% to 56.1%, Qwen from 21.6% to 49.4%. For humans credit pushed cooperation below Memory. For our agents credit is far above Memory (7.8% Gemma, 15.3% Qwen, step 3). Our Reds help tokenless Blues 28% to 37% of the time under credit. The paper's mechanism needs players tempted to free-ride, and ours do not seem to treat extra help as a loophole. The scarce rows come from earlier code (the explainer says so), so a paired rerun comes first.

## 5. Related studies

Section 5 sets the paper against indefinitely repeated games (page 30) and scoring-system experiments with a known end (page 31). Those show only recent decisions or reveal why someone refused. Memory's index does neither.

> [!objection]
> This matters. The introduction says Memory lacks second-order information that supports sanctioning non-punishers (page 5). So Memory's failure is partly a failure of this record design. The paper concedes this (page 35) but does not ask whether a richer record, such as a flag, could keep anonymity.

Camera et al.'s (2013) evolutionary model has defectors survive on negative balances in Memory and Money Unconstrained (page 32).

## 6. Conclusion

The mechanism has four links. First, strangers cannot coordinate on collective punishment (page 33). Memory partly helps, but sanctioning stays inconsistent. Money makes it automatic.

> p. 34 | "The exchange of tokens in Money bypasses this coordination issue because punishment is built into the system"

Second, Money's trade is self-enforcing: a producer helps for a token to avoid running out, and gains nothing from helping the tokenless. Third, in Memory and Money Unconstrained consumers can "pay" with negative balances, so failure to punish becomes a negative externality. Fourth, loosening liquidity lowers efficiency.

The authors add that a record updating only when the producer helps someone who should be helped would be "imposing a form of monetary trade" (page 35). They defend the thin record on grounds of anonymity.

> [!objection]
> The defence has a gap. The paper does not say how likely identification is with eight people matched at random, and does not test it. The closing line, that money plays "a richer role than previously thought" (page 36), is stronger than one coarse record can support.

## What the paper does not show

- That money beats memory in general, or contradicts Kocherlakota. One coarse record did worse than tokens at coordination in an eight-person game; feasibility is equal by design.
- Scarcity separated from salience. Money Unconstrained removes scarcity but keeps the menu.
- The cleanest test of its own mechanism: a Memory variant updating only when the producer helps a consumer in good standing (page 35).
- That Memory's trade strategy is an equilibrium with Money's incentive structure. The proof is not in the file, and my reconstruction doubts it.
- Robustness: about ten session clusters, and one experienced session per treatment.
- A stable ordering. In supergame 1 Baseline is highest in the estimates and Memory beats Money ($p = 0.002$). The headline holds only after learning.

## Questions it leaves open

1. **Would a richer record close the gap?** My attempt: a record that flags whether the last help went to a consumer in good standing would likely help, since it makes sanctioning of non-punishers visible. A Memory arm with that flag would settle it.
2. **Is it the menu?** Partly separated by Result 7. A cleaner test is Memory with conditional offers on the index.
3. **Does scarcity work as sanction or as salience?** The data cannot tell. One test: plentiful tokens with a visible "has paid" flag, which keeps salience and removes scarcity.
4. **Is Definition 3 an equilibrium?** Appendix A would say.

## For our project

- **Say what the test is.** We replicate equilibrium selection, not Kocherlakota's feasibility claim. A Money advantage among agents means money helps agents coordinate.
- **Put Blue behaviour next to the group total.** It is the main reason our Money level (about 22%) is far below 72% to 95% (Result 3).
- **Add the menu control.** Memory with conditional offers on the index ("help only if my index rises") is the cheapest decisive control. It separates menu and information from scarcity.
- **Test the mechanism directly.** Run Memory with an index that updates only when Red helps a Blue in good standing (page 35). If agents then match Money, that supports the mechanism even if levels differ.
- **Respect the session count.** On our 5-seed arms the smallest possible $p$ is 0.0625.
- **Network steps have no human baseline here.** The paper's matching is random within eight. Step 6c changes that, so the network papers are the comparison.

> [!ours]
> One line for the talk: the ordering Baseline below Memory below Money appears in both our models once reminders are added, but the levels, the Blue-side behaviour, the credit result and the first-supergame order differ. The ordering replicates; the mechanism is not yet shown to be the same.

## How it connects

**Kocherlakota (1998), Money is memory.** This paper tests it. Kocherlakota compares sets of feasible outcomes under money and under memory, defined as full histories of all agents (his page 1). Bigoni, Camera and Casari ask whether a public record does the work in behaviour, and find it does not. Their Memory is a thin version of his record and the outcome sets are equal by design, so the experiment measures coordination, which his theorem does not address.

**Camera, Casari and Bigoni (2013), Money and trust among strangers.** This paper builds on the 2013 design: the same helping game with tokens. It changes two things (page 32): roles alternate deterministically instead of randomly, and token holdings are unrestricted instead of bounded (page 9, footnote 4). It adds the Memory treatment as a direct test of money as memory. The 2013 paper also supplies the evolutionary model cited for the free-rider mechanism (page 32). Our group-size step (6a) follows the 2013 group-size idea with 4 to 32 agents, but not its exact game.
