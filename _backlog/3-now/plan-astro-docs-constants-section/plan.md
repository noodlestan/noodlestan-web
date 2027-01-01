# Plan: Astro-Docs Constants Section

**ID:** `astro-docs-constants-section`

**Status:** `READY`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Give the shared `@noodlestan/astro-docs` package a `ConstantsSection` component so documented constants render like types and functions, with `id={name}` anchors for `{@link}` resolution, and verify `TypesSection` renders interface declarations from the widened `getEntityTypes`.

**Description:** Refined 2027-01-01 from the 2026-12-31 draft skeleton (Art MD three-layer docs audit, correction 4 and interface render evidence for correction 2). Consumes `@purrception/lang-ts@0.2.0` (`ConstantDeclaration` / `ConstantTypeNode`) and `@purrtrait/astro-components@0.0.2` (constant serialization through `@purrtrait/lang-ts@0.0.13`). Adds `ConstantsSection.astro` mirroring `TypesSection.astro`, extends the astro-docs build fixture to prove both constants and interfaces render, and releases `@noodlestan/astro-docs@0.0.2`; publishing pauses for the user before the artificials-web plan consumes the published package. Tracked by `milestone-noodlestan-web-next` Phase 3. Cross-repo programme registered in `$ART_MD_PLANNING/_backlog/_parking-lot.md` (PENDING, "Programme — Extraction Corrections").

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through iterations and commits with detailed instructions.

---

## Path Variables

This section lists the path variables used throughout the Plan file and its downstream work items. All file references in the Plan and downstream work items MUST use these variables — never bare filesystem paths.

| Variable                    | Resolved Path                         | Purpose                                                                           |
| --------------------------- | ------------------------------------- | --------------------------------------------------------------------------------- |
| `$WORKSPACE`                | Current working directory             | Workspace root directory.                                                         |
| `$PROJECT`                  | `$WORKSPACE/checkouts/noodlestan-web` | Noodlestan Web monorepo checkout where execution takes place.                     |
| `$PACKAGE`                  | `$PROJECT/packages/astro-docs`        | `@noodlestan/astro-docs` — shared docs section components package.                |
| `$PURRTRAIT`                | `$WORKSPACE/checkouts/purrtrait`      | Purrtrait checkout — source of `@purrtrait/astro-components@0.0.2`.               |
| `$ASTRO_COMPONENTS`         | `$PURRTRAIT/libs/astro-components`    | `@purrtrait/astro-components` — `CodeBlock.astro`, `JsDocBlock.astro`, and tests. |
| `$PURRCEPTION`              | `$WORKSPACE/checkouts/purrception`    | Purrception checkout — source of `@purrception/lang-ts@0.2.0`.                    |
| `$ARTIFICIALS`              | `$WORKSPACE/checkouts/artificials`    | Artificials planning repository.                                                  |
| `$ARTIFICIALS_WEB_PLANNING` | `$ARTIFICIALS/plan/artificials-web`   | Audit and milestone home.                                                         |
| `$ART_MD_PLANNING`          | `$ARTIFICIALS/plan/md`                | Cross-repo programme tracker.                                                     |
| `$DOMAINS`                  | `$WORKSPACE/.agents/domains`          | Agent domains (plans, work, commits, operations, ...).                            |

## Summary

Add `ConstantsSection.astro` to `@noodlestan/astro-docs` mirroring `TypesSection.astro` for `ConstantDeclaration[]`: public/private split, `<h2>Constants</h2>` / `<h2>Private Constants</h2>`, per-constant `<h3 id={name}>` anchors (so `{@link mdast#BLOCK_TYPES}` fragments resolve), `JsDocBlock` over `constant.node`, and `CodeBlock` over `[constant]` (signature-only serialization owned by purrtrait). Export it from the components barrel (re-exported by the package index). Bump the exact pins `@purrtrait/astro-components` to `0.0.2` and devDependency `@purrception/lang-ts` to `0.2.0`. Extend the astro-docs Astro build fixture to render public/private constants and to prove `TypesSection` renders an interface declaration and a type alias. Release `0.0.2` and pause for the user's `npm publish`.

## Context

This section describes the upstream sources, guides, knowledge, required skills, and mandatory reading that define and support the Plan.

### Upstream Work

