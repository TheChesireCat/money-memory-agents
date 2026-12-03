---
slug: kocherlakota-1998-money-is-memory
read_depth: full
status: generated
links: []
---

# Money is memory

Kocherlakota asks what worthless tokens can do for a society that a good record of past behaviour cannot. His answer is a theorem. In a broad class of economies where people meet strangers and cannot commit to anything, every outcome that can be sustained with a fixed supply of tokens can also be sustained if everyone can read a shared record of past actions. So money is a crude way of keeping that record. The paper is short (two propositions, three examples), but it is the theory our project responds to: Bigoni, Camera and Casari (2020) present their experiment as a test of the idea that money is subordinate to public monitoring. To use the paper well we need to know what is proved, under which assumptions, and what is not claimed.

Page numbers are PDF pages (PDF page 1 is journal page 232). Where I fill in a step the paper skips, I say so.

## I. Introduction: the paradox and the claim

The paper opens with a paradox about fiat money (money with no use except being accepted in trade).

> p. 1 | "these barren tokens allow societies to achieve allocations that would otherwise not be achievable"

An allocation says who gets how much of which good in every meeting at every date. The puzzle is how an object nobody consumes can change which allocations are possible.

> p. 1 | "Memory is defined as knowledge on the part of an agent of the full histories of all agents"

> [!definition]
> **Memory**: an agent knows the full histories of all agents with whom he has had direct or indirect contact. **Money**: a durable object outside preferences and production, in fixed supply. The two are never present together in the paper.

> p. 1 | "any allocation that is feasible in an environment with money is also feasible in the same environment with memory"

> [!claim]
> The allocations achievable with money are contained in those achievable with memory, and "depending on the environment, the converse may or may not be true". This is an inclusion of sets of feasible outcomes. It says nothing about which outcomes people reach.

The intuition (p. 2) is a ledger.

> p. 2 | "an imaginary balance sheet is kept for each agent"

> p. 2 | "money is merely a physical way of maintaining this balance sheet"

When you give to someone your balance rises, which raises what you may receive later. When you receive it falls. Tokens are the balance in physical form. A society with a free public ledger can do the same accounting without tokens.

> [!why]
> Why compare feasible sets and not model how money is adopted? He wants a statement about technology: does money add any capability beyond record-keeping? The paper gives no further reason; my reading is that an inclusion can be proved in generality.

> p. 2 | "I conclude that the role of money is to serve as a (typically imperfect) form of memory"

> [!question]
> What does "essential" mean? Bigoni et al. cite Kocherlakota at journal page 232 (our PDF page 1) and define it themselves: tokens are essential if they allow outcomes that could not otherwise be reached. The comparison is with a society that has neither money nor memory. Once memory is free, money is not essential, which is the paper's point.

> [!objection]
> The headline says money "is" memory, but what is proved is a one-way inclusion: money's outcomes are a subset of memory's. The abstract's word "equivalent" is true only in some environments (Example 1); in others memory is strictly better (Example 2, p. 16). A fair title would be "money is at most memory". The conclusion admits this (p. 19: the result is "an upper bound"), so the objection is partly answered, but the abstract and title still overstate.

## II. The class of environments

The physical world is fixed first, and made general so that the overlapping generations, turnpike and random matching models of money are all special cases.

Time is discrete, with $K$ perishable goods per date. Agents are indexed by $\omega\in[0,1]$. Let $\Omega_t$ be the agents alive at $t$ (finite, countably infinite, or a continuum). Agent $\omega$ has momentary utility $u^\omega$ over bundles $c\in\mathbb{R}^K$, an endowment $y_t^\omega\ge 0$, and a technology set $Y_t^\omega$ of what it can produce. All share one discount factor $\beta$. Lifetime utility at $t$ is

$$u^\omega(c_t)+E_t\sum_{r=1}^{T(\omega)}\beta^r u^\omega(c_{t+r}),$$

