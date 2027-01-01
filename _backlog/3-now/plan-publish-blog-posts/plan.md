# Plan: Publish Blog Posts

**ID:** `publish-blog-posts`

**Status:** `WORKING`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Publish the four READY articles from the management repository on noodlestan.org — one page per post, a `/blog/` blog home listing all published posts, and a blog summary section on the home page before the project list.

**Description:** Refined 2027-01-01 per human direction superseding the scripted-sync draft: no sync script or automation in v1 — an agent manually moves the four posts over one at a time, stripped to pure content with `summary`/`keywords`/publication `date` frontmatter. Management (`$READY`, commit `054ff28`) remains the source of the article texts; this plan materialises the stripped copies in `$APP`, adds a `blog` content collection, `/blog/` and `/blog/{slug}/` routes, and renders a latest-five `BlogList` section on the home page before `ProjectList`. Posts dated in the future are not displayed anywhere. Planning is complete: all iterations are `READY` with self-contained instructions files and commit blueprints. No feature is implemented by this plan.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

| Variable      | Resolved Path                                   | Purpose                                                                |
| ------------- | ----------------------------------------------- | ---------------------------------------------------------------------- |
| `$WORKSPACE`  | Current working directory                       | Workspace root; sibling checkouts under `checkouts/`                   |
| `$DOMAINS`    | `$WORKSPACE/.agents/domains`                    | Art-managed domains, structures, routines, templates                   |
| `$WEB`        | `$WORKSPACE/checkouts/noodlestan-web`           | Implementation repository; planning home (`_backlog/`)                 |
| `$APP`        | `$WEB/apps/noodlestan-web`                      | Astro application (Astro `7.4.2`, static S3/CloudFront)                |
| `$MANAGEMENT` | `$WORKSPACE/checkouts/management`               | Source of the four article texts; private repo, read-only in this plan |
| `$READY`      | `$MANAGEMENT/artificials/content/blog/4-ready/` | The four READY source articles                                         |

## Summary

Manually move the four READY `.md` articles, one at a time, into `$APP/src/content/blog/` as stripped pure-content copies with YAML frontmatter (`title`, `summary`, `date`, `keywords` — no `order`, no `description`, no script). Publish one static route per post at `/blog/{slug}/` reusing `PageLayout`, add a `/blog/` blog home listing all published posts newest-first, and add a `BlogList`/`BlogItem` home section (mirroring `ProjectList`/`ProjectItem`) between `Hero` and `ProjectList`, showing at most five cards — each with linked title, `summary` (the first body paragraph), publication `date` and at most five `keywords` — plus a link to the blog home. Posts whose publication `date` is in the future are excluded from the home section, the blog home and the post routes.

## Attachments

- `./instructions/move-blog-posts.md` (Instructions) — Iteration: Move Blog Posts
- `./instructions/add-blog-collection-routes-and-blog-home.md` (Instructions) — Iteration: Add Blog Collection, Post Routes and Blog Home
- `./instructions/add-homepage-blog-summary.md` (Instructions) — Iteration: Add Home Page Blog Summary

## Context

### Upstream Work

| Kind      | Path                                                                                                                                                                                        | Role                                                                                                          |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Articles  | `$READY/hello-world.md`, `how-artificial-is-noodlestan.md`, `reading-paths-are-the-agents-runtime-interface.md`, `why-planning-was-separated-from-implementation.md` (management `054ff28`) | Source content + metadata (title, Description, Tags); no YAML frontmatter, no dates                           |
| Milestone | `$WEB/_roadmap/3-now/milestone-noodlestan-web-next/milestone.md` (`PLANNING`)                                                                                                               | Owning milestone; this plan is added to its Items on refinement                                               |
| Precedent | `$WEB/_backlog/1-done/plan-publish-project-list/plan.md`                                                                                                                                    | Cross-repo content precedent: committed data → Astro collection (script step superseded here — see Decisions) |
| Style     | `$APP/src/content.config.ts` (`projects`, `file()` loader), `$APP/src/components/pages/home/ProjectList.astro` + `ProjectItem.astro`                                                        | Collection and list/card patterns to mirror                                                                   |