| Kind        | Path                                                                                                                              | Role                                                                                                                   |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Parking Lot | `$ART_MD_PLANNING/_backlog/_parking-lot.md` (PENDING, "Programme — Extraction Corrections")                                       | Cross-repo tracker, dependency order, and assignment.                                                                  |
| Audit       | `$ARTIFICIALS_WEB_PLANNING/_backlog/1-done/plan-non-module-entities/non-module-entities__audit-art-md-docs.md` (corrections 1, 4) | Diagnosed missing `BLOCK_TYPES`, dead `{@link mdast#BLOCK_TYPES}` anchor, and interface render filter.                 |
| Milestone   | `$PROJECT/_roadmap/3-now/milestone-noodlestan-web-next/milestone.md` (`PLANNING`, Phase 3)                                        | Tracks this plan (item added on authoring).                                                                            |
| Plan        | `$PURRCEPTION/_backlog/4-next/plan-extraction-corrections/plan.md`                                                                | Predecessor: `constant` kind + `ConstantDeclaration` / `ConstantTypeNode`; releases `@purrception/lang-ts@0.2.0`.      |
| Plan        | `$PURRTRAIT/_backlog/6-plan/plan-code-renderer-constant-declarations/plan.md`                                                     | Parallel: serializes `constant` declarations and fixes interface layout; releases `@purrtrait/astro-components@0.0.2`. |
| Plan        | `$ART_MD_PLANNING/_backlog/4-next/plan-purrfiles-extraction-corrections/plan.md`                                                  | Extraction consumer emitting `constant` declarations from purrfiles meta.                                              |

### Required Skills

- `write-plan` — Refines the plan and produces implementation instructions.
- `render-template` — Renders plan and instruction artefacts.

### Domains

| Domain / Path                                 | Description                                                                  |
| --------------------------------------------- | ---------------------------------------------------------------------------- |
| Domain: Plans `$DOMAINS/plans/index.md`       | Planning lifecycle for contextualising, drafting, refining, and integrating. |
| Domain: Commits `$DOMAINS/commits/index.md`   | Commit blueprints, policies, and statuses.                                   |
| Domain: Packages `$DOMAINS/packages/index.md` | Publishable libraries and their deployment records.                          |

### Knowledge