where $c_{t+r}$ is consumption $r$ periods ahead, $T(\omega)$ is the number of periods left in $\omega$'s life (possibly infinite) and $E_t$ is the expectation given what $\omega$ knows at $t$.

> p. 3 | "are common knowledge among all agents"

> [!objection]
> Tastes and technologies are common knowledge, so the only hidden thing is past behaviour. That makes a clean study of record-keeping, but it removes other reasons money might matter (hidden types, goods of unknown quality). The paper admits this on p. 17. Partly addressed.

The state $s_t$ splits agents into small groups called **matches**. Goods move only inside a match.

> p. 4 | "agents at t do not know what happens in other matches at date t"

**Definition 1.** An allocation gives each agent $j$ in a match of $J$ people a vector $c_t^j$. It is feasible if all entries are nonnegative and $\sum_j c_t^j-\sum_j y_t^j\in\sum_j Y_t^j$. Here the left side is what the match consumes minus what it was endowed with, and the right side is what it can produce. The match cannot consume more than it has plus what it makes.

Autarky utility is the best an agent can do alone: $u^\omega_{aut,t}=\max_{c\ge0}u^\omega(c)$ subject to $c-y_t^\omega\in Y_t^\omega$.

**(A1), no static gains.** In any match no feasible allocation makes everyone at least as well off as autarky and someone strictly better off. Any trade must therefore be repaid later. Our helping game has this form: helping costs the helper 6 points and returns nothing in that meeting.

**(A2), no indirect contact.** Let $P_t(\omega)$ be $\omega$'s match at $t$ (including $\omega$). Define $Q_1(\omega)=P_1(\omega)$ and

$$Q_t(\omega)=\bigcup_{\nu\in P_t(\omega)}Q_{t-1}(\nu),$$

where $\nu$ runs over the people in $\omega$'s current match. So $Q_t(\omega)$ holds $\omega$, his partners now, their partners last period, and so on back. (A2): if $\nu\in P_t(\omega)$ then, with probability one, $Q_{t-1}(\omega)\cap Q_{t-1}(\nu)=\emptyset$.

> p. 5 | "serves to make as stark as possible the role of money and memory as sources of information about the past"

> [!why]
> Why A2? If two strangers shared a past partner they could ask that partner, and information would travel through people instead of through money or records. A2 shuts that channel. The paper says so.

> [!objection]
> How realistic is A2? In a continuum with random matching it holds trivially because $Q_t(\omega)$ has measure zero (p. 7). A2 must hold with probability one, so in a finite group it fails at once. In Bigoni et al.'s groups of 8, Reds meet only Blues and roles swap together every period, so your period-1 partner is again on the other side in period 2 and is your partner again with probability 1/4 (my arithmetic). Because $Q_t$ can at most double each period, it can cover all 8 people from period 3 on. The paper never discusses finite groups. The lab game and our LLM games are finite groups, so A2 fails in all their treatments, not only Memory. Not addressed.

**Examples (pp. 5 to 7).** The classic models fit the class, so the theorem is not about a toy. Overlapping generations: each agent lives two periods and the young meet the old, so A2 holds trivially. Turnpike: trading posts on a line, movers jump $2^{t-1}$ posts so partners share no history (the jump size is chosen only to give A2). Random matching (simplified Trejos and Wright): three types and goods, type $i$ makes good $i$ and wants good $i+1$, random pairs from a continuum.

## III. Money, memory and incentive-feasibility

### III.1 Adding money or memory

> p. 7 | "The per capita supply of money is fixed at M over time"

Holdings at the end of a period lie in a finite set $\Gamma\subset[0,\infty)$ containing 0. Newborns hold nothing. The initial stock is spread either by a deterministic rule $m_0(\omega)$ with per capita mean $M$, or (with infinitely many agents) by independent draws from a known measure $\mu$ with mean $M$.

