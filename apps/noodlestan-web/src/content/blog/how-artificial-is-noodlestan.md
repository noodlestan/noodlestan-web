---
title: 'How Artificial Is Noodlestan?'
summary: 'How artificial is Noodlestan? The question is whether it is an artificial organisation, and if part of it is, what remains human and what the machines actually do.'
date: 2026-12-15
keywords:
  - principles
  - noodlestan
  - artificial
  - automation
  - determinism
---

How artificial is Noodlestan? The question is whether it is an artificial organisation, and if part of it is, what remains human and what the machines actually do.

The short answer: the ideas, intent, architecture and governance are human, the processes are artificial. The deeper cut is that the goal is to actually extract every deterministic operation out of the agent's scope and into software. Use AI as briefly as possible, and make it automate its own repeated work as soon as possible.

## The assumption that more agent work means more artificial work

An agent here works on units of work, and it is capable of almost everything involved: architecture, plans, documentation, implementation, tests, verification, even pushing to production.

But capability alone is a poor measure. Every time the agent invokes a tool — a piece of deterministic software — to achieve an outcome, the work leaves the agent realm again and returns to the land of energy efficiency and predictable outcomes.

## Processes are artificial, and deterministic parts want to be software

The ideas and intent are very human here, and so are the architecture and the governance. The processes are artificially driven: an AI agent reads instructions and acts on them. Inside those processes, a deterministic operation is a step with one correct outcome that can be specified once, made explicit, reproduced and performed independently of the agent performing it.

Our [home page](https://noodlestan.org/) states the working principle directly: for every artificial process, there should be a plan to decompose it and extract every deterministic operation into something explicit, reproducible and independent of the agent.

The first reason to extract those operations is cost. An agent that runs the same check, derivation or git operation in every session pays for the same context and reasoning again each time. Software pays for the operation once and then returns an exit code.

The second reason is consistency: a script, check or indexer produces the same result on the same inputs, while an instruction read by a model can be followed slightly differently on each run. The main principle here is to reserve the agent's judgement for deciding what to do, choosing when to invoke a tool, and interpreting what comes back.

## What we are extracting to software

Much of this is familiar practice rather than a new idea. You would not ask an agent to lint files when linters exist, or to test a program by hand when an agent can write unit and integration tests and run them. The same instinct, applied more widely, is the point: when an operation is deterministic and repeated, software should do it.

Workspace operations already sit in software: [Art Workspace CLI](https://github.com/noodlestan/art-works/blob/main/cli/workspace/README.md) clones, branches, links and checks repositories across the workspace, so the agent invokes one command instead of recollecting git commands checkout by checkout.

[Commons Peer](https://github.com/noodlestan/commons/blob/main/cli/peer/README.md) validates manifests, records and dependencies before changes land, returning a plain pass or fail instead of an agent re-deriving the same checks in every repository.

The [Registry](https://github.com/noodlestan/registry) is Noodlestan's published index of records and manifests: namespaces, repositories, projects, packages and dependency sets, served as JSON [view endpoints](https://github.com/noodlestan/registry/blob/main/knowledge/design/endpoints.md). The [Commons Indexer](https://github.com/noodlestan/commons/blob/main/cli/indexer/README.md) refreshes those views automatically, so publishing them is a deterministic write rather than data edited and curated by artificial hands.

But there is more. [Art MD](https://art-md.noodlestan.org/) lets agents and software treat Markdown files as a transport for structured data and records. We believe we can build an endless number of capabilities on top of this foundation: automated validation of data and references, bulk updates, the works.

Even if our first documentation efforts were done by agents curating documentation pages, the idea was, right from the start, to adopt the [Purrception](https://github.com/noodlestan/purrception) libraries to extract and generate documentation automatically. The [Art MD documentation](https://art-md.noodlestan.org/docs/api) is now entirely generated this way, and the model keeps evolving.

All of these (workspace CLI, peer, indexer, art-md, documentation extraction) started out as agent instructions, a skill file or equivalent. This is a very effective way to prototype a process but a very wasteful way to automate it.

## Human delegates to agents, agents delegate to software

The principle of artificial first and deterministic as soon as possible is being applied everywhere in the ecosystem.

While people are deciding what should exist, how it should be organised and how it should be governed, what remains with agents is mostly interpretation, judgement, and generation. Ideally, the generation side should be as narrow as possible and should delegate to deterministic software as soon as possible.

The extent to which deterministic extraction of processes can be pursued is still an open question, and the tools, conventions and ways of working are themselves part of the experiment.

So far, it has yielded very interesting results and compounded fast. The more software we write here, the faster and cheaper we write more and better software, and that is very encouraging.