::READ `$WORKSPACE/_guide.md` (Guide) — Defines workspace operations and commit conventions. Relevant for Setting Up, Writing Commit Message, Verifying Completion.
::READ `$PROJECT/_guide.md` (Guide) — Defines Noodlestan Web setup, conventions, and verification. Relevant for all iterations.
::READ `$PROJECT/node_modules/@noodlestan/conventions-typescript/art/index.md` (Conventions) — TypeScript conventions. Relevant for implementing and verifying.
::READ `$PROJECT/node_modules/@noodlestan/conventions-unit-tests/art/index.md` (Conventions) — Unit test conventions. Relevant for implementing and verifying.
::READ `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Conventions) — Commit message format. Relevant for commit steps.
::READ `$PACKAGE/src/components/TypesSection.astro` (Source) — The component structure to mirror: filters, anchors, JsDocBlock, CodeBlock, private section.
::READ `$PACKAGE/src/components/FunctionsSection.astro` (Source) — Sibling section shape and prop convention.
::READ `$PACKAGE/src/components/index.ts` (Source) — Components barrel to extend.
::READ `$PACKAGE/src/index.ts` (Source) — Package index; re-exports `./components` and `./types`.
::READ `$PACKAGE/src/types.ts` (Source) — `DocsResolveLink` prop contract.
::READ `$PACKAGE/package.json` (Source) — Exact pins to bump (`@purrtrait/astro-components`, devDependency `@purrception/lang-ts`).
::READ `$PACKAGE/test/astro/src/pages/index.astro` (Source) — The Astro build fixture page to extend.
::READ `$PACKAGE/astro.config.mjs` (Source) — Fixture root `./test/astro` and build output location.
::READ `$ASTRO_COMPONENTS/src/components/CodeBlock.astro` and `$ASTRO_COMPONENTS/src/components/JsDocBlock.astro` (Source) — Components `ConstantsSection` consumes.
::READ `$PURRCEPTION/_backlog/4-next/plan-extraction-corrections/plan.md` (Plan) — The `constant` model contract consumed here.
::READ `$PURRTRAIT/_backlog/6-plan/plan-code-renderer-constant-declarations/plan.md` (Plan) — `const <Name>: <Type>` serialization contract and interface spacing fix.

## Scope

This section describes the working scope coordinated by the Plan.

Add `ConstantsSection` to the shared `@noodlestan/astro-docs` package, prove it and `TypesSection` through the Astro build fixture, and release the package. Website wiring and D3 package-index sections are owned by the artificials-web plan.

### (Scope) Package: Astro Docs

**Record:** `$PACKAGE/_records/package.art`

**Role:** Owns shared documentation section components for all Noodlestan Astro sites; hosts `ConstantsSection` and the build fixture proving rendering.

**Partial:**

- `owner` — Project: Noodlestan Web
- `path` — `$PACKAGE/`
- `canonicalName` — `@noodlestan/astro-docs`

**Changes:**

- Create `$PACKAGE/src/components/ConstantsSection.astro` for `ConstantDeclaration[]`: public/private split, `<h3 id={name}>` anchors, `JsDocBlock` over `constant.node`, `CodeBlock` over `[constant]`.
- Export `ConstantsSection` from `$PACKAGE/src/components/index.ts` (and thereby from `$PACKAGE/src/index.ts`).
- Bump `@purrtrait/astro-components` from `0.0.1` to `0.0.2` (dependency) and `@purrception/lang-ts` from `0.1.1` to `0.2.0` (devDependency); sync `$PROJECT/package-lock.json`.
- Extend `$PACKAGE/test/astro/src/pages/index.astro` to render `ConstantsSection` (public + private) and `TypesSection` (interface + type alias), proving the build and rendered anchors/code.
- Release `@noodlestan/astro-docs@0.0.2` with a CHANGELOG entry.

**Dependencies:**

- Plan: Extraction Corrections (Purrception) — `@purrception/lang-ts@0.2.0` published.
- Plan: Code-Renderer Constant Declarations (Purrtrait) — `@purrtrait/astro-components@0.0.2` (and its `@purrtrait/lang-ts@0.0.13`) published.

## Execution Context

Execution occurs from `$WORKSPACE/`; all work is performed in the Noodlestan Web checkout `$PROJECT` on branch `main`, under `$PACKAGE/`. `@purrception/lang-ts@0.2.0` and `@purrtrait/astro-components@0.0.2` are exact registry pins (not workspace links), so execution is blocked until both are published. `@noodlestan/astro-docs` is currently `0.0.1`; publishing the prepared `0.0.2` is a user stop point before the artificials-web plan executes.

---

## Items:

| Iteration / Instructions                                                                                   | Status |
| ---------------------------------------------------------------------------------------------------------- | ------ |
| Iteration: Add Constants Section `./instructions/add-constants-section.md`                                 | `DONE` |
| Iteration: Verify Interface Rendering in Types Section `./instructions/verify-types-section-interfaces.md` | `DONE` |
| Iteration: Release Astro Docs 0.0.2 `./instructions/release-astro-docs.md`                                 | `DONE` |

### Iteration: Add Constants Section

**Id:** `add-constants-section`

**Status:** `READY`

**Purpose:** `@noodlestan/astro-docs` ships a `ConstantsSection` component that renders `ConstantDeclaration[]` with name anchors so `{@link}` fragments resolve.

**Description:** Bump the `@purrception/lang-ts` and `@purrtrait/astro-components` pins and refresh the lockfile, create `ConstantsSection.astro` mirroring `TypesSection.astro` for constants, export it from the components barrel, and extend the astro-docs build fixture to render public and private constants (with description and a `Set<string>` type), verifying the built HTML contains the anchors and signature-only code. No version bump (the release iteration owns versions).

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `./instructions/add-constants-section.md`

**Changes:**

- `$PACKAGE/package.json`: dependency `@purrtrait/astro-components` `0.0.1` → `0.0.2`; devDependency `@purrception/lang-ts` `0.1.1` → `0.2.0`.
- Create `$PACKAGE/src/components/ConstantsSection.astro`.
- Update `$PACKAGE/src/components/index.ts`: export `ConstantsSection` and update the section-count comment from five to six.
- Update `$PACKAGE/test/astro/src/pages/index.astro`: render `ConstantsSection` with a public `BLOCK_TYPES` constant (description, `Set<string>` type) and a private constant.
- Run `npm install` at `$PROJECT/` to sync `$PROJECT/package-lock.json`.

**Dependencies:**

- Plan: Extraction Corrections (Purrception) — `@purrception/lang-ts@0.2.0` published.
- Plan: Code-Renderer Constant Declarations (Purrtrait) — `@purrtrait/astro-components@0.0.2` published.

#### Commits:

| ID                      | Repository / Checkout / Branch       | Policy   | Hash      | Status      |
| ----------------------- | ------------------------------------ | -------- | --------- | ----------- |
| `add-constants-section` | Noodlestan Web / `$PROJECT` / `main` | `NOPUSH` | `41325e6` | `COMMITTED` |

##### Commit: `add-constants-section`

**Repository:** Noodlestan Web

**Message:**

```text
build(astro-docs): Add ConstantsSection component.

