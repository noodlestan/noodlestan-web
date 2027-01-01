# Instructions: `add-blog-collection-routes-and-blog-home`

**Plan:** `publish-blog-posts`

**Iteration Id:** `add-blog-collection-routes-and-blog-home`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `$WORKSPACE/.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$WEB/_backlog/3-now/plan-publish-blog-posts/instructions/add-blog-collection-routes-and-blog-home__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `add-blog-collection-routes-and-blog-home`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable     | Resolved Path                         | Purpose                                                   |
| ------------ | ------------------------------------- | --------------------------------------------------------- |
| `$WORKSPACE` | Current working directory             | Workspace root; sibling checkouts under `checkouts/`      |
| `$WEB`       | `$WORKSPACE/checkouts/noodlestan-web` | Implementation repository; work and commit happen here    |
| `$APP`       | `$WEB/apps/noodlestan-web`            | Astro application receiving collection, routes, blog home |

## Working Agreements

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `add-blog-collection-routes-and-blog-home`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Define the `blog` collection over the four committed posts, publish one static page per published post at `/blog/{slug}/`, and publish the `/blog/` blog home listing all published posts newest-first — with future-dated posts excluded on every surface via one shared selection. No home-page section yet (iteration 3).

## Mandatory Reading

- Guide: Noodlestan Web – `$WEB/_guide.md`
- Guide: Noodlestan Website – `$APP/_guide.md`
- Guide: Noodlestan Workspace – `$WORKSPACE/_guide.md`
- Convention: Writing Commit Message – `$WORKSPACE/knowledge/conventions/writing-commit-message.art`
- Convention: TypeScript – `$WEB/node_modules/@noodlestan/conventions-typescript/art/index.md`
- Layout: PageLayout – `$APP/src/layouts/PageLayout.astro`
- Styles: global.css (`main-section`/`markdown`) – `$WEB/packages/astro-components/src/styles/global.css`
- Current collection config (extend; keep `projects` unchanged) – `$APP/src/content.config.ts`
- List/card pattern to mirror – `$APP/src/components/pages/home/ProjectList.astro`
- Card pattern and styles to mirror – `$APP/src/components/pages/home/ProjectItem.astro`
- Page pattern (`main-section`, `PageLayout` usage) – `$APP/src/pages/404.astro`
- RULE: You MUST follow any links under `## Mandatory Reading` sections found in the listed files.
- RULE: If you are unable to read a file linked under `## Mandatory Reading` you must stop and REPORT A BLOCKER.

---

## Operating Instructions

### Setting Up

Run from the `$WEB` root (monorepo): `npm ci` to install dependencies (only if `node_modules` is missing or stale).

### Verifying Step

Run from `$APP`: `npm run lint:fix`, then `npm run lint`, then `npm run build`. **First-time exception (iteration 2 only):** after Step 2 adds the `blog` collection, run `npx astro sync` from `$APP` once before the first `lint` — it regenerates the gitignored `.astro/content.d.ts` types so the `tsc` inside `lint` can see `CollectionEntry<'blog'>`; without it `lint` fails on stale types and the `build` that would regenerate them never runs. `astro sync` is idempotent; re-run it if a `blog`-collection type error ever appears.

### Verifying Completion

Run from the `$WEB` root before committing: `npm run ci` and `npm run peer:check`.

### Writing Commit Message

Read `$WORKSPACE/knowledge/conventions/writing-commit-message.art` and use the exact message given in the commit step below. Do not invent types or scopes.

---

## Changes

- Step 1 / 9 — Prepare: confirm iteration 1 output exists
- Step 2 / 9 — Extend `content.config.ts` with the `blog` glob collection
- Step 3 / 9 — Create `src/lib/blog.ts` (shared published-posts selection + date formatter)
- Step 4 / 9 — Create `BlogItem.astro` card component
- Step 5 / 9 — Create `/blog/{slug}/` post page
- Step 6 / 9 — Create `/blog/` blog home
- Step 7 / 9 — Verify app build and built routes
- Step 8 / 9 — Future-dated fixture exclusion test (fixture never committed)
- Step 9 / 9 — Commit `add-blog-collection-routes-and-blog-home`

## Steps

### Step `1 / 9` — Prepare

1. Confirm iteration 1 is complete: `$APP/src/content/blog/` contains exactly `hello-world.md`, `how-artificial-is-noodlestan.md`, `reading-paths-are-the-agents-runtime-interface.md`, `why-planning-was-separated-from-implementation.md`. If any is missing or `$APP/src/content.config.ts` already defines a `blog` collection, STOP and REPORT A BLOCKER.
2. Run `npm ci` from `$WEB` only if `$WEB/node_modules` is missing.