### Required Skills

- `write-plan` – `$WORKSPACE/.agents/skills/write-plan/SKILL.md`
- `agent-worker` – `$WORKSPACE/.agents/skills/agent-worker/SKILL.md` (execution mode switched to by each instructions file)

### Domains

- Domain: Plans – `$DOMAINS/plans/index.md`
- Domain: Deployments – `$DOMAINS/deployments/index.md`

### Resource Kinds in Scope

- Repository – `$DOMAINS/repositories/structures/repository.art`
- Application – — WIP

### Workflows

- Workflow: Planning Work – `$DOMAINS/work/workflows/planning-work/workflow.art`
- Workflow: Executing Work – `$DOMAINS/work/workflows/executing-work/workflow.art`

Workflow operations: Contextualizing Work Item, Drafting Work Item, Planning Work Item, Writing Commit Message (Planning Work); Setting Up, Verifying Step, Verifying Completion (Executing Work).

### Knowledge

- Guide: Noodlestan Web – `$WEB/_guide.md`
- Guide: Noodlestan Website – `$APP/_guide.md`
- Guide: Noodlestan Workspace – `$WORKSPACE/_guide.md`
- Convention: Writing Commit Message – `$WORKSPACE/knowledge/conventions/writing-commit-message.art`
- Convention: TypeScript – `$WEB/node_modules/@noodlestan/conventions-typescript/art/index.md`
- Layout: PageLayout / HomeLayout / SiteHead (`content: {title, description}` → `<title>` + meta description) – `$APP/src/layouts/PageLayout.astro`
- Styles: `.main-section` / `.markdown` prose styles, imported via `HomeLayout` from `@noodlestan/astro-components` – `$WEB/packages/astro-components/src/styles/global.css`

## Scope

This plan changes one repository (`$WEB`): committed article copies and the Astro application that renders them. The management repository is a read-only source; no automation, script, or operating instruction is added anywhere.

### (Scope) Repository: Noodlestan Web — manual move, no automation

**Record:** `$WEB/_records/repository.art`

**Role:** — Implementation and planning-home repository. Hosts the committed stripped copies so `$APP` builds standalone.

**Changes:**

- No sync script. No `scripts/update-blog-posts.ts`, no root `package.json` script, no sync operating instructions in `$WEB/_guide.md`. Revisiting automation is a follow-up if post volume/cadence grows.
- Iteration 1 moves the four posts over **one post at a time** by hand (agent-executed, human-reviewable per post): read the `$READY` source, create the stripped `$APP/src/content/blog/{slug}.md` copy (see Metadata mapping under Decisions), and move to the next post only after the previous copy is checked. Management sources are read, not edited or deleted, in this plan.
- The generated copies are committed in `$WEB`, so `$APP` builds standalone.

### (Scope) Application: Noodlestan Website — collection, published filter, routes, blog home, home summary

**Record:** `$APP/_records/package.art`

**Role:** — The main noodlestan.org website, built with Astro. Receives the `blog` collection, routes, blog home, and home summary section.

**Partial:**

- `path` — `$APP/`
- `name` — `apps-noodlestan-web`

**Changes:**

