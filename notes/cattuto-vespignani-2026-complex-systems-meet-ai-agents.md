---
slug: cattuto-vespignani-2026-complex-systems-meet-ai-agents
read_depth: full
status: generated
links:
  - {to: arruda-gracia-lazaro-aleta-moreno-2026-collective-cooperation-without-individual-fidelity, relation: contrasts-with}
  - {to: regmi-et-al-2026-ai-agents-run-a-towns-economy, relation: contrasts-with}
---

# Computational models of complex systems meet AI agents

This is a four-page perspective, not a study. It has no experiments and no data (p. 4, data availability). Cattuto (ISI Foundation, Turin) and Vespignani (ISI, and Northeastern University, Boston) argue that complex-systems science suits AI agents, meaning language models that use tools and iterate. Their agent is not a simulated person inside a model. It is the operator of the simulator: it writes the configuration, runs the sweeps and reads the results. Most simulators were built for human users, so the authors propose six design rules for making them usable by agents. A reader might expect a paper on LLM agents as actors in an agent-based model. It is not that, and does not claim to be.

> p. 1 | "the agent as an external operator of a complex systems simulator"

> [!question]
> What must a simulator look like so that an LLM agent can run it well? The paper does not ask what LLM actors do to the validity of agent-based models, which is our question.

## Background and why complex systems fit

The paper names two existing uses of LLMs in this field and then says which one it takes up: a third, which "has received less attention" (p. 1).

> p. 1 | "replacing human agents in social or behavioral"

> p. 1 | "study LLM-based agents themselves"

The first is LLMs as synthetic actors inside simulations, which is our setting. The paper cites work on it (references 5 to 8, including generative agents and a survey) and treats it as established, not as a rival. The second applies complex-systems ideas to LLM agents. The authors argue the match is structural: micro rules, macro behaviour, parameter sweeps, and a loop of data, model and intervention.

> p. 1 | "most actionable complex systems science occurs when"

> [!claim]
> Complex-systems science is "a particularly favorable case" for AI agents (p. 1), because the space of interventions is "too large to explore analytically" and "too structured to sample at random".

> [!objection]
> The argument shows the workflow resembles what agents do. It does not show agents do it well, and no benchmark or run is reported. The authors call for benchmarks (p. 4). A second doubt is about the premise: a data, model, intervention loop with a big search space also describes climate or materials work, and the paper cites materials discovery as an analogue (p. 1). That complex systems are special is stated, not argued against those cases.

## Agent-in-the-loop workflows

The researcher keeps the question and the responsibility; the agent runs the loop. The authors say the gain is qualitative, not only speed: the agent plans a chain of simulations without the user specifying each step (p. 2).

> p. 2 | "systematic exploration of the intervention space"

> p. 2 | "confidently wrong result"

> [!objection]
> The paper treats risk more than in one line. It names misspecified goals, cites Messeri and Crockett on illusions of understanding (reference 15), requires that the scientist can "verify, direct, and take responsibility" (p. 2), and keeps an escape route to source code and custom scripts (p. 3). It notes a finding is firmer when a network model and an ordinary-differential-equation model agree (p. 1), and composability is meant to ease such multi-model runs (p. 3). It does not discuss selection: an agent that sweeps many interventions and reports the interesting one creates a multiple-comparisons problem, and a search over a model's perturbations also exploits the model's errors. Model agreement helps with the second, not the first.

## Six principles for agent-friendly interfaces

Introspection (the model describes its own parameters), declarative control (a validated YAML or JSON configuration, not code), statelessness (each call depends only on input files), structured queryable output, human-agent parity (one command-line interface for both) and composability (tools chain through shared files).

> p. 2 | "Human-Agent parity"

> [!why]
> Why a command-line interface and not the Model Context Protocol? The authors say a command line lets a human replay exactly what the agent did, which supports trust, while the protocol adds a translation layer and stateful servers (p. 2). This is an opinion, untested.

They add an "agent contract", a file named AGENT.md giving the library's conventions, improved by a second agent reviewing the first agent's logs.

> p. 3 | "agent-on-agent review"

## Worked example and path forward

The example is Epydemix, an epidemic-modelling library, wrapped by a thin layer so old code still works (p. 3). The authors say the cost of making a library agent-ready is limited, and that readiness can be tested: an agent given only a natural-language request and the contract should produce reproducible results.

> p. 3 | "thin layer"

> [!objection]
> No result is shown. The paper points to a repository and a preprint (reference 18), so "the cost is limited" is asserted, not measured, and the readiness test is not run.

The close asks for shared conventions and community benchmarks. The authors call the shift inevitable and want it on the community's terms.

> p. 4 | "not one that can be delegated"

## What the paper does not show

- Any evidence that agents drive simulators well, or better than a human.
- Anything about LLMs as agents inside a model, where the actors' behaviour is the object of study. This is outside its scope, not a gap in it.
- Whether agent-driven sweeps change conclusions, or only speed.

## For our project

> [!ours]
> At Northeastern, where Vespignani works, present our work as the first direction the paper lists, not as a response to it. The paper covers who operates the simulator. We study LLMs as the actors inside it, so the question is validity: do the agents behave like the humans in the model? We compare against the human experiment with the same game and payoffs but wording of our own (explainer, "From the lab to a prompt"), and check decisions as well as group totals, as Arruda and coauthors do (explainer, step 3).

> [!ours]
> Do not claim our harness follows the six principles; the explainer does not document that. It does show the game code takes group size, ticket supply and a fixed network as parameters (explainer, step 6), the kind of sweep the paper imagines an agent operating. That is a remark about the setup, not a result.

> [!ours]
> A fair challenge: LLM actors are not calibrated, so why use them? We do not claim they stand in for people. We ask whether institutions that work for humans (a public score, a token) work for these agents, and where not. The explainer calls the carry-over from humans open.

## How it connects

Arruda et al. use LLM agents as actors on networks and compare them with human data. The perspective lists that direction and does not pursue it, so the two contrast: one asks whether the actors are valid, the other how the operator should drive the model.

Regmi et al. build a town economy of 100 LLM agents: a model with LLM actors, the first direction the perspective lists. The perspective does not engage with such work beyond listing it.
