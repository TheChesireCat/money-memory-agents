---
slug: gracia-lazaro-et-al-2012-heterogeneous-networks-do-not-promote-cooperation
read_depth: full
status: generated
links:
  - {to: bigoni-camera-gallo-2026-money-and-social-exclusion-in-networks, relation: contrasts-with}
  - {to: camera-casari-bigoni-2013-money-and-trust-among-strangers, relation: contrasts-with}
---

# Heterogeneous networks do not promote cooperation when humans play a Prisoner's Dilemma

For about twenty years, simulations said that putting people on a network could rescue cooperation in the Prisoner's Dilemma, and that networks with a few very well connected hubs should do it best. Almost nobody had tested this with real people at scale. This paper puts 1,229 high school students on a square lattice and on a hub-heavy (scale-free) network and has them play the dilemma for dozens of rounds. Cooperation ends up the same on both, and low on both. The authors then look at how individuals choose, and find a simple rule: people copy the cooperation they see around them, and they ignore payoffs. If that is how people behave, the network cannot matter much. Yamir Moreno's group later reran this experiment with LLM agents, on the same networks and payoffs (Arruda et al. 2026). It is also the closest human benchmark for our own network experiments.

The PDF is five pages. The supporting information (instructions, Tables S1 and S2, Figs. S1 to S6) is cited but not in the file, so everything below comes from the main text and captions.

## Abstract and 1. The theory being tested

The introduction sets out the theory the experiment is built to settle.

> p. 1 | "this so-called network reciprocity (8) is, indeed, possible under a variety of circumstances"

Network reciprocity means this: if you can only play a fixed set of neighbours, cooperators next to each other can form a cluster. Inside it they earn more from each other than defectors on its edge earn by exploiting them. Nowak and May put agents on a square lattice and had each copy its highest-earning neighbour.

> [!definition]
> **Prisoner's Dilemma.** Two players each choose to cooperate (C) or defect (D). Whatever the other does, defecting pays you more, yet both are better off if both cooperate. **Weak** Prisoner's Dilemma: the "sucker" payoff and the payoff for mutual defection are both zero, so the only temptation is to exploit a cooperator. **Scale-free network:** a network whose number of neighbours per node (the degree) has a fat tail, so a few nodes have many links and most have few. **Update rule:** the rule an agent uses to change its action from one round to the next.

The paper does not call the claim settled. It says results are mixed.

> p. 1 | "but in many other contexts, networks do not promote"

> p. 1 | "and simulations indicate that heterogeneous networks should be"

Where does the heterogeneous-network prediction come from? The paper only cites the simulations (its references 11 to 13) and does not explain the mechanism. The usual story is my reconstruction of the theory literature, not the paper's text, and I have not re-read those references. A hub has many neighbours. If it cooperates and they cooperate back, its total payoff, summed over all its links, is large. In the Nowak and May rule, each agent copies its best-earning neighbour, so the hub's many neighbours copy it. Many later models copy a neighbour with a probability that rises with the payoff gap. In both, cooperation at hubs spreads outward and is hard to dislodge. The story needs two things: agents imitate on payoffs, and the payoff compared is the total over links, not the average per link.

> [!check]
> I recall that the advantage of heterogeneous networks is weaker when payoffs are averaged per link, but I have not verified this in references 11 to 13. It matters because the screens showed payoffs per link (section 4).

> [!why]
> **Why was the update rule the whole story?** The paper says theory "has yielded contradictory results" and the answer is "very sensitive to the details of the model (e.g., dynamics and clustering)" (p. 1). My reading: simulations pick an update rule and the network's effect follows from it, and nobody had measured the rule on people. The paper comes close to saying this when it explains why one earlier theory differed: "the use of the update rule observed in ref. 15" (p. 3), an earlier small-lattice experiment by some of the same authors.

The one theory that used measured behaviour is the authors' own earlier paper.

> p. 1 | "Interestingly, the only theoretical result (19) that takes into"

It predicts that neither homogeneous nor heterogeneous networks change cooperation. In other words, the cooperation level should be the same as if everyone played everyone (p. 1). So the paper is a test between two predictions: networks help (older simulations), and networks do nothing (the model built from human behaviour).