- `blog` collection in `$APP/src/content.config.ts`: `glob({ pattern: '**/*.md', base: './src/content/blog' })` with an explicit `generateId` returning the filename without `.md` (the slug), schema `{ title, summary, date, keywords }` where `date` is the publication date (YYYY-MM-DD, unquoted in frontmatter) and `keywords` carries at most five entries. The `projects` collection is unchanged.
- One shared published-posts selection used by every surface (home `BlogList`, blog home, post routes), defined once in the new `$APP/src/lib/blog.ts`: exclude posts whose publication `date` (UTC calendar date) is after the build date (UTC calendar date), sort the rest newest-first by `date`. Future-dated posts are not displayed anywhere — no card, no listing entry, no route (`getStaticPaths()` excludes them).
- `$APP/src/pages/blog/[slug].astro`: `getStaticPaths()` over the published posts (`params.slug = entry.id`), `PageLayout` with `{title, description}` (description from `summary`), `<h1>{title}</h1>`, publication date and keywords under the title, a back-link to `/blog/`, and `await render(post)` `<Content />` wrapped in `.markdown` inside `section.main-section`.
- `$APP/src/pages/blog/index.astro` (blog home): `PageLayout` listing **all** published posts newest-first, reusing the `BlogItem` card pattern (linked title, summary, date, ≤5 keywords).
- `$APP/src/components/pages/home/BlogList.astro` + `BlogItem.astro`: the published posts newest-first, **capped at five cards** on the home page; card = linked title (`/blog/{id}/`), `summary`, publication `date`, at most five `keywords`; `BlogList` displays a link to the blog home (`/blog/`); grid/card styles mirrored from `ProjectList`/`ProjectItem`.
- `$APP/src/pages/index.astro`: insert `<BlogList />` (anchor `id="blog"`) between `Hero` and `ProjectList` — i.e. before the projects — **not** after `Workflows` as in the superseded draft.

### (Scope) Repository: Management — read-only source

**Record:** `$MANAGEMENT/_records/repository.art`

**Role:** — Source of the four article texts (`$READY`, commit `054ff28`). Private; never fetched at build time.

**Changes:**

- None. Sources are read only; no edits, no deletions in this plan.

### Out of Scope

- Any automation: sync/copy script, build-time fetch, symlink or submodule to `$MANAGEMENT` (see Decisions).
- Editing article bodies beyond stripping the editorial preamble and the leading `#` title, and extracting `summary`/`keywords` into frontmatter. No editorial workflow changes in `$MANAGEMENT`; management sources are not edited or deleted by this plan.
- Authors, reading-time, prev/next post navigation, syndication/RSS, comments, CMS. (Publication dates are in scope — assigned in frontmatter, see Decisions.)

## Execution Context

Execution happens in the `$WEB` checkout on its current branch; application work is in `$APP` (commands run from `$APP` for app gates, from `$WEB` root for repo gates). `$MANAGEMENT` is opened read-only under `$READY`. All commits are created in `$WEB` only, with policy `NOPUSH` (see iteration commit blueprints); deployment is out of scope.

---

## Items:

| Iteration / Instructions                                                                                               | Status    |
| ---------------------------------------------------------------------------------------------------------------------- | --------- |
| Iteration: Move Blog Posts `./instructions/move-blog-posts.md`                                                         | `DONE`    |
| Iteration: Add Blog Collection, Post Routes and Blog Home `./instructions/add-blog-collection-routes-and-blog-home.md` | `DONE`    |
| Iteration: Add Home Page Blog Summary `./instructions/add-homepage-blog-summary.md`                                    | `WORKING` |

### Iteration: Move Blog Posts

**Id:** `move-blog-posts`

**Status:** `DONE`

**Purpose:** Manually move the four READY articles into `$APP/src/content/blog/`, one post at a time, stripped to pure content with frontmatter.

**Description:** For each `$READY` source, in reading order — `hello-world`, `how-artificial-is-noodlestan`, `reading-paths-are-the-agents-runtime-interface`, `why-planning-was-separated-from-implementation` — read the source, create the stripped `$APP/src/content/blog/{slug}.md` copy, check that copy, then move to the next post. No script is created or run; management sources are read-only.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `./instructions/move-blog-posts.md`

**Changes:**