- Render constant declarations with name anchors, JSDoc, and signature-only code.
- Pin @purrtrait/astro-components@0.0.2 and @purrception/lang-ts@0.2.0.
```

### Iteration: Verify Interface Rendering in Types Section

**Id:** `verify-types-section-interfaces`

**Status:** `READY`

**Purpose:** Prove `TypesSection` renders interface declarations supplied by the widened `getEntityTypes` with no component change.

**Description:** Add an `InterfaceDeclaration` fixture (with description, optional member, and member description) plus a type alias fixture to a `TypesSection` call in the astro-docs fixture page; build; assert the output HTML contains the interface heading anchor, description, member anchor, and serialized interface. Fix `TypesSection.astro` only if a gap is observed.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `./instructions/verify-types-section-interfaces.md`

**Changes:**

- Update `$PACKAGE/test/astro/src/pages/index.astro`: render `TypesSection` with an interface fixture (`ArtCodec`) and a type alias fixture.
- Update `$PACKAGE/src/components/TypesSection.astro` only if the fixture proves a rendering gap (none expected; record evidence either way).

**Dependencies:**

- Iteration `add-constants-section`.

#### Commits:

| ID                                | Repository / Checkout / Branch       | Policy   | Hash      | Status      |
| --------------------------------- | ------------------------------------ | -------- | --------- | ----------- |
| `verify-types-section-interfaces` | Noodlestan Web / `$PROJECT` / `main` | `NOPUSH` | `9700ed3` | `COMMITTED` |

##### Commit: `verify-types-section-interfaces`

**Repository:** Noodlestan Web

**Message:**

```text
test(astro-docs): Cover interface declarations in the TypesSection fixture.
```

### Iteration: Release Astro Docs 0.0.2

**Id:** `release-astro-docs`

**Status:** `READY`

**Purpose:** Release `@noodlestan/astro-docs@0.0.2` containing `ConstantsSection` so downstream site plans can pin it.

**Description:** Bump the package version to `0.0.2`, add a CHANGELOG entry, verify the pack contents, commit with `NOPUSH`, and stop at the publish pause. Do not publish: the user runs `npm publish` from `$PACKAGE` before the artificials-web plan executes.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `./instructions/release-astro-docs.md`

**Changes:**

- `$PACKAGE/package.json`: version `0.0.1` → `0.0.2`.
- `$PACKAGE/CHANGELOG.md`: add `## 0.0.2` entry.
- Verify `$PACKAGE/_records/package.art` remains accurate (`Published: true`, `Deployment: NPM Package Deployment: Astro Docs`).

**Dependencies:**

- Iteration `add-constants-section`.
- Iteration `verify-types-section-interfaces`.

#### Commits:

| ID                   | Repository / Checkout / Branch       | Policy   | Hash      | Status      |
| -------------------- | ------------------------------------ | -------- | --------- | ----------- |
| `release-astro-docs` | Noodlestan Web / `$PROJECT` / `main` | `NOPUSH` | `1134d70` | `COMMITTED` |

##### Commit: `release-astro-docs`

**Repository:** Noodlestan Web

**Message:**

```text
release(astro-docs): 0.0.2.

- Add ConstantsSection for ConstantDeclaration[] with name anchors.
- Pin @purrtrait/astro-components@0.0.2 and @purrception/lang-ts@0.2.0.
```

## Work

### Next

Delegate Iteration: Add Constants Section (`add-constants-section`) once `@purrception/lang-ts@0.2.0` and `@purrtrait/astro-components@0.0.2` are published. After the release commit, pause for the user to publish `@noodlestan/astro-docs@0.0.2`; the artificials-web plan then pins it.

### Blockers

- `@purrception/lang-ts@0.2.0` must be published (purrception plan publish pause) before execution.
- `@purrtrait/astro-components@0.0.2` (and its `@purrtrait/lang-ts@0.0.13`) must be published (purrtrait plan publish pause) before execution.

---

## Operating Instructions

### Setting Up

**Purpose:** Prepare the execution environment.

