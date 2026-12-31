# Plan: Astro-Docs Constants Section

**ID:** `astro-docs-constants-section`

**Status:** `DRAFT`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Skill:** `write-plan`

**Purpose:** Give the shared `@noodlestan/astro-docs` package a `ConstantsSection` component so documented constants render like types/functions, with name anchors for `{@link}` resolution.

**Description:** Draft skeleton (2026-12-31) from the Art MD three-layer docs audit (correction 4: `BLOCK_TYPES` undocumented, dead anchor). Cross-repo programme registered in `$ART_MD_PLANNING/_backlog/_parking-lot.md` (PENDING, "Programme — Extraction Corrections"). The website consumes astro-docs components from this repo (Plan: Componentize Docs), so the new `constant` kind needs its section here. Refinement is delegated planning work — see that entry for the assignment.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

## Summary

Mirror `TypesSection.astro` for `ConstantDeclaration`: public/private split, `<h3 id={name}>` anchor, `JsDocBlock` over the node, `CodeBlock` over the declaration. Also verify end-to-end that `TypesSection` renders interface declarations once `getEntityTypes` includes them (component change only if a gap is found).

## Context

### Upstream Work

| Kind        | Path                                                                                                           | Role                                                                  |
| ----------- | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Parking Lot | `$ART_MD_PLANNING/_backlog/_parking-lot.md` (PENDING, Extraction Corrections programme)                        | Cross-repo tracker + dependency order                                 |
| Audit       | `$ARTIFICIALS_WEB_PLANNING/_backlog/1-done/plan-non-module-entities/non-module-entities__audit-art-md-docs.md` | Correction 4 + interface render evidence                              |
| Milestone   | `checkouts/noodlestan-web/_roadmap/3-now/milestone-noodlestan-web-next/milestone.md` (`PLANNING`)              | Tracks this plan (item added on authoring)                            |
| Plan        | `checkouts/purrception/_backlog/4-next/plan-extraction-corrections/plan.md`                                    | Predecessor: `constant` kind + `ConstantDeclaration` type             |
| Plan        | `checkouts/purrtrait/_backlog/6-plan/plan-code-renderer-constant-declarations/plan.md`                         | Parallel: code-renderer serialization the `CodeBlock` here depends on |

## Scope

### (Scope) Package: astro-docs

- New `ConstantsSection.astro` component (props: `ConstantDeclaration[]` + optional `resolveLink`), exported from the package index alongside `TypesSection`/`FunctionsSection`.
- Pin bump for `@purrception/lang-ts` (constant type); publish pause after execution — the website plan consumes the published component.

### Out of Scope

- Declaration serialization itself (purrtrait plan), extraction/meta (purrception/purrfiles plans), website wiring (artificials-web plan).

## Work

### Next

Draft only. Next: contextualise and draft iterations/instructions with `write-plan` (delegated planning; assignment in the md parking lot programme entry), in parallel with the purrtrait plan once the purrception `constant` contract is drafted.

### Blockers

- `ConstantDeclaration` type must exist in a published `@purrception/lang-ts` before this plan executes.
