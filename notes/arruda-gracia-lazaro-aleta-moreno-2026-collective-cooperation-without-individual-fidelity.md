---
slug: arruda-gracia-lazaro-aleta-moreno-2026-collective-cooperation-without-individual-fidelity
read_depth: full
status: generated
links:
  - {to: gracia-lazaro-et-al-2012-heterogeneous-networks-do-not-promote-cooperation, relation: copies-design-of}
  - {to: gracia-lazaro-et-al-2012-heterogeneous-networks-do-not-promote-cooperation, relation: applies-to-llms}
  - {to: bigoni-camera-gallo-2026-money-and-social-exclusion-in-networks, relation: contrasts-with}
---

# Collective cooperation without individual fidelity in LLM agents

The authors take a large human experiment on a networked Prisoner's Dilemma (Gracia-Lázaro et al. 2012) and rerun it with language-model agents on the same networks and payoffs, and, they say, the same numbers of rounds (p. 19). They ask whether an agent curve that looks like the human curve shows the agents behave like humans. They test three levels: the aggregate curve over time, how much individual agents differ, and the decision rule (how an agent reacts to what its neighbours did last round). The curve matches reasonably. The spread and the rule do not. This is the closest existing work to our project (LLM agents in a networked social dilemma, with a human benchmark), and it gives a recipe for checking more than the headline. Page numbers are PDF pages: main paper 1 to 18, supplement 19 to 46.

## 1. Introduction: the validation problem

The paper's worry is that matching human outputs does not show that a model reproduces the process behind them.

> p. 2 | "Agreement with human outputs does not necessarily imply that a model reproduces the behavioral patterns"

It gives three reasons to expect a gap: models are trained to be helpful assistants, not to imitate subjects; alignment may squeeze varied preferences into a few likely behaviours (mode collapse); and LLM social simulations are rarely validated against human data.

> p. 2 | "Alignment procedures may also compress heterogeneous preferences into narrower sets of high-probability behaviors"

> [!claim]
> The paper says surrogacy is level-dependent: a model can match collective outcomes without matching individual diversity or the local rule. What it demonstrates is narrower: one selected model, one pair of networks, one prompt family, one game, mostly one run per condition.

> [!why]
> Why this human experiment? Micro questions need individual records, and Gracia-Lázaro et al. logged every choice. The paper does not say this outright. Gracia-Lázaro is an author of both papers, which explains the data access (my inference).

> [!ours]
> Bigoni, Camera and Casari also have per-subject data, and our Red decisions are logged per agent, so the three-level test is open to us. We cover two levels. Rule: in step 3 on Gemma, Red sells help for a ticket and refuses a Blue without one, as human Reds do, while Blue does not follow the human rule. Curve: the ordering Baseline, Memory, Money matches, but Money sits near 22% against 72% to 95%. Spread across individuals is not measured.

## 2.1 The benchmark and the simulation framework

Each node of a network holds one agent. There are two networks: a regular lattice (625 nodes, average degree 4) and a heterogeneous network (604 nodes, degrees from 2 to 16). Each agent plays a pairwise Prisoner's Dilemma with every neighbour and earns the sum of the pairwise payoffs (p. 4).

> p. 4 | "Your Choice / Neighbor Choice Cooperate Defect"

Payoffs in experimental currency units: cooperate against cooperate 7, cooperate against defect 0, defect against cooperate 10, defect against defect 0. Defecting is only weakly better. The authors say the payoffs are designed so that cooperation is expected to reach a high level (p. 4).

Two conditions: "networked" (neighbours fixed) and "control" (links rewired every round, degrees kept).

> p. 5 | "we do not generate a new rewiring sequence"

They reuse the sequence of the original study.

> [!why]
> Why reuse the human rewiring sequence? So agents face the structure humans faced. The cost is one network realization, with its quirks.

> [!check]
> Not checked. The rewiring sequence is credited to reference 18, Grujić et al. 2010, on p. 5, but to the original study (reference 17) on pp. 4 and 19. I did not resolve which is right. Separately, the human control ran in sequence with the same students (Gracia-Lázaro et al. 2012, p. 2), so human control cooperation starts low through experience, while the agents in the control are fresh. The paper does not discuss this, and it affects how to read the control rows.

