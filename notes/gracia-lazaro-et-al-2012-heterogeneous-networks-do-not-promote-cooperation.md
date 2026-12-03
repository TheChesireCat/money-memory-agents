---
slug: gracia-lazaro-et-al-2012-heterogeneous-networks-do-not-promote-cooperation
read_depth: full
status: generated
links:
  - {to: arruda-gracia-lazaro-aleta-moreno-2026-collective-cooperation-without-individual-fidelity, relation: answers}
  - {to: bigoni-camera-gallo-2026-money-and-social-exclusion-in-networks, relation: contrasts-with}
  - {to: camera-casari-bigoni-2013-money-and-trust-among-strangers, relation: contrasts-with}
---

# Heterogeneous networks do not promote cooperation when humans play a Prisoner's Dilemma

For about twenty years, simulations said that putting people on a network could rescue cooperation in the Prisoner's Dilemma, and that networks with a few very well connected hubs should do it best. Almost nobody had tested this with real people at scale. This paper puts 1,229 high school students on a square lattice and on a hub-heavy (scale-free) network and has them play the dilemma for dozens of rounds. Cooperation ends up the same on both, and low on both. The authors then look at how individuals choose, and find a simple rule: people copy the cooperation they see around them, and they ignore payoffs. If that is how people behave, the network cannot matter much. This is the human result that Yamir Moreno's group later copied, almost step for step, with LLM agents. It is also the closest human benchmark for our own network experiments, so it is worth knowing in detail.

The PDF is five pages. The supporting information (instructions, extra figures, Tables S1 and S2) is cited in the text but is not in the file, so everything below comes from the main text and its figure captions.

## Abstract and 1. The theory being tested

The introduction sets out a long argument in theory, and the experiment is built to settle it.

> p. 1 | "this so-called network reciprocity (8) is, indeed, possible under a variety of circumstances"

Network reciprocity means this: if you can only play with a fixed set of neighbours, cooperators who sit next to each other can form a cluster. Inside the cluster they earn more from each other than defectors on its edge earn from exploiting them. The idea goes back to Nowak and May, who put agents on a square lattice and had each agent copy the neighbour with the highest payoff.

> [!definition]
> **Prisoner's Dilemma.** Two players each choose to cooperate (C) or defect (D). Whatever the other does, defecting pays you more, yet both are better off if both cooperate. **Weak** Prisoner's Dilemma: the "sucker" payoff and the payoff for mutual defection are both zero, so the only temptation is to exploit a cooperator. **Scale-free network:** a network whose number of neighbours per node (the degree) has a fat tail, so a few nodes have many links and most have few. **Update rule:** the rule an agent uses to change its action from one round to the next.

The paper does not describe the strongest claim as a settled fact. It says results are mixed.

> p. 1 | "but in many other contexts, networks do not promote"

> p. 1 | "and simulations indicate that heterogeneous networks should be"

Where does the heterogeneous-network prediction come from? The paper only cites the simulations (its references 11 to 13) and does not explain the mechanism. The usual story, which is mine and not the paper's, is this. In a scale-free network a hub touches many nodes. If a hub cooperates, it earns a lot in total payoff, because it collects from many neighbours. Under "copy the highest earner", all its many neighbours then copy the hub. Cooperation at hubs spreads outward, and hubs are hard to dislodge. The prediction therefore depends on one thing: agents imitate the payoff of their best neighbour.

> [!why]
> **Why was the update rule the whole story?** The abstract says theory "has yielded contradictory results" and the introduction says the answer is "very sensitive to the details of the model (e.g., dynamics and clustering)" (p. 1). My reading: the contradiction is mostly about the update rule. Simulations pick a rule (copy the best neighbour, copy a random better neighbour, and so on) and the network's effect follows from it. Nobody had measured the rule on people. The paper does not say this in one sentence, but it comes close when it explains why one earlier theory gave a different answer: "the use of the update rule observed in ref. 15" (p. 3). That reference is an earlier experiment by some of the same authors on a small lattice.

The one theory that used measured behaviour is the authors' own earlier paper.