**Definition 2.** Holdings $m_t^j\in\Gamma$ in a match are feasible if $\sum_j m_{t-1}^j\ge\sum_j m_t^j$, where $m_{t-1}^j$ is $j$'s holding before the match and $m_t^j$ after. Money can move within a match but not be created (the weak inequality allows destruction). The text extraction drops the sign; I checked the page image (p. 8) and it is $\ge$, total before at least total after.

> [!objection]
> Holdings in $\Gamma\subset[0,\infty)$ cannot be negative, and $\Gamma$ is finite, so there is also a cap. The floor is the scarcity rule of the Money treatment in Bigoni et al., and it excludes their Money Unconstrained (credit). The paper does not treat credit. Not addressed.

**Memory** replaces money by a record of every agent's past partners and the actions of both sides.

> p. 8 | "is unable to observe the entries in the record for any of his potential future trading partners"

> [!why]
> Why can't you read your future partners' records? He says only that "the reason for this limitation will become clear later". It is Example 3 below: with global information the money equilibrium breaks. The paper does answer, though late.

> [!check]
> Not resolved by the paper: how the memory economy learns the initial money holdings. The proof sets $Z_0(\omega)=m_0(\omega)$ and says $Z_t$ depends on "the initial moneyholdings" (p. 14), but the record on p. 8 lists only past partners and actions. If $m_0$ is a deterministic function of identity (the first method, p. 7 to 8), a strategy can build that function in (my inference). If holdings are random draws from $\mu$ (the second method), the memory agents cannot know the draws unless the record includes them. The paper does not say, and it never shows that $Z$ is "redundant", although it promises to argue so (p. 14).

> [!objection]
> The record is perfect, free, immediate and lists actions, not scores. Real records, and our score, are summaries that can be wrong. The theorem needs all those properties. See the open questions.

### III.2 No-commitment mechanisms

A **trading mechanism** says how people in a match act over $\Pi$ stages and what outcome follows (an outcome function from actions to a feasible allocation). Bargaining protocols and competitive exchange are examples. For equilibrium the paper takes perfect public equilibria (PPE), where strategies do not depend on private information.

> p. 9 | "restrict attention to perfect public equilibria"

His reasons: monetary random matching models usually focus on them, and by A2 and independence an agent's best response never depends on private information anyway. With money, holdings are public too; with memory, all actions of everyone in $Q_t(\omega)$ are.

**Definition 3.** A PPE is a strategy profile where (i) each action is weakly optimal at every information set given that others follow their strategies, and (ii) information sets differing only in private information get the same action.

First-best allocations depend only on technology, tastes and who is in the match, so a one-stage mechanism implements them (p. 10).

> p. 10 | "The additional friction that I consider is lack of commitment"

**Definition 4.** In a no-commitment mechanism every agent can always pick actions that guarantee any autarkic consumption and money holding he could reach alone, whatever others do.

> [!why]
> Why model no commitment as an exit option in every match? It stands for no courts and no contracts: anyone can walk away to autarky, so every allocation must beat autarky for everyone. This is Myerson's participation constraint. No further argument is given.

### III.3 Incentive-feasibility and the revelation principle

**Definition 5 (direct mechanism).** One stage. Each agent proposes a feasible allocation for the match and his own autarkic bundle. If all propose the same allocation it is implemented.

> p. 11 | "if they choose different allocations, then autarky is implemented"

**Proposition 1.** A PPE allocation of any no-commitment mechanism is a PPE allocation of the direct mechanism. Proof logic, case by case:

- *Neither money nor memory.* A lone deviator triggers autarky and gets at most $u^\omega_{aut,t}$ now. His future is unchanged because nothing he does is visible later, and the original allocation already gave him at least autarky.
- *Money.* A deviator gets autarky now and keeps the same holdings, hence the same continuation. That pair was available to him in the original mechanism, so he gains nothing.
- *Memory.* Play the original allocation if all earlier matches touching $Q_t(\omega)$ followed it, else propose autarky.

> p. 12 | "if any individual deviates, he gets autarky currently and forever"

