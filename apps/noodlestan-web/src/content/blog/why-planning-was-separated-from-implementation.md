---
title: 'Why planning was separated from implementation'
summary: 'Roadmaps, backlogs and plans began in the same repositories as the code. They now live in planning repositories, and each migrated repository records where its planning repository is; this article covers the friction that prompted the move and describes the approach we are taking now.'
date: 2026-12-01
keywords:
  - principles
  - planning
  - repositories
  - knowledge
  - workflow
---

Roadmaps, backlogs and plans began in the same repositories as the code. They now live in planning repositories, and each migrated repository records where its planning repository is; this article covers the friction that prompted the move and describes the approach we are taking now.

## Why planning documents were moved out of the code repositories

Keeping planning documents in the code repositories caused friction. Replanning commits interleaved with delivery commits, so a repository's history mixed changes to plans with changes to code. Reviews carried both what shipped and what was thought about shipping. Code formatting rules could block a commit over a Markdown planning file that had to clear the same checks as source code.

Plans are revised whenever decisions change, and often several times before the described work ships. Code changes when the system changes, through code checks. In one shared repository, both kinds of change land in the same history and pass through the same tooling.

Planning the next iterations in parallel with implementing the current ones had already led us to experiment with separate checkouts and worktrees for planning and implementation. In practice we were already splitting planning artefacts from code and pushing and pulling to synchronise both sides, while still paying the other costs: noise, friction, blockers and polluted history.

## Where planning documents live now

Planning documents now live in a planning repository for each project or group of related projects. The [artificials](https://github.com/noodlestan/artificials) planning repository, for example, hosts [`plan/md`](https://github.com/noodlestan/artificials/tree/main/plan/md) for [Art MD](https://github.com/noodlestan/art-md) and [`plan/art-works`](https://github.com/noodlestan/artificials/tree/main/plan/art-works) for Art Works.

The `management` repository (currently private) holds the organisation-wide roadmap and incubation backlogs for ideas that have no dedicated home yet, and it does not collect every project's plans.

Documents that describe the system over time — overviews, guides, repository records and conventions, such as Art MD's [knowledge index](https://github.com/noodlestan/art-md/blob/main/knowledge/index.md) — stay with the code, so anyone checking out a repository still finds the material that explains what it is and how it works. Discovery is handled by the `artDependencies` field in the implementation repository's root [`package.json`](https://github.com/noodlestan/art-md/blob/main/package.json). Art MD declares a `planning` entry naming `noodlestan/artificials` and the directory `plan/md`; the planning package carries the reciprocal `implementation` entry back. Reciprocity is advisory: tooling warns on a one-sided declaration rather than blocking on it.

## What changes in practice

Replanning commits now land in the planning repository, implementation histories carry delivery work, and formatting rules in a code repository apply to code and system documentation without planning files triggering them. Finding a roadmap from a code checkout takes one lookup: read `artDependencies`, then open the repository and directory it names. The migration is still under way — some repositories keep their planning trees beside the code for now — and the lookup depends on the entry being present and accurate, so a missing or stale declaration leaves the plans harder to find.