> p. 1 | "Interestingly, the only theoretical result (19) that takes into"

It predicts that neither homogeneous nor heterogeneous networks change cooperation. In other words, the cooperation level should be the same as if everyone played everyone (p. 1). So the paper is a test between two predictions: networks help (older simulations), and networks do nothing (the model built from human behaviour).

> [!objection]
> The test is not neutral. The authors wrote the model they are confirming (reference 19 shares four of the same authors). That does not make the result wrong, but the prediction was made knowing the behavioural rule from the earlier small experiment, and the rule is then found again in this one. The paper answers part of this: the rule is measured again on a much larger, different sample (p. 3), and the aggregate result (same cooperation on both networks) is something the older theory would have predicted the opposite of. So the key test is not circular. The claim that the behavioural rule "provides additional support" to the model (p. 4) is weaker, because the model was built from that rule.

> [!ours]
> Our step 6c has the same structure. Before running it we had a reason to expect the network to matter (fewer partners, fixed partners). The human literature says it often does not. Reading the 2012 paper tells us how the field frames the null result: as a statement about what people respond to, not about the network. We should state our own expectation before the next run, and what outcome would count as a network effect.

## 2. The experiment

**Who and where.** The Materials and Methods section on page 5 says the subjects were volunteers from the last year of high school.

> p. 5 | "1,229 volunteers chosen among last"

They sat in computer rooms at 42 schools across Aragon, Spain. Each room held at most 20 students, a teacher supervised, and the students played through a web interface (p. 5). Students sitting next to each other were assigned to the topologies at random, and even the colours used for the two actions were randomised, so neighbours at the next desk would not have been able to coordinate by looking at screens (p. 5). The session lasted about an hour. Rounds were synchronous with 20 seconds to decide (p. 5). Earnings ranged from 2.49 to 40.48 euros plus a show-up fee (p. 5).

**The two networks.** Both ran at the same time, with different students.

> p. 1 | "a 25 × 25 lattice with k = 4"

Here $k$ is the number of neighbours (the degree). Periodic boundary conditions mean the grid wraps around like a torus, so every node has exactly 4 neighbours and there is no edge. The heterogeneous network had 604 subjects and a fat-tailed degree distribution with $k$ between 2 and 16 (p. 1). The paper describes the figure showing both the theoretical degree distribution and the realised one (Fig. 1, p. 2).

**The game.** Each round, each subject picks one action and plays it against all $k$ neighbours at once.

> p. 1 | "being the same against all opponents"

> [!definition]
> **Payoffs.** In experimental currency units (ECUs): both cooperate, 7 each; a defector against a cooperator gets 10 and the cooperator gets 0; anyone against a defector gets 0 (p. 1). Written as $R=7$ (reward for mutual cooperation), $T=10$ (temptation), $S=0$ (sucker), $P=0$ (punishment for mutual defection). A player's round payoff is the sum over neighbours, and the screen shows payoff per link ("normalized").

The rounds are not independent games against strangers. They are repeated with the same neighbours.

> p. 1 | "Subjects played a repeated (weak) PD"

The number of rounds was drawn between 50 and 70 so that subjects could not know the end. The realised numbers were 51 for the experiment and 59 for the control (p. 2).

**Information shown.** After each round, subjects saw the actions and the normalised payoffs of their neighbours from the previous round (p. 2). That detail matters later: payoffs were on the screen, so the finding that people ignore them is not a finding that they could not see them.

**The control.** All treatments ran in sequence with the same subjects, and subjects knew in advance what setups they would play (p. 2).

> p. 2 | "we removed the effect of the network by"

So in the control the number of neighbours per subject stays the same (a hub still faces many opponents each round) but who those neighbours are changes every round. Subjects still see last round's actions and payoffs of their old neighbours, who are now probably not their current ones (p. 2).

> [!why]