That is no better than the original equilibrium.

> [!objection]
> The memory case assumes everyone in a match plays autarky if anyone in their $Q$ set once deviated, including people who were not harmed. Why would they? The direct mechanism supplies the answer: if the others propose autarky, any proposal ends in autarky, so autarky is a weak best response. Punishment costs nothing and is automatic. In an experiment it is neither: refusing to help a Blue with a bad score is a decision. The paper answers this only through its mechanism design.

**Definition 6.** An allocation is **incentive-feasible** if it occurs when all agents always play a PPE of the direct no-commitment mechanism.

> p. 13 | "I think of incentive-feasible allocations as being an exhaustive description of the allocations that the members of a society can achieve"

> [!question]
> Does incentive-feasible mean likely? No. It is the union over all equilibria, so a fragile contagion equilibrium counts like a robust one. It says nothing about learning, selection or mistakes.

## IV. The main result

### IV.1 Proposition 2 and its proof

Without money or memory nothing happens.

> p. 13 | "only nonautarkic allocations that offer static gains to trade are incentive-feasible"

By A1 there are none, so only autarky survives. Neither institution helps in every environment:

> p. 13 | "in a finite horizon environment, only autarky is incentive-feasible, regardless of whether money or memory is present"

(My gloss: backward induction. In the last period nobody has a future to protect, then the same holds one period earlier, and so on.)

> p. 14 | "Any incentive-feasible allocation in an environment with money is an incentive-feasible allocation"

Full statement: of the $K$ perishable goods in the same environment with memory.

**Proof, slowly.** Take an incentive-feasible allocation with money. It comes from a PPE $\sigma^{\text{money}}$ of the direct mechanism, where actions depend on who is in the match and their holdings $m$. Build a memory profile $\sigma^{\text{mem}}$:

1. Give each agent a bookkeeping number $Z_t(\omega)$. Start with $Z_0(\omega)=m_0(\omega)$. After each match set $Z_t$ to the holding the agent would have under the money equilibrium.
2. In a match, propose the goods split the money equilibrium prescribes, reading each person's $Z$ as his money holding.
3. If the history of everyone in $Q_t(\omega)$ is consistent with always following step 2, do it. Otherwise everyone proposes autarky.
4. $Z$ is a function of the recorded actions and initial holdings, so nobody needs to be shown it.

5. The path outcome equals the money outcome by construction. For incentives, a deviator is detected and gets autarky in every later match touching his history.

> p. 15 | "because agents could always choose moneyholdings equal to zero and an autarkic consumption vector"

