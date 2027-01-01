# Instructions: `verify-types-section-interfaces`

**Plan:** `astro-docs-constants-section`

**Iteration Id:** `verify-types-section-interfaces`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

This section describes how to report back to the delegator after completing the instruction.

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/verify-types-section-interfaces__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `verify-types-section-interfaces`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

This section lists the path variables used in this instruction file. All file references in this instructions file MUST use these variables — never bare filesystem paths.

| Variable     | Resolved Path                                               | Purpose                                          |
| ------------ | ----------------------------------------------------------- | ------------------------------------------------ |
| `$WORKSPACE` | Current working directory                                   | Workspace root directory.                        |
| `$PROJECT`   | `$WORKSPACE/checkouts/noodlestan-web`                       | Noodlestan Web monorepo checkout.                |
| `$PACKAGE`   | `$PROJECT/packages/astro-docs`                              | `@noodlestan/astro-docs` package being verified. |
| `$PLAN`      | `$PROJECT/_backlog/3-now/plan-astro-docs-constants-section` | This plan and its instructions.                  |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `verify-types-section-interfaces`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

`TypesSection` is proven, with fixture evidence, to render `interface` declarations returned by the widened `getEntityTypes` (`TypeDeclaration = TypeExpressionDeclaration | InterfaceDeclaration` in `@purrception/lang-ts@0.2.0`): heading anchor, description, member anchor and description, and serialized interface code. Only fix a component gap if the fixture proves one.

## Mandatory Reading

- Guide: `$PROJECT/_guide.md` — Setting Up, Verifying Completion.
- Guide: `$WORKSPACE/_guide.md` — Setting Up, Writing Commit Message, Verifying Completion.
- Conventions: TypeScript — `$PROJECT/node_modules/@noodlestan/conventions-typescript/art/index.md`.
- Conventions: Unit Tests — `$PROJECT/node_modules/@noodlestan/conventions-unit-tests/art/index.md`.
- Conventions: Commit Messages — `$WORKSPACE/knowledge/conventions/writing-commit-message.art`.
- Plan: `$PLAN/plan.md` — Evidence (interface rendering path), Findings, Decisions, and this iteration.
- Source: `$PACKAGE/src/components/TypesSection.astro` — prop type `TypeDeclaration[]`, `documentedMembers` structural cast `{ members?: Record<string, { optional?: boolean; description?: string }> }`, heading `id={declType.name}`, member anchor `id={`${declType.name}.${member.id}`}`.
- Source: `$PROJECT/node_modules/@purrception/lang-ts/src/declaration/types.ts` — `InterfaceDeclaration`, `InterfaceTypeNode` (`generic?`, `heritage?`, `members`), `TypeDeclaration`.
- Source: `$PACKAGE/test/astro/src/pages/index.astro` — fixture page extended here (already renders `ConstantsSection` from the previous iteration).
- Reference: `$PURRTRAIT/_backlog/6-plan/plan-code-renderer-constant-declarations/plan.md` — interface serialization spacing/generic fixes in `@purrtrait/lang-ts@0.0.13`.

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
npm run lint:fix # to fix formatting issues automatically
npm run lint # to report other issues (prettier, eslint, tsc --noEmit)
npm run build # astro build --root test/astro
npm run ci # lint, build, and test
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

Add an interface fixture and a type alias fixture to the astro-docs build fixture, render them through `TypesSection`, build, and assert the rendered HTML. Fix `TypesSection.astro` only if a gap is observed. No version bump.

- Step 1 / 5 — Add interface and type alias fixtures to the fixture page
- Step 2 / 5 — Build and verify the rendered interface HTML
- Step 3 / 5 — Fix `TypesSection` only if a gap is proven
- Step 4 / 5 — Run the noodlestan-web CI
- Step 5 / 5 — Commit `verify-types-section-interfaces`

## Steps

Run commands from `$PROJECT/` unless stated otherwise.

### Step `1 / 5` — Add interface and type alias fixtures to the fixture page

In `$PACKAGE/test/astro/src/pages/index.astro`:

- Extend the type-only import from `@purrception/lang-ts` to `import type { ConstantDeclaration, InterfaceDeclaration, TypeExpressionDeclaration } from '@purrception/lang-ts';` (keep `ConstantDeclaration` from the previous iteration).
- Add `TypesSection` to the existing import from `../../../../src/index.ts`.
- Add fixtures:

