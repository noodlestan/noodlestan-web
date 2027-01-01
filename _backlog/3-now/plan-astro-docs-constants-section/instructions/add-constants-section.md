# Instructions: `add-constants-section`

**Plan:** `astro-docs-constants-section`

**Iteration Id:** `add-constants-section`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

This section describes how to report back to the delegator after completing the instruction.

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/add-constants-section__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `add-constants-section`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

This section lists the path variables used in this instruction file. All file references in this instructions file MUST use these variables — never bare filesystem paths.

| Variable       | Resolved Path                                               | Purpose                                                             |
| -------------- | ----------------------------------------------------------- | ------------------------------------------------------------------- |
| `$WORKSPACE`   | Current working directory                                   | Workspace root directory.                                           |
| `$PROJECT`     | `$WORKSPACE/checkouts/noodlestan-web`                       | Noodlestan Web monorepo checkout.                                   |
| `$PACKAGE`     | `$PROJECT/packages/astro-docs`                              | `@noodlestan/astro-docs` package being changed.                     |
| `$PLAN`        | `$PROJECT/_backlog/3-now/plan-astro-docs-constants-section` | This plan and its instructions.                                     |
| `$PURRCEPTION` | `$WORKSPACE/checkouts/purrception`                          | Purrception checkout — source of `@purrception/lang-ts@0.2.0`.      |
| `$PURRTRAIT`   | `$WORKSPACE/checkouts/purrtrait`                            | Purrtrait checkout — source of `@purrtrait/astro-components@0.0.2`. |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `add-constants-section`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

`@noodlestan/astro-docs` ships `ConstantsSection.astro` for `ConstantDeclaration[]` mirroring `TypesSection.astro`: a public/private split with `<h2>Constants</h2>` and `<h2>Private Constants</h2>`, per-constant `<h3 id={name}>` anchors (raw name so `{@link mdast#BLOCK_TYPES}` resolves to `#BLOCK_TYPES`), `JsDocBlock` over `constant.node`, and `CodeBlock` over `[constant]` for signature-only code. The component is exported from the components barrel, the package pins `@purrtrait/astro-components@0.0.2` and dev-dependency `@purrception/lang-ts@0.2.0`, and the Astro build fixture renders public and private constants successfully.

## Mandatory Reading

- Guide: `$PROJECT/_guide.md` — Setting Up, Verifying Completion.
- Guide: `$WORKSPACE/_guide.md` — Setting Up, Writing Commit Message, Verifying Completion.
- Conventions: TypeScript — `$PROJECT/node_modules/@noodlestan/conventions-typescript/art/index.md`.
- Conventions: Unit Tests — `$PROJECT/node_modules/@noodlestan/conventions-unit-tests/art/index.md`.
- Conventions: Commit Messages — `$WORKSPACE/knowledge/conventions/writing-commit-message.art`.
- Plan: `$PLAN/plan.md` — Summary, Evidence, Findings, Decisions, and this iteration.
- Reference: `$PACKAGE/src/components/TypesSection.astro` — the exact structure to mirror (public/private filters, heading ids, `JsDocBlock` + `CodeBlock`, private suffix).
- Reference: `$PACKAGE/src/components/FunctionsSection.astro` — sibling section conventions.
- Reference: `$PACKAGE/src/components/index.ts` and `$PACKAGE/src/index.ts` — barrel export chain.
- Reference: `$PACKAGE/src/types.ts` — `DocsResolveLink`.
- Reference: `$PACKAGE/package.json` — exact pins to bump.
- Reference: `$PACKAGE/test/astro/src/pages/index.astro` and `$PACKAGE/astro.config.mjs` — build fixture and output location (`$PACKAGE/test/astro/dist/index.html`).
- Reference: `$PURRCEPTION/_backlog/4-next/plan-extraction-corrections/plan.md` — `ConstantDeclaration` / `ConstantTypeNode` contract.
- Reference: `$PURRTRAIT/_backlog/6-plan/plan-code-renderer-constant-declarations/plan.md` — constant serialization contract (`const NAME: Type`).

- RULE: You MUST follow any links under `## Mandatory Reading` sections found in the listed files.
- RULE: If you are unable to read a file linked under `## Mandatory Reading` you must stop and REPORT A BLOCKER.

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

Add `ConstantsSection` to `@noodlestan/astro-docs`, bump the two exact pins, and prove rendering through the Astro build fixture. No version bump (the release iteration owns versions).