**Instructions:** (From `$WORKSPACE/_guide.md` and `$PROJECT/_guide.md`)

Run from the `$WORKSPACE` root:

```bash
npm ci # to install workspace dependencies.
```

Run from the `$PROJECT` root:

```bash
npm ci # to install dependencies.
```

### Writing Commit Message

**Purpose:** Write standardized message according to context conventions.

**Instructions:** (From `$WORKSPACE/_guide.md`)

1. Read commit message conventions from `$WORKSPACE/knowledge/conventions/writing-commit-message.art`.
2. Write the message following the rules defined there.

### Verifying Step

**Purpose:** Confirms that a step is correct before continuing.

**Instructions:** (From `$PROJECT/_guide.md`)

From `$PACKAGE/`:

```bash
npm run lint:fix # to fix formatting issues automatically
npm run lint # to report other issues (prettier, eslint, tsc --noEmit)
npm run build # astro build --root test/astro
npm run ci # lint, build, and test
```

From `$PROJECT/`:

```bash
npm run ci # prettier check + turbo run ci across packages
npm run peer:check # enforces Noodlestan commons conventions
```

### Verifying Completion

**Purpose:** Confirms that the work item has been completed and satisfies its intended outcome.

**Instructions:** (From `$PROJECT/_guide.md`)

Runs automatically on pre-commit hook (from the repository root `$PROJECT/`):

```bash
npm run ci # lint, test and build
npm run peer:check # enforces Noodlestan commons conventions
```

---

## Coordination

### Not In Scope

- **Declaration serialization itself** — owned by `$PURRTRAIT/_backlog/6-plan/plan-code-renderer-constant-declarations/plan.md`; this plan consumes `@purrtrait/astro-components@0.0.2` as published.
- **Extraction and meta model** — owned by the predecessor plans (`$PURRCEPTION/_backlog/4-next/plan-extraction-corrections/plan.md`, `$ART_MD_PLANNING/_backlog/4-next/plan-purrfiles-extraction-corrections/plan.md`).
- **Website wiring and D3 package-index sections** — owned by `$ART_MD_PLANNING/_backlog/4-next/plan-extraction-corrections/plan.md` (art-md) and `$ARTIFICIALS_WEB_PLANNING/_backlog/4-next/plan-extraction-corrections/plan.md` (artificials-web).
- **Publishing the release** — the release iteration prepares and commits `@noodlestan/astro-docs@0.0.2`; the user publishes (`npm publish` from `$PACKAGE`).

### Evidence

- **Mirror pattern** — `$PACKAGE/src/components/TypesSection.astro` imports `TypeDeclaration` from `@purrception/lang-ts`, `CodeBlock` and `JsDocBlock` from `@purrtrait/astro-components/components/...`, and `DocsResolveLink` from `../types`; props are `{ types: TypeDeclaration[]; resolveLink?: DocsResolveLink }`; it splits `types.filter(declType => !declType.private)` and `.filter(declType => declType.private)`; public heading `<h2>Types</h2>`, private `<h2>Private Types</h2>`; each item is a `<section>` with `<h3 id={declType.name}>{declType.name}</h3>` (private shows `{name} (private)` with the same `id`), `<JsDocBlock jsdoc={declType.node} resolveLink={resolveLink} />`, and `<CodeBlock lang="ts" nodes={[declType]} />`. The `documentedMembers` list is type-specific and has no constant equivalent because `ConstantTypeNode` has only `type` plus `JsDocData`.
- **Package exports** — `$PACKAGE/src/index.ts` is `export * from './components'; export * from './types';`; `$PACKAGE/src/components/index.ts` currently exports exactly `DocsBreadcrumbs`, `EntitiesSection`, `EntitySummary`, `FunctionsSection`, and `TypesSection` (comment: "The five docs sections extracted from art-md-web."). Adding the export to the components barrel makes `ConstantsSection` available from the package index.
- **Exact pins** — `$PACKAGE/package.json` has `"@purrtrait/astro-components": "0.0.1"` in `dependencies` and `"@purrception/lang-ts": "0.1.1"` in `devDependencies`; `$PROJECT/package-lock.json` mirrors them. The installed registry copy of `@purrtrait/astro-components@0.0.1` depends on `@purrtrait/lang-ts@0.0.12`, which lacks the `constant` case; `0.0.2` is required for `CodeBlock` to serialize constants.
- **Fixture** — `$PACKAGE/test/astro/src/pages/index.astro` imports `../../../../src/styles/global.css` and `{ DocsBreadcrumbs, EntitiesSection } from '../../../../src/index.ts'`, and renders only those two components. `$PACKAGE/astro.config.mjs` sets `root: './test/astro'`, `srcDir: './test/astro'`, `outDir: './dist/'`, so the build writes `$PACKAGE/test/astro/dist/index.html` (verified present, 1860 bytes).
- **Interface rendering path** — in `@purrception/lang-ts@0.2.0`, `TypeDeclaration = TypeExpressionDeclaration | InterfaceDeclaration`; `InterfaceTypeNode` declares `members` (plus optional `generic`/`heritage` and the `JsDocData` fields). `TypesSection` reads `declType.node` as `{ members? }` and delegates code serialization to `CodeBlock` → `serializeDeclaration` → `@purrtrait/lang-ts`, which has a `case 'interface'` dispatching to `layoutInterfaceDeclaration`. No component change is expected; the fixture must prove heading, description, member anchor, and serialized interface in the built HTML.
- **Current versions** — `@noodlestan/astro-docs` is `0.0.1` (`$PACKAGE/package.json`); `$PACKAGE/_records/package.art` is `Published: true` with `Deployment: NPM Package Deployment: Astro Docs`; `$PACKAGE/_records/npm-deployment.art` has `Status: DEPLOYED`. Registry confirms `@noodlestan/astro-docs@0.0.1`, `@purrtrait/astro-components@0.0.1`, and `@purrception/lang-ts@0.1.1` are the current published versions.