> [!why]
> **Why these payoffs?** The weak Prisoner's Dilemma with $R=7, T=10, S=P=0$ is Nowak and May's setting, and it is the payoff used in the earlier small experiment. The paper says that with these payoffs "cooperation should reach a high level according to the available simulations" (p. 1). In other words, the payoffs were chosen to be favourable to network reciprocity, so a failure of cooperation counts against the theory and cannot be blamed on a harsh game. A weak dilemma has a very small gap between $T$ and $R$ (3 ECUs), so the pull toward defecting is mild. The paper does not discuss whether results would hold for a strong dilemma where $S<P$, and it does not use a stricter version.

> [!objection]
> The tests have no positive control. The authors could have run a condition where the theory says cooperation must be high, for example fixed conditional-cooperation rules among simulated bots, or a group where subjects are told to imitate the best neighbour, to show the setup can detect a network effect when one exists. The paper does not run one. It does partly cover this with the "shuffled" bootstrap in Fig. 4 (below), which proves the conditional-cooperation signal is real, but that is not a positive control for the topology question. Moreover, the same-sized null in both networks could come from a task so dominated by individual differences that no topology would move it. The paper does not address this directly.

> [!objection]
> **Is the network big enough to test the theory?** The lattice has 625 nodes and the heterogeneous network 604, with degrees from 2 to 16. The paper says the size is "large enough" for cooperator clusters to form (p. 1), citing two simulation papers. On hubs, it concedes the limits itself.

> p. 4 | "borne in mind that, in this type of network, the number of hubs"

> [!objection]
> **One session per network.** Each network was realised once, with one group of 604 or 625 students, and the two networks ran at the same time. There is no replication of the whole session, so there is no direct measure of how much a whole population's cooperation curve varies from session to session. The paper cites a Kolmogorov-Smirnov test on individual cooperation distributions (Table S1, in the supporting information, not in this PDF) to say they are indistinguishable, and its argument for equivalence rests on the two curves lying on top of each other. A single comparison of two curves cannot show they are equal within a given tolerance. It can only fail to show a difference. Because each person's choices are correlated with their neighbours' choices, the effective number of independent observations is much smaller than 1,229. The paper does not report a confidence band for the difference between curves, and I could not check one from the main text.

> [!ours]

## 3. Results at the population level

**Aggregate cooperation.** In the experiment phase, the cooperation level $c$, the fraction of cooperative actions in a round, behaves the same on both networks.

> p. 2 | "level of cooperation in either network quickly drops from"

It then settles around 30 per cent, "much lower than theoretical models predict" (p. 2). In the control, cooperation starts already at these low values (p. 3). The key sentence follows.

> p. 3 | "the network does not have any inﬂuence in the evolution of the level of cooperation"

> [!claim]
> The paper claims that the human result agrees with the model that uses measured behaviour, and that network structure has "little relevance as a cooperation promoter or inhibitor among humans" (abstract). What it demonstrates is narrower: on one weak Prisoner's Dilemma, one lattice and one moderately heterogeneous network, with teenagers, cooperation curves over about 50 rounds were indistinguishable. It also demonstrates that the aggregate decline (60 to 30 per cent) was not network-dependent.

**Heterogeneity between people.** The histograms in Fig. 2C and 2D rank subjects by their own cooperation rate over the experiment. A few cooperate above 70 per cent of rounds, a sizable fraction cooperate under 20 per cent, and most sit in between (p. 3). The caption describes levels "ranging from nearly zero to almost one in a practically continuous distribution" (Fig. 2 caption). In the control, more subjects land in the near-defector region (Fig. S4, cited on p. 4 but not in this PDF).

**The slow decline.** After the early drop, cooperation keeps sliding. The authors' explanation is a steady trickle of players switching from conditional cooperation to defection.

> p. 3 | "continuous (albeit small) flow of players"

> [!why]
> **Why does the control have more defectors?** The paper's reading: in the control, retaliation does nothing, because the neighbour who was defected on is gone next round. So conditional cooperators who were burned see no benefit from staying cooperative and switch (p. 3). This is a reasonable story but not a test of it. A matching test would be a condition where partners shuffle only half the time.

## 4. How individuals decide: moody conditional cooperation