### Step `2 / 9` — Extend `content.config.ts` with the `blog` glob collection

Goal: `$APP/src/content.config.ts` exports `projects` (unchanged) and `blog`.

Replace the file content with the following (the `projects` collection is byte-identical to the current file; `npm run lint:fix` in Step 7 normalises indentation to repo style):

```typescript
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';

const projects = defineCollection({
  loader: file('../../data/projects/collection.json'),
  schema: z.object({
    id: z.string(),
    project: z.object({
      name: z.string(),
      purpose: z.string(),
      description: z.string(),
      website: z.string().nullable(),
      code: z.string().nullable(),
      repository: z.string(),
      owner: z.string(),
      resources: z.array(z.string()),
      private: z.boolean(),
    }),
  }),
});

const blog = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/blog',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.date(),
    keywords: z.array(z.string()).max(5),
  }),
});

export const collections = {
  projects,
  blog,
};
```

Immediately after replacing `content.config.ts`, run `npx astro sync` from `$APP` to regenerate the content collection types (`.astro/content.d.ts`, gitignored) so the new `blog` collection is visible to TypeScript before Step 7's `lint` (`tsc`); sync is idempotent.

Notes: `generateId` pins the entry `id` to the source filename without `.md` (the slug) — do not rely on the loader default. Frontmatter `date` values are unquoted `YYYY-MM-DD`, which the schema receives as `Date` via `z.date()`; a quoted date string or a wrong/missing key must fail the build — do not add fallbacks that mask schema errors.

### Step `3 / 9` — Create `src/lib/blog.ts` (shared published-posts selection)

Goal: create `$APP/src/lib/blog.ts` — the **only** place that decides which posts are published and their order. Post routes, blog home and the iteration-3 home `BlogList` all import from here; never duplicate the filter/sort in a page or component.

```typescript
import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

/** Published posts: publication `date` (UTC calendar date) not after the build date (UTC calendar date), newest first. Used by every blog surface. Calendar-date comparison via `formatPostDate` below — not raw instants — so a post dated today is published all day today (UTC), never day-shifted by timezone. */
export async function getPublishedPosts(): Promise<BlogPost[]> {
  const today = formatPostDate(new Date());
  const posts = await getCollection('blog');
  return posts
    .filter(post => formatPostDate(post.data.date) <= today)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Format a post `date` as `YYYY-MM-DD` in UTC (avoids timezone day-shifts). */
export function formatPostDate(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
}
```

### Step `4 / 9` — Create `BlogItem.astro` card component

Goal: create `$APP/src/components/pages/home/BlogItem.astro` — one post card: linked title, `summary`, publication date, at most five keywords. Styles mirror `ProjectItem.astro` (surface background, padding, heading). The blog home (Step 6) imports it from this path; iteration 3 reuses it in `BlogList`.

```astro
---
import type { CollectionEntry } from 'astro:content';
import { formatPostDate } from '../../../lib/blog';

interface Props {
	post: CollectionEntry<'blog'>;
}

const { post } = Astro.props;
const href = `/blog/${post.id}/`;
const date = formatPostDate(post.data.date);
const keywords = post.data.keywords.slice(0, 5);
---

<article>
	<h3><a href={href}>{post.data.title}</a></h3>
	<p>{post.data.summary}</p>
	<p class="meta"><time datetime={date}>{date}</time></p>
	{
		keywords.length > 0 && (
			<ul class="keywords">
				{keywords.map((keyword) => (
					<li>{keyword}</li>
				))}
			</ul>
		)
	}
</article>

<style>
	article {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		height: 100%;
		padding: 1.5rem 2rem;
		background-color: var(--color-surface-bg);
	}

	h3 {
		margin-block: 0;
		line-height: 1.2;
	}

	p {
		flex: 1;
		min-height: 10rem;
	}

	.meta {
		flex: none;
		min-height: 0;
	}

	.keywords {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		column-gap: 1rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
</style>
```

Do not add search/filter behaviour (that is `ProjectList`-specific) and do not fetch the collection here — the post is a prop.

### Step `5 / 9` — Create `/blog/{slug}/` post page

Goal: create `$APP/src/pages/blog/[slug].astro`. One static page per **published** post; future-dated posts get no route. Head `<title>` = post title, meta description = `summary` (via `PageLayout` `content`), exactly one `<h1>`, date + keywords under the title, back-link to `/blog/`, body rendered with `render()` inside `section.main-section` + `.markdown`. No new layout.