> [!objection]
> The test is not neutral. The authors wrote the model they are confirming: reference 19 (Gracia-Lázaro, Cuesta, Sánchez and Moreno, 2012) has four of this paper's seven authors, and its rule comes from the authors' earlier small experiment (reference 15, Grujic et al. 2010). Still, the aggregate test is not circular. The rule is measured again on a larger, different sample (p. 3), and the older theory predicted the opposite aggregate result. The claim that the rule "provides additional support" for the model (p. 4) is weaker, because the model was built from that kind of rule.

> [!ours]
> Step 6c asks the same question for our agents. Before the next network run, write down what gap between two networks counts as an effect, scaled by the seed-to-seed spread of our 5 seeds, and report that spread for every cell. The human paper states no such tolerance.

## 2. The experiment

**Who and where.** Volunteers from last year's high school students, aged 17 to 18, at 42 schools in Aragon, Spain (p. 5).

> p. 5 | "1,229 volunteers chosen among last"

Each school room held at most 20 students, with a teacher supervising, and they played through a web interface (p. 5). Assignment to topologies and the colours of the two actions were randomised, which lowers the chance that students at neighbouring desks influence each other (p. 5). The session lasted about an hour, with 20 seconds per synchronous round, and earnings ranged from 2.49 to 40.48 euros (p. 5).

**The two networks.** Both ran at the same time, with different students.

> p. 1 | "a 25 × 25 lattice with k = 4"

Here $k$ is the number of neighbours (the degree). Periodic boundary conditions mean the grid wraps around like a torus, so every node has exactly 4 neighbours and there is no edge. The heterogeneous network had 604 subjects and a fat-tailed degree distribution with $k$ between 2 and 16 (p. 1). Fig. 1C (p. 2) shows both the theoretical degree distribution and the realised one. Reading the figure, about 340 of the 604 nodes have $k=2$, so most of the network is low-degree and hubs are rare.

**The game.** Each round, each subject picks one action and plays it against all $k$ neighbours at once.

> p. 1 | "being the same against all opponents"

> [!definition]
> **Payoffs.** In experimental currency units (ECUs): both cooperate, 7 each; a defector against a cooperator gets 10 and the cooperator gets 0; anyone against a defector gets 0 (p. 1). Written as $R=7$ (reward for mutual cooperation), $T=10$ (temptation), $S=0$ (sucker), $P=0$ (punishment for mutual defection). A player's round payoff is the sum over neighbours, and the screen shows payoff per link ("normalized").

The game is repeated with the same neighbours, not played once against strangers.

> p. 1 | "Subjects played a repeated (weak) PD"

The number of rounds was drawn between 50 and 70 so that subjects could not know the end. The realised numbers were 51 for the experiment and 59 for the control (p. 2).

**Information shown.** After each round, subjects saw the actions and the normalised payoffs of their neighbours from the previous round (p. 2). Payoffs were on the screen, so ignoring them is not the same as not seeing them.

**The control.** All treatments ran in sequence with the same subjects, and subjects knew in advance what setups they would play (p. 2).

> p. 2 | "we removed the effect of the network by"

So in the control the number of neighbours per subject stays the same (a hub still faces many opponents each round) but who those neighbours are changes every round. Subjects still see last round's actions and payoffs of their old neighbours, who are now probably not their current ones (p. 2).

> [!objection]
> **The control is a repeated measure, and its order is not stated.** The main text says the treatments ran "in sequence with the same subjects" (p. 2) but not which came first. The authors' reading that conditional cooperators "changed to a defective strategy" in the control (p. 3) assumes it came second. If so, control players had already played 51 rounds, so any experiment-versus-control difference mixes the shuffling with practice and learning. The control also starts near 40 per cent and the experiment near 60 (Fig. 2A and B, by eye). The paper draws no network effect from this comparison, and its main comparison (lattice against heterogeneous) ran at the same time on different students, so it is not hit. But the shuffle cannot show that fixed neighbours do nothing, because the order was never reversed in a second group.