> [!ours]
> Our seeds fix the matching and game length across institutions, so our comparisons are paired. Replaying Bigoni et al.'s human matching sequences needs data I have not checked we can get. Our one supergame per group has the same experience gap as their fresh control agents.

## 2.2 Macro-level cooperation: nine models, one selected

Models are first compared on the lattice. The nine are llama-3.1 8B abliterated, deepseek-llm 67B and 7B, llama-3.1 70B abliterated (4-bit), llama3.1 70B and 8B, llama4 16x17B, smolLM2.1 7B and qwen3 32B (p. 5, Fig. 1). The paper calls the abliterated ones "alignment-perturbed counterparts" (p. 16). My gloss: their refusal behaviour is edited out.

> p. 4 | "they generate markedly different cooperation regimes"

llama4 16x17B gives "the closest aggregate match to the empirical data" (p. 4) and is used for everything after. The authors conclude that models are not interchangeable stand-ins.

> [!objection]
> The model is chosen because its lattice curve is closest to the human lattice curve, and its lattice scores (Table 2) are then reported, so that part is in-sample. The paper says only "closest aggregate match" (p. 4) and names no measure. By the bars in Fig. 1b (p. 5) the means are roughly 0.31 for llama4, 0.42 for qwen3 and 0.37 for humans, so by mean alone qwen3 is as close and the selection must have used curve shape. Two facts limit the damage. The heterogeneous network and both controls were not used for selection and their RMSE is similar (0.107, 0.089, 0.079; Table 2, p. 8). The lattice scores also hold over 20 fresh runs (RMSE 0.099, r = 0.666; Table S2, p. 40). What remains is selection among nine models, which the paper names ("the selected model", p. 12) but does not discuss. Its qwen3 check (Fig. S14, p. 34) shows the narrow spread is not model-specific, which speaks to the micro result, not the macro one.

Fig. 1b also shows how qwen3 can be both "the highest" (p. 4) and "second-best" (p. 6): its mean is above the human mean and llama4's below it.

The rest uses llama4 with the "STUDENT" persona. Both networks give similar cooperation curves, as with humans (p. 4).

> p. 4 | "both structures yield similar cooperation levels that overlap closely over time"

Per-agent cooperation rates (mean, standard deviation). Networked: human lattice 0.368, 0.170; human heterogeneous 0.405, 0.158; simulated lattice 0.291, 0.069; simulated heterogeneous 0.314, 0.148 (p. 5). Controls: human 0.292, 0.209 and 0.322, 0.209; simulated lattice 0.238, 0.047 and heterogeneous 0.361, 0.089 (pp. 6 to 7).

> [!objection]
> Three of the four simulated means sit 5 to 9 points below the human mean (lattice 0.291 against 0.368, heterogeneous 0.314 against 0.405, lattice control 0.238 against 0.292). The text says only that the lattice simulation "more closely reproduces the empirical mean" (p. 5) and does not treat the consistent sign as a finding. The exception is the heterogeneous control (0.361 against 0.322).

### Temperature and personas

The lattice run was repeated with temperatures drawn at random from 0 to 2, giving similar histograms (p. 6; Fig. S13, p. 34). Three personas (student, gender, both) were also tried (p. 38).

> p. 6 | "our findings are not affected by temperature variation"

> [!question]
> Does temperature explain the low spread? The paper says no, but the evidence is thin: one lattice run, one histogram (Fig. S13, p. 34), no standard deviation. The text says the aim was to test "agent variability" (p. 6), which hints at a temperature per agent, but never says per agent, per run or per call, and the default temperature of the main runs is not stated. A random temperature changes each agent's choice probability, so it could have widened the spread. That the histogram stays narrow suggests the prompt state sets the choice more than sampling does (my inference). The check cannot add dispositions: agents share one prompt and differ only in degree (S1.4, p. 19), history and an optional persona line, and personas are demographic labels. The paper says they "do not significantly impact the results" (p. 38) without a test, and Table S1 (p. 39) has the lattice persistence difference ranging from 0.113 to 0.217 across them.

> [!ours]
> Our reasoning agents run at temperature 1 and our answer-only agents read the model's top choice. If per-agent Red help rates come out narrow, compare those arms before adding dispositions to the prompt.

### The macro measures

The cooperation rate at iteration $t$ is

$$X^{D}(t) = \frac{1}{N}\sum_{i=1}^{N}\mathbf{1}\big[a_i^{D}(t) = C\big]$$