### Findings

- **Constants need no member list** — `ConstantTypeNode` has only `{ type }` plus JSDoc; unlike `TypesSection`, there is no `documentedMembers` block.
- **Two pins move, for different reasons** — the `@purrception/lang-ts` devDependency bump supplies the `ConstantDeclaration` type; the `@purrtrait/astro-components` dependency bump supplies the runtime `constant` serialization inside `CodeBlock.astro` (via `@purrtrait/lang-ts@0.0.13`).
- **Verification is fixture-driven** — astro-docs has no unit-test runner (`"test": "echo none yet"`); the existing Astro build fixture (`npm run build` → `astro build --root test/astro`) is the package's verification path, matching how its components were originally extracted.
- **`TypesSection` private anchor** — the private section uses the same raw `id={declType.name}` as the public section; `ConstantsSection` mirrors this convention precisely.

### Decisions

- **Mirror `TypesSection` public/private split and anchor convention** — `<h2>Constants</h2>` and `<h2>Private Constants</h2>`, each item `<h3 id={constant.name}>` (private label `{name} (private)`, same id); the raw name anchor makes `{@link mdast#BLOCK_TYPES}` resolve to `#BLOCK_TYPES` (audit correction 4).
- **`JsDocBlock` over `constant.node` before `CodeBlock`** — matches `TypesSection` ordering and renders `description`/`tags` from `ConstantTypeNode`'s `JsDocData`; `CodeBlock` renders the signature-only code.
- **No member list in `ConstantsSection`** — the constant node has no members.
- **Export through `src/components/index.ts`** — `src/index.ts` already re-exports `./components`, so no change is needed there; update its comment to six sections.
- **Fixture assertions on built HTML** — grep `$PACKAGE/test/astro/dist/index.html` for `<h3 id="BLOCK_TYPES">`, `<h2>Constants</h2>`, `<h2>Private Constants</h2>`, the private constant heading, and serialized `const BLOCK_TYPES: Set<string>`; also assert interface heading `id="ArtCodec"` and its member anchor in iteration 2.
- **Release `@noodlestan/astro-docs@0.0.2`** — 0.x patch bump matching sibling packages' release history; exact pins updated in `package.json` and `package-lock.json`.

### Knowledge to Update

- `$PACKAGE/CHANGELOG.md` — `0.0.2` entry (done by the release iteration).

### Follow Ups

- **Refresh the astro-docs README component table** — `$PACKAGE/README.md` still says "The docs sections land in the next iteration."; update it to list all six components when documentation is next touched.
- **Website wiring** — `ConstantsSection` must be wired into the art-md/artificials-web pages by `$ARTIFICIALS_WEB_PLANNING/_backlog/4-next/plan-extraction-corrections/plan.md`.
- **Interface→type convention** — art-md may still convert interfaces to type aliases; `TypesSection` now proven with interfaces either way.

### Feedback

- None.