- Create `$APP/src/content/blog/` with exactly four files, one per source, each created and checked one at a time before the next.
- Each file: YAML frontmatter `{title, summary, date, keywords}` only — `title` from the `#` heading, `summary` = first body paragraph verbatim, `keywords` = source `**Tags:**` capped at five (first five, in source order), `date` = assigned December 2026 Tuesday (`hello-world` 2026-12-22, `how-artificial-is-noodlestan` 2026-12-15, `reading-paths-are-the-agents-runtime-interface` 2026-12-08, `why-planning-was-separated-from-implementation` 2026-12-01). Slug = source filename without `.md`.
- Body verbatim after the editorial preamble, minus the leading `#` title (the page renders `<h1>`): strip `**Purpose/Description/Titles/Length/Tags/Status:**` preamble entirely; no `order`, no `description` published.
- Format the four generated files with Prettier so the committed result is lint-clean.
- Management sources unchanged (read-only in this iteration).

**Dependencies:**

- None.

#### Commits:

| ID                | Repository / Checkout / Branch           | Policy   | Hash      | Status      |
| ----------------- | ---------------------------------------- | -------- | --------- | ----------- |
| `move-blog-posts` | Noodlestan Web / `$WEB` / current branch | `NOPUSH` | `8dc9588` | `COMMITTED` |

##### Commit: `move-blog-posts`

**Repository:** Noodlestan Web

**Message:**

```
build(noodlestan-web): Add `blog` posts moved from management.

- Add four stripped posts under `apps/noodlestan-web/src/content/blog/`.
- Frontmatter carries `title`, `summary`, assigned `date`, capped `keywords`.
```

### Iteration: Add Blog Collection, Post Routes and Blog Home

**Id:** `add-blog-collection-routes-and-blog-home`

**Status:** `DONE`

**Purpose:** Define the `blog` collection with the future-date filter, publish one static page per published post at `/blog/{slug}/`, and publish the `/blog/` blog home listing all published posts.

