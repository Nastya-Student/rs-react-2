# Decision log — Mini-shop (Task 3)

## 2026-12-26 — State library decision deferred

- **Did:** Presented the state library decision (Redux Toolkit vs Zustand) with criteria and reading; no store code written.
- **Options considered:** Redux Toolkit vs Zustand — criteria: structure vs boilerplate, selective subscriptions, immutability model, tooling/persistence middleware, testing/reset, pairing with the Task 4 query library. Reading: `docs/state-management.md` → _Theory_ and _Questions to weigh_.
- **Decision & justification:** Deferred by student — student wants to return to this question; revisit before implementing the store (Feature 2) and again before submission.
- **Concepts explained:** Selective subscriptions, Immer vs `set`, store testing/reset.
- **TODO:** Log the student's choice and one-line justification before the store implementation is finalized.

## 2026-12-26 — State library: Redux Toolkit

- **Did:** Resolved the deferred state library decision for Feature 2; dependencies being installed.
- **Options considered:** Redux Toolkit vs Zustand — criteria: structure vs boilerplate, selective subscriptions, immutability model, tooling/persistence middleware, testing/reset, pairing with the Task 4 query library. Reading: `docs/state-management.md` → _Theory_ and _Questions to weigh_.
- **Decision & justification:** Redux Toolkit — "there is an existing structure I don't have to invent myself; convenient Redux DevTools; RTK Query comes with it for server requests". Student notes there is no substantial difference between the two libraries: both do the job with store objects and connected components.
- **Concepts explained:** Selective subscriptions, Immer vs `set`, store testing/reset, RTK Query pairing for Task 4.
- **TODO:** Configure the store; decide store shape/slices before writing reducers and selectors.

## 2026-12-26 — SPA structure and router

- **Did:** Settled the page structure and navigation approach.
- **Options considered:** React Router vs TanStack Router vs no router — criteria: what "persists across navigation" in `docs/TASK.md` actually requires, setup cost vs existing knowledge, fit with the program's library paths. Reading: `docs/router.md`.
- **Decision & justification:** React Router — student wants an SPA with Home, Cart, About, and Error pages and navigation between them; notes the persistent flyout at the bottom of every page could also work without a router, and that route protection is possible but not required by the task. No product filter for now.
- **Concepts explained:** Persistent layout vs per-route rendering, route protection as optional scope.
- **TODO:** Set up routes and a shared layout holding the cart flyout; leave route protection and product filtering out of minimal scope.

## 2026-12-26 — Data source and cart persistence payload

- **Did:** Chose the product data source and what gets written to `localStorage`; fetch and persistence code not written yet.
- **Options considered:** FakeStore API vs local `products.json`; persisted cart payload of full product objects plus quantity vs id plus quantity. Criteria: determinism for tests, offline availability, number of requests, keeping product data in sync, rehydration. Reading: `docs/state-management.md`, `docs/README.md`.
- **Decision & justification:** FakeStore API as the source. For `localStorage`, student chose to save the array of products with all their data plus quantity — "there is no real mutable DB, so it reduces the number of requests, and the cart stays available when there is no connection to the DB". Student explicitly remains unsure whether this is a good option.
- **Concepts explained:** Server data vs client state, cached snapshots vs references, stale product fields in a persisted cart.
- **TODO:** Revisit the persisted payload concern when reviewing the final design; decide the in-store cart item shape and the persistence mechanism (middleware/subscription vs custom hook) separately.

## 2026-12-26 — Context vs store (Feature 6 rationale)

- **Did:** Established the written rationale for theme in Context and cart in the store.
- **Options considered:** Theme in Context vs store; cart in store vs Context — criteria: change frequency, number of consumers, Context's lack of selective subscription. Reading: `docs/context-api.md` → _Understanding Context API_.
- **Decision & justification:** In the student's own words: "Context is used for infrequent changes needed across the whole app, since it causes a re-render of all components subscribed to it. The store is needed to re-render individual components depending on the changed value."
- **Concepts explained:** Context value propagation and consumer re-renders, selective subscriptions via selectors.
- **TODO:** Include this rationale in `README.md` for Feature 6.

## 2026-12-26 — Store shape and cart item

- **Did:** Decided what lives in the store, the cart item shape, and how derived values are computed; store implementation starting now.
- **Options considered:** (a) cart slice + RTK Query for products, (b) separate `products` and `cart` slices, (c) products fetched in the component and only cart in the store; cart item as `id + quantity` vs a copy of the product; count/totals derived vs stored. Criteria: server data vs client state, single source of truth, selectors, offline availability. Reading: `docs/state-management.md` → chosen library's guide; `docs/README.md`.
- **Decision & justification:** Option (c) — "server data is products, client state is cart"; cart item is `id + quantity`; "count/totals are computed on the fly". After weighing the earlier `localStorage` concern, student decided to fetch products by id instead of persisting full product copies. On selectors: "I don't understand selectors yet" — explained the concept.
- **Concepts explained:** Selectors as functions from store state to the data a component needs, with `useSelector` subscribing to the result; derived values vs stored state; server data vs client state.
- **TODO:** Re-check selector understanding before writing the components.