```astro
---
import { render } from 'astro:content';
import PageLayout from '../../layouts/PageLayout.astro';
import { getPublishedPosts, formatPostDate } from '../../lib/blog';

export async function getStaticPaths() {
	const posts = await getPublishedPosts();
	return posts.map((post) => ({
		params: { slug: post.id },
		props: { post },
	}));
}

const { post } = Astro.props;
const { Content } = await render(post);
const content = {
	title: post.data.title,
	description: post.data.summary,
};
const date = formatPostDate(post.data.date);
const keywords = post.data.keywords.slice(0, 5);
---

<PageLayout content={content}>
	<section class="main-section">
		<h1>{post.data.title}</h1>
		<p class="meta"><time datetime={date}>{date}</time></p>
		{
			keywords.length > 0 && (
				<ul class="keywords">
					{keywords.map((keyword) => (
						<li>{keyword}</li>
					))}
				</ul>
			)
		}
		<div class="markdown">
			<Content />
		</div>
		<p><a href="/blog/">Back to all posts</a></p>
	</section>
</PageLayout>

<style>
	.keywords {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		column-gap: 1rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
</style>
```

### Step `6 / 9` — Create `/blog/` blog home

Goal: create `$APP/src/pages/blog/index.astro` listing **all** published posts newest-first (no five-card cap here), reusing `BlogItem`. Heading/intro copy below is the encoded default — the human may edit the text, not the structure.

