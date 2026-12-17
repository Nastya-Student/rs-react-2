# Decision log — Weather Dashboard (Task 1)

> **2026-12-09 — Note:** прежняя запись журнала (выбор декомпозиции компонентов) была случайно удалена при ручной правке файла студентом — журнал начат заново с этого места. Само решение остаётся в силе.

## 2026-12-09 — Возврат на ветку Task 1

- **Did:** студент по ошибке переключилась на ветку `performance`; вернулись на `functional-components_nastya-student`. Дерево чистое, `src/` — стартовый placeholder, журнал перезапущен (см. Note выше).
- **Options considered:** новых точек выбора на этом шаге не было — шаг организационный.
- **Decision & justification:** студент подтвердила декомпозицию `App` + `SearchBar`, `WeatherCard`, `SavedLocations` (выбрана в прежней сессии — «как в задании»); размещение стейта — в работе, студент отвечает на упражнение.
- **Concepts explained:** ранее объяснено: что значит «где живёт стейт» и правило ближайшего общего владельца (lifting state up).

## 2026-12-14 — State placement map (planning, before code)

- **Did:** agreed where each piece of state lives; no code yet.
- **Options considered:** for each piece — keep it low in the owning component vs lift to the common parent; criteria: who reads it, who changes it, whether anyone else needs it between interactions (lifting-state-up rule).
- **Decision & justification (student's own answers):**
  - search input text → `SearchBar` — "it appears in search input and is changed by input; the text itself is displayed only in search input";
  - units selector value → `SearchBar`, passed up together with the query on submit; each saved location stores its own `units`;
  - search result + loading/error → `App` — "in the common parent component — App";
  - saved-locations list → `App` (rendered by `SavedLocations`; added via an explicit Add button in `WeatherCard` → common parent);
  - per-item controls: Refresh + Delete on each saved item; adding is a user action, not automatic on search.
- **Concepts explained:** `SavedLocation` fields retold by the student; `Units` is fixed as `'metric' | 'imperial'` (Open-Meteo's unit params are a mapping detail for the fetch layer); `id` is a `string` per the spec; latitude/longitude come from Open-Meteo's geocoding step (pointed to its docs).
- **TODO:** build Feature 2 — layout + controlled `SearchBar` (input + units selector + Search button), no fetch yet. Open for Feature 3: geocoding flow (city name → lat/lon) → weather fetch.

## 2026-12-14 — Feature 2: layout + SearchBar (controlled input + units selector)

- **Did:** built `App` layout (search area + results area); `SearchBar` with controlled city input and a units selector (extracted `RadioButton`); `onSearch(query, units)` prop wired to `App` (console.log stub for now); plain-CSS layout in `index.css`; `types.ts` with the spec's fixed `Units` / `Status` / `SavedLocation` types. `tsc` clean, tests green, lint has 1 known-moot warning (App's stub handler captures no state yet).
- **Options considered:** units selector control — checkbox vs `<select>` vs radio group; criterion given: how clearly the user sees which of the two options is active.
- **Decision & justification:** student chose a radio group — "this input accepts only two particular values, 'metric' and 'imperial'; the user can see their choice from the checked radio button" (meets the agreed criterion: the active option is clearly visible).
- **Concepts explained:** passing function references vs wrapping arrows (`onSubmit={handleSubmit}`); pushing typed values up instead of DOM events (`onUnitChange={setUnit}`, killing an `as` cast); `on*` props vs `handle*` handlers naming; review found+fixed the classic `(e) => handleSubmit` never-called bug (student fixed it herself).
- **Explain-backs (answered correctly):** why `setUnit` can be passed directly as `onUnitChange` — "it matches the onUnitChange signature; it accepts Units and returns nothing".

## 2026-12-14 — Feature 3 decision: useEffect cleanup strategy

- **Did:** decided the cleanup approach for fetches before implementing the fetch layer.
- **Options considered:** (a) `AbortController` with `fetch` signal; (b) ignore-flag in cleanup; (c) both. Criteria: which option actually cancels the network request vs merely discards a stale response; testability with a mocked fetch; react.dev recommendations for fetching in effects. Reading: `docs/hooks.md` → Basic Hooks → useEffect (cleanup).
- **Decision & justification:** student chose (c) both — "отмена + страховка" (cancellation + insurance); grounded in her own answer that when two searches race, the previous request must be cancelled (last-wins) and cleanup must guarantee no setState after unmount.
- **Concepts explained:** `current=temperature_2m,weather_code` is a variable list (not `current=yes`); mapping API → stored shape (`tempC` ← `current.temperature_2m`, `code` ← `current.weather_code`, `fetchedAt` ← `Date.now()`); why StrictMode double-invokes effects (surfaces missing cleanup).

## 2026-12-15 — Feature 3 implemented: fetch + loading + error

- **Did:** API layer (`src/api/geocode.ts`, `src/api/forecast.ts`) — typed, responses validated by narrowing `unknown` mappers, `encodeURIComponent`, human-readable "City not found"; `App` owns search/status/result/error; `useEffect` chain geocode→forecast with AbortController + ignore flag; `WeatherCard` renders by status (loading / error / data). Verified in the browser. `tsc` clean, lint 0/0, tests green.
- **Concepts explained:** fetch Response body is single-use (double `.json()` bug); the effect owns the AbortController, API functions only receive the signal; sync setState moved from the effect to the event handler (`react/set-state-in-effect`); debugging a 3-bug chain that produced a silent screen (wrong mapper level → catch without `setStatus("error")` → missing `return` in the error branch = eternal spinner).
- **TODO:** Feature 4 — saved locations (decision below).

## 2026-12-15 — Feature 4 decision: useReducer for the saved-locations collection

- **Did:** chose the state tool for the saved-locations collection + per-item fetch lifecycle. Stored shape (`SavedLocation`) is fixed by the spec; only the tool was open.
- **Options considered:** `useState<SavedLocation[]>` with map/filter updates vs `useReducer` with actions. Criteria: how uniformly the many operations touching one collection are expressed; isolated unit-testability of the update logic (Feature 8 tests it); readability of id-addressed handlers. Reading: `docs/hooks.md` → Basic Hooks (`useState`) + Advanced Hooks (`useReducer`).
- **Decision & justification:** student chose `useReducer` — in her words: "add only happens from WeatherCard; in the collection an item can only be removed or refetched; refetch replaces the object, and SavedLocations must show per-item loading/error states… add/remove/refetch handlers must be identified by the object's id". She used `useReducer` in her previous attempt at this task (~6 months ago) but had forgotten the API — concept refreshed next.
- **TODO:** define action types + pure reducer, wire SavedLocations (Add in WeatherCard; per-item Refresh/Delete with per-item status), keep the reducer pure so Feature 8 can unit-test it without React.

## 2026-12-15 — Feature 4 reducer design: 5 explicit actions + id from geocoding

- **Did:** refined the reducer design. (Student fairly challenged my "exactly 5 actions" hint — the count follows from the design, it is not a rule.)
- **Options considered:** generic 3-action reducer (`added / removed / updated_location` with patch-merge) vs explicit lifecycle events. Criteria: where the lifecycle invariants live (one guarded place vs every dispatch site); 1:1 testability of transitions; impossibility of contradictory item states (e.g. loading + stale error).
- **Decision & justification:** student dropped `updated_location` and chose 5 explicit actions — `added / removed / fetchStarted / fetchSucceeded / fetchFailed` — in her words: "these actions either change the composition of the saved list or update the state of a specific location". Also decided: `id` comes from the geocoding response instead of random generation (converted to `string` per the spec; gives dedup for free).
- **Concepts explained:** action-as-event naming (past tense: "what happened"); the reducer owns per-transition invariants (e.g. success sets weather + fetchedAt and clears error atomically).
- **TODO:** write the pure reducer + action types; wire Add (WeatherCard) and per-item Refresh/Delete (SavedLocations); per-item refetch must run via `useEffect` (Feature 6); decide the duplicate-add policy inside the `added` case.

## 2026-12-17 — Feature 4 implemented: saved locations via useReducer + per-item refetch

- **Did:** pure `savedLocationsReducer` (5 actions; per-item status/error; immutable updates; closure-based payloads via `updateLocation`); `App` wires `useReducer`; Add button in `WeatherCard`; `SavedLocations` list with `LocationItem` owning its refetch effect (AbortController + ignore flag; dispatches `fetchSucceeded`/`fetchFailed`); Remove/Refresh buttons; geocode mapper keeps the numeric `id`, converted via `String()` at assembly; duplicate policy in `added`: replace existing. Lint 0/0, tsc clean, tests green.
- **Options considered:** refetch effect placement — (a) engine-effect in `App` watching `loading` items vs (b) per-item effect inside `LocationItem`. Criteria: natural per-item abort/cleanup, re-run semantics on unrelated list changes, testability. Also: custom-hook extraction vs JSX-split to satisfy `max-lines-per-function`.
- **Decision & justification:** (b) per-item effect — implemented by student; one-line justification still owed. JSX-split subcomponents chosen as an interim step to make lint green before committing — student's note: "хуки будут в следующем коммите" (hook extraction planned next).
- **Concepts explained:** a React component takes exactly ONE props argument; derived-state anti-pattern (copying a prop into useState freezes it); the effect dispatches the OUTCOME (`fetchSucceeded/Failed`), the click dispatches the TRIGGER (`fetchStarted`); reducer preserves object identity of untouched items (that is what makes per-item effects safe); exhaustive-deps checks completeness, not correctness — `[search, location]` created an infinite fetch loop (fixed via functional `setLocation(prev => …)` and deps back to `[search]`).
- **TODO:** LocationItem still has `[props]` (fresh object each render → refires → duplicate fetches during a sibling's update) — fix to `[location, dispatch]`; verify in the browser Network tab (one request per click), commit; then F5 `useLocalStorage`, hook extraction.
