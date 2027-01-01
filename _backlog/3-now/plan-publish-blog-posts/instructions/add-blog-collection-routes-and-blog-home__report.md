# Sub-Agent REPORT (#producer)

**Plan:** `publish-blog-posts`

**Iteration Id:** `add-blog-collection-routes-and-blog-home`

**Outcome:** `COMPLETED`

## Evidence

### Changes

Anchored on the instruction Goals — define the `blog` collection over the four committed posts, publish one static page per published post at `/blog/{slug}/`, and publish the `/blog/` blog home listing all published posts newest-first, with future-dated posts excluded on every surface via one shared selection:

| Goal element                          | Outcome                                                                                                                                                                                                                                                                                                    |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `blog` collection over 4 posts        | Added glob collection in `$APP/src/content.config.ts`; `projects` unchanged; schema `title`/`summary`/`date`/`keywords` (max 5); slug `generateId` = filename without `.md`.                                                                                                                               |
| One page per published post           | `$APP/src/pages/blog/[slug].astro` builds all 4 routes; title, meta description = `summary`, exactly one `<h1>`, date, keywords, back-link to `/blog/`, rendered body in `main-section` + `.markdown`.                                                                                                     |
| `/blog/` blog home, newest-first      | `$APP/src/pages/blog/index.astro` lists all published posts via `BlogItem` cards; byte offsets in `dist/blog/index.html` ascend hello-world (11107), how-artificial-is-noodlestan (11795), reading-paths-are-the-agents-runtime-interface (12580), why-planning-was-separated-from-implementation (13460). |
| Future-dated exclusion, one selection | `getPublishedPosts()`/`formatPostDate` defined once in `$APP/src/lib/blog.ts` and imported by both pages; `getCollection('blog')` occurs only there (grep-verified). Fixture test below passed.                                                                                                            |

#### Files changed

- `$APP/src/content.config.ts` — added `blog` glob collection (`**/*.md`, base `./src/content/blog`, pinned `generateId`) and exported it alongside unchanged `projects`.
- `$APP/src/lib/blog.ts` — new shared selection: UTC calendar-date filter (not after build date) + newest-first sort, plus `formatPostDate` (`YYYY-MM-DD` UTC).
- `$APP/src/components/pages/home/BlogItem.astro` — new post card: linked title, `summary`, date, ≤5 keywords; styles mirror `ProjectItem.astro`.
- `$APP/src/pages/blog/[slug].astro` — new post page using `PageLayout` and `render()`.
- `$APP/src/pages/blog/index.astro` — new blog home listing all published posts newest-first via `BlogItem`.

Deviation from verbatim Step 3 code (within-iteration fix, authorised by Step 7.5): the first `npm run lint:fix` in `$APP` formatted all 5 files but ESLint failed with `'formatPostDate' was used before it was defined` (`@typescript-eslint/no-use-before-define`, 2 errors in `src/lib/blog.ts`). `formatPostDate` was moved above `getPublishedPosts` (its doc comment moved with it; the word "below" was dropped from the `getPublishedPosts` comment). Semantics unchanged; re-run passed.

Verification note: the `reading-paths-are-the-agents-runtime-interface` `<title>` contains the apostrophe as the HTML entity `&#39;` (`agent&#39;s`); the title check accepts that entity form. All other literal title/grep checks passed as written.

#### Commit

- Branch: `main`
- Commit: `b3d5ddd3aee0580a59476ff80d24d042e46fee21`
- Message: exact message from Step 9 (`build(noodlestan-web): Add \`blog\` collection, post routes and blog home.` plus its 3 bullets).
- Policy: `NOPUSH` — committed locally only, not pushed. Pre-commit lefthook hooks (clean, extract, peer, ci) passed during commit.
- Staged by explicit path only: exactly the 5 files above. `$APP/src/content/blog/*.md` posts were not restaged; the fixture was absent.

#### Baseline-dirty handling

`git -C $WEB status --short` was recorded before the first `lint:fix` (Step 7.1) and showed only this iteration's 5 paths plus the pre-existing baseline-dirty `data/**` paths (11 modified `data/` files and 4 untracked `data/_records/projects/*.art` files). After `lint:fix` (both runs) the status was identical to that baseline — `lint:fix` touched only this iteration's files, so no reverts were needed. After the commit, `git status --short` lists only those same baseline `data/**` paths; they were never staged, reverted, or committed.

#### Verification results

- Step 1: `$APP/src/content/blog/` contained exactly the 4 expected posts; no `blog` collection pre-existed. `$WEB/node_modules` present, so `npm ci` was not run.
- Step 2: after replacing `content.config.ts`, `npx astro sync` from `$APP` regenerated content types (twice total: once after Step 2, once at Step 7 start).
- Step 7, `$APP`: `npm run lint:fix` pass (after the reorder fix; first run exit 1 on the use-before-define errors above), `npm run lint` pass (prettier + eslint + `tsc --noEmit`), `npm run build` pass (8 pages built, including all 4 `/blog/{slug}/` routes, `/blog/index.html`, `/404.html`).
- Step 7 route/content checks (scripted equivalent of the specified `test -f`/`grep` checks against `dist/`): all pass — 6 routes exist; each post page has its `<title>`, meta description starting with its `summary`, exactly one `<h1>`, its assigned `datetime` (2026-12-22 / 2026-12-15 / 2026-12-08 / 2026-12-01), back-link `href="/blog/"`, and its `##` section headings; blog-home byte offsets strictly ascending newest-first (see Changes table).
- Step 7.6, `$WEB` root: `npm run ci` pass (root prettier lint + turbo 3/3 packages: lint, build, test) and `npm run peer:check` pass (`passed with no findings`).
- Step 8 fixture test: created `$APP/src/content/blog/zz-fixture-future-post.md` with the exact specified content (date 2099-01-01), ran `npm run build` from `$APP` (8 pages, no fixture route generated). Assertions: `test ! -e dist/blog/zz-fixture-future-post/index.html` pass (absent); `grep -q "Fixture Future Post" dist/blog/index.html` exit 1 (no match, as required); `grep -r "Fixture Future Post" dist` exit 1 (no matches anywhere). Fixture then deleted (`rm`), rebuilt from `$APP` (pass, 8 pages), and `git -C $WEB status --short` does not list the fixture. The fixture was never staged or committed. The Step 7 route/content script was re-run after the rebuild: all pass.
- Final verification: selection defined exactly once in `$APP/src/lib/blog.ts`, imported by both new pages; no page/component re-implements the filter. `plan.md` was not modified. `$MANAGEMENT` was not touched.

## Blockers (if any)

None.

## Feedback

### For the planner

- Step 3 verbatim code fails the app's own ESLint (`no-use-before-define`) because `getPublishedPosts` calls `formatPostDate` defined below it. Future instructions should define `formatPostDate` first (as fixed here) to avoid a lint:fix failure cycle.

### For the crew

- Apostrophe-bearing titles are HTML-entity-escaped in built `<title>` tags (`&#39;`); literal `grep` title checks need the entity form for such posts. The blog-home byte-offset check worked as specified.