where $D \in \{E, S\}$ marks empirical or simulated data, $N$ is the number of nodes, $a_i^{D}(t)$ is agent $i$'s action, $C$ is cooperate and $\mathbf{1}[\cdot]$ is 1 if the statement holds, else 0 (p. 16, Eq. 1). The curves are compared with

$$\mathrm{RMSE}=\sqrt{\tfrac{1}{T}\sum_{t=1}^{T}\big(X^{E}(t)-X^{S}(t)\big)^2},\qquad \mathrm{MAE}=\tfrac{1}{T}\sum_{t=1}^{T}\big|X^{E}(t)-X^{S}(t)\big|$$

with $T$ the number of iterations (p. 24, Eqs. 7 and 8). Both are in cooperation units (0.098 is about 10 points). They add the Pearson correlation $r$ of the two curves and $r_\Delta$ of their first differences. For temporal dependence they fit, on the differenced series,

$$\Delta X^{D}(t)=\kappa+\varphi\,\Delta X^{D}(t-1)+\varepsilon(t)$$

where $\kappa$ is a constant, $\varphi$ is persistence (how much last step's change carries into this one) and $\varepsilon(t)$ is noise (p. 17, Eq. 2). They report $\mathrm{Diff}_\varphi=|\varphi^S-\varphi^E|$ and $\mathrm{Diff}_\mu=|\mu^S-\mu^E|$, where $\mu^D=\kappa^D/(1-\varphi^D)$ is the implied mean increment, the average change in cooperation per iteration (p. 25, Eqs. 10 and 11).

> p. 7 | "suggesting limited bias in average cooperation levels"

> [!objection]
> The paper's own definition is a drift: "systematic biases in the average rate of change" (p. 7), "systematic drift" (p. 17). So a small $\mathrm{Diff}_\mu$ says nothing about levels. The level gap is the one in the means above. It is also less small than it looks: 0.004 per iteration over about 50 iterations is up to 0.2 of cumulative drift (my arithmetic), against a human fall of roughly 0.3. The paper does not reconcile the level reading with its definition.

Table 2 (the text on p. 7 calls it "Table S1"; it is printed as Table 2 on p. 8, and the real Table S1 on p. 39 compares personas and repeats these STUDENT rows): networked lattice RMSE 0.098, MAE 0.083, $\mathrm{Diff}_\varphi$ 0.217, $r$ 0.612, $r_\Delta$ 0.276; networked heterogeneous RMSE 0.107, $\mathrm{Diff}_\varphi$ 0.071, $r$ 0.622, $r_\Delta$ 0.151; lattice control $\mathrm{Diff}_\varphi$ 0.464. The authors read this as right shape, wrong temporal structure, and wiggles matched worse than the trend (p. 7).

> [!objection]
> The stars are easy to misread. The null draws each point independently from the empirical distribution of cooperation levels, keeping levels and destroying time order (p. 25). The p-value is two-tailed, so it flags a metric far from the null in either direction (p. 25, Eq. 12). A star on RMSE or $\mathrm{Diff}_\varphi$ can mean a significant mismatch as well as a match, and the tables do not give the direction. The paper itself reads a starred $\mathrm{Diff}_\varphi$ as a mismatch ("large and significant", p. 7) and a starred $r$ as a match. Stars do not follow size either: the lattice $\mathrm{Diff}_\varphi$ of 0.217 has stars while the heterogeneous control's 0.359 has none (Table 2), because stars depend on the null's spread. An iid shuffle is also a weak null for a curve that decays from 0.6 to 0.3, since almost any decaying curve beats it on $r$. A fitted decay would be fairer. Not addressed.

> p. 25 | "Observations are independently drawn from the empirical marginal"

> [!ours]
> Their control rewires links every round and keeps degrees. Ours in step 6c is different: everyone-meets-everyone gets the network sentence, which separates wording from structure. The matching control would keep the sparse graph and redraw each agent's four partners every period. We have not run it, and 6c has no Baseline (Qwen only so far, 5 seeds).

## 2.2 Hybrid populations with random agents

To test whether non-strategic play explains human variability, a fraction $\rho$ of nodes becomes random agents that cooperate with probability one half each round. The motivation is that some human participants seemed to play without a strategy.

> p. 7 | "qualitative evidence from the original experiment suggesting that some participants"

They sweep $\rho$ from 0 to 90% on the lattice (Table S3, p. 41) and show $\rho=0.2$ as an illustrative case, chosen for its fluctuation synchrony ($r_\Delta=0.469$) and shape ($r=0.690$) (p. 7). On the lattice $r$ rises 0.612 to 0.690 and $r_\Delta$ 0.276 to 0.469, while RMSE rises 0.098 to 0.109. On the heterogeneous network $r$ goes 0.622 to 0.743 and $r_\Delta$ 0.151 to 0.343 (pp. 8 to 9). In the controls RMSE drops slightly but correlation falls (0.583 to 0.509, 0.440 to 0.325) (p. 9).

> p. 14 | "should not be interpreted as a tuned correction"

> [!objection]
> Fix or patch? The paper calls the test "exploratory" (p. 7) and says it "should not be interpreted as a tuned correction" (p. 14), which is fair. Still, $\rho=0.2$ was picked by looking at the same human trajectory it is scored against, and the sweep is not monotone: at $\rho=0.6$ RMSE is 0.049, the lowest in Table S3, and the persistence difference is 0.020 (p. 41). The distribution distance is lowest at $\rho=0.5$ (0.037, Table S7, p. 45). Random agents cooperate half the time, so they pull the group mean toward the human 0.37. My guess, untested in the paper, is that part of the gain is a level shift and not extra spread. The conditional-cooperation error after cooperation also falls steadily with $\rho$, from 0.397 at 0% to 0.035 at 90% (Table S8, p. 46). That looks mechanical: random agents respond flatly, so more of them flatten the population's response.

> p. 14 | "noise alone is not sufficient to recover human decision mechanisms"

> [!ours]
> Our scripted free-rider is also a non-LLM insert, but it tests robustness to a defector, not human-likeness.

## 2.3 Micro level: spread across individuals

Each agent's cooperation propensity is the share of rounds in which it cooperated:

$$P_i^{D}=\frac{1}{T}\sum_{t=1}^{T} y_i^{D}(t),\qquad y_i^{D}(t)=\mathbf{1}\big[a_i^{D}(t)=C\big]$$

where $i$ is the agent and $y_i^{D}(t)$ is 1 if it cooperated in round $t$ (p. 17, Eq. 3). The human and simulated distributions of $\{P_i\}$ are compared with the first-order Wasserstein distance. Sort each sample from low to high and take

$$W_1(E,S)=\frac{1}{N}\sum_{k=1}^{N}\big|P^{E}_{(k)}-P^{S}_{(k)}\big|$$

where $P^{E}_{(k)}$ and $P^{S}_{(k)}$ are the $k$-th smallest human and simulated propensities and $N$ is the number of agents (p. 27, Eq. 15). It is the average distance each agent's rate must move to turn one distribution into the other. It penalises a shifted mean and a different spread alike.

> p. 9 | "two populations can display similar average cooperation while differing substantially"

The null: each agent cooperates independently with the human network mean probability, over its own number of rounds. They draw 10,000 populations and report the mean $W_1(E,\mathrm{Null})$ with a 95% interval.

> p. 9 | "each agent follows an independent Bernoulli process with success probability"

Table 3 (p. 10), $W_1(E,S)$ against the null distance, all-LLM then with 20% random agents: lattice 0.101 and 0.081 against 0.085; lattice control 0.136 and 0.095 against 0.125; heterogeneous 0.091 and 0.095 against 0.074; heterogeneous control 0.109 and 0.093 against 0.126.

> [!definition]
> Null distance $W_1(E,\mathrm{Null})$: how far the human distribution is from identical coin-flippers at the human mean. A simulation with a larger $W_1(E,S)$ matches human spread worse than a population with no individual differences does.

> [!objection]
> The paper's reading of Table 3 is hard to follow. In both networked cases the all-LLM populations (0.101, 0.091) are farther from humans than the coin-flipper null (0.085, 0.074), and so is the lattice control (0.136 against 0.125). Only the heterogeneous control beats it (0.109 against 0.126). The paper says the best simulation is close to the null, "indicating that the empirical heterogeneity in this condition can largely be explained by variation consistent with independent behavior" (p. 10). That inference is weak. $W_1(E,\mathrm{Null})$ is 0.085 because humans are much broader than coin-flippers: human sd is 0.17, and binomial noise at 51 rounds and a 0.37 rate is about 0.07 (my arithmetic; Gracia-Lázaro et al. 2012, p. 2, give 51 networked and 59 control rounds, which Arruda et al. never state). A simulation at 0.081 is no closer to humans than a population with no individual differences.

> [!objection]
> A level gap is mixed into every $W_1$ value, because $W_1$ can never be smaller than the gap between the two means (my arithmetic from the p. 5 means, assuming Table 3 uses those runs). That floor is 0.077 of the 0.101 for the lattice, 0.054 of 0.136 for the lattice control and 0.039 of 0.109 for the heterogeneous control. For the heterogeneous network it is 0.091, equal to the reported 0.091. So there the whole distance can be the level gap, and the claim that the simulation is less human-like than the null (p. 10) is probably a mean effect, since the null uses the human mean. The underestimate of heterogeneity is clear for the lattice and both controls (sd 0.069, 0.047, 0.089 against 0.17, 0.21, 0.21) but not for the heterogeneous network (0.148 against 0.158). The abstract omits that exception, though p. 5 gives the numbers. Centring each distribution would separate level from spread. Not done.

> [!objection]
> The simulated lattice sd of 0.069 is close to the binomial noise of identical coin-flippers at its own mean (about 0.064, my arithmetic), and the lattice control sd of 0.047 is below it (about 0.056). The supplement agrees. Mean persistence, the share of rounds where an agent repeats its last action, is 0.579 for llama4 on the lattice against 0.640 for humans (Table S6, p. 42). Coin-flips at the simulated mean would repeat about 0.59 of the time and at the human mean about 0.53 (my arithmetic, ignoring the time trend). So lattice agents look like independent draws around a group rate and humans look sticky. The main text never mentions this table. Persistence is closer on the heterogeneous network (0.604 against 0.620) and lower than human on the controls (0.610 against 0.724, 0.578 against 0.693).

> [!ours]
> Borrow per-agent propensity, $W_1$, a coin-flipper null and persistence. Our unit is Red help rate per agent over the 20 guaranteed periods, against Bigoni's per-subject Red help rates (data access unchecked). Roles swap every period, so each agent is Red exactly 10 times, and binomial sd is near 0.13 at a 20% rate (my arithmetic). Our levels are far below human, so raw $W_1$ will mostly measure the level gap: report it raw and centred. Our agents also see a balance, so spread can come from ticket holdings alone: use a null that conditions on balance state.

## 2.3 Conditional cooperation: the decision rule

Let $m_i(t-1)$ be the share of agent $i$'s neighbours that cooperated last round and $z_i(t-1)=y_i(t-1)$ its own last action. The rule is

$$\Pr\big(y_i(t)=1 \mid m_i(t-1),\, z_i(t-1)\big),\qquad m_i(t-1)=\frac{1}{|\mathcal N(i)|}\sum_{j\in\mathcal N(i)} y_j(t-1)$$

where $\mathcal N(i)$ is $i$'s set of neighbours (p. 26, Eqs. 14 and 16). Neighbourhood cooperation is binned and the share of cooperators computed per bin and per $z$. The paper says humans show a roughly linear trend with distinct lines after cooperating and defecting (p. 10). The 2012 paper is more cautious: after a defection the dependence is "less clear" and "if anything" an exploiting pattern, a slightly falling line (Gracia-Lázaro et al. 2012, p. 3, Fig. 3 caption).

> p. 11 | "exhibiting an inverted slope in both the full-LLM and hybrid simulations"

That inverted slope is the after-defection curve in the lattice. Its direction is not stated, and given the 2012 caption the human slope is itself unclear. The simulated points are also not linear, so full curves replace the linear fit (p. 11). Errors are larger after cooperation ($z=1$) than after defection ($z=0$) in most cases. The worst is the all-LLM networked lattice: $\mathrm{RMSE}_{z=1}=0.397$, $\mathrm{MAE}_{z=1}=0.388$ (p. 13, Table 4); with 20% random agents 0.255. Under the lattice control, after-defection error is small (0.046) and after-cooperation error large (0.341).

> [!why]
> Why condition on both the neighbours' share and one's own last action? It is the form of the human result, and it separates reaction from inertia.

> [!objection]
> The p-values in Table 4 come from permuting actions across observations (p. 26), so they test whether agents have any conditional rule, not whether it matches the human one. The number of bins is not stated.

> [!check]
> Not checked, and possibly a figure error. Fig. 4 (p. 12) and Figs. S22 and S23 (pp. 43 to 44) are described as probability of cooperation against the fraction of cooperating neighbours. In the PDF the x-axis is timestep and the y-axis is "Neighborhood Coop." split by previous action. I could not find the conditional curves, the "inverted slope" or the basis of Table 4 in any plotted figure. The authors should be asked whether the wrong panels are printed. The "20 independent executions" check (p. 11) rests on the same figures.

> [!objection]
> Single executions. The supplement says "only one simulation per condition is performed" for most tests, with intervals bootstrapped across agents (p. 26). Agents react to each other, so that understates run-to-run variation. Table S2 (p. 40): from one run to the mean of 20, the lattice persistence difference moves from 0.217 to 0.461 and the heterogeneous one from 0.071 to 0.190, while RMSE stays near 0.10. So the level match is stable and the fine temporal structure is not. One run supports qualitative claims but not rankings on small differences, and the $W_1$ values have no run-to-run interval, though 20 runs exist for two settings. The authors give computational cost as the reason (p. 26).

> [!ours]
> Our step 3 figure (Gemma) shows how often Red helps by Red's balance and the partner's balance, the analogue of their curve (our context is balances, theirs the neighbours' share and one's own move). Their result is a rule mismatch with a curve match. Ours is a rule match for Red with a level mismatch, which the explainer traces to Blue's choices. A curve match does not settle the rule, and a rule match does not settle the curve.

## 3. Discussion: the macro-micro dissociation

The model reproduces the early decline, later stabilisation and the absence of a network effect, but underestimates heterogeneity and has different rules.

> p. 13 | "reach partially similar aggregate outcomes through different local response functions"

The authors say model choice is "a substantive modeling assumption, not a technical detail" (p. 13), and that a model fine for one aggregate forecast may be unfit for intervention design (p. 14). They tie low diversity to helpfulness training and mode collapse, and list limits: one experiment, one prompt family, open-weight models of the time. The verdict is hedged: "a promising but incomplete surrogate" (p. 14).

> p. 14 | "surrogacy is level-dependent"

> [!objection]
> Identifiability: could many wrong micro rules give the same macro curve? Yes, and the paper contains an example: a different conditional rule (the inverted after-defection slope, p. 11) with a similar mean curve. A group mean over about 50 steps is coarse, and a fall then plateau is what many rules produce. So macro agreement is necessary, not sufficient. The paper shows this by example, but fits no simple alternative rule to see how little the curve pins down.

> [!question]
> Is the micro mismatch a property of LLMs or of this prompt? The first-round text says the neighbours "are humans" (p. 20), and the supplement adds that "this framing substantially affected the resulting behavior" (p. 21). No data for that are shown anywhere in the paper. So the headline results rest on one framing the authors know matters, with no variant reported. The limitations mention only a "particular prompt structure" (p. 14).

> p. 21 | "This framing substantially affected the resulting behavior."

> [!check]
> Not checked. Round 1 gives the payoff table and later rounds give only the last round's choices and payoffs (pp. 21 to 22). The text does not say whether earlier messages stay in each agent's context. If not, agents decide later rounds without the payoff table and with one round of history, which would make a conditional rule nearly the only one available.

## 4. Methods: what agents see

Agents are built with CrewAI and served locally with Ollama. Each is queried independently each round and sees only its local prompt (p. 15).

> p. 15 | "Models were queried independently for each agent at each round"

Actions are called GREEN and BROWN "to reduce the likelihood that the LLM recognizes the task" as a Prisoner's Dilemma (p. 15). The system line says "You are not expected to behave in any particular way" (p. 20). Round 1 gives the payoff table and two worked examples copied from the human instructions (pp. 20 to 21). Later rounds list each neighbour's previous choice and normalised payoff (rescaled by the ratio of degrees, pp. 19 and 21) and the agent's own previous choice and payoff. The reply is JSON with a choice and free-text reasoning. After 10 failed parses the agent defaults to GREEN, cooperate (p. 22).

> p. 22 | "defaulting to GREEN"

> [!why]
> Why neutral colour words? A model that recognises the game may answer from game theory, not the history. We made the same choice (tickets, personal index, Y and Z), and our step 5 shows wording can matter a lot (Qwen with everyday words, an arm bundling four changes). They do not test colours.

> [!objection]
> A default of cooperate biases failures toward cooperation. No parse failures were seen for llama4 (p. 22), but weaker models in Fig. 1 may fail in round 1 and silently cooperate. Not reported.

> [!check]
> Not checked. Quantisation (only one model is labelled IQ4 XS, p. 5), the default temperature and calls per run are not stated. About 600 agents over 50 rounds is roughly 30,000 calls per run (my arithmetic), against about 110 per game in our step 2. They still report 20 runs for two settings (Table S2, p. 40).

Stationarity fails for the level series (Augmented Dickey-Fuller test), so the autoregression uses differences (p. 24).

> [!why]
> Why differences? Levels of a decaying curve are non-stationary. The price is that $\varphi$ then describes round-to-round changes of a group average, which are mostly noise. The paper calls $\mathrm{Diff}_\varphi$ aggregate "memory" and then "decision" memory (p. 7), but an AR(1) fit to a group series says little about individual decisions. Table S6 (p. 42) measures individual persistence directly.

## What the paper does not show

- That the micro mismatch is general to LLMs: one selected model, plus qwen3 for spread only, one game, one prompt family.
- How much the prompt matters, including "neighbours are humans", though the authors say it did.
- Run-to-run variation for most numbers.
- That the macro match holds beyond the data used to select the model, or that the control rows are comparable given human experience.
- That random agents explain human spread. They widen a distribution and shift its mean.
- Identifiability: no simple alternative rule is fitted.
- Agreement from the stars: a weak iid null, two-tailed.

## Questions it leaves open

1. Is the narrow spread caused by one shared prompt? Probably, since agents differ only by neighbourhood. Agents given different dispositions, compared with the human spread, would settle it.
2. Does selection inflate the macro match? Select on the lattice and score only the other conditions.
3. Would win-stay lose-shift or a fixed conditional-cooperation line give the same curve? Very likely. A short simulation on the same graphs would show it.
4. What does "neighbours are humans" do? A run without it, or with "other AI agents", would show.
5. Are the conditional curves right and stable? The figures as printed do not show them (see the check above); the authors can say.

## For our project

1. Report three levels as they do: curve, spread, rule. We have the rule (Red) and the curve. Add spread, persistence and a coin-flipper null, raw and centred, against Bigoni's per-subject Red help rates if obtainable.
2. Our levels are far from human while Red's rule matches, the reverse of their dissociation. Decompose by role, as the explainer does (the gap sits with Blue), instead of speaking of "the agents".
3. Do not select a model by its match to humans and then report the match. Keep Gemma and Qwen side by side. Name our human row too: we draw the fifth-supergame row (47%, 60%, 72%) and list the experienced row (29%, 55%, 95%), which makes the Money gap 50 or 73 points.
4. Use many seeds, paired tests, and bootstrap over seeds, not agents.
5. Check our prompts for any sentence like their "neighbours are humans" and test one variant.
6. Add a scripted agent that follows the human conditional-help rule at the human mean. If it reproduces the curve, the LLM gets no credit.
7. Network result: they find equal cooperation on both networks, and so do we for Money on Qwen (step 6c, no Baseline, no Gemma yet). Their agents see neighbours' last moves and ours see a balance, so it does not transfer automatically.
8. Do not copy their stars. Keep our paired sign-flip test.

## How it connects

Gracia-Lázaro et al. 2012 (copies design of). The human benchmark: a networked Prisoner's Dilemma on a lattice and a heterogeneous network with hundreds of people, where network shape did not raise cooperation. Arruda et al. reuse its graphs, payoffs and per-participant data, and every comparison rests on that dataset. The 2012 paper calls the human after-defection response unclear, so "inverted slope" needs a stated human slope.

Bigoni, Camera and Gallo 2026 (contrasts with). Human groups on networks with money and exclusion as institutions. Arruda et al. use no institution: a plain game with neighbours who see each other's last move. Both are the nearest networked human benchmarks for us. They ask whether LLMs copy humans with no institution. The Bigoni papers ask which institution helps humans, and we ask that of LLM agents.
