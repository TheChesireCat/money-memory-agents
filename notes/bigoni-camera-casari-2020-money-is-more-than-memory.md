---
slug: bigoni-camera-casari-2020-money-is-more-than-memory
read_depth: full
status: generated
links:
  - {to: kocherlakota-1998-money-is-memory, relation: tests}
  - {to: camera-casari-bigoni-2013-money-and-trust-among-strangers, relation: builds-on}
---

# Money is more than memory

A well-known theory says money is only a crude way of remembering who helped whom. If so, a public record of past behaviour should do everything money does. Bigoni, Camera and Casari test this in a lab economy where strangers can help each other. Some groups get a public record of help given and received (Memory), others get tokens worth nothing in points (Money), and a third kind get neither (Baseline). Tokens produce clearly more cooperation than the record, although the theory treats the two as equivalent. Our project replicates this experiment with LLM agents.

This note reads the published article (Journal of Monetary Economics 110, 99 to 115, 2020; 456 subjects, five treatments). Page numbers are PDF pages, so page 1 is journal page 99. Cite this version, not the 2015 working paper.

> [!check]
> The online supplement is not in the PDF: Appendix A (proofs), Appendix B (experienced sessions, Money+Memory and Money Unconstrained tables and figures) and Appendix C (instructions). What I say about them comes from the main text.

## 1. Introduction: what theory says and what the test is

> p. 2 | "Theory views money as a crude monitoring system"

The theory is Kocherlakota (1998), with Ostroy and Townsend. The authors say their design is "not tied to any specific monetary model" (page 2).

> p. 1 | "money removed the incentives to free ride, while memory did not"

> [!claim]
> The abstract claims money does "a richer set of functions" than revealing past behaviour. The data show less: one thin record did worse than tokens.

> [!objection]
> Does this design test Kocherlakota's claim at all? His claim is about feasibility: any outcome reachable with money is also reachable with memory, meaning full histories of all agents (see our note on his paper). That compares sets of outcomes, not which outcome a group reaches. This paper agrees the sets are equal: full cooperation is an equilibrium in every treatment (page 7). So the design tests which equilibrium groups select. The paper says so: the condition "does not guarantee that it will be realized" (page 7), theory "tacitly assumes that agents coordinate on the best available equilibrium" (page 8), and Money is better "in enabling coordination" (page 2). Coordination is outside the theory, so the result cannot contradict his theorem.

> p. 2 | "By design, tokens and record-keeping cannot expand the efficiency frontier"

The authors call this a "theoretically level" playing field.

> p. 2 | "the only way of having a positive balance is to help someone who has a positive balance"

A free rider holds no token, so helping one earns nothing. The paper calls this a "double sanctioning mechanism" (page 2). Section 5.3 tests it.

> [!objection]
> Is the Memory score a fair stand-in for memory? It is generous in one way: it adds up all past play and counts help received as well as given, unlike earlier scoring experiments (page 3). It is thin in others: subjects see only whether the partner's balance is positive, it is a net figure ("never helped" and "was helped a lot" look alike), and it has no second-order information, which effective record designs include (page 2). Kocherlakota's memory is complete and public. The defence is that full histories would let people recognise past opponents and end anonymity (page 6). That justifies a summary, but not this particular summary.

## 2. Related studies

Earlier memory experiments use scores of recent actions. Earlier money experiments split into those where money is needed for efficiency and those where a gift norm would do, and this paper is in the second group (page 3). The helping game is simple and sits at the core of many monetary models (page 3).

## 3. Experimental design and the five treatments

> p. 3 | "Two additional treatments, Money+Memory and Money Unconstrained, serve as a robustness check"

| | Baseline | Memory | Money | Money+Memory | Money Unconstrained |
|---|---|---|---|---|---|
| Token supply | 0 | 0 | 4 | 4 | 4 or more |
| Record-keeping | no | yes | no | yes | no |
| Sessions | 4 | 5 | 4 | 4 | 2 |
| Subjects | 96 | 120 | 96 | 96 | 48 |