- Step 1 / 7 — Bump the exact pins and verify the installed packages
- Step 2 / 7 — Create `ConstantsSection.astro`
- Step 3 / 7 — Export `ConstantsSection` from the components barrel
- Step 4 / 7 — Extend the Astro build fixture with constants
- Step 5 / 7 — Build and verify the rendered HTML
- Step 6 / 7 — Run the noodlestan-web CI
- Step 7 / 7 — Commit `add-constants-section`

## Steps

Run commands from `$PROJECT/` unless stated otherwise.

### Step `1 / 7` — Bump the exact pins and verify the installed packages

- In `$PACKAGE/package.json`:
  - under `dependencies`: set `"@purrtrait/astro-components": "0.0.2"` (from `0.0.1`);
  - under `devDependencies`: set `"@purrception/lang-ts": "0.2.0"` (from `0.1.1`).
- From `$PROJECT/`: run `npm install` to sync `$PROJECT/package-lock.json`.
- Verify the installed registry copies:
  - `$PROJECT/node_modules/@purrception/lang-ts/package.json` reports version `0.2.0` and its `src/declaration/types.ts` exports `ConstantDeclaration` and `ConstantTypeNode`;
  - `$PROJECT/node_modules/@purrtrait/astro-components/package.json` reports version `0.0.2`, its `dependencies` pin `@purrtrait/lang-ts` to `0.0.13`, and `node_modules/@purrtrait/astro-components` is a real directory, not a symlink.
  - If either package is not published at the required version, STOP and REPORT A BLOCKER with the npm error and versions.

### Step `2 / 7` — Create `ConstantsSection.astro`

Create `$PACKAGE/src/components/ConstantsSection.astro`:

```astro
---
import type { ConstantDeclaration } from '@purrception/lang-ts';
import CodeBlock from '@purrtrait/astro-components/components/CodeBlock.astro';
import JsDocBlock from '@purrtrait/astro-components/components/JsDocBlock.astro';

import type { DocsResolveLink } from '../types';

interface Props {
	constants: ConstantDeclaration[];
	resolveLink?: DocsResolveLink;
}

const { constants, resolveLink } = Astro.props;

const publicConstants = constants.filter(declConstant => !declConstant.private);
const privateConstants = constants.filter(declConstant => declConstant.private);
---

{publicConstants.length > 0 && (
	<section>
		<h2>Constants</h2>
		{publicConstants.map(declConstant => (
			<section>
				<h3 id={declConstant.name}>{declConstant.name}</h3>
				<JsDocBlock jsdoc={declConstant.node} resolveLink={resolveLink} />
				<CodeBlock lang="ts" nodes={[declConstant]} />
			</section>
		))}
	</section>
)}

{privateConstants.length > 0 && (
	<section>
		<h2>Private Constants</h2>
		{privateConstants.map(declConstant => (
			<section>
				<h3 id={declConstant.name}>{declConstant.name} (private)</h3>
				<JsDocBlock jsdoc={declConstant.node} resolveLink={resolveLink} />
				<CodeBlock lang="ts" nodes={[declConstant]} />
			</section>
		))}
	</section>
)}
```

- RULE: the anchor MUST be the raw `declConstant.name` (not suffixed with `(private)`), so `{@link module#BLOCK_TYPES}` resolves to `#BLOCK_TYPES` for both public and private constants, matching `TypesSection`.
- RULE: do NOT add a member list — `ConstantTypeNode` has no `members`.
- RULE: `JsDocBlock` receives `declConstant.node` (the node carries `description`, `tags`, `templateTags` via `JsDocData`); `CodeBlock` receives `nodes={[declConstant]}` (signature-only serialization is owned by purrtrait).

### Step `3 / 7` — Export `ConstantsSection` from the components barrel

In `$PACKAGE/src/components/index.ts`:

1. Update the comment from `// The five docs sections extracted from art-md-web.` to `// The six docs sections extracted from art-md-web.`
2. Add the export in alphabetical order with the other section exports:

```ts
export { default as ConstantsSection } from './ConstantsSection.astro';
```

No change is needed in `$PACKAGE/src/index.ts`, which already re-exports `./components`.

### Step `4 / 7` — Extend the Astro build fixture with constants

Update `$PACKAGE/test/astro/src/pages/index.astro`:

