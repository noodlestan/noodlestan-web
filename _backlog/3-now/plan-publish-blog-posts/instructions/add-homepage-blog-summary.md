# Instructions: `add-homepage-blog-summary`

**Plan:** `publish-blog-posts`

**Iteration Id:** `add-homepage-blog-summary`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `$WORKSPACE/.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$WEB/_backlog/3-now/plan-publish-blog-posts/instructions/add-homepage-blog-summary__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `add-homepage-blog-summary`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable     | Resolved Path                         | Purpose                                                |
| ------------ | ------------------------------------- | ------------------------------------------------------ |
| `$WORKSPACE` | Current working directory             | Workspace root; sibling checkouts under `checkouts/`   |
| `$WEB`       | `$WORKSPACE/checkouts/noodlestan-web` | Implementation repository; work and commit happen here |
| `$APP`       | `$WEB/apps/noodlestan-web`            | Astro application receiving the home `BlogList`        |

## Working Agreements

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `add-homepage-blog-summary`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Render the latest-five blog summary section on the home page between `Hero` and `ProjectList`, linked to the blog home and post routes, and add the `Blog` site-nav link. Future-dated posts and posts beyond the five-card cap appear nowhere on the home page.

## Mandatory Reading

- Guide: Noodlestan Web – `$WEB/_guide.md`
- Guide: Noodlestan Website – `$APP/_guide.md`
- Guide: Noodlestan Workspace – `$WORKSPACE/_guide.md`
- Convention: Writing Commit Message – `$WORKSPACE/knowledge/conventions/writing-commit-message.art`
- Convention: TypeScript – `$WEB/node_modules/@noodlestan/conventions-typescript/art/index.md`
- Layout: PageLayout – `$APP/src/layouts/PageLayout.astro`
- Styles: global.css (`main-section`/`markdown`) – `$WEB/packages/astro-components/src/styles/global.css`
- Home page shell (insertion point between `Hero` and `ProjectList`) – `$APP/src/pages/index.astro`
- Section/list pattern to mirror (anchor, heading, intro, grid) – `$APP/src/components/pages/home/ProjectList.astro`
- Card created in iteration 2 (reuse as-is) – `$APP/src/components/pages/home/BlogItem.astro`
- Shared selection created in iteration 2 (reuse as-is) – `$APP/src/lib/blog.ts`
- Site nav (Step 4 edit target) – `$APP/src/layouts/components/SiteNav.astro`
- RULE: You MUST follow any links under `## Mandatory Reading` sections found in the listed files.
- RULE: If you are unable to read a file linked under `## Mandatory Reading` you must stop and REPORT A BLOCKER.

---

## Operating Instructions

### Setting Up

Run from the `$WEB` root (monorepo): `npm ci` to install dependencies (only if `node_modules` is missing or stale).

### Verifying Step

Run from `$APP`: `npm run lint:fix`, then `npm run lint`, then `npm run build`.

### Verifying Completion

Run from the `$WEB` root before committing: `npm run ci` and `npm run peer:check`.

### Writing Commit Message

Read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` and use the exact message given in the commit step below. Do not invent types or scopes.

---

## Changes

- Step 1 / 7 — Prepare: confirm iterations 1–2 output exists
- Step 2 / 7 — Create `BlogList.astro` (five-card home section)
- Step 3 / 7 — Insert `<BlogList />` between `Hero` and `ProjectList` in `index.astro`
- Step 4 / 7 — Add `Blog` link to `SiteNav.astro` (default yes; conditional — see step)
- Step 5 / 7 — Verify app build and home/blog-home output
- Step 6 / 7 — Future-dated fixture exclusion test on the home page (fixture never committed)
- Step 7 / 7 — Commit `add-homepage-blog-summary`

## Steps

### Step `1 / 7` — Prepare

1. Confirm iterations 1–2 are complete: `$APP/src/content/blog/` contains the four posts, `$APP/src/lib/blog.ts` exports `getPublishedPosts`, `$APP/src/components/pages/home/BlogItem.astro` exists, and `$APP/src/pages/blog/index.astro` + `$APP/src/pages/blog/[slug].astro` exist. If any is missing, STOP and REPORT A BLOCKER.
2. Confirm `$APP/src/components/pages/home/BlogList.astro` does not exist yet and `$APP/src/pages/index.astro` does not import it. If it already exists, STOP and REPORT A BLOCKER — do not overwrite.
3. Run `npm ci` from `$WEB` only if `$WEB/node_modules` is missing.

### Step `2 / 7` — Create `BlogList.astro` (five-card home section)

Goal: create `$APP/src/components/pages/home/BlogList.astro`. It fetches through the shared selection (never re-implementing the filter/sort), caps at five cards, and links onward to `/blog/`. Heading/intro copy below is the encoded default — the human may edit the text, not the structure or the cap.

```astro
---
import BlogItem from './BlogItem.astro';
import { getPublishedPosts } from '../../../lib/blog';

