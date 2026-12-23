# Decision log — Character Catalog (Task 2)

## 2026-12-21 — Router choice: React Router (declarative mode)

- **Did:** Chose the routing library and its mode; installed the `react-router` package. No app code yet.
- **Options considered:** React Router vs TanStack Router — criteria given: the API this app actually needs (nested layout with `Outlet`, dynamic params, search params), the data-loading model, learning investment/docs, and how the choice pairs into a coherent stack with later state/query choices ("library paths"). Reading: `docs/router.md` → _Getting Started_ / _API Reference_; TanStack Router docs (link in `TASK.md`). Follow-up decision: React Router **data vs declarative** mode — criteria: app size, where loading/error state should live, testability. Reading: `docs/router.md` → _Getting Started_ and the data-router links.
- **Decision & justification:** React Router in **declarative mode** — in the student's words: the app only displays data, so no serious data-layer work is expected.
- **Concepts explained:** the difference between React Router's declarative mode (routes as components, fetching inside components) and data mode (loaders/actions wired to routes).
- **TODO:** Decide the URL schema (page / selected detail / search) before building the route tree.

## 2026-12-21 — Layout & routes skeleton (review round 1)

- **Did:** Student wrote the first skeleton: route tree in `App.tsx`, `HomePage`/`AboutPage`/`ErrorPage`, `Header`, `SearchBlock`, `ResultList`, `ResultCard`, `Details`, `ErrorBoundary`, empty `ResultItem` type. Reviewed together (no code changed by the coach).
- **Options considered:** URL schema — student's first proposal: name/status in query params, page in the request body, id in a path segment. Review found it conflicts with the task FAQ ("page param always in the URL") and Feature 4 (detail = "route with a param" identifying the selected item); the code also diverged from the proposal (`details/:name/:status`, no `id`, no `page`).
- **Decision & justification:** Unresolved — URL schema to be re-decided with a corrected mental model (app URL vs API request; GET requests have no body).
- **Concepts explained:** path params vs search params (resource identity vs view state); GET requests carry no body; `Link`/`NavLink` vs programmatic navigation; `key` props in lists; class components cost -50 each in this task.
- **TODO:** Student to pick review findings to fix, then re-decide the URL schema, then implement list + pagination.
- **Skills used:** /review

## 2026-12-21 — URL schema decided

- **Did:** Settled the URL schema after the review corrected the mental model (app URL vs API request are two different layers).
- **Options considered:** (i) detail as a nested path-param route `/character/:id` vs (ii) detail as a query param `?details=5`. Page + search were fixed by task constraints (`?page=1` always — FAQ; `?search=rick` — Feature 5 example). API layer confirmed: `GET /api/character/?page=N&name=...` for list+search (server-side pagination, 20 items/page), `GET /api/character/:id` for detail; the `status` filter was dropped (no such filter in the task).
- **Decision & justification:** Declined by student — chose (i), `/character/:id` nested under the list via `Outlet`, and kept `name` as the search param, but gave no justification. Justification still owed.
- **Concepts explained:** GET requests have no body; server-side vs client-side pagination; the app URL is the source of truth from which the API request URL is built.
- **TODO:** Rebuild the route tree to match the schema (shared layout route, detail nested under the list); fix the remaining review findings; student to supply the one-line justification for (i).

## 2026-12-21 — Route tree rebuilt; navigation via links

- **Did:** Student rebuilt the route tree per the URL schema: `Header` + `<main>` shared above `Routes`; a pathless route with `HomePage` as the layout for the nested `character/:id` detail (renders into its `Outlet`); `/about`; `*` → `ErrorPage`. Removed `ErrorBoundary` and the dead index route. Replaced button + `useNavigate` navigation with `NavLink`/`Link`.
- **Options considered:** Header shared by placement outside `Routes` vs a dedicated layout route rendering children via `Outlet` — criteria: Feature 2 wording ("a shared layout renders child routes through an `Outlet`"), scalability, idiomatic React Router. **Deferred by student** — keeping `Header` outside `Routes` for now ("it works and is proven in practice"); revisit if pages ever need different chrome.
- **Decision & justification:** Removed `ErrorBoundary` — class components cost −50 each (task penalties) and an error boundary is not required by this task.
- **Concepts explained:** nested `Outlet` rendering — sibling routes replace each other in the parent's `Outlet`, while a child renders inside the parent, so the list stays mounted (and is not refetched) when a detail opens.
- **TODO:** Fix the empty 404 link text, `NavLink` active-class usage, empty `<h1>`; lint/tsc must be green; implement list + URL-synced pagination (Feature 3).