> [!definition]
> **Conditional cooperation.** A player cooperates more when more of the people around them cooperated in the previous round. **Moody** conditional cooperation (from the authors' earlier experiment, their reference 15): the response also depends on the player's own previous action. Cooperative-mood players follow the neighbourhood; defective-mood players do not.

The analysis is simple and worth stating exactly. For each player and round, record two things from the previous round: the player's own action (C or D) and the fraction of the player's neighbours who played C. Then compute the probability that the player plays C now, separately for those who last played C and those who last played D, as a function of the neighbour fraction.

$$P(\text{C now} \mid \text{own last action},\ \rho)$$

Here $\rho$ is the fraction of cooperating neighbours in the previous round ("density of Cs in the neighborhood" on the axes of Fig. 3), between 0 and 1, and the own last action is C or D. The result is read from Fig. 3A and 3B.

> p. 3 | "moody conditional cooperation: players are more prone"

Players who cooperated last round are more likely to cooperate again the more of their neighbours cooperated. Players who defected last round show a much flatter relation, and the caption says "if anything, it suggest an exploiting behavior", meaning that defectors are slightly less likely to cooperate the more cooperation they find (Fig. 3 caption). The two lines are also separated: after a defection, a player is less likely to cooperate whatever the neighbourhood did, which is the "moody" part (p. 4: "significantly less likely to cooperate after a defection of their own").

Fig. 3 shows the same pattern on the lattice and on the heterogeneous network. This is the key link to the aggregate result: if people on both networks follow the same rule, the two networks should produce the same cooperation.

> [!why]

**Payoffs do not predict the next action.** This is the second half of the argument, and it is what kills the theory's mechanism. Fig. 3C and 3D plot, for subjects who cooperated or defected, the next action against the largest payoff-per-link difference visible in the neighbourhood between the two actions.

> p. 3 | "the next action of a subject cannot be predicted"

Hence, the authors conclude, subjects "did not use payoff differences as a guidance to update their actions" (p. 3). This is in the caption too: the decision was independent of "payoffs per link that they observed (information that was explicitly provided during the experiment)" (Fig. 3 caption). That is exactly the kind of information that "copy the best neighbour" needs, so it is the strongest result in the paper for the update rule claim.

> [!objection]
> What the paper tested is one payoff-based variable: the largest difference in payoff per link in the neighbourhood. Imitation rules differ. A player might copy a randomly chosen better neighbour, or copy with a probability that grows smoothly with the payoff gap (a Fermi rule), or use a different aspiration level. The paper shows that one summary of payoff information does not predict action. It does not rule out every payoff-based rule, and it does not fit and compare candidate rules against the data. It does, however, show that the specific rule behind the older simulations (imitate the best neighbour) is not what people did. The distinction matters for how strongly to word the conclusion.

> [!objection]
> The "action depends on neighbours' actions" result is correlational. Players who cooperated last round tend to sit near cooperators, because actions in a neighbourhood are correlated through earlier rounds (and through random starting positions). So a positive slope could partly reflect shared history and not a response. The shuffle test in Fig. 4 only shows the slope is not a statistical fluke given each player's own sequence. It does not show that neighbours' actions cause one's action. I see no direct fix in the paper. The control phase helps indirectly, because in the control the neighbours of last round are not this round's neighbours, but the paper does not show the Fig. 3 analysis separately for the control.

**The shuffling check.** Fig. 4 repeats the Fig. 3 calculation after randomly reassigning each person's whole series of actions to another position in the lattice or network, one million times.

> p. 3 | "probabilities become independent of the context"

This keeps each person's own order of actions (so the split by own previous action remains) but destroys any link to the neighbourhood. The slope vanishes, so the observed slope is statistically real (pp. 3 and 4, Fig. 4). The caption warns about the bin near $\rho\approx 0.9$, which has too few events in the heterogeneous network and shows odd variance or missing data, and says this is not a feature of the results (Fig. 4 caption).

## 5. Does connectivity matter?

This is the part of the experiment that addresses the hub question directly, and the authors are careful about it. Fig. 5 (upper) plots cooperation against a node's degree $k$.

> p. 4 | "there might be some trend to lower levels of cooperation with increasing degree"

The text says this trend is seen for small degrees, especially in the control, that the first three degrees are not statistically different in the experiment, and that looking at the whole figure there is no significant trend (p. 4). For high degrees the error bars are large. In Fig. 5 (lower) moody conditional cooperation is "the general behavior" even when split by degree, with the caveat that for higher degrees the statistics are poorer and the result is less clear-cut (p. 4).

> [!objection]
> The theory predicts that hubs should be the carriers of cooperation, so the test that bears most directly on the mechanism is "do hubs cooperate more?" The paper's honest answer is that it cannot tell for high degrees, because there are too few of them. So what the experiment really establishes is that the aggregate is flat, and that low-degree nodes behave like the lattice nodes. It does not show that hubs fail to stabilise cooperation. The authors say this themselves, which is to their credit, but it is easy to lose when the title says heterogeneous networks "do not promote cooperation".

## 6. Why the theory fails for humans

Putting the pieces together, the paper's argument has four steps, and I list them so the claims are easy to check.

1. Older simulations assume that agents imitate the neighbour with the highest payoff. Under that rule, hubs and clusters spread cooperation.
2. People in the experiment did not condition on payoffs (Fig. 3C and 3D). The imitation rule is therefore not how they update.
3. What predicts their action is the cooperation they see around them, plus their own previous action (Fig. 3A and 3B), the same on both networks.
4. A model built on that rule predicts no network effect (the authors' earlier paper, reference 19), and the experiment finds none.

> [!why]
> **Why does conditional cooperation make the network irrelevant?** My reconstruction: if each person's chance of cooperating depends on the fraction of cooperating neighbours, then every network gives the same fraction at the population level, whatever the structure. The rule is local and linear in that fraction, so averaging over the whole population gives the same equilibrium level in a lattice, a scale-free network, or a mixed population. What would break this is a rule where the response depends on degree, on payoffs, or on who exactly the neighbours are. That is why the payoffs test and the degree test (Fig. 5) are what the argument leans on. The paper states the conclusion ("Players seem to act by responding to the level of cooperation in their neighborhood, and this ﬁnding renders the network irrelevant", pp. 4 and 5) but does not derive it in the text. The derivation is in reference 19.

> [!objection]

## 7. Conclusions and what the authors suggest

The authors state the limits of their own claim.

> p. 4 | "this conclusion applies only to human cooperation"

> [!why]
> **Why does the paper stress "imposed" versus "formed" networks?** Because the experiment fixes the neighbours for the whole session, and the older theory is also about fixed networks. People may respond to being able to cut links with a defector. That is a different mechanism, not network reciprocity, because it adds a new action (rewiring) and a new kind of information (who left whom). It is the mechanism in Bigoni, Camera and Gallo (2025, 2026), where helped players can cut links to people who refused them.

> [!check]
> I could not verify from the main text any numeric test statistics (Kolmogorov-Smirnov values, linear fit coefficients, Tables S1 and S2) or the exact degree distribution of the heterogeneous network (for example the scale-free exponent), because they are in the supporting information, which is not in this PDF. I also did not see the number of rounds the session used for any further treatment, and the main text does not say how many neighbours the hub nodes had in the network realised in the experiment beyond the 2 to 16 range.

## What the paper does not show

- It does not show that no network could ever help. It tests one lattice and one network with a modest degree range (2 to 16), in one weak Prisoner's Dilemma, with teenagers, with one action played against all neighbours.
- It does not show that hubs do not matter, because there are too few of them to measure (p. 4).
- It does not show that people ignore payoffs in all ways, only that one summary of neighbourhood payoffs did not predict the next action (p. 3).
- It does not identify why people respond to neighbours. Reciprocity, conformity, learning about what others will do, and mood are all consistent with Fig. 3.
- It does not replicate sessions, so there is no direct estimate of session-to-session variation, and it has no positive control (above).
- It does not separate order from treatment: the control always followed the experiment with the same people (p. 2).
- It has no tests of the grim-switch explanation beyond running averages (pp. 3 and 4).

## Questions it leaves open

**Would a richer network structure change the result?** The paper says larger networks would still have too few hubs (p. 4). My best attempt: a better test uses many smaller sessions with a stronger degree contrast, such as a star-like network, where one node faces many others, so that hubs are numerous enough to measure. It trades scale for statistical power on the node type that matters.

**Does the null depend on the weak dilemma?** With a small temptation gap, people may cooperate for reasons that do not depend on structure. A strong dilemma with $S<P$ would raise the cost of being exploited, which should make payoff-sensitive updating more likely. The paper does not test it. A direct run with a stricter payoff matrix would settle it.

**What does a null mean here?** Two near-identical curves from one session each are what a null looks like, but they are also what a ceiling on measurement precision looks like. A confidence band for the difference, from bootstrapping over players or from repeated sessions, would turn "no difference" into "no difference larger than a stated size". The supporting information might have it, but I cannot say.

## For our project

> [!ours]
> **Our network result matches the human null, with one lesson about how we measure it.** In step 6c (Qwen only so far), Memory fell from 22.5 per cent with everyone meeting everyone to 11.5 to 14.3 per cent in the sparse networks. The same gap was present in period 1, before any network effect could act, and a control that gave the everyone-meets-everyone group the sentence "Participants are connected in a fixed interaction network" dropped it to 15.5 per cent. So most of the apparent network effect was wording. Money stayed at 21 to 25 per cent in every network. The human experiment reached the same kind of conclusion by a different route: cooperation did not depend on the network.

> [!ours]
> **Copy the control, not only the networks.** The human study had a control that kept degree and removed the network by shuffling every round. Ours has a control that keeps everyone-meets-everyone and changes only the wording. They answer different questions. A shuffle control for our agents would also be cheap: keep the same sparse graph but re-draw each agent's partners every period. That would separate the effect of a stable partner set (the thing network reciprocity needs) from the effect of fewer partners and from the wording. We do not have it yet, so I mark it as a proposal and not something we ran.

> [!ours]
> **Test their behavioural rule on our agents.** The paper's central analysis can be run on our logs without a new experiment: for each agent and period, take its own previous action and the fraction of its partners who helped in the previous period, and plot the probability of helping now. Two things follow. If our agents show moody conditional cooperation, the explanation for a flat network effect is the same as for humans. If they show no dependence, or depend on payoffs, then a flat network effect has a different cause. Our agents see a different thing than the students did (the students saw neighbours' last actions and payoffs; our agents see a record, or tokens, or nothing). So the mapping is partial, and we should say which variable plays the role of $\rho$ in each treatment. In the Baseline there is no record of neighbours' actions to condition on at all.

> [!ours]
> **Put the hub where the theory says it matters.** The paper could not test hubs because there were too few. We can place the free-rider at the hub in a small, hub-and-spoke network, which our step 6c already does (the free-rider gains slightly more at the hub under Money, +1.76 against +1.40 points a period at the edge). That is a test the human study could not run, and the proper reading is that it is a first look, with 5 seeds, on one model, without a Baseline.

> [!ours]

> [!ours]

## How it connects

**Arruda et al. (2026), collective cooperation without individual fidelity.** This is the paper that copies this design with LLM agents, from the same group (Yamir Moreno is the last author here and a co-author there). It plays a networked Prisoner's Dilemma with LLM agents on a lattice and a more uneven network and reports similar cooperation on both, which is the result we compare against in step 6c. Read the 2012 paper as the human baseline against which the LLM paper's claim should be checked: the same payoffs, the same two networks in spirit, the same conditional-cooperation analysis. Where the two differ (how agents see history, how many rounds) is where our own design choices should be explained.

**Bigoni, Camera and Gallo (2026), money and social exclusion in networks.** It contrasts with this paper on the main point. Here the network is imposed and fixed and has no effect. There, players can cut links, and the network's structure then changes with behaviour, which is the case this paper says would "probably" give very different results (p. 4). Our fixed-network step 6c is on the 2012 side of that line, not the 2026 side.

**Camera, Casari and Bigoni (2013), money and trust among strangers.** It contrasts with this paper by having strangers in well-mixed groups of 2 to 32 and no stable neighbours. The 2012 shuffled control is the closest thing in this paper to that setting, since neighbours change every round.