```astro
---
import PageLayout from '../../layouts/PageLayout.astro';
import BlogItem from '../../components/pages/home/BlogItem.astro';
import { getPublishedPosts } from '../../lib/blog';

const posts = await getPublishedPosts();

const content = {
	title: 'Blog',
	description: 'Writing from Noodlestan: how the collective is planned, built, and run.',
};
---

<PageLayout content={content}>
	<section class="main-section">
		<h1>Blog</h1>
		<p>Writing from Noodlestan: how the collective is planned, built, and run.</p>
		<ul class="post-list">
			{
				posts.map((post) => (
					<li>
						<BlogItem post={post} />
					</li>
				))
			}
		</ul>
	</section>
</PageLayout>

<style>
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

The `ul`/`li` styles mirror `ProjectList.astro` (only the class name differs, so the page style stays scoped). Do not import or render the home `BlogList` here — it does not exist until iteration 3.

### Step `7 / 9` — Verify app build and built routes

Goal: prove the collection validates, the build passes, and every expected route exists with the right head/body content.

1. From `$APP` run `npx astro sync` first (idempotent; regenerates types after the Step 2 collection change — required before `npm run lint`'s `tsc` can see `CollectionEntry<'blog'>`), then the Verifying Step: `npm run lint:fix`, then `npm run lint`, then `npm run build`. All must exit clean. **Baseline first:** before `lint:fix`, record `git -C $WEB status --short` — the working tree may already be dirty with unrelated work (at planning time: pre-existing `data/**` project-record updates), and those baseline-dirty paths are **never reverted and never staged** by this iteration. After `lint:fix`, re-run the status and compare against that baseline: it may show the baseline paths plus this iteration's files (Step 9 list), with the already-committed content files unchanged; revert with `git -C $WEB checkout -- <path>` **only** files newly modified by `lint:fix` during this step outside this iteration's files, and note any such revert in the report.
2. Route existence (from `$APP`):
   - `test -f dist/blog/index.html`
   - `test -f dist/blog/hello-world/index.html`
   - `test -f dist/blog/how-artificial-is-noodlestan/index.html`
   - `test -f dist/blog/reading-paths-are-the-agents-runtime-interface/index.html`
   - `test -f dist/blog/why-planning-was-separated-from-implementation/index.html`
   - `test -f dist/404.html` (unknown slugs still fall through to the existing 404 page)
3. Post-page content (spot-check every post page; commands from `$APP`):
   - `grep -q "<title>Hello World</title>" dist/blog/hello-world/index.html` (and the equivalent title for each of the other three posts)
   - `grep -q 'name="description" content="Hi, I am Andre.' dist/blog/hello-world/index.html` (meta description = `summary`; check each post against its own first body paragraph)
   - `grep -o '<h1[ >]' dist/blog/hello-world/index.html | wc -l` outputs `1` (exactly one `<h1>` per post page — check all four; `-o` counts occurrences, and the `[ >]` tolerates Astro's scoped `data-astro-cid-*` attribute, so never grep for the literal `<h1>`)
   - `grep -q 'datetime="2026-12-22"' dist/blog/hello-world/index.html` (assigned date under the title; check the other three dates `2026-12-15`, `2026-12-08`, `2026-12-01`)
   - `grep -q 'href="/blog/"' dist/blog/hello-world/index.html` (back-link present on every post page)
   - Each post page contains its `##` section headings (e.g. `grep -q "Why I rebooted Noodlestan alone in July 2026" dist/blog/hello-world/index.html`).
4. Blog-home order (from `$APP`): **byte offsets** of the four card links in `dist/blog/index.html` must ascend in newest-first order — `hello-world` first, then `how-artificial-is-noodlestan`, then `reading-paths-are-the-agents-runtime-interface`, then `why-planning-was-separated-from-implementation`. Astro compresses the HTML onto essentially one line, so line numbers (`grep -n`) can never ascend — compare byte offsets (`grep -bo … | cut -d: -f1`) instead:
   `grep -bo 'href="/blog/hello-world/"' dist/blog/index.html | cut -d: -f1` (likewise for the other three slugs; the four offsets must be strictly ascending in the order above. Slug hrefs cannot be confused with the `/blog/` nav/back links, which have no slug segment.)
5. If any check fails, fix only this iteration's files and re-run from step 1. If the content schema rejects a committed post, STOP and REPORT A BLOCKER — do not edit the iteration-1 content files to make the schema pass.
6. Run the repo gates from `$WEB` root: `npm run ci` and `npm run peer:check`. If a gate fails on a file outside this iteration's changes, STOP and REPORT A BLOCKER with the output.

### Step `8 / 9` — Future-dated fixture exclusion test (fixture never committed)

Goal: prove a future-dated post appears on **no** surface built in this iteration (no route, no blog-home entry), then remove the fixture completely.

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

2. From `$APP`: `npm run build`. Then assert absence (from `$APP`):
   - `test ! -e dist/blog/zz-fixture-future-post/index.html` (no route)
   - `grep -q "Fixture Future Post" dist/blog/index.html` must **fail** (no blog-home entry; a match means STOP and REPORT A BLOCKER)
   - `grep -r "Fixture Future Post" dist` must return nothing at all.
3. Delete the fixture file (`rm $APP/src/content/blog/zz-fixture-future-post.md`), rebuild from `$APP` (`npm run build`), and confirm `git -C $WEB status --short` does not list the fixture path anywhere. The fixture must never be staged or committed; if it appears in `git status` after deletion, that is an error — investigate before proceeding.
4. Record the fixture-test commands and outcomes in the report.

---

### Step `9 / 9` — Commit `add-blog-collection-routes-and-blog-home`

#### Commit: `add-blog-collection-routes-and-blog-home`

**Policy:** NOPUSH — Create the commit on the current branch and proceed to reporting, but MUST NOT push to the remote repository.

**Message:**

```
build(noodlestan-web): Add `blog` collection, post routes and blog home.

- Add `blog` glob collection; schema `title`/`summary`/`date`/`keywords`.
- Exclude future-dated posts everywhere; newest-first ordering.
- Add `/blog/{slug}/` post pages and the `/blog/` index.
```

Commit procedure (run from `$WEB`; stage by explicit path only — never `git add -A`, never stage unrelated dirty files):

1. `git add apps/noodlestan-web/src/content.config.ts apps/noodlestan-web/src/lib/blog.ts apps/noodlestan-web/src/components/pages/home/BlogItem.astro apps/noodlestan-web/src/pages/blog/\[slug\].astro apps/noodlestan-web/src/pages/blog/index.astro`
2. `git status --short` — the staged list must contain exactly those five files (the `src/content/blog/*.md` posts are not restaged here, `dist/` is gitignored, and the fixture must be absent). If anything else is staged, unstage it (`git restore --staged <path>`) before committing.
3. Commit with the exact message above. Do not push.
4. Record the current branch name and the new commit hash in the report file.

---

## Final Verification

- Verify `$APP/src/content.config.ts` exports `projects` (unchanged) and `blog` with schema `{title, summary, date, keywords}`, `keywords` capped at five, and slug `generateId` = filename without `.md`.
- Verify the published-posts selection (future-`date` exclusion + newest-first sort) is defined exactly once in `$APP/src/lib/blog.ts` and imported by both new pages; no page/component re-implements the filter.
- Verify `dist/blog/index.html` and all four `dist/blog/{slug}/index.html` routes exist; each post page has its `<title>`, meta description = `summary`, exactly one `<h1>`, assigned date, keywords, back-link to `/blog/`, and its `##` sections; `dist/404.html` exists.
- Verify `dist/blog/index.html` lists the four posts newest-first (hello-world first) as `BlogItem` cards with linked title, summary, date and ≤5 keywords.
- Verify the future-dated fixture produced no route and no listing entry, was deleted, and `git status` shows no fixture file — the fixture was never committed.
- Verify `npm run lint:fix`, `npm run lint`, `npm run build` pass in `$APP` and `npm run ci` + `npm run peer:check` pass from `$WEB` root (or are reported as a BLOCKER with output).
- Verify that commits have been executed and pushed (or not pushed) according to the commit's policy (`NOPUSH` — committed locally, not pushed).
- Report according to the "How to Report Back to the Delegator" instructions.