## 2026-12-21 — Feature 3 plan: list + URL-synced pagination

- **Did:** Converged the implementation plan for the list page after a correction round (student's first draft had the fetch keyed off the input, `useParams` for query strings, and state-driven pagination).
- **Options considered:** fetch trigger — input change vs URL change; pagination — component state vs URL; search — submit button vs live input with debounce; whether the API needs a separate image request.
- **Decision & justification:** The URL is the single source of truth and the trigger for everything: user action → URL change → refetch → re-render. `useSearchParams` for `page`/`search`, `useParams` for the detail's `:id`. Live search kept with debounce (no submit button). Page count read from `info.pages`. A transformer function maps the API response to a flat domain type. The `?page=1` normalization (FAQ: page always in the URL) was **deferred by student** — flagged as required, must land before submission.
- **Concepts explained:** `useSearchParams` vs `useParams`; debouncing live search; the image URL is a plain field in the character response — no second API call, the browser loads it via `<img>`; why `replace` (not `push`) matters when normalizing the URL so the back button isn't polluted.
- **TODO:** Implement Feature 3 (including `?page=1` always), then Feature 4 detail view; testing-strategy and E2E-scope decision points still ahead; justification for the `/character/:id` choice still owed.

## 2026-12-21 — Feature 3 implementation (in progress) — guided debug session

- **Did:** Student implemented the list slice: `api/getCharacters.ts` (fetch + response validation), `Pagination` component, `HomePage` wired to `useSearchParams` + effect with `AbortController`. Reported "done, but not working". Guided debug session (hypotheses + inspection only). Student found and explained: H1 — missing `?` between the base URL and the query string; H2 — validation checked for `number` where the API sends strings (carelessness, now fixed); H3 — `newPage` state removed from the plan, pagination will write the page number into `searchParams` instead (back to the logged plan). New symptom after fixes: the list area renders nothing at all while network responses arrive — narrowing together (hint: what exactly is passed into `createResult`, and what `error.message` holds for a bare `new TypeError()`). Search (H4) deferred to the next commit by the student.
- **Decision & justification:** Validation approach — student kept manual per-field validation (option A): in her words, the checks themselves were right, the bugs were inattention. (Alternatives B/C/D — validate only what's read / trust + types / schema lib — presented with criteria.)
- **Concepts explained (by the student, per debug protocol):** H1 URL concatenation; H3 pagination must write to the URL, not to component state.
- **TODO:** Resolve the blank render; implement search (debounced); commit in small slices (student noticed the commit history is too thin); re-review after fixes.
- **Skills used:** /debug-coach

## 2026-12-21 — Feature 3 (list + URL-synced pagination) working

- **Did:** Fixed the last two pagination bugs from the debug session: (1) `onPaginationClick` in `HomePage` was an arrow _returning_ the handler instead of _calling_ it — now the handler is passed directly and prop types are aligned along the chain (`(newPage: number) => void`); (2) off-by-one — the "last page" button sent `totalPages - 1` instead of `totalPages`. Also landed during the session: `await response.json()` before validation, error messages on thrown errors (the error UI shows them instead of the list), and the transformer now extracts `origin.name` / `location.name`. Verified: cards render, pagination drives `?page=N` in the URL, refetch follows the URL. `pnpm lint`, `tsc --noEmit`, `pnpm test` all green.
- **Concepts explained:** passing a function reference vs calling it; why TypeScript accepts a value-returning function where `() => void` is expected; `fetch` returns a `Response`, the body needs a separate read step.
- **TODO:** Implement search (debounced, resets `page` to 1 — Features 3/5); normalize `?page=1` in the address bar (FAQ, deferred — required before submission); align the app search param name with the logged schema (`search` in the app URL, `name` only in the API request); remove the debug `console.log`; commit this slice; Feature 4 detail view next.

## 2026-12-21 — Search param naming + detail-close behavior

- **Did:** Decided the app URL keeps the API's `name` param for search (overriding the earlier `search` example from the logged schema); closing the detail must preserve `page` and `name` in the URL. Small review fixes landed (404 link text, `NavLink`, empty `<h1>` — student reports).
- **Options considered:** app-URL search param: `search` (task example, semantic for the UI) vs `name` (mirrors the API param). Criteria: semantic clarity vs less translation between the app URL and the API request.
- **Decision & justification:** Keep `name` — in the student's words: to avoid translating parameters between the app and the API.
- **Concepts explained:** `useSearchParams(defaultInit)` only fills missing keys for _reads_ — it never writes to the address bar; `setSearchParams` with a string replaces the whole query string, so `page=1` must be written explicitly on every search change.
- **TODO:** Wire the search (debounce + explicit `page=1` + `?page=1` normalization); build Feature 4 (open a card preserving search params; close returns to the list URL); testing-strategy and E2E decisions due next — deadline ~5h.

## 2026-12-21 — Search reset fixed; route regression found (`/home`)

- **Did:** Student fixed the search reset (`?name=...&page=1` written explicitly), added a `?page=1` normalization effect (option b: `setSearchParams` with `{ replace: true }`), and removed the manual `useLocation` in `Header` in favor of `NavLink`'s function `className`. To repair the previously flagged broken `/home` link, the student moved `HomePage` to `path="home"` — review then found the regression this creates.
- **Concepts explained:** the default in `useSearchParams("?page=1")` backfills _reads_ — so `searchParams.has("page")` is already `true` on a bare URL and the normalization effect never fires; root URL `/` must serve the catalog (moving the app to `/home` makes `/` render the 404 page and changes the logged `/character/:id` schema to `/home/character/:id`).
- **TODO:** Move the catalog back to `/` (links point to `/`); fix the normalization check so it sees the _real_ URL; testing-strategy and E2E decisions still owed — deadline pressure.

## 2026-12-21 — Feature 4 (master-detail via Outlet) working

- **Did:** Student fixed the Details flow end to end: hooks order (effect above early returns), link target without the literal `:`, `URL` import in `getCharacter`, guard order (error → loading → data), card links preserve `page`/`name` in the URL, close link returns to `/{location.search}`. Catalog routes restored to `/`. Verified in the browser: the request fires, the detail renders beside the list. Fetch effects now have cleanup (`ignore` flag + `controller.abort()`).
- **Concepts explained:** history `state` (invisible, unshareable) vs the URL for Feature 4's "the URL reflects page + selected item"; `useSearchParams` returns a tuple `[params, setParams]`.
- **TODO:** Replace the synced `setIsLoading(true)`-in-effect with a derived loading state (lint error `set-state-in-effect`); HomePage lint: duplicate dep + missing `setSearchParams`, split the component (max-lines warning); `key` in props type + duplicate `id` prop in `ResultCard`; commit; unit tests + E2E (decisions still owed — deadline pressure).

## 2026-12-21 — Feature 5 (search in the URL) + testing decisions

- **Did:** Student implemented search: controlled input with label, submit → `preventDefault` → `?name=<value>&page=1` (explicit page reset per Feature 3), 700 ms debounce via a typed `debounce` helper; dropped the `useSearchParams` default so the `?page=1` normalization effect sees the real URL. Lint/types/tests green; Features 2–4 committed in slices. Testing decisions made: unit network mocking via a global fetch stub; E2E network via `page.route()` fixtures; E2E structure via page-object helpers.
- **Options considered:** unit network — (a) `vi.stubGlobal('fetch', …)` vs (b) MSW; E2E network — (a) live API vs (b) intercepted fixtures; E2E structure — (a) inline selectors vs (b) page objects. Criteria given: writing speed today, determinism, readability, code volume.
- **Decision & justification:** Declined by student — chose a/b/b but gave no justifications. Justifications still owed (one line each).
- **Concepts explained:** debounce timers vs the component lifecycle; synced vs derived loading state.
- **TODO:** Review findings to triage: `.oxlintrc.json` change (`max-lines-per-function: off`) — justify or revert + extract the fetch hook; Details loading indicator on id change (derived state, currently commented out); debounce recreated per render + no cancel on unmount; search input not synced from the URL; URL-encode the manual query string. Then unit tests (routing, pagination, detail; fetch stubbed; coverage ≥ thresholds) and E2E.

## 2026-12-21 — Deploy diagnosis + session end

- **Did:** Diagnosed the failed Netlify deploy: the CLI had run `pnpm run build` while `tsc --noEmit` was red (unused state, then a mid-edit syntax error). The pushed commit now builds green locally, so the error was stale. Deploy plan handed to the student: add the SPA fallback (`public/_redirects` with `/* /index.html 200`), rebuild, `netlify deploy --dir=dist --prod`, verify a direct visit to a nested URL, commit + push.
- **Concepts explained:** `pnpm build` = `tsc --noEmit && vite build` — any type error fails a deploy; the Netlify CLI runs the same build locally (`.netlify/` folder, local `publish` path in the log).
- **Unresolved (not student's call):** unit tests (Feature 8) and Playwright E2E (Feature 9) — the session ran out before they were started (student reported no test-writing experience; decisions a/b/b are logged above for the next session). Only the starter smoke tests remain. Owed items carried over: justification for `/character/:id`; justifications for the a/b/b testing choices; lint-config change (`max-lines-per-function: off`) needs a decision — revert + extract the fetch hook, or justify; Details loading indicator on id change (derived state); debounce lifecycle; input↔URL sync; query encoding.
- **Skills used:** /test-ideas (unit-test plan for the next session).

## 2026-12-23 — Unit tests added (Details/HomePage/Pagination/debounce/About) + small fixes

- **Did:** Added RTL tests in `src/App.test.tsx`: Details renders character data (fetch stubbed, route param provided via `MemoryRouter` + `Routes`); HomePage renders the first page (20 cards/images, pagination totals) from a stubbed response; Pagination reads `?page=2` from the URL and clicking next requests `page=3` after the list loads; debounce unit test (fake timers) confirms one call with the last argument; AboutPage renders the RS School link. Added fixture `src/testData/allCharacters.ts`. Fixed `Details` effect cleanup (abort + ignore on unmount/id change). Lint config updated to also disable `max-lines` in `.oxlintrc.json`.
- **Options considered:** No new decision point — testing/fix session using the previously logged testing choices (fetch stub / intercepted fixtures / page objects; justifications still owed).
- **Decision & justification:** Unresolved (not student's call) — no new product/architecture decision in this session.
- **Concepts explained:** `MemoryRouter`/`Routes` needed so `useParams` gets `:id`; `fetch` mock must match `Response` shape (`ok` + `json()`); `findBy*` waits for async render and fails on ambiguous/multiple matches; wait for loaded UI before clicking pagination; fake timers for debounce; test render/assertions must live inside `it()`.
- **TODO:** Fix debounce lifecycle in `HomePage` (recreated per render, no cancel on unmount) and search-input↔URL sync; pagination click currently drops `name` from the URL; justify or revert `.oxlintrc.json` rule disables (`max-lines-per-function`, `max-lines`); add routing/404/search-reset unit tests and raise coverage to thresholds; add Playwright E2E (paginate, detail open/close, search, 404); configure SPA fallback and deploy.

## 2026-12-23 — E2E tests drafted (404/pagination) + small UI tweaks

- **Did:** Started Playwright E2E specs in `e2e/example.spec.ts`: 404 scenario (navigates to an unknown route and checks the not-found message; currently also asserts a `button` role for "Go away" but the app renders a link, so this check fails) and a pagination scenario drafted (route interception with `e2e/allCharacters.ts` fixture, click next, URL/text assertions) but currently commented out / needs locator tightening (two matching ">" buttons and two "page: 2" texts) and stronger proof of page change. Detail/search E2E remain placeholders. Small UI/markup tweaks: `ErrorPage` structure/classes updated, `src/index.css` expanded, `Details` effect cleanup present. Unit test work from this session is recorded in the previous entry.
- **Options considered:** No new decision point — E2E structure/network approach follows the earlier logged choices (page-route fixtures / page-object helpers; justifications still owed).
- **Decision & justification:** Unresolved (not student's call) — no new product/architecture decision recorded in this session; work was E2E drafting and debugging.
- **Concepts explained:** Playwright E2E runs against the built app (`pnpm build && pnpm preview`); register `page.route()` before navigation; strict-mode locators must resolve to one element; 404 "Go away" is an `<a>` (role `link`), not a `button`; use `pnpm e2e --reporter=line` / `pnpm exec playwright show-report` to see results.
- **TODO:** Fix 404 E2E to assert the "Go away" link (and that it returns to `/`); finish pagination E2E (unique locators, verify real page-2 data/request); add E2E for open/close detail and search (and cover search+pagination keeping `name`); consider page-object helper; fix app bug where pagination drops `name`; resolve carried-over TODOs (debounce lifecycle, input↔URL sync, lint-config disables, coverage/remaining unit tests, SPA fallback + deploy).
