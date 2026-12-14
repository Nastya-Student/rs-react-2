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
- **TODO:** implement Feature 3 — geocode → weather chain in `App` via `useEffect` (AbortController + ignore flag), loading/error UI; then Feature 4.