- Import `type { ConstantDeclaration } from '@purrception/lang-ts';` and add `ConstantsSection` to the existing import from `../../../../src/index.ts`.
- Add fixtures before the `---` closing fence:

```ts
const constants: ConstantDeclaration[] = [
  {
    at: 'fixture.ts#BLOCK_TYPES',
    lang: '@purrception/lang-ts',
    name: 'BLOCK_TYPES',
    private: false,
    kind: 'constant',
    node: {
      description: 'Block node types known to the parser.',
      type: {
        kind: 'ref',
        ref: 'Set',
        params: [{ kind: 'primitive', primitive: 'string' }],
      },
    },
  },
  {
    at: 'fixture.ts#INTERNAL_FLAGS',
    lang: '@purrception/lang-ts',
    name: 'INTERNAL_FLAGS',
    private: true,
    kind: 'constant',
    node: {
      description: 'Internal feature flags.',
      type: { kind: 'primitive', primitive: 'boolean' },
    },
  },
];
```

- Render `<ConstantsSection constants={constants} />` in the body (after `<EntitiesSection entities={entities} />`).
- Keep the existing `DocsBreadcrumbs` and `EntitiesSection` renders intact.

### Step `5 / 7` — Build and verify the rendered HTML

From `$PACKAGE/`:

```bash
npm run build
```

Then verify the built fixture (`$PACKAGE/test/astro/dist/index.html`) contains the constants section anchors and text. Run from `$PACKAGE/`:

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
  'Constants',
  'BLOCK_TYPES',
  'Block node types known to the parser.',
  'const BLOCK_TYPES: Set<string>',
  'Private Constants',
  'INTERNAL_FLAGS (private)',
]) {
  if (!text.includes(expected)) {
    console.error('Missing text:', expected);
    process.exit(1);
  }
}
for (const anchor of ['<h3 id=\"BLOCK_TYPES\">', '<h3 id=\"INTERNAL_FLAGS\">']) {
  if (!html.includes(anchor)) {
    console.error('Missing anchor:', anchor);
    process.exit(1);
  }
}
console.log('Constants fixture HTML OK');
"
```

Expected output: `Constants fixture HTML OK`. The raw anchor id must be `BLOCK_TYPES` and `INTERNAL_FLAGS`; the visible private label includes `(private)`. Record the command output in your report.

### Step `6 / 7` — Run the noodlestan-web CI

From `$PACKAGE/`:

```bash
npm run lint:fix
npm run lint
npm run ci
```

From `$PROJECT/`:

```bash
npm run ci
npm run peer:check
```

All commands must pass. If a failure cannot be fixed within this iteration's scope, REPORT A BLOCKER with the failing output.

### Step `7 / 7` — Commit `add-constants-section`

---

#### Commit: `add-constants-section`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```text
build(astro-docs): Add ConstantsSection component.

- Render constant declarations with name anchors, JSDoc, and signature-only code.
- Pin @purrtrait/astro-components@0.0.2 and @purrception/lang-ts@0.2.0.
```

Stage only `packages/astro-docs/package.json`, `packages/astro-docs/src/components/ConstantsSection.astro`, `packages/astro-docs/src/components/index.ts`, `packages/astro-docs/test/astro/src/pages/index.astro`, and `package-lock.json`. Nothing else may be staged.

RULE: The commit message MUST be used verbatim. Do not add, remove, or reword any line.

## Final Verification

- Verify that the commit was created and NOT pushed according to the commit policy (`NOPUSH`).
- Verify `$PACKAGE/package.json` pins `@purrtrait/astro-components` to `0.0.2` and devDependency `@purrception/lang-ts` to `0.2.0`.
- Verify `$PACKAGE/src/components/ConstantsSection.astro` exists and mirrors `TypesSection.astro` (public/private split, `h2` headings, `h3 id={name}`, `JsDocBlock`, `CodeBlock`, no member list).
- Verify `ConstantsSection` is exported from `$PACKAGE/src/components/index.ts` and therefore from `$PACKAGE/src/index.ts`.
- Verify the build fixture rendered public and private constants with raw-name anchors and `const BLOCK_TYPES: Set<string>` text; include the command output in the report.
- Verify `npm run ci` and `npm run peer:check` pass at `$PROJECT/` root, and no package version was changed in this iteration.
- Execute the **Verifying Completion** step as defined in the "Operating Instructions" section.
- Report according to the "How to Report Back to the Delegator" instructions.
