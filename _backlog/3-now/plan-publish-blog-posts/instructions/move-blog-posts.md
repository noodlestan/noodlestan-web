# Instructions: `move-blog-posts`

**Plan:** `publish-blog-posts`

**Iteration Id:** `move-blog-posts`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `$WORKSPACE/.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$WEB/_backlog/3-now/plan-publish-blog-posts/instructions/move-blog-posts__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `move-blog-posts`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable      | Resolved Path                                   | Purpose                                                  |
| ------------- | ----------------------------------------------- | -------------------------------------------------------- |
| `$WORKSPACE`  | Current working directory                       | Workspace root; sibling checkouts under `checkouts/`     |
| `$WEB`        | `$WORKSPACE/checkouts/noodlestan-web`           | Implementation repository; work and commit happen here   |
| `$APP`        | `$WEB/apps/noodlestan-web`                      | Astro application receiving the post copies              |
| `$MANAGEMENT` | `$WORKSPACE/checkouts/management`               | Source of the article texts; read-only in this iteration |
| `$READY`      | `$MANAGEMENT/artificials/content/blog/4-ready/` | The four READY source articles                           |

## Working Agreements

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `move-blog-posts`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Manually move the four READY management articles into `$APP/src/content/blog/`, one post at a time, stripped to pure content with frontmatter (`title`, `summary`, `date`, `keywords`), so later iterations can publish them. No script is created or run; the management sources are read, never edited.

## Mandatory Reading

- Guide: Noodlestan Web – `$WEB/_guide.md`
- Guide: Noodlestan Website – `$APP/_guide.md`
- Guide: Noodlestan Workspace – `$WORKSPACE/_guide.md`
- Convention: Writing Commit Message – `$WORKSPACE/knowledge/conventions/writing-commit-message.art`
- Convention: TypeScript – `$WEB/node_modules/@noodlestan/conventions-typescript/art/index.md`
- Layout: PageLayout – `$APP/src/layouts/PageLayout.astro`
- Styles: global.css (`main-section`/`markdown`) – `$WEB/packages/astro-components/src/styles/global.css`
- Source article 1 – `$READY/hello-world.md`
- Source article 2 – `$READY/how-artificial-is-noodlestan.md`
- Source article 3 – `$READY/reading-paths-are-the-agents-runtime-interface.md`
- Source article 4 – `$READY/why-planning-was-separated-from-implementation.md`
- RULE: You MUST follow any links under `## Mandatory Reading` sections found in the listed files.
- RULE: If you are unable to read a file linked under `## Mandatory Reading` you must stop and REPORT A BLOCKER.

---

## Operating Instructions

### Setting Up

Run from the `$WEB` root (monorepo): `npm ci` to install dependencies (only if `node_modules` is missing or stale).

### Verifying Step

Run from `$APP`: `npm run lint:fix`, then `npm run lint`, then `npm run build`. (In this iteration, Step 6 scopes the fix pass to the four new files first — see that step.)

### Verifying Completion

Run from the `$WEB` root before committing: `npm run ci` and `npm run peer:check`.

### Writing Commit Message