## 2026-12-26 — Cart persistence mechanism

- **Did:** Chose how cart state is synced with `localStorage`; code not written yet.
- **Options considered:** RTK middleware (listener/redux-persist) vs store subscription (`store.subscribe`) vs a custom hook syncing to `localStorage`. Criteria: where sync logic lives, rehydration on load, testability. Reading: `docs/state-management.md` → chosen library's docs.
- **Decision & justification:** Store subscription with RTK ("подписка на стор RTK") — the student chose `store.subscribe` over middleware or a custom hook.
- **Concepts explained:** Store subscription as a place for side effects on state changes, rehydration at startup.
- **TODO:** Wire initial rehydration and the subscription without mutating state outside reducers; make resets clean for future tests.

## 2026-12-26 — Unit and E2E testing decisions deferred

- **Did:** Presented options, criteria, and reading for the unit testing strategy and E2E scope/structure; no test files written.
- **Options considered:** Unit — direct store/action/selector tests vs component-driven tests, and how to mock the product API (Vitest mock / fixture / MSW). E2E — journeys (add to cart, change quantity, persistence across navigation and reload, theme toggle), `localStorage` isolation, `page.route` stub vs real API, page-object helper vs inline selectors. Reading: `docs/README.md` → Vitest / RTL / Playwright / Mock APIs.
- **Decision & justification:** Deferred by student — "we'll come back to 3 and 4 later"; revisit before implementing unit tests (Feature 8) and Playwright specs (Feature 9).
- **Concepts explained:** Isolation between tests, deterministic network handling.
- **TODO:** Return to both decisions before writing test code.

## 2026-12-26 — Store shape revised: products in the store

- **Did:** Revised the earlier option (c) so product data is available through the store, allowing selectors to read both cart and product fields from `RootState`.
- **Options considered:** Keep products fetched in the component with only cart in the store; put products in the store / RTK Query so selectors read everything from `RootState`; pass products as props. Criteria: prop drilling and re-renders of the flyout, single source of truth for prices, derived totals as selectors, testability. Reading: `docs/state-management.md` → RTK guide; `docs/README.md` → Choosing the Right State Structure.
- **Decision & justification:** Products in the store (option 3) — "so as not to pass the `products` value as a prop from `App` and re-render the whole flyout because of it". This supersedes the earlier "products fetched in the component" choice; server data (products) remains distinct from client state (cart), and cart persistence still stores `id + quantity` only.
- **Concepts explained:** Prop drilling vs reading from a store subscription, pure selectors over `RootState`, derived values vs stored state.
- **TODO:** Decide how products are loaded into the store (slice + async thunk vs RTK Query); implement the `products` part and selectors; revisit testing decisions (deferred).

## 2026-12-26 — Cart controls and quantity updates

- **Did:** Settled the product card controls and how quantity changes are dispatched; no separate increment/decrement reducers.
- **Options considered:** Separate `incrementQuantity`/`decrementQuantity` actions vs reusing `addToCart` and `changeQuantity` with the quantity computed in the component. Criteria: where the new quantity is calculated, number of actions to maintain, keeping reducers simple.
- **Decision & justification:** Student's description: a product card shows an **Add** button at the bottom when `quantity = 0`, and `+`, `-`, **remove** buttons with the `quantity` value between them when `quantity > 0`. "The quantity value for `changeQuantity` can be taken from that field and increased/decreased by 1 depending on the button, right in the component, then passed as the parameter. `addToCart` is then needed only for products." Existing `addToCart`, `changeQuantity`, and `removeFromCart` cover this; no new actions added.
- **Concepts explained:** Actions/reducers (commands that change state) vs selectors (pure read functions); computing derived UI input in the component.
- **TODO:** Build the product card and cart flyout with these controls; note student's understanding that selectors are pure functions while actions involve the store (clarify that reducers can be tested directly without mocking the store).

## 2026-12-26 — How products enter the store: RTK Query

- **Did:** Chose the product-loading mechanism and started the data layer (`src/store/api.ts`, `src/store/store.ts`, `src/store/selectors.ts`, `src/store/persistence.ts`).
- **Options considered:** `products` slice + `createAsyncThunk` vs RTK Query (`createApi` with `getProducts` / `getProductById`). Criteria: where loading/error lives, fetching products by id on cart rehydration, boilerplate, API mocking in tests, DevTools visibility, pairing with Task 4. Reading: `docs/state-management.md` → RTK / RTK Query links; `docs/README.md`.
- **Decision & justification:** Declined by student — chose RTK Query (option 2) but gave no reason. Justification still owed.
- **Concepts explained:** RTK Query cache as part of the Redux store, endpoint selectors reading cached data from `RootState`.
- **TODO:** Ask the student to supply the one-line justification when convenient; finish wiring the UI to the API.