const posts = (await getPublishedPosts()).slice(0, 5);
---

<section class="container main-section">
	<a class="main-anchor" id="blog" />
	<h2>Blog</h2>
	<div class="text-medium">
		<p>Notes on building Noodlestan in the open — how the projects are planned, built, and run.</p>
	</div>
	<ul class="blog-list">
		{
			posts.map((post) => (
				<li>
					<BlogItem post={post} />
				</li>
			))
		}
	</ul>
	<p><a href="/blog/">Read all posts</a></p>
</section>

<style>
	section {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	ul {
		display: flex;
		flex-direction: column;
		row-gap: 2rem;
		column-gap: 1rem;
		padding-block: 2rem;
		padding-inline: 0;
	}

	@media screen and (min-width: 45rem) {
		ul {
			display: grid;
			grid-template-columns: 1fr 1fr;
		}
	}

	@media screen and (min-width: 75rem) {
		ul {
			display: grid;
			grid-template-columns: 1fr 1fr 1fr;
		}
	}

	li {
		flex: 30%;
		list-style: none;
	}
</style>
```

Structure mirrors `ProjectList.astro`: `container main-section` section, `main-anchor` with `id="blog"`, `h2`, intro in `div.text-medium`, then the card grid (styles copied with only the class renamed to `blog-list`). Do not add `ProjectSearch`-style filtering. The section always renders (stable `#blog` anchor) even if fewer than five posts are published.

### Step `3 / 7` — Insert `<BlogList />` between `Hero` and `ProjectList` in `index.astro`

Goal: `$APP/src/pages/index.astro` renders Hero → Blog → ProjectList → Workflows → Contributing → About. Make exactly two edits:

1. Add the import after the `Hero` import (keep the existing import block otherwise unchanged):

   ```astro
   import BlogList from '../components/pages/home/BlogList.astro';
   ```

2. Insert `<BlogList />` between `<Hero />` and `<ProjectList />` in the `HomeLayout` body. The resulting body child order must be exactly:

   ```astro
   <HomeLayout content={content}>
   	<Hero />
   	<BlogList />
   	<ProjectList />
   	<Workflows />
   	<Contributing />
   	<About />
   </HomeLayout>
   ```

Do not move any other component and do not edit `HomeLayout`.

### Step `4 / 7` — Add `Blog` link to `SiteNav.astro` (conditional)

Goal: add a `Blog` link to the site navigation — **default: add it** (plan Open Decision 3). Execute this step unless the delegator's prompt explicitly says the human declined the nav link for this execution; if declined, skip this step entirely, do not stage `SiteNav.astro` in Step 7, and record the skip in the report. Never ask the user mid-execution.

Edit `$APP/src/layouts/components/SiteNav.astro`: insert `<a href="/blog/">Blog</a>` as the **first** link inside `<nav>`, before `<a href="/#projects">Projects</a>`. The resulting nav markup must be:

```astro
<nav aria-label="Site sections">
	<a href="/blog/">Blog</a>
	<a href="/#projects">Projects</a>
	<a href="/#contributing">Contributing</a>
	<a href="/#about">About</a>
</nav>
```

Make no other change to the file (styles unchanged).

### Step `5 / 7` — Verify app build and home/blog-home output

Goal: prove the home section renders in the right place with the right cards, and nothing else regressed.

1. From `$APP` run `npx astro sync` (idempotent; the `blog` types were generated in iteration 2 — re-run it if `lint`'s `tsc` reports a `CollectionEntry<'blog'>` error), then the Verifying Step: `npm run lint:fix`, then `npm run lint`, then `npm run build`. All must exit clean. **Baseline first:** before `lint:fix`, record `git -C $WEB status --short` — the working tree may already be dirty with unrelated work (at planning time: pre-existing `data/**` project-record updates), and those baseline-dirty paths are **never reverted and never staged** by this iteration. After `lint:fix`, re-run the status and compare against that baseline: it may show the baseline paths plus this iteration's files (Step 7 list); revert with `git -C $WEB checkout -- <path>` **only** files newly modified by `lint:fix` during this step outside this iteration's files, and note any such revert in the report.
2. Section order in built home page (from `$APP`): compare **byte offsets** (`grep -bo 'id="hero"' dist/index.html | cut -d: -f1`, likewise `id="blog"` and `id="projects"`) — the offsets must ascend hero < blog < projects. (Astro compresses the HTML onto essentially one line, so line numbers can never ascend; `Projects` has no conflicting `id="blog"`; `Workflows`/`Contributing`/`About` follow by construction — spot-check `grep -q 'id="workflows"' dist/index.html`, `grep -q 'id="contributing"' dist/index.html`, `grep -q 'id="about"' dist/index.html`.)
3. Cards on the home page (from `$APP`):
   - Each post card link appears exactly once: `grep -o 'href="/blog/hello-world/"' dist/index.html | wc -l` outputs `1` (likewise `how-artificial-is-noodlestan`, `reading-paths-are-the-agents-runtime-interface`, `why-planning-was-separated-from-implementation` — four published posts, so four cards, ≤ five).
   - Newest-first: the **byte offsets** of the slug hrefs ascend hello-world → how-artificial-is-noodlestan → reading-paths-are-the-agents-runtime-interface → why-planning-was-separated-from-implementation — per slug, `grep -bo 'href="/blog/hello-world/"' dist/index.html | cut -d: -f1` (likewise for the other three; compressed one-line HTML means byte offsets, never line numbers; ignore `href="/blog/"` links, which carry no slug).
   - Blog-home link present: `grep -q 'href="/blog/"' dist/index.html`.
   - Card content: each card shows linked title, `summary`, `datetime` date and ≤5 keywords — spot-check `grep -q 'datetime="2026-12-22"' dist/index.html` and one keyword list rendering (e.g. `grep -q 'collective' dist/index.html` counts only as a smoke check; read one card in the built HTML to confirm all four elements).
4. Blog home and post routes still intact (from `$APP`): `test -f dist/blog/index.html`, `test -f dist/blog/hello-world/index.html` (and the other three slugs), and `grep -q 'href="/blog/hello-world/"' dist/blog/index.html`.
5. Nav link (only if Step 4 was executed): `grep -q 'href="/blog/"' dist/index.html` already passes from the BlogList link; additionally confirm the header nav contains it: `grep -o 'href="/blog/"[^>]*>Blog<' dist/index.html` outputs exactly one match (Astro's scoped `data-astro-cid-*` attribute sits between `href` and `>`, so never grep for the literal `<a href="/blog/">Blog</a>`; the `Blog` link text distinguishes the nav link from BlogList's "Read all posts" link). If Step 4 was skipped per the delegator's prompt, this sub-check is skipped and the skip is recorded in the report.
6. Run the repo gates from `$WEB` root: `npm run ci` and `npm run peer:check`. If a gate fails on a file outside this iteration's changes, STOP and REPORT A BLOCKER with the output.

### Step `6 / 7` — Future-dated fixture exclusion test on the home page (fixture never committed)

Goal: prove a future-dated post shows no home card (and still no route or blog-home entry), then remove the fixture completely.

1. Create the temporary fixture `$APP/src/content/blog/zz-fixture-future-post.md` with exactly this content:

   ```md
   ---
   title: 'Fixture Future Post'
   summary: 'Temporary fixture proving future-dated posts are excluded. Delete after the test.'
   date: 2099-01-01
   keywords:
     - fixture
   ---

   This fixture body must never be published.
   ```

2. From `$APP`: `npm run build`. Then assert absence (from `$APP`) — every one of these must show the fixture is absent; any match means STOP and REPORT A BLOCKER:
   - `grep -q "Fixture Future Post" dist/index.html` must fail (no home card)
   - `test ! -e dist/blog/zz-fixture-future-post/index.html` (no route)
   - `grep -q "Fixture Future Post" dist/blog/index.html` must fail (no blog-home entry)
   - `grep -r "Fixture Future Post" dist` must return nothing at all.
   - Home card count is unchanged: the four real post links still appear once each (Step 5 commands).
3. Delete the fixture file (`rm $APP/src/content/blog/zz-fixture-future-post.md`), rebuild from `$APP` (`npm run build`), and confirm `git -C $WEB status --short` does not list the fixture path anywhere. The fixture must never be staged or committed.
4. Record the fixture-test commands and outcomes in the report.

---

### Step `7 / 7` — Commit `add-homepage-blog-summary`

#### Commit: `add-homepage-blog-summary`

**Policy:** NOPUSH — Create the commit on the current branch and proceed to reporting, but MUST NOT push to the remote repository.

**Message:**

```
build(noodlestan-web): Add home page `blog` summary section.

- Add `BlogList` rendering capped `BlogItem` cards, linked to posts and `/blog/`.
- Render `BlogList` between `Hero` and `ProjectList` on the home page.
```

Commit procedure (run from `$WEB`; stage by explicit path only — never `git add -A`, never stage unrelated dirty files):

1. `git add apps/noodlestan-web/src/components/pages/home/BlogList.astro apps/noodlestan-web/src/pages/index.astro` — plus `apps/noodlestan-web/src/layouts/components/SiteNav.astro` **only if** Step 4 was executed.
2. `git status --short` — the staged list must contain exactly the files from sub-step 1 (component files from iteration 2 are not restaged, `dist/` is gitignored, and the fixture must be absent). If anything else is staged, unstage it (`git restore --staged <path>`) before committing.
3. Commit with the exact message above. Do not push.
4. Record the current branch name and the new commit hash in the report file.

---

## Final Verification

- Verify `$APP/src/components/pages/home/BlogList.astro` renders section `id="blog"` with heading/intro, at most five `BlogItem` cards newest-first via `getPublishedPosts().slice(0, 5)`, and a visible link to `/blog/`; no filter/sort logic is duplicated outside `$APP/src/lib/blog.ts`.
- Verify `dist/index.html` order is Hero → Blog (`id="blog"`) → Projects (`id="projects"`) → Workflows → Contributing → About, with exactly one card link per published post (4 now, ≤5) in newest-first order, each `href="/blog/{slug}/"` resolving to a built route.
- Verify `dist/blog/index.html` and the four post routes still exist and list/link correctly.
- Verify the `Blog` nav link (`/blog/`) is present as the first `SiteNav` link — or that Step 4 was skipped only because the delegator's prompt recorded the human declining it, with the skip noted in the report and `SiteNav.astro` unstaged.
- Verify the future-dated fixture produced no home card, no blog-home entry and no route, was deleted, and never appears in `git status` — it was never committed.
- Verify `npm run lint:fix`, `npm run lint`, `npm run build` pass in `$APP` and `npm run ci` + `npm run peer:check` pass from `$WEB` root (or are reported as a BLOCKER with output).
- Verify that commits have been executed and pushed (or not pushed) according to the commit's policy (`NOPUSH` — committed locally, not pushed).
- Report according to the "How to Report Back to the Delegator" instructions.
