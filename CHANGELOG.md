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

- **Did:** Fixed the last two pagination bugs from the debug session: (1) `onPaginationClick` in `HomePage` was an arrow *returning* the handler instead of *calling* it — now the handler is passed directly and prop types are aligned along the chain (`(newPage: number) => void`); (2) off-by-one — the "last page" button sent `totalPages - 1` instead of `totalPages`. Also landed during the session: `await response.json()` before validation, error messages on thrown errors (the error UI shows them instead of the list), and the transformer now extracts `origin.name` / `location.name`. Verified: cards render, pagination drives `?page=N` in the URL, refetch follows the URL. `pnpm lint`, `tsc --noEmit`, `pnpm test` all green.
- **Concepts explained:** passing a function reference vs calling it; why TypeScript accepts a value-returning function where `() => void` is expected; `fetch` returns a `Response`, the body needs a separate read step.
- **TODO:** Implement search (debounced, resets `page` to 1 — Features 3/5); normalize `?page=1` in the address bar (FAQ, deferred — required before submission); align the app search param name with the logged schema (`search` in the app URL, `name` only in the API request); remove the debug `console.log`; commit this slice; Feature 4 detail view next.
