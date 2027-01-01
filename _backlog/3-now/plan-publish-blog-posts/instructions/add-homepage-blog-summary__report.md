# Sub-Agent REPORT (#producer)

**Plan:** `publish-blog-posts`

**Iteration Id:** `add-homepage-blog-summary`

**Outcome:** `COMPLETED`

## Evidence

### Changes

Anchored on the instruction Goals — render the latest-five blog summary section on the home page between `Hero` and `ProjectList`, linked to the blog home and post routes, and add the `Blog` site-nav link; future-dated posts and posts beyond the five-card cap appear nowhere on the home page:

| Goal element                                            | Outcome                                                                                                                                                                                                                                                               |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Five-card home section between `Hero` and `ProjectList` | Created `BlogList.astro` using `getPublishedPosts().slice(0, 5)` (no filter/sort logic duplicated); inserted `<BlogList />` between `<Hero />` and `<ProjectList />` in `index.astro`, preserving Hero → Blog → ProjectList → Workflows → Contributing → About order. |
| Links to blog home and post routes                      | Section links to `/blog/` ("Read all posts"); each reused `BlogItem` card links to `/blog/{slug}/`. Built home page contains exactly one card link per published post (4 now, ≤ five), newest-first (byte offsets below).                                             |
| Always renders stable `#blog` anchor                    | `BlogList.astro` renders `<section class="container main-section">` with `<a class="main-anchor" id="blog" />`, `h2` "Blog", and intro in `div.text-medium` unconditionally.                                                                                          |
| `Blog` site-nav link                                    | Step 4 executed (encoded default yes; no human decline given in the delegator prompt): `<a href="/blog/">Blog</a>` is the first link inside `<nav>` in `SiteNav.astro`, before `Projects`; no other change to that file.                                              |
| Future-dated / beyond-cap exclusion on home page        | Shared selection via `getPublishedPosts()` (iteration 2) plus `.slice(0, 5)` cap; future-dated fixture test below passed (no home card, no blog-home entry, no route).                                                                                                |

#### Files changed

- `$APP/src/components/pages/home/BlogList.astro` — new five-card home section: `getPublishedPosts().slice(0, 5)`, `main-anchor` `id="blog"`, heading/intro, `blog-list` grid mirroring `ProjectList.astro` styles, and `/blog/` link. Note: `npm run lint:fix` (Prettier) reformatted this file in place (removed redundant parentheses around the `post` map parameter and expanded the "Read all posts" paragraph onto its own lines); structure, copy, cap, and styles unchanged semantically.
- `$APP/src/pages/index.astro` — added `BlogList` import after the `Hero` import and inserted `<BlogList />` between `<Hero />` and `<ProjectList />`; no other component moved, `HomeLayout` untouched.
- `$APP/src/layouts/components/SiteNav.astro` — added `<a href="/blog/">Blog</a>` as the first nav link; styles unchanged.

#### Commit

- Branch: `main`
- Commit: `0f070589ec0af3a882702c2a8c8a40f00899693c`
- Message: exact message from Step 7 (`build(noodlestan-web): Add home page \`blog\` summary section.` plus its 2 bullets).
- Policy: `NOPUSH` — committed locally only, not pushed, not deployed. Pre-commit lefthook hooks (clean, extract, peer:check, ci) passed during commit.
- Staged by explicit path only: exactly the 3 files above. Iteration-2 component files were not restaged, `dist/` is gitignored, and the fixture was absent (deleted before commit).

#### Baseline-dirty handling

`git -C $WEB status --short` was recorded before `lint:fix` in Step 5 and showed this iteration's 3 paths plus the pre-existing baseline-dirty `data/**` paths (11 modified `data/` files and 4 untracked `data/_records/projects/*.art` files). After `lint:fix`, the status was identical to that baseline (empty diff): `lint:fix` reformatted only `BlogList.astro` within this iteration's files, so no reverts were needed. After the commit, `git status --short` lists only those same baseline `data/**` paths; they were never staged, reverted, or committed. `plan.md` was not modified and remains clean at its prior HEAD state; `$MANAGEMENT` (read-only) was not touched.

#### Verification results

- Step 1: `$APP/src/content/blog/` contains the four posts (`hello-world`, `how-artificial-is-noodlestan`, `reading-paths-are-the-agents-runtime-interface`, `why-planning-was-separated-from-implementation`); `$APP/src/lib/blog.ts` exports `getPublishedPosts`; `BlogItem.astro` exists; `$APP/src/pages/blog/index.astro` and `$APP/src/pages/blog/[slug].astro` exist. `BlogList.astro` did not pre-exist and `index.astro` did not import it. `$WEB/node_modules` present, so `npm ci` was not run.
- Step 5, `$APP`: `npx astro sync` pass; `npm run lint:fix` pass (exit 0; Prettier reformatted `BlogList.astro` as noted above); `npm run lint` pass (prettier + eslint + `tsc --noEmit`); `npm run build` pass (8 pages built).
- Section order in built `dist/index.html` (byte offsets via `grep -bo`): `id="hero"` 13607 < `id="blog"` 14846 < `id="projects"` 18626. Spot checks pass: `id="workflows"`, `id="contributing"`, and `id="about"` all present after `projects`.
- Cards on home page: each slug link appears exactly once (`grep -o 'href="/blog/{slug}/"' dist/index.html | wc -l` = `1` for all four) and byte offsets ascend newest-first: hello-world 15235 → how-artificial-is-noodlestan 15923 → reading-paths-are-the-agents-runtime-interface 16708 → why-planning-was-separated-from-implementation 17588. Blog-home link `href="/blog/"` present. Card content spot-checked in built HTML for `hello-world`: linked title, `summary`, `<time datetime="2026-12-22">2026-12-22</time>`, and keyword list (`personal`, `noodlestan`, `introduction`, `collective`) all render; `grep -q 'datetime="2026-12-22"'` and `grep -q 'collective'` pass.
- Blog home and post routes intact: `dist/blog/index.html` exists and links to `hello-world`; all four `dist/blog/{slug}/index.html` routes exist.
- Nav link (Step 4 executed): `grep -o 'href="/blog/"[^>]*>Blog<' dist/index.html` outputs exactly one match (`href="/blog/" data-astro-cid-c3a3rtwy>Blog<`).
- Step 5 repo gates from `$WEB` root: `npm run ci` pass (3/3 turbo packages: lint, build, test; root prettier lint clean) and `npm run peer:check` pass (`passed with no findings`).
- Step 6 fixture test: created `$APP/src/content/blog/zz-fixture-future-post.md` with exactly the specified content (date 2099-01-01), ran `npm run build` from `$APP` (pass, 8 pages, no fixture route generated). Assertions all pass: `grep -q "Fixture Future Post" dist/index.html` exit 1 (no home card); `test ! -e dist/blog/zz-fixture-future-post/index.html` pass (no route); `grep -q "Fixture Future Post" dist/blog/index.html` exit 1 (no blog-home entry); `grep -r "Fixture Future Post" dist` exit 1 (no matches anywhere); home card counts unchanged (each real slug link still exactly once). Fixture then deleted (`rm`), rebuilt from `$APP` (pass, 8 pages), and `git -C $WEB status --short` does not list the fixture path. The fixture was never staged or committed.
- Final verification: `BlogList.astro` renders section `id="blog"` with heading/intro, at most five `BlogItem` cards newest-first via `getPublishedPosts().slice(0, 5)`, and a visible `/blog/` link; no filter/sort logic duplicated outside `$APP/src/lib/blog.ts`. Gates above pass; commit is local-only per `NOPUSH`.

## Blockers (if any)

None.