Read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` and use the exact message given in the commit step below. Do not invent types or scopes.

---

## Changes

- Step 1 / 7 — Prepare: confirm sources, destination empty, transformation defined
- Step 2 / 7 — Move `hello-world` (one post at a time, checked before the next)
- Step 3 / 7 — Move `how-artificial-is-noodlestan`
- Step 4 / 7 — Move `reading-paths-are-the-agents-runtime-interface`
- Step 5 / 7 — Move `why-planning-was-separated-from-implementation`
- Step 6 / 7 — Format and verify all four copies; run app and repo gates
- Step 7 / 7 — Commit `move-blog-posts`

## Steps

### Step `1 / 7` — Prepare

Goal: confirm the four sources exist, the destination is empty, and fix the per-post transformation used by Steps 2–5.

1. Run `npm ci` from `$WEB` only if `$WEB/node_modules` is missing.
2. Confirm all four sources exist: `$READY/hello-world.md`, `$READY/how-artificial-is-noodlestan.md`, `$READY/reading-paths-are-the-agents-runtime-interface.md`, `$READY/why-planning-was-separated-from-implementation.md`. If any is missing, STOP and REPORT A BLOCKER.
3. Confirm `$APP/src/content/blog/` does not exist yet, or exists and is empty. If it contains any file, STOP and REPORT A BLOCKER — do not overwrite anything.
4. The per-post transformation (applied identically in Steps 2–5):
   - Read the source in full. Its shape is: leading `# {Title}` line; preamble lines `**Purpose:** …`, `**Description:** …`, `**Titles:**` + one `- {Title}` list item, `**Length:** …`, `**Tags:** …`, `**Status:** READY`; then a blank line; then the body, whose first paragraph is the first non-empty paragraph after the `**Status:**` line.
   - `title` = the `#` heading text, validated against the single `Titles:` list item (they must match; if they differ, STOP and REPORT A BLOCKER for that post).
   - `summary` = the first body paragraph, verbatim.
   - `keywords` = the `**Tags:**` value split on commas, trimmed, **first five entries at most**, in source order.
   - `date` = the assigned date from the step table (sources carry no date).
   - Body = everything from the first body paragraph onward, verbatim, **without** the preamble and **without** the leading `#` title line (the post page renders `<h1>` from frontmatter). Keep every `##` section and all body text/links exactly as in the source. Do not edit the body for style.
   - Destination file shape (slug = source filename without `.md`):

     ```md
     ---
     title: '{title}'
     summary: '{first body paragraph, verbatim, on one line}'
     date: { YYYY-MM-DD }
     keywords:
       - { keyword }
     ---

     {body verbatim from the first body paragraph; no `#` title line}
     ```

   - `title` and `summary` are always written as **double-quoted** YAML scalars — never single-quoted. This is load-bearing: in single-quoted YAML an apostrophe must be doubled, and source text contains apostrophes (e.g. `agent's`, `person's` in the reading-paths post), so a literal single-quoted line would be invalid YAML and would only fail later, in iteration 2's Astro sync. No source title/summary contains a double quote or a backslash, so double-quoting needs no other escaping.
   - Frontmatter contains **only** `title`, `summary`, `date`, `keywords` — no `order`, no `description`, no other keys. `date` is written unquoted (`date: 2026-12-22`).

### Step `2 / 7` — Move `hello-world`

Goal: create the checked copy `$APP/src/content/blog/hello-world.md` before touching any other post.

Values for this post:

| Field      | Value                                                                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`    | `Hello World`                                                                                                                                       |
| `summary`  | `Hi, I am Andre. I rebooted Noodlestan on my own in July 2026, and this article states plainly what I have done alone and who I hope will join me.` |
| `date`     | `2026-12-22`                                                                                                                                        |
| `keywords` | `personal`, `noodlestan`, `introduction`, `collective` (4 — all source tags)                                                                        |