> [!why]
> **Why these payoffs?** The weak Prisoner's Dilemma with $R=7, T=10, S=P=0$ is the kind of game Nowak and May used, and the payoff set of the earlier small experiment. The paper says that with these payoffs "cooperation should reach a high level according to the available simulations" (p. 1). So the payoffs favour network reciprocity, and a failure of cooperation counts against the theory and cannot be blamed on a harsh game. In a weak dilemma the gap between $T$ and $R$ is only 3 ECUs, so the pull to defect is mild. The authors say other social dilemmas still need testing (p. 4), but they run none.

> [!objection]
> There is no positive control. A positive control would show the design can detect a network effect when one exists, for example a condition where an imitate-the-best rule is imposed, or simulations of imitate-the-best players on these two graphs giving the expected gap and the sample size needed. The paper reports neither. The shuffle in Fig. 4 (below) shows the conditional-cooperation signal is real but is not a control for the topology question. A same-sized null in both networks could also come from behaviour so varied across people that no topology would move it. The paper does not address this.

> [!objection]
> **One session per network, and "indistinguishable" is not "equal".** Each network was run once, with one group of 604 or 625 students, so session-to-session variation is unmeasured. The equivalence argument is two curves on top of each other plus a Kolmogorov-Smirnov test on individual cooperation rates (Table S1, in the supporting information, not in this PDF). Failing to find a difference does not bound its size. The authors call the lattice curve "slightly lower", blaming the starting level (p. 3). Arruda et al. (2026) list the human means over the whole run as 0.368 for the lattice and 0.405 for the heterogeneous network, a gap of about 4 points. Players' choices are also correlated with their neighbours', so the effective sample is far below 1,229 (my inference). The main text gives no confidence band for the difference.

## 3. Results at the population level

**Aggregate cooperation.** In the experiment phase, the cooperation level $c$, the fraction of cooperative actions in a round, behaves the same on both networks.

> p. 2 | "level of cooperation in either network quickly drops from"

It then settles around 30 per cent, "much lower than theoretical models predict" (p. 2). In the control, cooperation starts already at these low values (p. 3). 

> p. 3 | "the network does not have any inﬂuence in the evolution of the level of cooperation"

> [!claim]
> The paper claims network structure has "little relevance as a cooperation promoter or inhibitor among humans" (abstract). What it demonstrates is narrower: on one weak dilemma, one lattice and one moderately heterogeneous network, with teenagers, cooperation curves over about 50 rounds were indistinguishable, including the decline from 60 to 30 per cent.

**Heterogeneity between people.** Fig. 2C and D rank subjects by their own cooperation rate. A few cooperate above 70 per cent of rounds, a sizable fraction under 20 per cent, and most sit between (p. 3), "in a practically continuous distribution" (Fig. 2 caption). In the control, more subjects are near-defectors (Fig. S4, not in this PDF).

**The slow decline.** The authors explain the slide after the early drop as a steady trickle of players switching from conditional cooperation to defection.

> p. 3 | "continuous (albeit small) flow of players"

> [!why]
> **Why does the control have more defectors?** The paper's reading: in the control retaliation does nothing, because the neighbour defected on is gone next round, so burned conditional cooperators switch (p. 3). This is a story, not a test. A test would shuffle partners only half the time.

## 4. How individuals decide: moody conditional cooperation

