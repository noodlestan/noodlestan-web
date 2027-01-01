# Instructions: `release-astro-docs`

**Plan:** `astro-docs-constants-section`

**Iteration Id:** `release-astro-docs`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

This section describes how to report back to the delegator after completing the instruction.

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/release-astro-docs__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `release-astro-docs`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

This section lists the path variables used in this instruction file. All file references in this instructions file MUST use these variables — never bare filesystem paths.

| Variable     | Resolved Path                                               | Purpose                                               |
| ------------ | ----------------------------------------------------------- | ----------------------------------------------------- |
| `$WORKSPACE` | Current working directory                                   | Workspace root directory.                             |
| `$PROJECT`   | `$WORKSPACE/checkouts/noodlestan-web`                       | Noodlestan Web monorepo checkout.                     |
| `$PACKAGE`   | `$PROJECT/packages/astro-docs`                              | `@noodlestan/astro-docs` package released as `0.0.2`. |
| `$PLAN`      | `$PROJECT/_backlog/3-now/plan-astro-docs-constants-section` | This plan and its instructions.                       |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `release-astro-docs`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

`@noodlestan/astro-docs@0.0.2` is prepared as a release (version, CHANGELOG entry, synced lockfile, verified pack contents), committed but NOT published. Publishing pauses for the user before the artificials-web plan executes (`apps/art-md-web` pins `@noodlestan/astro-docs`).

## Mandatory Reading

- Guide: `$PROJECT/_guide.md` — Setting Up, Verifying Completion.
- Guide: `$WORKSPACE/_guide.md` — Setting Up, Writing Commit Message, Verifying Completion.
- Conventions: Commit Messages — `$WORKSPACE/knowledge/conventions/writing-commit-message.art`.
- Plan: `$PLAN/plan.md` — Evidence, Decisions, and this iteration.
- Reference: `$PACKAGE/package.json` — current version `0.0.1` and `files` list.
- Reference: `$PACKAGE/CHANGELOG.md` — current `## 0.0.1` entry and changelog style.
- Reference: `$PACKAGE/_records/package.art` and `$PACKAGE/_records/npm-deployment.art` — deployment records (already `Published: true` / `DEPLOYED`).

- RULE: You MUST follow any links under `## Mandatory Reading` sections found in the listed files.
- RULE: If you are unable to read a file linked under `## Mandatory Reading` you must stop and REPORT A BLOCKER.

---

## Operating Instructions

### Setting Up

**Purpose:** Prepare the execution environment.

**Instructions:** (From `$PROJECT/_guide.md`)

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
npm run ci # lint, build, and test
npm pack --dry-run # verify package contents
```

From `$PROJECT/`:

```bash
npm run ci # prettier check + turbo run ci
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

## Changes

Prepare the `@noodlestan/astro-docs` `0.0.2` release with a CHANGELOG entry, a synced lockfile, and verified pack contents. Do NOT publish (publish pause).

- Step 1 / 5 — Bump `@noodlestan/astro-docs` to `0.0.2` and add the CHANGELOG entry
- Step 2 / 5 — Refresh the lockfile and verify pack contents
- Step 3 / 5 — Commit `release-astro-docs`
- Step 4 / 5 — Verify the publish pause
- Step 5 / 5 — Report the user publish gate

## Steps

Run commands from `$PROJECT/` unless stated otherwise.

### Step `1 / 5` — Bump `@noodlestan/astro-docs` to `0.0.2` and add the CHANGELOG entry

- In `$PACKAGE/package.json`: set `"version": "0.0.2"` (from `0.0.1`).
- In `$PACKAGE/CHANGELOG.md`: add a new section above `## 0.0.1`:

  ```md
  ## 0.0.2

  ### Added

  - **Constants section** — `ConstantsSection.astro` renders `ConstantDeclaration[]` with a public/private split, `<h3 id={name}>` anchors for `{@link}` fragments, `JsDocBlock` descriptions/tags, and signature-only `CodeBlock` code. Exported from the components barrel.

  ### Changed

  - **Dependency pins** — `@purrtrait/astro-components` `0.0.2`; devDependency `@purrception/lang-ts` `0.2.0`.
  ```

- Verify `$PACKAGE/_records/package.art` still matches the shipped package (`Published: true`, `Deployment: NPM Package Deployment: Astro Docs`, canonical name `@noodlestan/astro-docs`) and `$PACKAGE/_records/npm-deployment.art` has `Status: DEPLOYED`. If the record is accurate, leave it unchanged; if it drifted, report the drift in your report.

### Step `2 / 5` — Refresh the lockfile and verify pack contents

- From `$PROJECT/`: run `npm install` so `$PROJECT/package-lock.json` records the `packages/astro-docs` version `0.0.2`.
- From `$PACKAGE/`: run `npm pack --dry-run` and verify the file list contains only the package files (`package.json`, `LICENSE-MIT`, `README.md`, `CHANGELOG.md`, and files under `src/`) — no `test/`, no `dist/`, no fixture artifacts.
- From `$PACKAGE/`: run `npm run ci`; from `$PROJECT/`: run `npm run ci` and `npm run peer:check`.
- If any command fails and cannot be fixed within this iteration's scope, REPORT A BLOCKER with the failing output.

### Step `3 / 5` — Commit `release-astro-docs`

---

#### Commit: `release-astro-docs`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```text
release(astro-docs): 0.0.2.

- Add ConstantsSection for ConstantDeclaration[] with name anchors.
- Pin @purrtrait/astro-components@0.0.2 and @purrception/lang-ts@0.2.0.
```

Stage only `packages/astro-docs/package.json`, `packages/astro-docs/CHANGELOG.md`, and `package-lock.json`. Nothing else may be staged. Do not publish.

### Step `4 / 5` — Verify the publish pause

Confirm nothing was published (the new version must still be absent from npm):

```bash
npm view @noodlestan/astro-docs@0.0.2 version 2>&1 || true
```

It must fail with a not-found/404 response. RULE: Do NOT run `npm publish` in this iteration. The user publishes from `$PACKAGE/` (`npm publish`) after reviewing the commit, and the artificials-web plan starts only after `@noodlestan/astro-docs@0.0.2` is published.

### Step `5 / 5` — Report the user publish gate

In your report, state explicitly that `@noodlestan/astro-docs@0.0.2` is committed but NOT published and that the user must run `npm publish` from `$PACKAGE/` before the artificials-web plan pins it. Include the `npm view` 404 output as evidence.

## Final Verification

- Verify that the commit was created and NOT pushed according to the commit policy (`NOPUSH`).
- Verify `$PACKAGE/package.json` is `0.0.2`, `$PACKAGE/CHANGELOG.md` has the `## 0.0.2` section, and `$PROJECT/package-lock.json` is committed in sync (records `packages/astro-docs` version `0.0.2`).
- Verify `npm pack --dry-run` lists no `test/` or `dist/` artifacts and that `npm run ci` and `npm run peer:check` pass at the `$PROJECT/` root.
- Verify `@noodlestan/astro-docs@0.0.2` was NOT published (`npm view` 404).
- Execute the **Verifying Completion** step as defined in the "Operating Instructions" section.
- Report according to the "How to Report Back to the Delegator" instructions.
