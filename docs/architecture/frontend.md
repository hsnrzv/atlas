# Frontend architecture — `atlas`

- Status: approved 2026-11-14 with the decisions in [roadmap §4](../implementation/roadmap.md#4-decisions-final-2026-11-14)
- Scope: the Angular + Capacitor client in this repository. The backend lives in `atlas-microservices` and the
  deployment in `atlas-infra` ([ADR-0002](../adr/0002-repository-topology-and-ownership.md)).
- Inputs: `project-instruction.md`, [TECH-STACK.md](TECH-STACK.md), [CONTEXT.md](CONTEXT.md),
  [PLAN-FRONTEND.md](../plan/PLAN-FRONTEND.md), ADRs 0003–0008, Figma V3
  ([figma-handoff.md](../design/figma-handoff.md))
- Delivery order: [roadmap.md](../implementation/roadmap.md)

## 1. Goals and constraints

1. **Faithful to Figma V3** in both themes and at 390 / 768 / 1440 px, built from native Angular components and design
   tokens ([component-mapping.md](../design/component-mapping.md), [design-tokens.md](../design/design-tokens.md)).
2. **Backend decides the numbers.** Progress, availability, money, capacity and dates are derived by the backend and
   displayed as given. The client never invents financial data or AI-style insights.
3. **Backend-only data.** Pages talk to repository ports, and every build binds the HTTP adapters. The frontend has no
   mock or demo data: the demo Destination exists only in the backend's local stage (§6.2).
4. **One codebase for web and native** through Capacitor; the web build is the product.
5. **WCAG 2.2 AA**, strict CSP (`script-src 'self'`), permissive licences only.

## 2. Stack

| Concern       | Choice                                                                              | Reference             |
| ------------- | ----------------------------------------------------------------------------------- | --------------------- |
| Framework     | Angular 22.2, standalone, zoneless, signals, `OnPush`, strict templates             | TECH-STACK            |
| UI behaviour  | Angular Material 22 (M3) and CDK, restyled by tokens                                | ADR-0003              |
| Styling       | SCSS with CSS custom properties from `design/tokens`; `@use 'abstracts' as atlas;`  | ADR-0007 (+ ADR-0010) |
| Icons         | Tabler through `<atlas-icon>` and the semantic registry                             | ADR-0005              |
| Forms         | **Signal Forms** (`@angular/forms/signals`) with Material form fields               | ADR-0009              |
| Visualisation | ECharts / vis-timeline per spec §9, or native SVG; decided by a spike (§11)         | ADR-0004, roadmap T-A |
| Native shell  | Capacitor 8.6 iOS and Android projects with app, keyboard and splash-screen plugins | F1-2, P-N1            |
| Tests         | Vitest (+ Angular Testing Library from F2-1a), Playwright + axe                     | ADR-0008, D12         |

## 3. Layers

```
pages (containers)         features/<area>/pages        route components; read stores, handle user intent
  │
components (presentational) shared/ui, features/<area>/components, shared/visualization
  │                         inputs/outputs only; no services, no data access
stores (state)             features/<area>/data-access/*.store.ts   signals; call ports; expose view models
  │
ports (contracts)          core/data-access/ports        abstract classes / InjectionTokens per aggregate
  │
adapters                   core/data-access/http (every build)
  │
models                     core/models                   API-shaped types (Goal, GoalNode, …) + mappers
```

Rules:

- A layer depends only on layers below it. ESLint `no-restricted-imports` enforces that `shared/**` and
  `features/*/components/**` never import `data-access` or `HttpClient`; only specs import `core/data-access/testing`.
- Features never import each other. Shared code moves to `shared/` or `core/`.
- **View models** are built in stores by pure functions (`toDestinationCardVm(goal)`) that only reshape and format
  (labels, `Intl` dates). They do not compute progress or amounts.
- Domain names in code (`Goal`, `GoalNode`, `GoalReward`, `GoalLink`), UI names in templates and copy
  ([ADR-0006](../adr/0006-ui-vocabulary-and-domain-mapping.md)).

## 4. Folder structure

```
src/app/
  app.ts, app.config.ts, app.routes.ts
  core/
    layout/            app-shell, sidebar, nav-item, topbar, bottom-nav, navigation, title strategy, route focus,
                       plan-links (UI routes for a Goal or GoalNode)
    data-access/
      ports/           goal, dashboard, timeline, connection, award, onboarding repositories, …
      http/            http-goal.repository.ts, api-types.ts (generated wire types, §6.6), problem-details.ts, interceptors
      read-model.ts                      readModel(): loading / empty / ready / error signals for read-only pages
      testing/         spec-only: plan-testing.ts, FakeAtlasApi, in-memory/ fakes (FAKE_MODE, fixture plan) (§6.2)
      goal-plan.store.ts                 one Destination's plan; shared by the Destination, Waypoint and Step pages
      data-access.providers.ts           provideAtlasData() binds the HTTP adapters
    plan/              PlanEditor: opens the plan dialogs and confirmations, reports write results
    models/            goal.ts, goal-node.ts, planned-date.ts, money.ts, life-dimension.ts, status-for-node.ts
    theme/             atlas-theme (light / dark / match device)
    companion/         companion-preferences.store.ts, companion-copy.ts (§9)
    onboarding/        OnboardingStore and startGuard (F3-4)
  shared/
    ui/                buttons are Material; badges, progress, page-header, breadcrumbs, feedback-state, cards, …
    visualization/     connection-graph, journey-timeline: native SVG/HTML (§11)
    icons/             atlas-icon, atlas-icons (exists)
    brand/             atlas-logo (exists)
    design-system/     life-dimensions, statuses, tokens.generated (exists)
  features/
    atlas/ destinations/ waypoints/ steps/ connections/ journey/ awards/ dimensions/ onboarding/ settings/
      pages/ components/ data-access/ (stores) feature.routes.ts
  design-system/       design-foundation → /_design (dev only)
```

`AtlasTheme` moved to `core/theme` in F1-14. The theme choice lives in the topbar profile menu (Match device, Light, Dark)
and is stored in `localStorage` (a preference, not a token).

`/profile` and `/help` still render `features/placeholder` (F1-14) until their features land. `features/more` is the
mobile More page and `features/not-found` the `**` page.

## 5. Routing

All feature routes are lazy: `loadChildren` loads `feature.routes.ts`, which imports its pages statically
(`component:`), so a first visit loads one feature chunk instead of a routes chunk followed by a page chunk. Every
route has a
`title` ("Destinations · IKIGAI ATLAS"). Router options: `withComponentInputBinding()` (route params as inputs),
`withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })`, `withViewTransitions()` only when reduced motion
is off. A `TitleStrategy` and a focus handler move focus to the page `h1` after navigation.

| Route                                     | Page                                    | Figma area         | Notes                                                               |
| ----------------------------------------- | --------------------------------------- | ------------------ | ------------------------------------------------------------------- |
| `/`                                       | `startGuard`                            | —                  | `/atlas`; `/welcome` until onboarding is `COMPLETED` (F3-4)         |
| `/atlas`                                  | `AtlasOverviewPage`                     | 05 My Atlas        |                                                                     |
| `/destinations`                           | `DestinationsPage`                      | 06                 | filters as query params                                             |
| `/destinations/:goalId`                   | `DestinationDetailPage`                 | 06                 | one page: purpose, route, Steps, notes, reward; create/edit dialogs |
| `/destinations/:goalId/waypoints/:nodeId` | `WaypointDetailPage`                    | 07                 | any depth: `:nodeId` is the focused node; breadcrumbs from ancestry |
| `/destinations/:goalId/steps/:nodeId`     | `StepDetailPage`                        | 08                 | full page; a Milestone id redirects to the Waypoint page            |
| `/waypoints`                              | `WaypointsPage`                         | 07                 | `?destination=`                                                     |
| `/steps`                                  | `StepsPage`                             | 08                 | `?destination=&waypoint=&status=&due=`                              |
| `/connections`                            | `ConnectionsPage`                       | 09                 | `?view=graph\|list`, `?selected=`; list below 768 px                |
| `/journey`                                | `JourneyPage`                           | 10                 | `?range=3m\|6m\|1y\|3y`, `?dimension=`; agenda below 768 px         |
| `/awards`                                 | `AwardsPage`                            | 11                 |                                                                     |
| `/dimensions`, `/dimensions/:dimension`   | `DimensionsPage`, `DimensionDetailPage` | 13                 | `:dimension` is the `LifeDimensionKey`                              |
| `/money`, `/money/projection`             | `MoneyPage`, `ProjectionPage`           | — (not in Figma)   | API `finance` (F6-4, F6-5); ADR-0006 amendment 2026-12-21           |
| `/time`                                   | `TimePage`                              | — (not in Figma)   | API `capacity` (F6-6)                                               |
| `/welcome`, `/welcome/setup`              | `WelcomePage`, `SetupPage`              | 14 Getting started | outside the shell; skippable                                        |
| `/settings`, `/settings/companion`        | settings pages                          | 14 Companion       |                                                                     |
| `/profile`, `/help`                       | placeholder pages                       | 04 (profile menu)  | reached from the profile menu and More                              |
| `/more`                                   | `MorePage`                              | 04 mobile          | lists the areas that are not in the bottom nav                      |
| `/_design`                                | `DesignFoundation`                      | 02/03              | dev builds only (D2); `canMatch` on `devTools`; outside the shell   |
| `**`                                      | `NotFoundPage`                          | —                  | uses `FeedbackState`                                                |

The spec's API paths (`/goals/:goalId/nodes/:nodeId`) are API addresses, not UI routes. UI routes use the UI
vocabulary.

## 6. Data access: ports and REST adapters

### 6.1 Ports

Each aggregate has an abstract class used as the DI token:

```ts
export abstract class GoalRepository {
  abstract list(query?: GoalQuery): Observable<GoalSummary[]>;
  abstract get(goalId: GoalId): Observable<Goal>;
  abstract tree(goalId: GoalId): Observable<GoalTree>;
  abstract completeNode(
    goalId: GoalId,
    nodeId: NodeId,
    cmd: CompleteNodeCommand,
  ): Observable<GoalNode>;
  // create, update, archive, … added with F3-1/F3-2
}
```

Ports mirror `/api/v1` resources (`/dashboard`, `/profile`, `/onboarding`, `/ikigai/areas`, `/goals`,
`/goals/{id}/nodes`, `…/complete`, `…/reopen`, `…/tree`). Models follow the backend contract: `PlannedDate { date,
precision }`, `Money { amount: string, currency }`, statuses and link types as string unions.

### 6.2 Adapters and selection

- The HTTP adapters (F4-1, `core/data-access/http`) implement every port: `HttpGoalRepository`,
  `HttpDashboardRepository`, `HttpTimelineRepository`, `HttpConnectionRepository`, `HttpAwardRepository` and
  `HttpOnboardingRepository`. They call `AtlasApi`, which builds URLs under `API_BASE_URL` (`/api/v1`, same origin),
  follows paginated collections (`page`, `size=100`), sends `If-Match: "<version>"` on versioned writes and an
  `Idempotency-Key` on creates and completions. Request bodies, queries and responses are typed with the wire types
  generated from the backend's OpenAPI snapshot (F3-5, §6.6).
- `provideAtlasData()` registers the HTTP adapters from `core/data-access/data-source.ts` in every build
  (development, production, the native shells). `ng serve` forwards `/api` to the backend on `localhost:8080` through
  `proxy.conf.json`; `scripts/serve-static.mjs` does the same for a production build (`ATLAS_API_URL`).
- **Demo data lives only in the backend's local stage** (atlas-infra ADR-0010). With the profile `local`, the backend
  seeds the one sample Destination from `project-instruction.md` §10.5 for every new owner (`DemoDataSeeder`,
  [figma-handoff.md §6](../design/figma-handoff.md#6-sample-data-shown-in-figma)). The `test` and `prod` stages have
  no demo data, so the frontend shows a real account exactly as it is, including the empty first visit. Run the
  backend locally (`./mvnw spring-boot:run -Dspring-boot.run.profiles=local` in atlas-microservices, or
  `atlas-infra/local/stack.sh up`) before `npm start`.
- On the local stage the backend's dev identity accepts an `X-Atlas-Dev-User` header (`ng serve` forwards it). The e2e
  suite uses it to give every test its own owner, and so its own freshly seeded plan.
- `/_design` lives in `src/app/dev-routes.development.ts`. Production builds use the empty `dev-routes.ts`, so the
  design page and its illustrative component content never ship.
- **Test doubles are spec-only.** `core/data-access/testing/` holds `FakeAtlasApi` and the in-memory fakes
  (`testing/in-memory/`, mode token `FAKE_MODE`: `sample`, `empty`, `new`, `loading`, `error`, `refresh-error`). Store
  specs run once against the in-memory adapters and once against the HTTP adapters talking to `FakeAtlasApi` (gate 8).
  ESLint forbids importing `testing/**` from any non-spec file; feature specs use their own fixtures
  (`features/*/testing/`).
- `shared/**` and `features/*/components/**` must not import data access.
- **Bundle guard (CI, F4-7):** `npm run bundle:check` (`scripts/check-bundle-no-mock.mjs`) fails if a build contains
  the demo Destination title. It runs in `npm run verify`, the CI build job, the container image build
  (`Dockerfile`) and both native jobs of `mobile-validation.yml` before `cap sync`.

### 6.3 Derived values

Flows D and G in Figma show progress changing after a Step completes (3/5 → 60 %). Only the backend derives
progress, availability and statuses (roadmap R-6, R-12); components and stores display the values it returns and
never compute them. The in-memory fakes reproduce the Figma values for specs only (`in-memory-recalculation.ts`).

### 6.4 What the frontend must not do

- No invented or client-computed financial amounts, rates or totals. Money, Time, the projection and the My Atlas
  tiles show the backend's figures as they are, each amount in its own currency; the client never converts, sums or
  projects. A Destination impact in Connections is labelled "illustrative / unverified" while the backend marks it
  unverified (FQ-15).
- No AI-like text, scores or insights; companion copy is static (§9).
- No demo, sample or placeholder plan data in any build; an empty account shows the empty states.

### 6.5 Contract decisions (frontend questions FQ-1 … FQ-22)

Figma pages 05–14 and the HTTP adapters raised questions the draft contract did not answer. The backend owner decided
them on 2026-11-27 (atlas-microservices `docs/implementation/phase-2-contract-review.md` §2, API-CONTRACT). Accepted
fields are part of the models without a "Proposed" marker. Only the backend derives them (roadmap R-12) and
serves them and the frontend never computes them. A rejected or deferred element stays out of the UI.

| ID    | Decision                                                                                                                                                                                                  | Frontend                                                                                                                                                                                                                      |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FQ-1  | Accepted: `activeGoals[].nextNode` with `nodeType`, `status`, `availability.state`, `dueDate`, `progress` (`null` when nothing to measure)                                                                | Next Waypoint card                                                                                                                                                                                                            |
| FQ-2  | Accepted: `lifeBalance[].progress`, `null` without an active Destination with measurable progress                                                                                                         | Life dimension cards                                                                                                                                                                                                          |
| FQ-3  | Accepted: `summary { activeGoals, achievedWaypoints }`, `activeGoals[].achievedWaypoints`                                                                                                                 | At a glance; hero "Waypoints achieved"                                                                                                                                                                                        |
| FQ-4  | Accepted: `inProgress[]` (Steps in progress, at most 10); `recentAchievements[].nodeType`                                                                                                                 | Recent progress                                                                                                                                                                                                               |
| FQ-5  | Accepted: `progress.excludedNodes[] { nodeId, title }`                                                                                                                                                    | Progress policy caption                                                                                                                                                                                                       |
| FQ-6  | Accepted: `activeGoals[].keyDates[]` (open top-level Waypoints, at most 5; `date` or `null`)                                                                                                              | Timing line                                                                                                                                                                                                                   |
| FQ-7  | Rejected: an application date is a Waypoint with a `dueDate`                                                                                                                                              | not in the Destination form                                                                                                                                                                                                   |
| FQ-8  | Accepted: goal status `DRAFT`, `ACTIVE`, `PAUSED`, `COMPLETED`, `ARCHIVED`; only the first three are set with `PATCH`; lists exclude archived                                                             | `archive` returns `ARCHIVED`; lists show non-archived Destinations; the form keeps a `COMPLETED`/`ARCHIVED` status unless one of the settable ones is chosen                                                                  |
| FQ-9  | Accepted: note text `body` with `format` `PLAIN` (default) or `MARKDOWN`                                                                                                                                  | `GoalNote.body`, rendered as plain text (D13)                                                                                                                                                                                 |
| FQ-10 | Changed: `reopen` sets a `COMPLETED` node to `IN_PROGRESS`; an `EARNED` reward returns to `PLANNED`                                                                                                       | the UI shows the returned statuses                                                                                                                                                                                            |
| FQ-11 | Deferred (after MVP): no node priority; goals have `priority`                                                                                                                                             | no priority filter on Steps                                                                                                                                                                                                   |
| FQ-12 | Accepted: `achievedWaypoints` on the goal detail and goal list (backend Phase 3)                                                                                                                          | not shown on Destination detail yet                                                                                                                                                                                           |
| FQ-13 | Accepted: `noteCount` on every node of `GET …/tree` (backend Phase 3)                                                                                                                                     | not shown in the Step row yet                                                                                                                                                                                                 |
| FQ-14 | Accepted: timeline items with `date: null` and `progress`                                                                                                                                                 | Journey "Not placed yet" and marker progress                                                                                                                                                                                  |
| FQ-15 | Done: `GET /connections` serves associations (backend BE-5.1) and goal impacts as possible impacts (backend Phase 6, BE-6.21)                                                                             | `ConnectionImpact` is the backend shape (`impactId`, `goalId`, `title`, `category`, `state`, `money`, `frequency`, `effectiveFrom`, `effectiveTo`, `notes`)                                                                   |
| FQ-16 | Accepted: `GET /rewards` returns the `Awards` model                                                                                                                                                       | Awards page                                                                                                                                                                                                                   |
| FQ-17 | Accepted: onboarding step `areas`; ikigai areas carry `focused`                                                                                                                                           | setup saves focus areas; `IkigaiArea.focused`                                                                                                                                                                                 |
| FQ-18 | Accepted: a Waypoint with counted Steps follows them                                                                                                                                                      | the UI shows the returned status                                                                                                                                                                                              |
| FQ-19 | Deferred (after MVP): no intention entity                                                                                                                                                                 | "Add intention" opens the Destination form for that dimension                                                                                                                                                                 |
| FQ-20 | Accepted: `weight` optional, decimal string, `0 < weight ≤ 1`; out of range → `400`                                                                                                                       | Connections "connect" sends `{ areaKey, weight }`; the form checks the format, the backend the range                                                                                                                          |
| FQ-21 | Changed: see below                                                                                                                                                                                        | the adapters follow the `If-Match` matrix                                                                                                                                                                                     |
| FQ-22 | Resolved 2026-12-27 (Phase 9, BFF): `GET /me` → `200 { displayName }` or `401`; sign-in `/api/auth/login` and sign-up `/api/auth/signup` (optional `returnTo`); `POST /api/auth/logout` → `{ logoutUrl }` | `AtlasSessionApi` (`core/data-access/http/session-api.ts`): `/me` typed from the snapshot (`Me`), logout outside it. Public `/sign-in` page with `returnTo` (F9-4), sign-out (F9-5), `auth` on in the production build (F9-6) |

FQ-21 preconditions (API-CONTRACT §7): the goal `ETag` for goal writes and the goal reward (`PUT`, `DELETE`, `redeem`);
the node `ETag` for node writes and the node reward; the note `ETag` for note `PATCH`/`DELETE` (notes carry `version`);
none for creates, dependencies and onboarding steps. `GET …/notes?nodeId=` filters on the server; without `nodeId`
the server returns all notes of the goal and the client keeps the Destination's own notes (`nodeId: null`). No
correlation-ID header (the backend accepts W3C `traceparent` later). Goal `progress` may be `null` (nothing to
measure); the UI then draws an empty bar without an "n of m" detail, as it already did for nodes.

### 6.6 Generated wire types and contract drift (F3-5)

PLAN-FRONTEND D3: the frontend generates **types only** and keeps the thin hand-written `AtlasApi` and adapters.

- `api/openapi.json` is a verbatim copy of atlas-microservices `docs/api/openapi.json` (OpenAPI 3.1, kept equal to the
  served document by the backend's `OpenApiSnapshotIT`). `openapi-typescript` (MIT, dev only) turns it into
  `core/data-access/http/api-schema.generated.ts` through `scripts/api/openapi-types.mjs`. Never edit the generated
  file.
- `http/api-types.ts` is the only entry point: request bodies (`GoalWriteRequest`, `NodeCreateRequest`, …) are the
  generated schemas, `ApiQuery<'operationId'>` types query parameters and `ApiResponse<'Schema'>` types responses. The
  adapters request `ApiResponse<…>` and return it as the domain model, so a contract change the models cannot absorb
  fails `tsc` inside `http/`. Nothing outside `http/` imports the wire types; the models in `core/models` stay
  hand-written (UI vocabulary in comments, narrower unions).
- There is no exception: `ApiResponse` is the generated schema as is. Until backend BE-4.7 (2026-12-13) the contract
  allowed goals without a Life Dimension and `ApiResponse` narrowed `primaryAreaKey`/`areaKey` to non-null; now the
  backend requires `primaryAreaKey` (create and patch) and backfilled older goals with Career, so the keys are
  non-null in the contract too (API-CONTRACT §9.5, §11.1).
- `GET /connections` returns `GoalConnection` associations (backend BE-5.1) and, since backend Phase 6 (BE-6.21), a
  possible impact per goal impact; `ConnectionImpact` follows the wire schema (FQ-15). The finance and capacity
  adapters (`http-finance.repositories.ts`, F6-1) are typed from the same snapshot.

| Command                    | What                                                                                                        |
| -------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `npm run api:sync [file]`  | copy the backend snapshot (default `../atlas-microservices/docs/api/openapi.json`) and regenerate the types |
| `npm run api:types`        | regenerate the types from `api/openapi.json` (after a generator or Prettier update)                         |
| `npm run api:check`        | fail when the generated types are stale or hand-edited (part of `npm run verify`)                           |
| `npm run api:drift [file]` | fail when `api/openapi.json` differs from the backend snapshot; lists the changed paths and schemas         |

CI (`frontend-ci`, job "API contract") runs `api:check`, then checks out `docs/api/openapi.json` from backend `main`,
the backend the browser suites run against, and runs `api:drift`. A backend contract change therefore turns the
frontend CI red until a frontend PR runs `npm run api:sync`, fixes what the new types break and commits both files.

## 7. State

- **Signal stores per feature**, written as `@Injectable()` classes provided on the feature route (not root), with
  `signal()`, `computed()` and `resource()` / `rxResource()` for loading. RxJS stays inside adapters and for streams
  (debounced search). No NgRx (no need yet; revisit if cross-feature state appears).
- A route keeps its store between visits. Every page calls the store's `enter()`: the first visit loads, a later visit
  refreshes in the background and keeps the shown values until the backend answers, so a change made on another page
  (for example a completed Step) appears, and a failed refresh still shows the last saved plan.
- Store shape: `{ status: 'idle'|'loading'|'ready'|'error', data, error }` exposed as read-only signals plus view-model
  `computed`s. Pages render `FeedbackState` for loading/empty/error with Retry.
- First implementation (F2-3b): `AtlasOverviewStore` loads the dashboard with `rxResource` and exposes
  `state: 'loading' | 'empty' | 'ready' | 'error'`, a display `overview` (from the pure
  `atlas-overview.view-model.ts`, formatting only) and `refreshing`. A `linkedSignal` keeps the last saved plan, so a
  failed refresh shows the Error state beside "Last saved plan" instead of discarding it.
- Writes: store method → port → on success, update local state from the **server response** (no client-side
  re-derivation). There is no optimistic UI: a write changes backend-derived progress and availability, so the page
  waits for the server (decided in F4-3).
- Versioned writes send the `version` the user acted on as `If-Match`; edit dialogs pin the version they opened with,
  so a background refresh never turns into a silent overwrite. On `412 VERSION_CONFLICT` (or `428`) the store
  reloads the resource and shows "This was changed elsewhere, and the latest version is now shown. Check it, then try
  again."; the dialog keeps the user's input, and saving again uses the reloaded version (`GoalPlanStore.versioned`,
  `AwardsStore`, `ConnectionsStore`; F4-3).
- Plan pages (Phase 5): `GoalPlanStore` is provided per route and loads one Destination with its nodes, notes and
  progress. `scopeTo(goalId)` drives it from the route input. After every write it reloads the plan and progress
  from the port, so progress and availability always come from the backend. `PlanEditor` (`core/plan`) opens the
  dialogs and confirmations and turns write results into a toast or an inline `PlanAlert`.
- Cross-cutting state in `core`: theme, companion preferences, current user (later).

## 8. Forms

Use **Signal Forms** (`form()`, `schema`, `required`, `validate*`, `submit`, `[formField]` from
`@angular/forms/signals`; public API since Angular 22.0) instead of typed reactive forms. Reasons: the model is a
signal (fits the stores), validation is a schema next to the model, and it is now the recommended API.
[ADR-0009](../adr/0009-signal-forms.md) (accepted 2026-11-14, roadmap R-1) records this and replaces "typed reactive
forms".

- Field wrappers: `mat-form-field` + `matInput` / `mat-select` with `[formField]`. The phase 5 spike (F3-0,
  ADR-0009) confirmed error-state matching and `aria-describedby` with Material.
- Every `mat-form-field` sets `appearance="outline"` (component-mapping §4); a template lint rule enforces it. The
  filled appearance put the dark-theme label below 4.5:1 contrast. There is no app-wide
  `MAT_FORM_FIELD_DEFAULT_OPTIONS`: importing it in `app.config.ts` would move Material form-field and
  `@angular/forms` into the initial bundle.
- Server validation: Problem Details `errors[]` map to field errors through the schema's server-error API.
- Destination form fields from Figma: Name (required), Outcome, Dimension, Status, Target date (`PlannedDate` with
  precision), Why it matters, Reward. Application date waits for FQ-7.

## 9. Companion

The companion is an **optional, decorative helper**: no audio, no AI analysis, no streaks, no points
([figma-handoff.md §5](../design/figma-handoff.md#5-brand-companion-and-export-assets)).

- Preferences (`on` / `muted` / `off`) live in `CompanionPreferencesStore` (core). Until the profile API stores them,
  they are kept in `localStorage` as a non-sensitive UI preference (same rule as the theme, D1).
- Copy is a static, curated catalogue (`core/companion/companion-copy.ts`) keyed by trigger. Nothing is generated.
  `AtlasCompanionCard` (`shared/ui/companion-card`) shows it on My Atlas and Awards; `/settings/companion` sets the mode.
  Each trigger picks one Figma expression (`141:2443`):

  | Trigger             | Where                         | Expression  |
  | ------------------- | ----------------------------- | ----------- |
  | `welcome`           | Welcome (onboarding)          | Welcome     |
  | `next-step`         | My Atlas, under Next Waypoint | Guiding     |
  | `fresh-start`       | My Atlas, Empty state         | Encouraging |
  | `plan-unchanged`    | My Atlas, Error state         | Supportive  |
  | `waypoint-achieved` | Awards celebration            | Celebrating |

  Surprised, Thinking and Idle are catalogued (`COMPANION_ART`) but unused: Surprised never marks errors or risk,
  Thinking must not suggest analysis, and Idle still reads sleepy in Figma.

- Every appearance offers Dismiss, Mute and Disable. Dismiss hides that appearance until reload; muted shows a compact
  card without art; Off hides it everywhere.
- **Art:** `AtlasCompanionAvatar` (`shared/ui/companion-avatar`) fills the art slot at 48 px (compact card), 64 px
  (expanded card) or 160 px (Welcome), sized by the `size.companion.*` tokens. With the `companionArt` environment flag
  on it shows the expression raster from `public/companion/<expression>.png` (240 × 240 Figma exports, `alt=""`,
  decorative; the text carries the message); with it off it shows the Atlas symbol. `CompanionPreferencesStore.art`
  reads the flag and pages pass it to the presentational components. The flag is **on for `ng serve` and off in
  production** because the Figma art is a candidate without cleared rights (R-9). The exports have the dark background
  baked in (transparent exports are pending in Figma), so both themes use them.
- Celebration uses a short, optional animation that is disabled under `prefers-reduced-motion`.

## 10. Theming

- Tokens become CSS custom properties on `:root` (light) and `[data-theme='dark']` (dark); Material M3 system
  variables map to them in `styles/material/_theme.scss`.
- `AtlasTheme` sets `data-theme` on `<html>`: the stored choice, else `prefers-color-scheme` (D1, roadmap R-5). Only
  the user's explicit choice is stored in `localStorage`. An inline pre-paint script is not allowed by
  the CSP, so `index.html` ships the dark background via CSS `color-scheme` and `@media (prefers-color-scheme)`
  to avoid a flash.
- The signature edge is a CSS gradient token, used only on the top edge of hero and selected surfaces.

## 11. Visualisation

The P-V1 spike ([ADR-0004](../adr/0004-visualization-stack.md)) compared Apache ECharts and vis-timeline with native
SVG/HTML on the Connections and Journey frames. Both Figma components are a fixed layout of a few nodes and lanes, so
**native components** won: `AtlasConnectionGraph` and `AtlasJourneyTimeline` in `shared/visualization`, no new
dependency.

| Option                       | Raw (min) | Gzip   | Notes                                                    |
| ---------------------------- | --------- | ------ | -------------------------------------------------------- |
| ECharts 6.1.0                | 564 kB    | 195 kB | canvas: Figma styling and per-node keyboard access added |
| vis-timeline (standalone)    | 552 kB    | 159 kB | DOM-based; needs its own CSS                             |
| vis-timeline + vis-data peer | 607 kB    | 187 kB | 39 `innerHTML` sites                                     |
| Native SVG/HTML              | < 15 kB   | < 5 kB | tokens, focus rings and accessible names as elsewhere    |

ECharts stays the choice for future charts (finance, ADR-0004); it is added only when such a chart lands.

- Any future library sits behind an Atlas wrapper in `shared/visualization`; features never import it directly.
- Layout logic owned by Atlas (range bucketing, node grouping) lives in pure, tested functions.
- Every chart has a list/table alternative and keyboard support: Connections has a List view (default below 768 px),
  Journey an agenda (below 768 px). Each node and marker is a button whose accessible name starts with its visible
  label (WCAG 2.5.3). Connector types differ by line style and legend text, not colour only.
- The Waypoint route (F2-5) is an ordered list styled with CSS/SVG and needs no library.

## 12. Responsive behaviour and Capacitor

- Mobile-first SCSS with breakpoint mixins from tokens (`md` 768, `lg` 1024). Components use container queries
  where the Figma variants change by available width.
- Shell: bottom nav < 768; rail 768–1023; sidebar ≥ 1024. Safe areas through `--safe-area-*`
  (`styles/base/_platform.scss`): Capacitor's injected `--safe-area-inset-*` first, then `env(safe-area-inset-*)`.
- Touch targets ≥ 44 px (48 preferred). The keyboard must not hide the focused field (`interactive-widget=resizes-content`
  in the viewport meta; on native, the focused field scrolls into view when the keyboard opens).
- Capacitor (`capacitor.config.ts`, app ID `dev.myatlas.app`): `webDir` is the browser build; `ios/` and `android/`
  are generated Capacitor projects kept in git. Native icons and splash images come from the SVG masters
  (`npm run assets:export`). Plugins: `@capacitor/app`, `@capacitor/keyboard`, `@capacitor/splash-screen`, and
  `SystemBars` from `@capacitor/core`.
- Native shell (`core/native/`): `NATIVE_PLATFORM` reads `window.Capacitor` without importing a plugin. On iOS and
  Android only, `provideNativeShell()` lazy-loads `AtlasNativeBridge` and the plugin adapter, so the web bundle has
  no plugin code. The bridge:
  - keeps the status bar style in sync with the theme;
  - hides the splash screen after the first navigation renders (the config auto-hides it after 3 s as a fallback);
  - scrolls the focused field into view when the keyboard opens;
  - handles the Android back button: it closes an open dialog, menu or listbox (Escape), else goes back in history,
    else minimises the app.
- No other native-only features. Tokens and auth stay in HttpOnly cookies, never in `localStorage` or Capacitor
  Preferences.
- CI (`mobile-validation.yml`): Android `assembleDebug lintDebug testDebugUnitTest`; iOS simulator build without
  signing. Runs on pull requests and `main` only when native paths or the Capacitor dependencies change, plus weekly
  and on demand.

## 13. Accessibility

WCAG 2.2 AA is a release gate:

- Landmarks, one `h1` per page, skip link, focus moved to `h1` after navigation, `aria-current` on nav and
  breadcrumbs.
- When a page swaps its state template (Loading → Overview, Error after Retry), each state renders its own `h1`. If
  the old `h1` had focus, the page moves focus to the new one after render (`AtlasOverviewPage`), so keyboard and
  screen-reader users do not lose their place (WCAG 2.4.3). Loading regions set `aria-busy`.
- Focus ring 2 px outside (`--color-focus-ring`), visible in both themes.
- Status = icon + text; dimension = glyph + label; connector type = line style + legend.
- Live region announcements for Step completion, saves and errors.
- `prefers-reduced-motion` disables animation; `forced-colors` keeps borders and focus visible.
- axe in Playwright on every route and on `/_design`. `e2e/accessibility.spec.ts` checks every route for reflow at
  320 px with WCAG text spacing, a visible and unobscured focus indicator on every Tab stop, focus visibility in
  forced colours, no running animation under reduced motion, and 44 px touch targets on mobile.
- Manual screen-reader checks (VoiceOver, TalkBack, NVDA) and real-device checks follow
  [accessibility-evidence.md](../release/accessibility-evidence.md).

## 14. Security

- CSP stays `script-src 'self'`, no inline scripts or `eval`; fonts and images are self-hosted. Any new origin needs a
  change in `nginx/security-headers.conf` and review.
- No tokens in web storage; same-origin cookie session with XSRF (F4-5). The backend's BFF keeps the tokens and the
  browser holds only the HttpOnly session cookie, which same-origin `fetch` sends without `withCredentials`. Only
  non-sensitive preferences (theme, companion) in `localStorage`.
- `AtlasSession` (`core/data-access/auth`, F4-5, F9-4…F9-6) is behind the `auth` build flag: on in the production
  build (every deployed stage, D4), off for the development server, whose backend signs every request in as the local
  identity. With it on, the app initializer asks `GET /api/v1/me` once without holding up the first render, and
  `signedInGuard` on the shell and `/welcome` waits for that answer: a `401` there means "not signed in" and shows
  `/sign-in?returnTo=<path>`, with no automatic redirect to Entra. A later API `401` (a session that ended during use)
  makes `atlasAuthInterceptor` send the browser once to `/api/auth/login?returnTo=<current path>`. A `403
CSRF_REJECTED` (stale XSRF cookie) renews the token through `/me` and repeats the request once; any other `403` keeps
  the error message. `returnTo` is a same-origin path only (`returnToPath`, the backend's rules). With the flag off, a
  `401` only shows "You are not signed in". Capacitor's bearer-token login (ADR-0005 §4) is a later item; until then
  a native build also uses the BFF flow.
- Public accounts (F9-4…F9-6 and F9-10 done 2026-12-27; owner 2026-12-23): anyone creates an account. Sign-up, sign-in and password
  reset are Entra External ID's hosted pages with Atlas branding, reached through the backend
  (`/api/auth/signup`, `/api/auth/login`), so the app never sees a password. The public route `/sign-in` (later also `/privacy`, `/terms`, `/imprint` and `/account-deletion`) renders without the shell and calls no API except `/me`. An anonymous
  visitor lands on `/sign-in`; only a `401` during a session redirects to the backend sign-in directly. Sign-out posts
  `/api/auth/logout` (`AtlasSession.signOut`; the topbar menu, More and Profile) and follows the returned `logoutUrl`,
  or goes to `/sign-in`; the full-page navigation discards the in-memory stores. "Delete account" on the profile page deletes the data and the Entra account (backend BE-9.10…9.19), the last step
  before the store submission. The test-stage e2e suite signs in through the real flow as an e2e user (F9-10).
- No `innerHTML` with user content and no `bypassSecurityTrust*` without an ADR. Notes render as plain text (D13).
- Dependencies: permissive licences only, lockfile from `registry.npmjs.org`, THIRD-PARTY-NOTICES updated in the same
  PR (Manrope: OFL 1.1).

## 15. HTTP and errors

- `provideAtlasHttp()` registers `HttpClient` (`withFetch`) with `atlasApiInterceptor`, which only touches
  `API_BASE_URL` requests: it adds `Accept: application/json, application/problem+json`, retries idempotent GETs on
  network errors and 502/503/504 (`ATLAS_HTTP_RETRY`, 2 retries, 500 ms × 2ⁿ backoff), and maps every failure to
  `AtlasDataError` (`problem-details.ts`): reason by status (0 network, 400/422 validation, 401/403 unauthorized,
  404/410 not-found, 409/412/428 conflict, 5xx unavailable), the `urn:problem:atlas:*` code, and field messages from a
  local catalogue. The server's `detail` text is never shown.
- XSRF is configured explicitly with `withXsrfConfiguration` (`XSRF-TOKEN` cookie, `X-XSRF-TOKEN` header), matching
  Spring Security's `CookieCsrfTokenRepository`; Angular adds it to same-origin writes only. `atlasAuthInterceptor`
  runs inside `atlasApiInterceptor`, so it sees the HTTP status before the error is mapped (§14). A correlation-ID
  header is open (FQ-21).
- `412 VERSION_CONFLICT` reloads and informs the user (§7, `isVersionConflict` in `data-error.ts`).
- `Idempotency-Key` (API-CONTRACT §8) goes on `POST /goals` and `POST …/nodes/{nodeId}/complete` through
  `AtlasApi` `{ idempotent: true }`. The key is reused when the user repeats the same request after it got no answer
  (`network` or `unavailable`), so the server replays the first result; any answer releases it. Keys live in memory
  only.
- Global error handler logs to the console in dev; production telemetry is a later decision.

## 16. Testing

| Level     | Tool                                                       | What                                                                                                                                                            |
| --------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Unit      | Vitest                                                     | mappers, view-model builders, layout functions, `statusForNode`, environment flags                                                                              |
| Component | Vitest + Angular Testing Library (from F2-1a, D12)         | every shared component in each Figma state; inputs/outputs; ARIA                                                                                                |
| Store     | Vitest with a fake port, or `describe.each(TEST_ADAPTERS)` | loading/empty/error transitions, writes use server responses; the same specs run against the in-memory fakes and the HTTP adapters with `FakeAtlasApi` (gate 8) |
| E2E       | Playwright (Chromium, Pixel 7 Chromium, Firefox, WebKit)   | Figma flows A–H against the local-stage backend, 390/768/1440, dark and light, keyboard only, axe, WCAG checks                                                  |
| Visual    | Playwright screenshots in a Linux container                | `/_design` and 13 key pages at 390 and 1440 px in both themes, against baselines                                                                                |
| Perf      | Playwright with CDP throttling                             | LCP, TBT and CLS budgets of 12 key pages on a mid-range phone profile                                                                                           |
| Contract  | `tsc` on generated types, `api:check`, `api:drift` (F3-5)  | the adapters' bodies, queries and responses match the backend's OpenAPI snapshot; the snapshot copy matches backend `main` (§6.6)                               |

The browser suites (e2e, visual, performance) need the backend running on the local stage (§6.2); CI starts it with
`.github/actions/local-backend`. `e2e/support/atlas.ts` gives every test its own owner through `X-Atlas-Dev-User`,
waits for the seeded Destination and exposes it as the `plan` fixture. `addGoalImpact` plans the seeded Destination's tuition fees
through `POST /finance/goal-impacts`, so Connections shows Figma's Finance relationship (FQ-15); its period lies in the
future, so the My Atlas money tile stays empty and screenshots do not depend on the date. Loading and Error states are
simulated by routing `/api`.

Browser notes for the e2e suite (`e2e/support/`):

- WebKit skips links on Tab (the macOS default), so keyboard tests use `pressTab()` (Alt+Tab in WebKit). WebKit does
  not focus a button on click, so focus-return tests open overlays from the keyboard.
- Playwright's Firefox build crashes when axe reads the ARIA element reflection properties
  (`ariaLabelledByElements`, …) on a Material `mat-select`. `expectNoAxeViolations()` hides those properties in
  Firefox only, so axe falls back to the `aria-*` id attributes. The audit rules stay the same.
- Firefox may not launch on managed macOS machines. Run it locally through the Playwright server container
  (`PW_TEST_CONNECT_WS_ENDPOINT`); CI runs it natively on Linux.

Visual regression (`playwright.visual.config.ts`, `e2e/visual/`):

- The browser always runs in the official Playwright Linux container, so fonts and anti-aliasing match on every
  machine and in CI. Start it with `npm run e2e:visual:start` (podman or docker; `ATLAS_CONTAINER_ENGINE` overrides),
  run `npm run e2e:visual`, and stop it with `npm run e2e:visual:stop`.
- Pages render with a fixed clock (browser, and the dashboard's `today` with the month and week of the Money and Time
  figures), reduced motion and the backend's demo plan; My Atlas, Money and Time add a Money baseline and a Time setup.
  After an approved visual change, update the baselines with `npm run e2e:visual -- --update-snapshots` and review the
  PNG diff in the PR.

## 17. Performance budgets

- Initial JS ≤ 500 kB warning / 1 MB error (current `angular.json`); target ≤ 250 kB for the shell + My Atlas.
  Measured after phase 6: 514 kB raw / 129 kB transfer (budget warning; phase 6 pages are lazy). The shell's Material menu, tooltip and
  ripple import CDK overlay and a11y, and esbuild keeps every export the lazy pages use from those modules in the
  initial chunk (dialogs, focus trap, `LiveAnnouncer`). App code adds about 1 kB. Reducing it means a lighter shell
  menu and tooltip; tracked in production-readiness §1.5.
- Component styles ≤ 4 kB warning / 8 kB error.
- Fonts: Inter + Manrope variable, Latin subset, `font-display: swap`, preload only the heading weight used above the
  fold.
- LCP < 2.5 s, TBT < 200 ms (the lab proxy for INP < 200 ms) and CLS < 0.1 on a mid-range phone profile: Chrome
  DevTools' Fast 4G preset (150 ms, 9 Mbit/s down, 1.5 Mbit/s up) with a 4× CPU slowdown. `npm run e2e:performance`
  builds the production configuration, serves it with gzip and an `/api` proxy to the local-stage backend
  (`scripts/serve-static.mjs`) and measures 12 key pages; CI runs it on every PR. The timings include the real API
  round trips.
- The `lighthouse` npm package is not a dependency: its tree includes `sentry`, which uses the source-available
  FSL-1.1 licence. Lighthouse scores are a manual pre-release check in Chrome DevTools (production-readiness §1).

## 18. Decisions needed

Listed with owners and defaults in [roadmap.md §4](../implementation/roadmap.md#4-decisions-needed-before-or-during-the-phases).