**Description:** Extend `$APP/src/content.config.ts` with the `blog` glob collection, define the single shared published-posts selection in `$APP/src/lib/blog.ts`, create the `BlogItem` card, the `/blog/{slug}/` post page and the `/blog/` blog home. `BlogItem` is created in this iteration (before the draft's iteration 3) so the blog home can reuse the card pattern; iteration 3 builds `BlogList` on it.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `./instructions/add-blog-collection-routes-and-blog-home.md`

**Changes:**

- Extend `$APP/src/content.config.ts` with the `blog` glob collection + schema `{title, summary, date, keywords}` (`date: z.date()`, `keywords` max five), explicit slug `generateId`, keeping `projects` unchanged.
- Create `$APP/src/lib/blog.ts`: the shared published-posts selection (exclude future-`date` posts, sort newest-first) plus a UTC `formatPostDate` helper; used by post routes, blog home and (iteration 3) the home `BlogList`. No selection logic is duplicated in pages.
- Create `$APP/src/components/pages/home/BlogItem.astro`: card with linked title (`/blog/{id}/`), `summary`, publication `date` (`<time datetime>`), at most five `keywords`; styles mirrored from `ProjectItem`.
- Create `$APP/src/pages/blog/[slug].astro` per Scope above, reusing `PageLayout` (head title/description from entry data; description = `summary`) and `.markdown`/`.main-section` styles; date + keywords under the title and a back-link to `/blog/`; no new layout.
- Create `$APP/src/pages/blog/index.astro` (blog home) per Scope above, reusing `BlogItem` for all published posts, newest-first.
- Verify with a temporary future-dated fixture (never committed) that the fixture gets no route and no blog-home entry (see instructions).

**Dependencies:**

- Iteration: Move Blog Posts (collection files must exist).

#### Commits:

| ID                                         | Repository / Checkout / Branch           | Policy   | Hash      | Status      |
| ------------------------------------------ | ---------------------------------------- | -------- | --------- | ----------- |
| `add-blog-collection-routes-and-blog-home` | Noodlestan Web / `$WEB` / current branch | `NOPUSH` | `b3d5ddd` | `COMMITTED` |

##### Commit: `add-blog-collection-routes-and-blog-home`

**Repository:** Noodlestan Web

**Message:**

```
build(noodlestan-web): Add `blog` collection, post routes and blog home.

- Add `blog` glob collection; schema `title`/`summary`/`date`/`keywords`.
- Exclude future-dated posts everywhere; newest-first ordering.
- Add `/blog/{slug}/` post pages and the `/blog/` index.
```

### Iteration: Add Home Page Blog Summary

**Id:** `add-homepage-blog-summary`

**Status:** `WORKING`

**Purpose:** Render the latest-five blog summary section on the home page, before the project list, linked to the blog home and post routes.

**Description:** Create `BlogList` on the iteration-2 `BlogItem`, insert it between `Hero` and `ProjectList` on the home page, and add the recommended `Blog` site-nav link (default yes; omitted only if the human declines before execution — see Open Decisions).

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `./instructions/add-homepage-blog-summary.md`

**Changes:**

- Create `$APP/src/components/pages/home/BlogList.astro` per Scope above: section `container main-section` with anchor `id="blog"`, heading + intro copy supplied in the instructions (human may edit the text — see Open Decisions), the five most recent published posts newest-first as `BlogItem` cards, and a visible link to `/blog/`; grid styles mirrored from `ProjectList`.
- Insert `<BlogList />` between `Hero` and `ProjectList` in `$APP/src/pages/index.astro` (section order becomes Hero, Blog, Projects, Workflows, Contributing, About).
- Add a `Blog` link (`/blog/`) as the first link in `$APP/src/layouts/components/SiteNav.astro` — recommended default; skip only if the human has declined before execution (Open Decision 3). The commit message does not enumerate the nav link, so the blueprint stays accurate either way.
- Verify with the temporary future-dated fixture (never committed) that the fixture shows no home card (see instructions).

**Dependencies:**

- Iteration: Add Blog Collection, Post Routes and Blog Home (summary links must resolve).

#### Commits:

| ID                          | Repository / Checkout / Branch           | Policy   | Hash  | Status     |
| --------------------------- | ---------------------------------------- | -------- | ----- | ---------- |
| `add-homepage-blog-summary` | Noodlestan Web / `$WEB` / current branch | `NOPUSH` | (TBD) | `AUTHORED` |

##### Commit: `add-homepage-blog-summary`

**Repository:** Noodlestan Web

**Message:**

```
build(noodlestan-web): Add home page `blog` summary section.

- Add `BlogList` rendering capped `BlogItem` cards, linked to posts and `/blog/`.
- Render `BlogList` between `Hero` and `ProjectList` on the home page.
```

## Work

### Next

Refinement is done, all iteration instructions are `READY`, and validation for delegation is complete with its findings fixed (see Feedback); this plan now lives in `_backlog/3-now/`. Delegate Iteration: Move Blog Posts (`move-blog-posts`) first, then the remaining iterations in order. The human open decisions under Coordination have defaults encoded in the instructions and do not block delegation; the human may adjust copy, dates (frontmatter only), or the nav-link step before or during execution.

### Blockers

- None. Open Decisions below are non-blocking: each has a concrete default in the instructions (assigned dates, supplied heading/intro copy, nav link added, date+keywords+back-link on post pages, full filename slugs retained).

## Operating Instructions

| Operation              | Source                 | Origin | Overrides | Workflow       | Purpose                                                        |
| ---------------------- | ---------------------- | ------ | --------- | -------------- | -------------------------------------------------------------- |
| Writing Commit Message | `$WORKSPACE/_guide.md` |        |           | Planning Work  | Write standardized message according to context conventions.   |
| Setting Up             | `$WEB/_guide.md`       |        |           | Executing Work | Prepare the execution environment (`npm ci` at repo root).     |
| Verifying Step         | `$APP/_guide.md`       |        |           | Executing Work | Per-step app gates: `lint:fix`, `lint`, `build` in `$APP`.     |
| Verifying Completion   | `$WEB/_guide.md`       |        |           | Executing Work | Repo gates before commit: `npm run ci` + `npm run peer:check`. |

::READ `$WORKSPACE/knowledge/conventions/writing-commit-message.art` — Commit message conventions (`{Type}({Scope}): {Description}.`, allowed types/scopes, max 120 chars).

---

## Coordination

### Not In Scope

- **Any automation** — no sync/copy script, build-time fetch, symlink or submodule to `$MANAGEMENT` in v1 (see Decisions).
- **Management edits** — no editorial workflow changes in `$MANAGEMENT`; sources are not edited or deleted by this plan.
- **Body editing** — no changes beyond stripping the editorial preamble and leading `#` title and extracting `summary`/`keywords`.
- **Post extras** — no authors, reading-time, prev/next navigation, RSS/syndication, comments, or CMS in v1.
- **Deployment** — no deploy step; commit policy is `NOPUSH`.

### Evidence

- **Move gate** — exactly 4 files in `$APP/src/content/blog/`; frontmatter has only `title/summary/date/keywords`; dates are the assigned December 2026 Tuesdays; `grep` shows no `**Purpose:**`/`**Status:**`/`**Description:**` preamble or duplicate `#` title in generated bodies; each `summary` matches the first body paragraph; each `keywords` list has at most five entries.
- **App gate** — from `$APP`: `npx astro sync` (iteration 2, after the `blog` collection is added — regenerates the gitignored `.astro` types so `lint`'s `tsc` sees `CollectionEntry<'blog'>`; idempotent, re-run in later iterations only if a collection type error appears), then `npm run lint:fix`, `npm run lint`, `npm run build` (per `$APP/_guide.md`); schema errors must fail the build. Verification steps record a baseline `git status --short` before `lint:fix` and never revert or stage baseline-dirty paths (currently `data/**`).
- **Routes gate** — `dist/blog/index.html` and `dist/blog/{hello-world,how-artificial-is-noodlestan,reading-paths-are-the-agents-runtime-interface,why-planning-was-separated-from-implementation}/index.html` exist; each post page has the article `<title>`, meta description = `summary`, one `<h1>`, its date/keywords, and its `##` sections. Unknown slug still hits the existing 404 page (`dist/404.html`).
- **Future-dated exclusion gate** — with a temporary future-dated fixture post added locally (not committed), `npm run build` output shows it on **no** surface — no home card, no blog-home entry, no `/blog/{slug}/` route; remove the fixture and rebuild clean. (With only the four initial past-dated posts committed, all four display.)
- **Home gate** — `dist/index.html` section order is Hero, Blog, Projects, Workflows, Contributing, About; at most five blog cards, newest-first, each with title/summary/date/≤5 keywords; the link to `/blog/` is present; every card href resolves to a built route. `dist/blog/index.html` lists all published posts newest-first. Article bodies contain only external links (spot-check `https://noodlestan.org/#contributing` still anchors to the Contributing section).
- **Repo gate** — before each commit, from `$WEB` root: `npm run ci` and `npm run peer:check` (per `$WEB/_guide.md` Verifying Completion). Human visual check of the home section, the blog home and one post page in a browser before deploy.

### Findings

- **Source format** — the four `$READY` articles carry no YAML frontmatter and no dates: a leading `#` title, a `**Purpose/Description/Titles/Length/Tags/Status:**` preamble (Titles as a one-item list), then the body starting with its first paragraph, then `##` sections. The move is therefore a per-post transformation (strip + frontmatter), not a verbatim copy.
- **Tags counts** — `hello-world` 4 tags, `reading-paths-are-the-agents-runtime-interface` 5, `why-planning-was-separated-from-implementation` 5, `how-artificial-is-noodlestan` 6 — so the five-keyword cap drops exactly one tag (`governance`, last in source order) on one post.
- **Dates** — 2026-12-01, 08, 15, 22 are Tuesdays, all in the past relative to 2027-01-01, so all four posts display under the future-date exclusion. The spare fifth Tuesday (2026-12-29) is unused.
- **App patterns** — `$APP/src/content.config.ts` already defines the `projects` collection with the `file()` loader; `ProjectList`/`ProjectItem` are the list/card pattern to mirror; `PageLayout` wraps `HomeLayout` and takes `content: {title, description}`; `.main-section`/`.markdown` prose styles ship in `@noodlestan/astro-components` global.css. Astro 7.4.2 is installed and provides the `glob` loader (`astro/loaders`) and `render(entry)` (`astro:content`).

### Decisions

- **Content source: manual agent move, committed copies (chosen, revised 2027-01-01).** Automation is overkill for the initial four posts and explicitly not wanted yet: an agent moves each post over individually, stripping it to pure content, so a human can review each transfer. The stripped `$APP/src/content/blog/*.md` files are committed in `$WEB`, so `$APP` builds standalone (per `$WEB/_guide.md` / deployment record: static build from this repo alone, no sibling checkouts, no CI fetch configured, `$MANAGEMENT` is private per the planning-separation article). The `projects` cross-repo precedent is adapted accordingly: its copy-script step is dropped, only the committed-data → Astro-collection pattern carries over.
- **Rejected: sync script** (`update-blog-posts.ts` and workspace sibling resolution) — first-draft approach, rejected by the human as overkill with no automation wanted yet. Revisit only if post volume or cadence makes manual moves painful.
- **Rejected: manual copy verbatim** — the source format (no frontmatter; `# Title` + `**Purpose/Description/Titles/Length/Tags/Status:**` preamble) still needs stripping and frontmatter authoring per post; the move is a per-post transformation, just executed by an agent one post at a time instead of a script.
- **Rejected: symlink** `$APP/src/content/blog` → `$READY` — breaks a standalone clone/build/deploy, publishes the editorial preamble verbatim, and lets management commits change the site with no `$WEB` review commit.
- **Rejected: submodule / build-time fetch** — both need credentialed access to the private management repo at clone/build time; no submodule precedent or tooling in `$WEB`, no token/CI configuration exists, and a fetch failure would break the build. Revisit only if management becomes public and CI exists.
- **Updates:** edit in `$MANAGEMENT` → agent manually moves the updated post over in `$WEB` (same per-post strip + frontmatter steps) → review the diff in `$APP/src/content/blog/` → lint/build → commit in `$WEB` → deploy as usual. (Deleting/replacing superseded management sources is an editorial decision outside this plan.)
- **Metadata mapping:** `title` ← `#` heading (validated against `Titles[0]`); `summary` ← first paragraph of the body (the preamble `**Description:**` is stripped, not published); `keywords` ← `**Tags:**` split on commas, at most five per post/card, first five in source order; `date` ← publication date assigned at move time (sources carry none — see date assignment below). `Purpose`/`Titles`/`Length`/`Status`/`Description` preamble is stripped, not published; body is verbatim after the preamble (its leading `#` title is dropped — the page renders `<h1>`). Slug = source filename without `.md` (Astro entry `id`, pinned by an explicit `generateId`). There is no `order` field — display order is derived from `date`.
- **Publication dates (initial posts):** descending in the previous reading order, so newest-first listings still show Hello World first and How Artificial second: `hello-world` = 2026-12-22, `how-artificial-is-noodlestan` = 2026-12-15, `reading-paths-are-the-agents-runtime-interface` = 2026-12-08, `why-planning-was-separated-from-implementation` = 2026-12-01. The mapping is encoded as the default in the iteration-1 instructions; swapping entries is a frontmatter-only change before Iteration 1 executes (Open Decision 1).
- **Future-dated posts:** a post whose publication `date` (compared as **UTC calendar dates**, not instants — so a post dated today is published all day today UTC, with no timezone day-shift) is after the build date is not displayed anywhere — excluded from the home `BlogList`, the `/blog/` blog home, and post routes. Corollary: revealing such a post requires a rebuild after its date passes (static site, no client-side reveal).
- **Sorting:** newest-first by `date` on every surface. The home `BlogList` shows at most the five most recent published posts and links to the blog home; the blog home shows all published posts.
- **Routes:** `/blog/` (blog home) and `/blog/{slug}/` per post, e.g. `/blog/hello-world/`. The `/blog/` prefix namespaces posts (matches the `content/blog` source terminology). Trailing-slash hrefs to match Astro's directory build output. The blog home is in scope in v1 because the home section is capped at five cards and needs a destination for the full listing.
- **Home placement:** `Hero → Blog → ProjectList → Workflows → Contributing → About` (revised 2027-01-01 per human direction, superseding `Hero → ProjectList → Workflows → Blog → …`). The blog is the first content section after the hero, previewing the latest five posts with a link onward to the blog home.
- **Commit blueprints:** one commit per iteration in `$WEB`, type `build` (allowed `$WORK`, scope `%project` = `noodlestan-web`, matching this repo's `build(noodlestan-web): …` precedent), policy `NOPUSH`, branch = the execution branch recorded at delegation time (tables show the current branch placeholder). Workers stage only their iteration's files by explicit path — concurrent unrelated work in the checkout is never staged or reverted.

### Knowledge to Update

- None in v1. No sync operating instructions are added to `$WEB/_guide.md` (automation explicitly rejected); the manual-move update process is recorded under Decisions above. Revisit if scripted sync is ever adopted.

### Open Decisions (human)

Each decision below is **non-blocking**: the instructions encode the stated default, so execution can proceed; changing a default is a text/frontmatter/step change, not a re-plan.

1. Confirm the December 2026 Tuesday date-assignment mapping (descending in reading order — Hello World 2026-12-22 … Why Planning 2026-12-01) so newest-first listings preserve the intended order; any other mapping is a frontmatter-only change. Default encoded: the mapping above.
2. Approve the home section placement before `ProjectList` (directed 2027-01-01) and the heading/intro copy for the home section and the `/blog/` blog home. Default encoded: placement as directed; copy supplied verbatim in the iteration 2/3 instructions (`Blog` heading; short intro lines) — edit the text before or during execution to change it.
3. Add a `Blog` link to `SiteNav` (`/blog/`) — recommended yes (Workflows is notably absent from nav today, so either is consistent). Default encoded: add it as the first nav link; omit the step only if declined before execution.
4. Post-page extras: show date and keywords under the title (recommended) and a back-link to the blog home (`/blog/`); prev/next navigation deferred. Default encoded: date + keywords + back-link implemented in iteration 2.
5. Retain full source filenames as slugs/URLs (long for posts 3–4) for 1:1 traceability — recommended; shorter slugs would be a deliberate, hard-to-reverse choice. Default encoded: full filenames retained.

### Follow Ups

- Prev/next post navigation in `date` sequence.
- Revisit scripted sync (`update-blog-posts`) if post volume/cadence grows; revisit fetch/submodule sourcing if `$MANAGEMENT` becomes public and `$WEB` gains CI.
- RSS/syndication once a post cadence exists.

### Feedback

- **Validate plan for delegation (2027-01-01, agent-delegator): NOT READY → fixed by the architect.** No deviations from the human decisions were found; eight encoding/verification defects were, all fixed in this revision: (1) [blocking] frontmatter `title`/`summary` now written as double-quoted YAML scalars (single-quoting broke on apostrophes in the reading-paths post), with the exact escaped lines shown and a raw-lines check added; (2) [blocking] `npx astro sync` inserted before the first `lint`/`tsc` in iteration 2 (stale `.astro` types would otherwise fail the gate before the regenerating build ran); (3) order checks now compare byte offsets (`grep -bo`), not line numbers on compressed one-line HTML; (4) `<h1>` count via `grep -o '<h1[ >]' … | wc -l` (Astro scoped attributes defeat a literal `<h1>` grep); (5) SiteNav check greps `href="/blog/"[^>]*>Blog<` instead of an exact anchor string Astro never emits; (6) every `lint:fix` step records a baseline `git status --short` — baseline-dirty paths (currently `data/**`) are never reverted or staged, only files newly modified during the step may be reverted; (7) future-date comparison is by UTC calendar date, not instant; (8) iteration-3 commit blueprint reworded (`BlogItem` is created in iteration 2, only rendered by `BlogList` in iteration 3; plan and instructions copies byte-identical again).