The paper calls step 5 "trivial". This is my reconstruction, not the paper's text. Let $W_t(m)$ be an agent's equilibrium utility from date $t$ on in the money economy with holdings $m$, and $V_t^{aut}$ his utility from autarky forever from $t$. (a) In the money economy he may pick the autarkic bundle and holdings $0$ at every date (allowed by Definition 4, and $0\in\Gamma$), so equilibrium optimality gives $W_t(m)\ge V_t^{aut}$. Utility is bounded, so the repeated step converges. (b) In the memory economy a deviator gets at most $u^\omega_{aut,t}$ today, and every later match that reaches his history proposes autarky, so he gets at most $V_t^{aut}\le W_t(m)$. The path utility is $W_t(m)$ because he has the same information about future matches (p. 15, the paper's second reason). So no deviation pays. The paper's own sentence covers only (a).

> [!objection]
> The memory strategy copies money's rules, scarcity included: $Z$ is defined as the holding the money equilibrium would give, so it stays in $\Gamma$ (floor at zero, finite cap) and total $Z$ cannot grow. On p. 17 the paper says a giver's balance does not rise if the receiver's was zero. So the memory that copies money is a ledger with a built-in scarcity rule, not a free score. The proof is a simulation argument: memory can imitate money. That does not show money "is" memory in the sense of being nothing more.

### IV.2 Three examples

**Example 1 (OG): equality.** Each initial old agent holds one token. An allocation is incentive-feasible with money exactly when it gives each agent a pair $(c^y,c^o)$ with $u(c^y,c^o)\ge u(y_1,y_2)$, $c^y\ge0$, $c^o\ge y_2$ and $c^y+c^o\le y_1+y_2$ (equation 1, p. 15; I checked the signs on the page image). Here $c^y$ and $c^o$ are consumption young and old, $y_1,y_2$ are the endowments, and $u(y_1,y_2)$ is autarky utility.

> p. 15 | "an allocation is incentive-feasible in this environment with money if and only if it gives"

Money strategy: if old agent $j$ holds one token the pair writes down the allocation, otherwise autarky. Memory strategy: go along if all earlier agents labelled $j$ did.

The same holds for the turnpike (p. 16).

**Example 2 (random matching): memory strictly better.** The efficient allocation has type $i+1$ give type $i$ the amount $y^*$ with $u'(y^*)=1$ whenever matched, where $u'$ is marginal utility. With memory and large $\beta$ a standard folk theorem argument supports it.

> p. 16 | "agents who produce must be offered an increase in future utility relative to those who were similarly situated"

But the efficient allocation gives the same expected utility after every match, so it cannot be incentive-feasible with money (the paper credits this argument to Neil Wallace). My gloss, not the paper's: money can punish a non-producer only by changing what he later receives, and the efficient allocation does not change what anyone receives. Memory rewards nothing and only threatens exclusion.

> [!why]
> Why does this matter for us? It is the case nearest to our helping game: gift exchange among strangers with no static gain. Even in theory, memory sustains full cooperation by threat alone, with no reward ledger. So the theorem allows memory to tie or beat money, and a lab result that money beats a record is not something the theorem predicts.

> [!objection]
> The example needs a continuum and large enough $\beta$; the paper gives no threshold for a finite group with a stopping rule. Not addressed.

**Example 3: too much memory.** An OG-style economy where everyone lives four periods and one cohort has different tastes. The youngest meet the oldest at random, the two middle cohorts are matched deterministically. The money holdings are $\Gamma=\{0,1\}$, and half of the three oldest cohorts start with a token. With $u(x)=x^{1/4}$ the paper gives $y^*=0.15$ and $y^{**}=0.05$ (p. 18); I checked that the four inequalities there hold for these numbers. A money equilibrium exists where an old agent with a token gets $y^*$ of output from the young agent he meets. The exceptional cohort, born at date $t$, still produces because its members think there is a one half chance their future partner will accept their token.

> p. 19 | "half of the youngest cohort knows that they will be matched with someone who will not produce next period"

With global memory half of that cohort learn that their partner will not accept a token and refuse, so the allocation collapses.

> [!objection]
> More information destroys an equilibrium, because uncertainty about the partner is what kept the exceptional cohort producing. This explains the proof's limit on memory. It is a theory result, not a prediction about prompts.

### IV.3 Robustness (pp. 16 to 18)

A1 is not used in the proof; it only makes money and memory matter (p. 16).

A2 and independence of $s_t$ are needed.

> p. 16 | "a major reworking of the theory is probably necessary"

Transitory information asymmetries are conjectured to be fine (a conjecture, not a proof); persistent ones need a changed definition of memory (p. 17). Money that gives a little utility is fine, so useless money is not a knife-edge assumption.

Seeing only your own match is not enough, because a balance depends on partners, partners of partners, and so on.

> p. 17 | "the maker of a transfer of resources does not see an increase in his balance if the receiver's balance was zero"

And memory must be limited, as Example 3 shows.

## V. Conclusions

> p. 19 | "Money is technologically equivalent to a primitive version of memory"

The paper admits the limit.

> p. 19 | "Can we find a simply described technology that generates a smaller upper bound?"

The usual descriptions of money (store of value, medium of exchange, unit of account) are said to mislead about its technology.

Goods are perishable, and tokens do not lower transfer costs. They carry information about who gave and who received. A final remark cites Kocherlakota and Wallace (1998), where a record updated only rarely makes using both best.

> p. 20 | "may be optimal for such a society to use both memory and money"

> [!question]
> If money is a record, why keep it next to a good record? The offered answer is that records update with delay and tokens do not. That differs from the lab claim that money coordinates better even with an up-to-date record, which the paper neither models nor tests.

## What the paper does not show

- **Money is not shown worse than memory in practice.** Feasible means an equilibrium exists. People may fail to coordinate on the record's equilibria and find the token's easily. There is no theory of selection, learning or mistakes.
- **Imperfect records are not covered.** Memory is perfect, free and complete. A score, a noisy rating, a delayed or forgeable record is outside the theorem, though the abstract calls money "typically imperfect" memory.
- **Finite groups and short horizons are not covered.** A2 is essentially a continuum assumption, and with a finite horizon only autarky survives.
- **Money supply and credit get no result.** Proposition 2 holds for any fixed $M$ and any finite $\Gamma$ containing 0. Nothing is said about more tokens or credit.
- **The converse is not characterised.** Equality in Example 1, strict inclusion in Example 2, and a failure of the inclusion with too much memory in Example 3.
- **Boundedly rational agents are not covered.** Everyone computes a PPE with common knowledge and punishes without cost.
- **No behavioural prediction at all.** The theorem is an existence statement about sets of equilibrium outcomes. Seeing money beat a record in a lab cannot contradict it, and seeing them tie cannot confirm it (my inference, developed under "For our project").

> [!check]
> Not checked: I did not redo the turnpike check (the paper itself calls it "tedious but simple"). I did not read Kocherlakota and Wallace (1998), cited at p. 20.

## Questions it leaves open

1. **What does "feasible" mean versus what people coordinate on?** Feasible is the union over all PPE and counts fragile equilibria like robust ones. Best answer: tokens may be easier to coordinate on, because "help whoever pays" refers to something visible, while "refuse anyone with a bad record" needs a deliberate refusal. That is Bigoni et al.'s explanation and fits the theorem because the theorem is silent on selection. Evidence that would settle it: a record with the token's scarcity rule (a score floored at zero) and whether the gap closes. The lab already hints at the floor: in the explainer's step 4, humans with unconstrained (credit) tokens did worse than with Memory, and with the floor they did better.
2. **How strong is the full-history assumption?** Very strong. In a continuum $Q_t(\omega)$ is tiny; in a finite society it covers the whole group fast. The record must also be correct and free. Partial relief (my inference): only $Z_t$ matters for the equilibrium, so a trusted ledger of balances would do, which is money without physical tokens.
3. **What about a coarse record such as one score?** The theorem does not apply and the paper does not say. My reasoning: a plain sum loses what the equilibrium uses (whether the receiver could pay). A coarse score cannot tell a defector from someone who met an unlucky partner, so with errors contagion punishments hit the innocent. A token is checked in the match. Kocherlakota and Wallace (1998), cited at p. 20, is the right next read; I have not read it.
4. **Why is fiat money essential in some environments?** With no memory, no commitment and no static gain, autarky is the only outcome without money, while in the OG economy a token turns the old person's claim into something checked at the point of trade. The proof never uses the size of $M$. Once a record exists, essentiality vanishes.
5. **When does money fail to match memory?** In Example 2, for the reason in my gloss there: money cannot punish when the efficient allocation ignores holdings. The lab found money above a record score, which is the opposite direction. The two are consistent if the lab record is weaker than the paper's memory or the game falls outside A2. I think both hold.
6. **Can too much history hurt?** Example 3 says yes in theory. I would not claim a link to the behavioural memory curse in LLM agents.

## For our project

> [!ours]
> **Is "feasibility" the right lens for a lab experiment? Only partly (my argument).** The theorem says some memory equilibrium reproduces every money outcome. A behavioural result cannot refute an existence claim, because failing to see an equilibrium does not show it is absent. So money beating a record score contradicts nothing: it says subjects did not coordinate on what the record allows. What a lab can test is the extra assumptions behind the theorem: players reach a perfect public equilibrium, the record is full, free and correct, and A2 holds. A test of "money is memory" would need (1) a memory treatment that is strategically the same game as money, meaning a ledger with the token's floor at zero and fixed total, shown in full; (2) matching close to A2, which a group of 8 cannot give; (3) a way to separate focal-point and coordination effects, for example allowing pre-play talk in both; (4) a prediction fixed beforehand. If the floored ledger matches money, the gap in Bigoni et al. came from the floor, and money acts as a ledger. If money stays ahead, something in the physical token matters beyond the record. Bigoni et al. call their study a first empirical test; I would call it a test of whether a coarse score matches tokens in practice.

> [!ours]
> **Their Memory treatment is not Kocherlakota's memory.** Red sees its own index and only whether the partner's index is positive. The theory's memory is the full action history of everyone in $Q_t(\omega)$. The index resembles the proof's $Z_t$ (up 1 on helping, down 1 when helped, total fixed), but the proof's $Z_t$ follows the money rule with a floor at zero. The lab index can go negative, so it corresponds to money with credit, which the paper does not cover. In our credit runs, letting balances go negative raised cooperation by 28 to 33 points on both models. A test nearer the theory would be a Memory index floored at zero. I suggest it as a possible later control, for approval, not as planned work.

> [!ours]
> **Our games violate A2.** Eight agents rematched every period share a history within a few periods in every treatment, and the public signal about whether all four pairs ended the same adds a common record. Do not call this the "too much memory" case of Example 3: there agents see their future partners' records, and ours see only the current partner's sign. Describe the experiment as inspired by the theory, not as a test of Proposition 2.

> [!ours]
> **Punishment is a decision for us and free in the theory.** For Red facing a Blue with a bad score, refusing is the profitable move that period (Red keeps 6 points instead of paying 6), so cooperation, not refusal, needs a belief about the future. Whether agents refuse badly scored Blues under Memory can be read from the decision logs, as a count of refusals by the partner's sign.

> [!ours]
> **What our results can say.** Money above Memory on both models (step 3, 8 reasoning agents: Gemma 22.9% against 7.8%, Qwen 21.6% against 15.3%) is neither a test of the theorem nor evidence against it. Credit raising cooperation is likewise outside the theorem, and group size and ticket supply ask what the paper leaves open. The network steps change who can meet whom, which is what A2 is about. Fixed neighbours meet again and again, so they move further from A2, and the network papers matter more there.

> [!ours]
> **A sentence for the talk (mine, within what the paper shows).** Kocherlakota proves that a free, perfect, public record is at least as good as tokens in what a society can in principle achieve. He does not say which is better in practice, in finite groups, with coarse scores, or for learners.

## How it connects

This 1998 paper links to nothing in the front matter: it cannot cite later work, and the later papers' own notes carry the links to it.

**Bigoni, Camera and Casari (2020).** The experiment we replicate, built to test money as a record (their note links it as `tests`). The helping game fits the paper's class only loosely: finite group, repeated matching, a public signal, a score as memory. Money beating Memory is compatible with the theorem, since the theorem bounds money from above.

**Ferraciolli et al. (2025).** Their note links here as `builds-on`. They use "token as social memory" loosely and ask what happens when tokens are plentiful and holding one signals less. Kocherlakota's proposition holds for any fixed supply and says nothing on this. One proves an inclusion, the other simulates dynamics.

**Liu et al. (2026), The memory curse.** Their note links here as `contrasts-with`. They report that showing LLM agents more rounds of play with the same partner lowers cooperation. That is a behavioural effect, a different mechanism from Example 3, where more information about future partners breaks an equilibrium. The contrast tells us not to read Kocherlakota's "memory" as "a long history in the prompt".