Table 1 (page 4). The subjects add to 456, matching the text (page 6): 19 sessions of 24. One session each of Baseline, Memory, Money and Money+Memory used experienced subjects, leaving ten inexperienced sessions for the three main treatments (Table 4 model 2 has 240 subjects, my arithmetic).

Money+Memory ran in March 2018 at Chapman, years after the 2012 and 2014 sessions of the others (dates in Table 1's note). "Experienced" sessions tell subjects that everyone already played the same treatment.

### 3.1 and 3.2 The game and the supergame

> p. 4 | "The dominant action is not to help, which we call defection"

Each period subjects meet in pairs, one producer and one consumer. Payoffs use $d = 6$, $l = 2$, $g = 20$ (Table 2, page 4). If the producer refuses (Y), the producer gets 6 and the consumer 4. If the producer helps (Z), the producer gets 0 and the consumer 20, so helping adds 10 points to the pair. A point is worth three cents.

A session has five supergames. In each, a fixed group of eight (four producers, four consumers) plays with deterministically alternating roles. Groups are rebuilt each supergame so that no two people meet in more than one supergame (page 5). A repeat partner has probability $1/4$ (page 4, footnote 3). Twenty periods are certain, then the game continues with probability $\beta = 0.75$, so the expected length is $20 + \beta/(1-\beta) = 23$ periods (page 4).

Here $\beta$ is the continuation probability read as a discount factor. After each period everyone sees whether all four pairs had the same outcome.

> p. 4 | "This statistic provides a form of anonymous public monitoring"

> [!objection]
> The signal says someone defected, not who. That is what a group-wide grim trigger needs. It is a coarse public memory present in every treatment, so Memory adds individual-level information on top of group-level monitoring that Baseline already has. The paper calls it the "best shot" for memory (page 7) and cites earlier work finding that making outcomes public did not change cooperation (page 5, footnote 4). Baseline still failed, which strengthens Result 1. But Baseline is not "no memory".

> [!ours]
> We copy the signal, the group of eight, role swaps, random matching and 20 guaranteed periods, but not five supergames: each agent plays one. Step 5 dropped the signal: Gemma's Money rose 3.5 points ($p = 0.0625$, the smallest possible with 5 seeds) and Qwen's fell 3.0, so no effect is detectable, as in footnote 4.

### 3.3 The Money and Memory treatments

**Money** adds indivisible tokens that cannot be redeemed for points. Each consumer starts a supergame with one, so a group has four. Tokens move one at a time and carry over between periods but not supergames (page 5).

When a consumer holds a token both sides choose at once (Table 3, page 5). The consumer can keep it (give 0), give it regardless (give 1), only if helped (1 for Z), or only if not helped (1 for Y). The producer can refuse (Y), help (Z), help only if paid (Z for 1), or only if not paid (Z for 0). Trade is Z for 1 against 1 for Z.

> p. 5 | "a consumer without tokens has no action to take"

This is the liquidity constraint, which the paper calls "at the heart of monetary economics". Subjects see only whether the partner holds a positive balance. Four tokens is the smallest supply that always allows trade (page 5).

**Memory** keeps the Baseline game and adds a "personal index", 1 for consumers and 0 for producers at the start. If the producer helps, the producer's index rises by 1 and the consumer's falls by 1. Otherwise nothing changes.

Balances can be negative. Footnote 8 adds that neither tokens nor the index aid recall of one's own choices:

> p. 6 | "an electronic record of subjects' own past decisions was visible on their screen in all treatments"

**Money+Memory** has scarce tokens and the numeric balances (page 13). **Money Unconstrained** changes only liquidity: a consumer without a token can freely create one, so balances can go negative as in Memory (page 15).

> [!check]
> The main text does not say what Money+Memory subjects see or whether its menu has conditional offers (Appendix C, missing).

> [!objection]
> Does Money win by information, framing, scarcity or the bigger menu? Information is comparable by design, though footnote 12 says off the path the systems can carry different information (page 8). Framing and habit: the instructions are neutral and Money started below Baseline in supergame 1 (pages 6 and 10). Menu: Money Unconstrained keeps tokens and the full menu yet does worse than Memory. What remains is scarcity, read as an automatic sanction (the authors) or as a simpler, more salient rule. No treatment separates those, and none gives Baseline the four-option menu.

### 3.4 Design choices

Four reviewer concerns (page 6, footnote 9).

**Group size.** Earlier work with groups of 4, 8 and 32 found no change in monetary exchange or efficiency (page 6).

**Framing.** The instructions are neutral. If familiarity with money drove the result, first-supergame efficiency should be higher with tokens, but the opposite happened (page 7).

> [!objection]
> The first-supergame argument shows only that tokens did not help at once. Familiarity helping later would look the same as learning. The paper does not run an unfamiliar object as money.

> [!ours]
> In step 5, "everyday words" lifted Qwen's Baseline, Memory and Money by 24, 38 and 28 points and made Money equal Memory. Gemma barely moved. The arm bundles four changes, so we keep the paper's neutral words.

**Anonymous public monitoring.** In the paper's reading of Kocherlakota, after a deviation anyone who defected or knows of a defection is punished for good (page 7).

> p. 7 | "This gives the best shot at memory to outperform money"

> [!why]
> Why the best shot? The signal is the fastest grim trigger available, so Memory's failure is not for lack of public knowledge of defection. Kocherlakota's own definition is richer (full histories).

## 4. Theory: full cooperation is an equilibrium in every treatment

Proofs are in Appendix A (page 7).

**Definition 1 (cooperative strategy).** As a producer, help until you see a defection, then defect forever.

**Proposition 1.** If $\beta \ge \beta^*$, where
$$\beta^* = \frac{d}{g - d + l},$$
the strategy supports full cooperation in equilibrium. Here $\beta^*$ is the producer's cost of helping over the consumer's net gain. With the design values $\beta^* = 6/16 = 0.375$, below 0.75 (page 7).

> p. 7 | "does not guarantee that it will be realized instead of another outcome"

Without the signal the threshold would be higher, since punishment would be delayed (page 8). Full defection is always an equilibrium too, so cooperation anywhere from 0 to 100 percent is possible.

> [!check]
> I re-derived the threshold: a deviation gains $d$ now and loses the continuation, giving $\beta(g - d + l) \ge d$. It assumes "reasonable" risk attitudes (page 7).

### 4.1 Equilibrium with tokens

Tokens remove no Baseline equilibrium. Let H mean a positive balance and L zero.

**Definition 2 (monetary trade).** A consumer with L has no action. A consumer with H transfers one token upon receiving help. A producer with L helps upon receiving a token. A producer with H does not help.

Every meeting is a trade, and the strategy ignores history (page 8).

**Proposition 2.** If $\beta \ge \beta^*$, monetary trade supports full cooperation. A producer who refuses gets no token, hence the same bound.

### 4.2 Equilibrium with record-keeping

**Definition 3 (trade strategy).** Only as a producer: with balance L (zero or below), help only consumers with balance H (one or above). Otherwise do not help.

> p. 8 | "It follows that the trade strategy supports full cooperation when"

> p. 8 | "record-keeping does not expand the set of equilibrium payoffs"

The paper lists two differences from Money. Memory may be simpler, since only producers act. And helping a tokenless consumer cannot raise a producer's balance in Money but always does in Memory.

> p. 9 | "it may not be a best response off-equilibrium in Memory"

> [!objection]
> Is Definition 3 an equilibrium with Money's incentives? The published text partly answers this. Page 9 says trade is a best response on and off the path in Money but "may not be" off the path in Memory, and section 5.3 builds on that gap. It is conceded and used, not hidden.
> What stays open is the page 8 wording and the "level playing field". My reconstruction, not the paper's: a producer with balance L meets a consumer with balance L, an off-path meeting. The strategy says refuse. On the path, refusing an H consumer gains $d = 6$ now and costs $\beta(g-(d-l)) = 0.75 \times 16 = 12$ next period, the condition $\beta \ge 0.375$ again. Off the path, helping the L consumer costs the producer 6 now (she gets 0 instead of 6) and raises her own balance to H if it was 0. Next period she is a consumer, and any producer with balance L helps her: 20 points instead of 4, a gain of 16, worth $0.75 \times 16 = 12$ today if that producer has L. So helping pays when $12P > 6$, that is $P > 1/2$, where $P$ is the chance the next producer has L. After either choice her balance is back at L, so the comparison is one period long (my check). If most people follow the strategy, $P$ is near 1 (not computed). The strategy does not use the public signal, so that signal does not rescue it. Then Definition 3 is a Nash strategy but not sequentially rational off the path, consistent with the paper claiming sequential equilibrium only for Definition 1 (page 7). In Money the same deviation earns nothing.
> So "level" holds for equilibrium outcomes, not off-path incentives. The treatments differ in exactly the incentive the paper credits for Money's success, so Memory is not a pure information treatment. Appendix A would settle the details.

> [!question]
> What would falsify the mechanism? A Memory variant that raises a producer's balance only when she helps a consumer with a positive balance should match Money. The 2015 version dismissed it as ad hoc (2015 page 35); the article drops it. Table 6 and Result 7 test the other two predictions: Memory producers with a positive balance help too often, and Money Unconstrained looks like Memory.

## 5. Results

Analyses use only the first twenty periods of each supergame, with a subject's average choice in a supergame as the unit. Results 1 to 5 and 7 use inexperienced sessions, Result 6 experienced ones (page 9).

### Result 1: both institutions beat Baseline in the long run

> p. 9 | "In the long-run, cooperation and efficiency were greater in Money and Memory"

Baseline cooperation falls from 59% in supergame 1 to 47% in supergame 5, significant at 5% (Table 4 model 1, page 10: $-0.031$, standard error $0.016$). In supergame 5 Money is 72% and Memory 60% (Figure 1, page 9). Against Baseline, Table 5 gives $+0.307$ for Money (1% level) and $+0.132$ for Memory (5%). Memory's upward trend is significant at 10% only ($p = 0.099$, Table 4 model 2). The tables do not define stars; I read one star as 10%.

**The first supergame.** Table 5 (page 10), supergame 1: Money $-0.151$ (one star), Memory $-0.059$ (not significant). Money and Memory differ ($p = 0.002$), Memory higher.

> p. 10 | "Money and Memory supported lower overall cooperation than Baseline in supergame 1"

Figure 1 (my reading): about 59% Baseline, 55% Memory, 43% Money, with Memory level with Baseline at supergame 2 and Money above it by supergame 3. So the sentence is true for Money at 10% only and overstated for Memory.

> [!objection]
> Is $p = 0.002$ reliable? Errors are clustered by session: three Baseline, three Money and four Memory sessions, ten clusters. Cluster-robust errors are known to be too small with so few clusters (my addition), and the same worry covers Tables 4 to 6. The paper does not mention it.

> [!ours]
> Our agents play one supergame, so the nearest human condition is supergame 1, where humans show Baseline above Memory above Money and our agents show the reverse. The explainer lists the first supergame (59%, 55%, 43%), the fifth (47%, 60%, 72%) and the experienced fifth (29%, 55%, 95%). Our plots draw the fifth-supergame line, so "the human order replicates" must name the supergame.

### Result 2: Money beats Memory in the long run

> p. 10 | "In the long-run Money supported higher cooperation and efficiency than Memory."

In supergame 5 the gap is significant ($p = 0.014$, Table 5). When a trade was feasible, 63% of producers helped only for a token and 82% of consumers offered a token only for help. When consumers had no tokens, producers refused 72% of the time (page 10).

Consumers could also have given a token only to a producer who refused, but this was not observed (page 10).

> [!check]
> These do not line up with section 5.1, where Money has help exchanged for a token in 71% of encounters when the consumer had tokens, and help in 26% when the consumer had none, a 74% refusal rate (page 13). The 2015 version adds that the 63% and 82% cover only encounters where a token exchange was feasible (2015 footnote 9, page 22). The article drops that footnote. The measures may differ (a producer's conditional offer against a realised exchange), but the paper does not say, so I cannot reconcile 63% with 71%.

> p. 10 | "A possible explanation for Result 2 is that subjects did not exploit record-keeping"


### Result 3: Money supports trade, Memory does not

Under trade, balances split half and half, 0 as producer and 1 as consumer (Figure 2, page 11). In periods 15 to 20 in Money about 56% hold 0 tokens and 38% hold 1. In Memory only 16% have balance 0 and 23% balance 1, while about 26% are at $-1$ or below and about 34% at 2 or above (my reading of Figure 2).

> p. 11 | "This is direct evidence that subjects did not adopt a trade strategy"

Figure 3 plots help where the trade strategy says help (solid) and where it says refuse (dashed). The gap is 49 points in Money in the last supergame, and in Memory the lines overlap (page 12). Table 6 gives logit marginal effects on the chance of help by balance pair (producer, consumer), with L,L presumably the reference. A trade meeting (L,H) raises help by 0.440 in Money and 0.095 in Memory, while (H,H) raises it by 0.203 and 0.191. In Money a producer with H facing a consumer with L helps less ($-0.118$). In Memory the (H,H) effect exceeds the trade effect ($p = 0.003$).

> p. 12 | "This is evidence that the trade strategy is used in Money but not in Memory"

> [!objection]
> Even in Money, trade is not clean. Reading Figure 3 as an image, the Money dashed line rises from about 28% in supergame 1 to about 39% in supergame 5, so even at the end help is given in roughly four in ten meetings where the strategy says refuse. The solid line rises faster, from about 60% to 88%, which makes the 49-point gap. The paper does not discuss the dashed level, and it weakens the clean "automatic sanction" story. Humans did not follow the strategy strictly, and the gap was already about 32 points in supergame 1.

### Result 4: Money removes the incentive to free ride

Subjects are sorted into five bins by cooperation as producers within a supergame, with average earnings per bin (Figure 4, page 13). In Baseline about 39% are frequent cooperators and 28% frequent defectors, and the defectors earn most. Memory stays U-shaped with defectors still on top. With Money earnings rise with cooperation, and frequent defectors earn least and are 8% of subjects (page 12).

> p. 12 | "Money removed the incentives to free ride but Memory did not"

> [!objection]
> Cause or selection? Cooperators earn more partly because cooperative groups produce both, and subjects are classified within a supergame, so group differences are mixed in. The paper makes no within-group comparison and reads the association as an incentive effect.

> [!ours]
> Our scripted free-rider never helps as Red and always offers to pay as Blue. Under Money it earns more than honest agents (+1.44 points per period on Gemma, +1.69 on Qwen), the opposite of Result 4. Reds help it more than honest agents (Gemma 29.0% against 23.5%, Qwen 34.0% against 27.5%). The paper's defectors chose to defect and ours is a script, so this is not like for like.

### 5.1 Money+Memory (Result 5)

A reviewer suggested this treatment (page 13, footnote 15). Subjects have scarce tokens and numeric balances. The paper says memory should supersede money, so tokens should not be used.

> p. 13 | "Theoretically the use of memory should supersede the use of money"

> [!objection]
> This is stronger than the theory, which says the two support the same outcomes. Monetary trade stays an equilibrium when both exist (page 8), so tokens in use do not contradict it. They show which of two conventions groups pick, again a coordination matter.

Result 5: in Money+Memory monetary trade emerged and cooperation and efficiency were lower than in Money.

> p. 13 | "subjects coordinate on using tokens as a trading instrument"

When the consumer had tokens, help was exchanged for a token in 67% of encounters, against 71% in Money. When the consumer had none, help was given in 20% against 26% in Money. Figure 5 (page 14) shows the consumer's record made no clear difference. In supergame 5 cooperation is 62%, between Memory (60%) and Money (72%). In the experienced session it is 85.8%, above Memory at the 1% level and not significantly different from Money (page 14).

> p. 13 | "provide no support in favor of the hypothesis that these institutions can complement each other"

> [!objection]
> The text says the gap to Money "is amplified, rather than reduced" as subjects gain experience across supergames (page 13). That is about supergames 1 to 5 in the inexperienced session. The separate experienced session gives 85.8% against Money's 94.6%, and that difference is not significant (page 14, Table B.4). That session has 24 subjects. The inexperienced comparison is confounded by timing: Money+Memory ran in 2018, Money in 2012 and 2014. The main text gives no test for the inexperienced gap, so "lower than Money" is a point estimate there. Once tokens exist the record adds nothing in any case: subjects trade with tokens and cooperation does not rise above Money.

> [!check]
> In Figure 5 (my reading), among consumers with no tokens, those with a positive record are helped less in supergame 5 (about 9%) than those with zero or negative records (about 21%). In supergame 1 it was the other way (about 36% against 21%). The cells are probably small.

> [!ours]
> The explainer names Money+Memory in passing and has no experiment with it. The cheapest analogue is the Memory index added to the Money prompt, step 3 design, 10 seeds. If agents ignore the index, as humans did, the result should equal Money.

### 5.2 Experience (Result 6)

> p. 14 | "Data from experienced subjects confirm and reinforce Results 1-5"

By supergame 5 of the experienced sessions, cooperation is 28.8% in Baseline, 94.6% in Money and 55.4% in Memory, all significantly different (probit, Appendix B.1, not in the PDF). The solid to dashed gap (as in Figure 3) is 85 points in Money and 8 in Memory. About 89% of experienced Money subjects were frequent cooperators and none cooperated under 40% of the time (page 14). The explainer's 29%, 55% and 95% round correctly.

> [!objection]
> The strongest numbers, 94.6% and 85 points, rest on one experienced session per treatment, three groups each. The paper does not discuss the risk that one session was unusual, though the direction matches the inexperienced data.

### 5.3 How liquidity constraints affect incentives (Result 7)

Without the constraint, free riders can pay by accumulating negative balances.

> p. 14 | "accumulating negative balances"

The model has rational players (share $1-p$) and behavioural players (share $p$). Rational players pick free-riding or monetary trade, whichever pays more. Behavioural players use fixed rules: as consumers they offer a token when possible, as producers they are altruists (always help) or quid-pro-quo players (help any consumer who can pay, even with L). Free-riding pays less than trade if
$$\beta \ge \frac{d}{(1-p)(g-d+l)} = \frac{\beta^*}{1-p},$$
where $p$ is the behavioural share. With $\beta = 0.75$ this holds when behavioural players are less than half.

> p. 15 | "the above inequality holds only if behavioral players represent less than half of the population"

In Money, quid-pro-quo players never help an L consumer, so $p$ holds only altruists. In Memory and Money Unconstrained it includes them too.

> p. 15 | "Result 7. In Money Unconstrained monetary trade did not emerge"

In Money Unconstrained tokens change hands in 59% of encounters, but this does not map into the trade strategy: producers did not condition on their own balance, as in Memory and unlike Money (page 15).

> p. 15 | "tokens are exchanged in 59% of encounters"

> [!check]
> The 59% is a token-exchange rate, not a cooperation rate. The main text gives no cooperation level or test for Money Unconstrained, only the ranking below Memory.

Each subject's choices as producer get a one-sided binomial test of the null that the probability of helping an L consumer is at least 0.75. A subject is behavioural if the null is not rejected at 5%.

The behavioural shares are 22% in Money, 33% in Money Unconstrained and 45% in Memory.

> p. 15 | "this share increases to 45% in Memory"

> [!objection]
> At its own numbers the model does not explain Memory's failure. The condition is $p < 0.5$ and Memory's share is 45%. By my arithmetic $\beta^*/(1-p) = 0.375/0.55 \approx 0.68 < 0.75$, so trade still beats free-riding at $p = 0.45$. The model gives a direction, not a prediction that trade fails, although 45% is close to the 50% line and the share is estimated with error. The classification also leans toward "behavioural": with few meetings with L consumers a subject cannot reject "helps at least 75%". And the shares come from the behaviour the model then explains.

> [!ours]
> The comparable step is step 4. Credit (negative balances allowed, our Money Unconstrained) more than doubled cooperation with the menu: Gemma 22.9% to 56.1%, Qwen 21.6% to 49.4%. For humans credit pushed cooperation below Memory. For our agents it is far above Memory (7.8% Gemma, 15.3% Qwen, step 3). Under credit our Reds help tokenless Blues 28% (Gemma) and 37% (Qwen) of the time. In the paper's model that is the behaviour that should wreck trade, yet cooperation rose, so the model's mechanism does not carry over as stated. Our rate is a pooled share of decisions, not the paper's per-subject test, so the two are not directly comparable. The scarce, menu row comes from earlier code (the explainer says so), so a paired rerun comes first.

## 6. Conclusion

The mechanism has four links. Strangers struggle to coordinate on collective punishment (Baseline). Memory solves this only in part: subjects can spot free riders but do not consistently sanction them (Result 4). Money builds the punishment into trade: a producer helps for a token to have means of payment later and gains nothing from helping a free rider. In Memory and Money Unconstrained consumers can always pay, so failing to punish becomes a negative externality (Result 7).

> p. 16 | "liquidity constraints impose a much-needed discipline on sanctioning free riders"

The paper also says it replicates earlier Baseline and Money findings (page 16).

> [!objection]
> The conclusion says money "imposes a punishment discipline among strangers, which is unattainable otherwise" (page 15). That is stronger than the data: this thin record did not produce the discipline in this game, and other records were not tried (the article only says they could be, page 15). "Empirically unsuitable" (page 16) is true of this record only.

## What the paper does not show

- That money beats memory in general, or contradicts Kocherlakota. One coarse record did worse than tokens at coordination.
- That scarcity acts as a sanction and not as a salient rule, or that the behavioural model explains Memory.
- The direct test: a Memory variant updating only after sensible help.
- Robustness: about ten session clusters, one experienced session per treatment, Money+Memory run years later.
- A stable ordering: in supergame 1 Memory beats Money ($p = 0.002$).

## Questions it leaves open

1. **Would a richer record close the gap?** My attempt: a flag showing whether the last help went to a consumer in good standing would make non-punishers visible. A Memory arm with it would settle this.
2. **Is Definition 3 sequentially rational?** My reconstruction says no when $P > 1/2$. Appendix A would say.

## For our project

- **Say what the test is.** We replicate equilibrium selection, not Kocherlakota's feasibility claim.
- **Put Blue behaviour next to the group total.** It is the main reason our Money level (about 22%) is far below 72% to 95%.
- **Add the menu control.** Memory with conditional offers on the index ("help only if my index rises") separates menu from scarcity.
- **Test the mechanism directly.** Memory with an index that updates only when Red helps a Blue in good standing. If agents then match Money, the mechanism gains support.
- **Add the four-option Baseline.** It is already on our missing-controls list and separates the menu from money.
- **Add Money+Memory.** Tickets and the index in one prompt: the one treatment where humans ignored a record.

> [!ours]
> One line for the talk: the ordering Baseline below Memory below Money appears in both our models once reminders are added. The levels, the Blue-side behaviour, the credit result and the first-supergame order differ, and the mechanism is not yet shown to be the same.

## How it connects

**Kocherlakota (1998), Money is memory.** This paper tests it. He compares sets of feasible outcomes under money and under memory (full histories of all agents). Bigoni, Camera and Casari ask whether a public record does the work in behaviour, and find it does not. Their Memory is a thin version of his record and the outcome sets are equal by design, so the experiment measures coordination. Money+Memory puts both institutions in one economy, which his paper never does.

**Camera, Casari and Bigoni (2013), Money and trust among strangers.** This paper builds on the 2013 design, the same helping game with tokens. It changes three things (page 5, footnote 6): roles alternate deterministically, token holdings are unrestricted, and choices have four options rather than three. It adds Memory as a direct test of money as memory. Our group-size step (6a) follows the 2013 group-size idea.