Procedure and per-post checklist (identical in Steps 3–5, with each step's own values):

1. Create `$APP/src/content/blog/hello-world.md` using the Step 1 shape and the values above; body copied verbatim from `$READY/hello-world.md` minus preamble and `#` title.
2. Check this copy before moving on — all must pass:
   - `grep -n '^# ' $APP/src/content/blog/hello-world.md` returns nothing (no duplicate `#` title; `##` headings remain).
   - `grep -n '\*\*Purpose:\*\*\|\*\*Description:\*\*\|\*\*Titles:\*\*\|\*\*Length:\*\*\|\*\*Tags:\*\*\|\*\*Status:\*\*' $APP/src/content/blog/hello-world.md` returns nothing (no preamble).
   - Frontmatter keys are exactly `title`, `summary`, `date`, `keywords` (read the lines between the two `---` markers).
   - Raw frontmatter lines are valid YAML as written: `grep -n '^title:\|^summary:' $APP/src/content/blog/hello-world.md` shows **double-quoted** scalars (apostrophes inside double quotes are literal and safe); no single-quoted scalar contains an undoubled apostrophe.
   - `summary` text matches the first body paragraph of both the source and the copy, word for word.
   - `grep '^date:' $APP/src/content/blog/hello-world.md` shows `date: 2026-12-22`.
   - `grep -c '^  - ' $APP/src/content/blog/hello-world.md` is 4 (≤ 5) and the entries are the values above in order.
   - `grep '^## ' $APP/src/content/blog/hello-world.md` lists exactly the same headings as `grep '^## ' $READY/hello-world.md`.
3. Only when every check passes, proceed to Step 3. If any check fails and cannot be fixed by re-copying from the source, STOP and REPORT A BLOCKER.

### Step `3 / 7` — Move `how-artificial-is-noodlestan`

Goal: create the checked copy `$APP/src/content/blog/how-artificial-is-noodlestan.md`.

Values for this post: `title` = `How Artificial Is Noodlestan?`; `date` = `2026-12-15`; `summary` = `How artificial is Noodlestan? The question is whether it is an artificial organisation, and if part of it is, what remains human and what the machines actually do.`; `keywords` = first five of the six source tags, in source order: `principles`, `noodlestan`, `artificial`, `automation`, `determinism` (the sixth tag, `governance`, is dropped by the five-keyword cap).

Apply the Step 2 procedure and checklist identically, with slug `how-artificial-is-noodlestan`, source `$READY/how-artificial-is-noodlestan.md`, keyword count 5, and `date: 2026-12-15`. Proceed to Step 4 only when every check passes.

### Step `4 / 7` — Move `reading-paths-are-the-agents-runtime-interface`

Goal: create the checked copy `$APP/src/content/blog/reading-paths-are-the-agents-runtime-interface.md`.

Values for this post: `title` = `Reading paths are the agent's runtime interface`; `date` = `2026-12-08`; `summary` = `An external measurement of one person's year of Claude Code use found that 99.81% of tokens were input. This article uses that measurement as a prompt to examine the files an agent must read before it can do usable work.`; `keywords` = `principles`, `context`, `documentation`, `tokens`, `knowledge` (5 — all source tags). The written frontmatter lines for this post are exactly `title: "Reading paths are the agent's runtime interface"` and `summary: "An external measurement of one person's year of Claude Code use found that 99.81% of tokens were input. This article uses that measurement as a prompt to examine the files an agent must read before it can do usable work."` — double-quoted, so the apostrophes in `agent's`/`person's` are literal and need no doubling.

Apply the Step 2 procedure and checklist identically, with this slug, source `$READY/reading-paths-are-the-agents-runtime-interface.md`, keyword count 5, and `date: 2026-12-08`. Proceed to Step 5 only when every check passes.

### Step `5 / 7` — Move `why-planning-was-separated-from-implementation`

Goal: create the checked copy `$APP/src/content/blog/why-planning-was-separated-from-implementation.md`.

Values for this post: `title` = `Why planning was separated from implementation`; `date` = `2026-12-01`; `summary` = `Roadmaps, backlogs and plans began in the same repositories as the code. They now live in planning repositories, and each migrated repository records where its planning repository is; this article covers the friction that prompted the move and describes the approach we are taking now.`; `keywords` = `principles`, `planning`, `repositories`, `knowledge`, `workflow` (5 — all source tags).

Apply the Step 2 procedure and checklist identically, with this slug, source `$READY/why-planning-was-separated-from-implementation.md`, keyword count 5, and `date: 2026-12-01`. Proceed to Step 6 only when every check passes.

### Step `6 / 7` — Format and verify all four copies; run app and repo gates

Goal: prove the four committed-to-be files are exactly the transformed posts and that app/repo gates pass.

1. Confirm exactly four files exist: `ls $APP/src/content/blog/` lists `hello-world.md`, `how-artificial-is-noodlestan.md`, `reading-paths-are-the-agents-runtime-interface.md`, `why-planning-was-separated-from-implementation.md` and nothing else.
2. Confirm `$MANAGEMENT` is untouched: `git -C $MANAGEMENT status --short` shows no changes from this iteration (ignore unrelated pre-existing changes; never edit `$MANAGEMENT`).
3. Format only the new files from `$APP`: `npx prettier --write src/content/blog/hello-world.md src/content/blog/how-artificial-is-noodlestan.md src/content/blog/reading-paths-are-the-agents-runtime-interface.md src/content/blog/why-planning-was-separated-from-implementation.md`. Then re-run the Step 2 greps on all four files (preamble/`#` greps return nothing; dates and keyword counts unchanged; `summary` still matches each first body paragraph).
4. Run the app Verifying Step from `$APP`: `npm run lint:fix`, then `npm run lint`, then `npm run build`. **Baseline first:** before `lint:fix`, record `git -C $WEB status --short` — the working tree may already be dirty with unrelated work (at planning time: pre-existing `data/**` project-record updates), and those baseline-dirty paths are **never reverted and never staged** by this iteration. After `lint:fix`, re-run `git -C $WEB status --short` and compare against that baseline: revert with `git -C $WEB checkout -- <path>` **only** files newly modified by `lint:fix` during this step outside `$APP/src/content/blog/`, and note any such revert in the report. The build must complete (the `blog` collection does not exist yet; schema validation happens in iteration 2).
5. Run the repo gates from `$WEB` root: `npm run ci` and `npm run peer:check`. If a gate fails on a file outside this iteration's four files, STOP and REPORT A BLOCKER with the output — do not fix, stage, or revert unrelated work.

---

### Step `7 / 7` — Commit `move-blog-posts`

#### Commit: `move-blog-posts`

**Policy:** NOPUSH — Create the commit on the current branch and proceed to reporting, but MUST NOT push to the remote repository.

**Message:**

```
build(noodlestan-web): Add `blog` posts moved from management.

- Add four stripped posts under `apps/noodlestan-web/src/content/blog/`.
- Frontmatter carries `title`, `summary`, assigned `date`, capped `keywords`.
```

Commit procedure (run from `$WEB`; stage by explicit path only — never `git add -A`, never stage unrelated dirty files):

1. `git add apps/noodlestan-web/src/content/blog/hello-world.md apps/noodlestan-web/src/content/blog/how-artificial-is-noodlestan.md apps/noodlestan-web/src/content/blog/reading-paths-are-the-agents-runtime-interface.md apps/noodlestan-web/src/content/blog/why-planning-was-separated-from-implementation.md`
2. `git status --short` — the staged list must contain exactly those four files and nothing else. If anything else is staged, unstage it (`git restore --staged <path>`) before committing.
3. Commit with the exact message above. Do not push.
4. Record the current branch name and the new commit hash in the report file.

---

## Final Verification

- Verify exactly 4 files exist in `$APP/src/content/blog/`, named by the four slugs, each created and checked one post at a time.
- Verify each file's frontmatter has only `title`/`summary`/`date`/`keywords`, with the assigned dates `2026-12-22` (hello-world), `2026-12-15` (how-artificial-is-noodlestan), `2026-12-08` (reading-paths-are-the-agents-runtime-interface), `2026-12-01` (why-planning-was-separated-from-implementation), and at most five keywords per file.
- Verify no generated body contains a `**Purpose:**`/`**Description:**`/`**Titles:**`/`**Length:**`/`**Tags:**`/`**Status:**` preamble line or a leading `#` title, and that each `summary` equals the first body paragraph.
- Verify `$MANAGEMENT` sources are unchanged by this iteration and no script was created or run.
- Verify `npm run lint`, `npm run build` pass in `$APP` and `npm run ci` + `npm run peer:check` pass from `$WEB` root (or are reported as a BLOCKER with output).
- Verify that commits have been executed and pushed (or not pushed) according to the commit's policy (`NOPUSH` — committed locally, not pushed).
- Report according to the "How to Report Back to the Delegator" instructions.
