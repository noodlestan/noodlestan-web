---
title: "Reading paths are the agent's runtime interface"
summary: "An external measurement of one person's year of Claude Code use found that 99.81% of tokens were input. This article uses that measurement as a prompt to examine the files an agent must read before it can do usable work."
date: 2026-12-08
keywords:
  - principles
  - context
  - documentation
  - tokens
  - knowledge
---

An external measurement of one person's year of Claude Code use found that 99.81% of tokens were input. This article uses that measurement as a prompt to examine the files an agent must read before it can do usable work.

## Input dominated one measured year of Claude Code use

On [myinventory.site](https://www.myinventory.site/blog/99-percent-of-claude-code-tokens-are-input), the author reports 60,163 requests, 24.08 billion input tokens and 46.4 million output tokens over about a year of Claude Code use. The author warns that this result does not generalise: it covers one person, mostly two models, and Rust and TypeScript work.

Each request re-sends the context accumulated so far: instructions, files already read, tool output and conversation history. When guides duplicate one another, overviews bury the entry points, or mandatory reading pulls in material a task does not need, the agent pays for that material on request after request.

## Treat overviews, guides and records as the agent's runtime interface

A reading path is the ordered set of files an agent is told to load before and during a task. In this workspace, that path starts with the workspace guide, the project guide and its writing-articles section, then the guides that section registers. The same path carries overviews and records: the `art-md` repository's `knowledge/overview.md` introduces its packages and how documents travel through them, and a project's `_records/project.art` states its purpose, owner and repository. Build paths get scripts and checks.

The proposal is to give reading paths comparable checks: how much they ask an agent to read, where they duplicate one another, and whether each link still leads to the right next step.

## Maintaining reading paths like build paths, within limits

Maintaining a reading path means:

1. Keep the first files short and routing: state the scope of the repo and point to the next file to read, rather than reproducing that file's contents.
2. Split mandatory reading from material fetched only when a task needs it, so a routine edit does not pay for every guide in the kit.
3. Remove duplication when a guide changes, and check that links and named mechanisms still resolve to current files.
4. Measure input tokens for comparable sessions before and after a change, instead of assuming a shorter guide saved anything.

On the external measurement, curating input addresses the share where almost all tokens were spent, while a shorter output alone would leave that share untouched. No reading path removes the context a task genuinely needs, and this article has no token measurement of its own.

A ratio from one person's Claude Code use can justify measuring a reading path. By itself, it does not show that any particular edit has paid for itself.