> [!definition]
> **Conditional cooperation.** A player cooperates more when more of the people around them cooperated in the previous round. **Moody** conditional cooperation (from the authors' earlier experiment, their reference 15): the response also depends on the player's own previous action. Cooperative-mood players follow the neighbourhood; defective-mood players do not.

For each player and round, take the player's own previous action (C or D) and the fraction of neighbours who played C. Then compute the probability of playing C now, separately for those who last played C and D, as a function of that fraction.

$$P(\text{C now} \mid \text{own last action},\ \rho)$$

Here $\rho$ is the fraction of cooperating neighbours in the previous round ("density of Cs in the neighborhood" on the axes of Fig. 3), between 0 and 1, and the own last action is C or D. The result is read from Fig. 3A and 3B.

> p. 3 | "moody conditional cooperation: players are more prone"

Players who cooperated last round are more likely to cooperate again the more of their neighbours cooperated. Players who defected last round show a much flatter relation, and the caption says "if anything, it suggest an exploiting behavior", meaning that defectors are slightly less likely to cooperate the more cooperation they find (Fig. 3 caption). The two lines are also separated: after a defection a player is less likely to cooperate whatever the neighbourhood did, the "moody" part (p. 4).

Fig. 3 shows the same pattern on both networks. This is the link to the aggregate result: if people follow the same rule on both, the two should produce the same cooperation.

> [!why]
> **Why condition on the share of cooperating neighbours and on one's own last action?** Each subject plays one action against all neighbours, so the share who cooperated is the natural single summary of what they saw, and it makes a hub and a low-degree node comparable. The own-last-action split comes from the earlier small experiment (reference 15), which found the moody pattern (p. 3). The paper gives no other reason. A cost is that one fraction hides which neighbours cooperated.

**Payoffs do not predict the next action.** This is the second half of the argument. Fig. 3C and D plot, for subjects who cooperated or defected, the next action against the largest payoff-per-link difference visible in the neighbourhood between the two actions.

> p. 3 | "the next action of a subject cannot be predicted"

Hence, the authors conclude, subjects "did not use payoff differences as a guidance to update their actions" (p. 3). The caption stresses that payoffs were "explicitly provided" (Fig. 3 caption). That is the information "copy the best neighbour" needs, so this is the strongest result for the update-rule claim.

> [!objection]
> The paper tested one payoff-based variable: the largest payoff-per-link difference in the neighbourhood. Other rules exist: copy a random better neighbour, or copy with a probability that grows with the payoff gap (a Fermi rule). The paper does not fit and compare rules, so it does not rule out every payoff rule. It does show that the specific rule behind the older simulations, imitate the best neighbour, is not what people did.

> [!objection]
> **Subjects saw payoffs per link, which hides the hub's advantage.** The screen showed neighbours' payoffs normalised (p. 2), and Fig. 3C and D use payoff per link (caption). The prompt in Arruda et al.'s supplement, written to mirror the human instructions (which are not in our PDF, so I could not check), divides a neighbour's earnings by that neighbour's degree and multiplies by yours. A hub that cooperates with many cooperators earns a large total but an ordinary per-link payoff. If the older theory's hub advantage comes from total payoff (my reconstruction above), the display hid the quantity that theory imitates, so "people do not follow payoffs" is partly a statement about what was shown. The paper does not discuss this. A session showing total payoffs would settle it.

> [!objection]
> The "action depends on neighbours' actions" result is correlational. Neighbourhood actions are correlated through earlier rounds and shared history, so a positive slope could partly reflect that and not a response (economists call this the reflection problem). The shuffle test in Fig. 4 only shows the slope is not a fluke given each player's own sequence. It does not show that neighbours' actions cause one's action. In this PDF the control appears only in its shuffled form (Fig. 4C and D), not as a Fig. 3 analysis, so the control does not help here.

**The shuffling check.** Fig. 4 repeats the Fig. 3 calculation after randomly reassigning each person's whole series of actions to another position in the lattice or network, one million times.

> p. 3 | "probabilities become independent of the context"

This keeps each person's own order of actions (so the split by own previous action remains) but destroys any link to the neighbourhood. The slope vanishes, so it is statistically real (pp. 3 to 4, Fig. 4). The bin near $\rho\approx 0.9$ has too few events in the heterogeneous network, and the caption says its odd variance is not a feature of the results.

## 5. Does connectivity matter?

This is the part of the experiment that addresses the hub question directly, and the authors are careful about it. Fig. 5 (upper) plots cooperation against a node's degree $k$.

> p. 4 | "there might be some trend to lower levels of cooperation with increasing degree"

The text says there might be a trend to lower cooperation with degree for small degrees, especially in the control, that the first three degrees are not statistically different in the experiment, and that the figure as a whole shows no significant trend (p. 4). For high degrees the error bars are large. Fig. 5 (lower) shows the conditional-cooperation curves only for $k=2$, $3$ and $4$. The text calls moody conditional cooperation "the general behavior" even when split by degree (p. 4), but no split curves are shown for the high degrees, where the paper says the statistics are poorer.

> p. 4 | "borne in mind that, in this type of network, the number of hubs"

> [!objection]
> The mechanism says hubs carry cooperation, so the direct test is whether hubs cooperate more. The paper's honest answer is that it cannot tell for high degrees, because there are too few. It establishes a flat aggregate, not that hubs fail to stabilise cooperation. The authors say so, but the title makes it easy to lose. The paper also calls the size "large enough" for clusters to form (p. 1) without testing it.

## 6. Why the theory fails for humans

Putting the pieces together, the argument has four steps:

1. Older simulations assume agents imitate better-earning neighbours (Nowak and May: the best one), so hubs and clusters can spread cooperation.
2. People did not condition on payoffs (Fig. 3C and D), so that is not how they update.
3. Their action follows the cooperation around them and their own last action, the same on both networks (Fig. 3A and B).
4. A model built on that rule predicts no network effect (reference 19), and the experiment finds none.

> [!why]
> **Why does conditional cooperation make the network irrelevant?** The paper states the conclusion ("this finding renders the network irrelevant", p. 4) and cites reference 19 for the theory. It gives no derivation, and I could not read reference 19. This is my reconstruction. Suppose a player cooperates with probability $a+b\rho$, where $\rho$ is the fraction of cooperating neighbours last round and $a$, $b$ depend only on the player's own last action. The population's cooperation next round then depends on the average of $\rho$ over players. On a regular network such as the lattice, that average equals the population cooperation level $c$. In a well-mixed population each player's $\rho$ is $c$ too. So the update for $c$ and its fixed point are the same in both. This needs conditions. (1) On a heterogeneous network, the average of $\rho$ weights each cooperating player $j$ by the sum of $1/k_i$ over their neighbours $i$. That equals $c$ only if a node's cooperation is unrelated to this weight, which tends to be larger for hubs because their neighbours have low degree. The paper's evidence is no significant trend of cooperation with $k$ (Fig. 5, p. 4). (2) The rule must be roughly linear in $\rho$ and the same at every degree. Fig. 3 looks roughly linear, but the same-at-every-degree part is shown only for $k=2$ to $4$. (3) It ignores correlations between a player's own action and the neighbours'. I did not check any of this by simulation.

> [!objection]
> The agreement with reference 19 is agreement on the flat comparison, not on the dynamics. The paper itself says the model "does not predict the slow decay" and would need players to change strategy over time (p. 4). The rule is therefore measured on a population that is still changing, and the grim-switch explanation is a conjecture (p. 4) backed only by running averages (p. 3, Figs. S5 and S6, not in this PDF).

## 7. Conclusions and what the authors suggest

The authors state the limits of their own claim.

> p. 4 | "this conclusion applies only to human cooperation"

They add a policy remark, that "imposing a network structure might be a sterile effort" (p. 4), and a guess that moody conditional cooperation also arises in Public Goods games, because subjects play one action against all neighbours (pp. 4 to 5).

> [!why]
> **Why does the paper stress "imposed" versus "formed" networks?** The experiment and the older theory both fix the neighbours. Letting people cut links adds a new action and new information (who left whom), so it is a different mechanism from network reciprocity. The paper cites experiments with up to 20 people (references 26 and 27, p. 4). It is the mechanism in Bigoni, Camera and Gallo (2025, 2026), where a player who was refused help can cut the link to the person who refused.

> [!check]
> The main text gives no test statistics (Kolmogorov-Smirnov values, linear fit coefficients, Tables S1 and S2), no scale-free exponent, and no list of hub degrees in the realised network. They are in the supporting information, which is not in this PDF. The main text names two treatments, experiment and control, and does not state their order.

## What the paper does not show

- It does not show that no network could help. It tests one lattice and one network (degrees 2 to 16), one weak dilemma, teenagers, and one action against all neighbours.
- It does not show that hubs do not matter: too few to measure (p. 4).
- It does not show people ignore payoffs in every way, only that one summary of neighbourhood payoffs did not predict the next action (p. 3).
- It does not say why people respond to neighbours: reciprocity, conformity, learning and mood all fit Fig. 3.
- It has no session replicates and no positive control (above).
- It does not separate order from treatment: the phases ran in sequence with the same people, and the main text does not say which came first (p. 2).
- It does not test the grim-switch explanation beyond running averages (p. 3).

## Questions it leaves open

**Would a richer network structure change the result?** The paper says larger networks would still have too few hubs (p. 4). My best attempt: many small sessions on star-like networks, so that across sessions there are many hubs to measure. This trades scale for power on the node type that matters.

**Does the null depend on the weak dilemma?** My guess is that a strong dilemma with $S<P$, where exploitation costs more, would make payoff-sensitive updating more likely. The paper says other dilemmas need testing (p. 4) but runs none. A session with a stricter payoff matrix would settle it.

## For our project

> [!ours]
> **Compare like with like.** The human result compares two sparse networks (lattice and scale-free) and a shuffle. Our closest match is the comparison among the sparse networks in step 6c (random, hub and spoke, ring, two communities, 4 partners each). There Money stays at 21 to 25 per cent and Memory at 11.5 to 14.3 per cent, so shape matters little, as for humans (Qwen only, 5 seeds, no Baseline). The contrast of 8 partners against 4 has no human counterpart, and it was mostly prompt wording: the gap was already there in period 1, and adding the sentence "Participants are connected in a fixed interaction network" to the everyone-meets-everyone group dropped Memory from 22.5 to 15.5 per cent.

> [!ours]
> **Copy the control, not only the networks.** The human control kept degree and shuffled neighbours every round. Ours keeps everyone-meets-everyone and changes only the wording, which answers a different question. A shuffle control for our agents is cheap: keep the same sparse graph and re-draw each agent's partners every period. That separates a stable partner set (what network reciprocity needs) from fewer partners and from wording. We have not run it.

> [!ours]
> **Test their behavioural rule on our agents.** Our logs already allow the paper's central analysis: for each agent and period, take its own previous action and the fraction of partners who helped last period, and plot the probability of helping now. If our agents show moody conditional cooperation, a flat network effect has the human explanation. If they show none, or depend on payoffs, it has another cause. The mapping is partial: students saw neighbours' actions and payoffs, ours see a record, tokens or nothing, so say which variable plays the role of $\rho$ in each treatment. The Baseline has no record to condition on.

> [!ours]
> **Put the hub where the theory says it matters.** The paper could not test hubs because there were too few. Our step 6c puts the free-rider at the hub in hub and spoke, and under Money the free-rider gains +1.76 points a period there against +1.40 at the edge. That asks whether a free-rider does better at the hub, not whether hubs carry cooperation, and it is a first look: 5 seeds, one model, no Baseline.

> [!ours]
> **Fix what agents are told about the network.** Arruda et al. report that telling agents their neighbours were humans "substantially affected the resulting behavior" (supplement, S1.4), and our Qwen runs moved 7 points on one network sentence. For every network cell, log the prompt lines that mention neighbours or the network and keep them identical across cells.

## How it connects

**Arruda, Gracia-Lázaro, Aleta and Moreno (2026), collective cooperation without individual fidelity.** This later paper reruns this experiment with LLM agents. The front matter has no link to it because a 2012 paper cannot answer a 2026 one; the link runs from Arruda's note to this one. Moreno is last author on both. Arruda et al. use the same two networks, payoffs (7, 10, 0, 0), number of iterations and original rewiring sequence for the control. Agents see neighbours' last actions and normalised payoffs; actions are called GREEN and BROWN. They first ran nine open-weight models on the lattice, found very different cooperation levels, and used the one whose average best matched the humans (llama4:16x17b). The similar cooperation on both networks is for that model, from one realisation (their Fig. 2a). Spread between individuals is narrower than in humans, and the conditional-cooperation curves differ, for example an inverted slope after defection on the lattice. Their agents are told to maximise ECUs and that their neighbours are humans, and I found no analysis like Fig. 3C and D. Read this paper as the human baseline.

**Bigoni, Camera and Gallo (2026), money and social exclusion in networks.** It contrasts with this paper on the main point. Here the network is imposed and fixed and has no effect. There, players can cut links, and the network's structure then changes with behaviour, which is the case this paper says would "probably" give very different results (p. 4). Our fixed-network step 6c is on the 2012 side of that line, not the 2026 side.

**Camera, Casari and Bigoni (2013), money and trust among strangers.** It contrasts with this paper by having strangers in groups of 2, 4, 8 or 32, with no stable neighbours. The 2012 shuffled control is the closest thing in this paper to that setting, since neighbours change every round.