```ts
const types: (InterfaceDeclaration | TypeExpressionDeclaration)[] = [
  {
    at: 'fixture.ts#ArtCodec',
    lang: '@purrception/lang-ts',
    name: 'ArtCodec',
    private: false,
    kind: 'interface',
    node: {
      description: 'Parses markdown to an ArtDocument and serializes it back.',
      members: {
        parse: {
          description: 'Parses markdown into a document.',
          type: { kind: 'ref', ref: 'ParseResult' },
        },
        options: {
          optional: true,
          type: { kind: 'primitive', primitive: 'string' },
        },
      },
    },
  },
  {
    at: 'fixture.ts#UserProps',
    lang: '@purrception/lang-ts',
    name: 'UserProps',
    private: false,
    kind: 'type',
    node: {
      kind: 'object',
      members: {
        name: { type: { kind: 'primitive', primitive: 'string' } },
      },
    },
  },
];
```

- Render `<TypesSection types={types} />` in the body (after `<ConstantsSection constants={constants} />`).
- Keep the existing `DocsBreadcrumbs`, `EntitiesSection`, and `ConstantsSection` renders intact.

### Step `2 / 5` — Build and verify the rendered interface HTML

From `$PACKAGE/`:

```bash
npm run build
```

Verify the built fixture (`$PACKAGE/test/astro/dist/index.html`) contains the interface heading anchor, description, member anchor, member description, and serialized code. Run from `$PACKAGE/`:

```bash
node --input-type=module -e "
import { readFileSync } from 'node:fs';
const html = readFileSync('test/astro/dist/index.html', 'utf8');
const text = html
  .replace(/<[^>]+>/g, '')
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/&#x3C;/g, '<')
  .replace(/&#x3E;/g, '>');
for (const expected of [
  'ArtCodec',
  'Parses markdown to an ArtDocument and serializes it back.',
  'parse',
  'Parses markdown into a document.',
  'interface ArtCodec { parse: ParseResult; options?: string; }',
  'UserProps',
  'type UserProps = { name: string; }',
]) {
  if (!text.includes(expected)) {
    console.error('Missing text:', expected);
    process.exit(1);
  }
}
for (const anchor of ['<h3 id=\"ArtCodec\">', '<li id=\"ArtCodec.parse\">', '<h3 id=\"UserProps\">']) {
  if (!html.includes(anchor)) {
    console.error('Missing anchor:', anchor);
    process.exit(1);
  }
}
console.log('Types fixture HTML OK');
"
```

Expected output: `Types fixture HTML OK`. Record the command output in your report.

- If the serialized interface text differs from `interface ArtCodec { parse: ParseResult; options?: string; }`, verify whether the difference comes from `@purrtrait/lang-ts` version installed in `$PROJECT` (must be `0.0.13` through `@purrtrait/astro-components@0.0.2`) or from `TypesSection`. If the installed packages are wrong, STOP and REPORT A BLOCKER with the versions.

### Step `3 / 5` — Fix `TypesSection` only if a gap is proven

- Expected: NO source change to `$PACKAGE/src/components/TypesSection.astro`.
- If the verification in Step 2 proves a gap inside `TypesSection` (for example, interfaces filtered out, heading missing, or members not listed), fix only that gap in `$PACKAGE/src/components/TypesSection.astro`, re-run Step 2, and record the gap and fix in your report with before/after output.
- Do NOT change `TypesSection` for cosmetic reasons or refactor it.

### Step `4 / 5` — Run the noodlestan-web CI

From `$PACKAGE/`:

```bash
npm run lint:fix
npm run lint
npm run build
npm run ci
```

From `$PROJECT/`:

```bash
npm run ci
npm run peer:check
```

All commands must pass. If a failure cannot be fixed within this iteration's scope, REPORT A BLOCKER with the failing output.

### Step `5 / 5` — Commit `verify-types-section-interfaces`

---

#### Commit: `verify-types-section-interfaces`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```text
test(astro-docs): Cover interface declarations in the TypesSection fixture.
```

Stage only `packages/astro-docs/test/astro/src/pages/index.astro` (plus `packages/astro-docs/src/components/TypesSection.astro` only if Step 3 proved and fixed a gap). Nothing else may be staged.

RULE: The commit message MUST be used verbatim. Do not add, remove, or reword any line.

## Final Verification

- Verify that the commit was created and NOT pushed according to the commit policy (`NOPUSH`).
- Verify the fixture page renders `TypesSection` with both an `interface` (`ArtCodec`) and a `type` (`UserProps`) declaration.
- Verify the built HTML contains `<h3 id="ArtCodec">`, `<li id="ArtCodec.parse">`, the interface description and member description, and the serialized interface text; include the command output in the report.
- Verify whether `TypesSection.astro` was changed: either unchanged (no gap) or changed only for a proven gap, with before/after evidence in the report.
- Verify `npm run ci` and `npm run peer:check` pass at `$PROJECT/` root, and no package version was changed in this iteration.
- Execute the **Verifying Completion** step as defined in the "Operating Instructions" section.
- Report according to the "How to Report Back to the Delegator" instructions.
