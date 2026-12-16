# PolenMAD Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace Taiga UI with a custom “boletín del día” design system and UX (mandatory onboarding C, metrics layout B, settings/about) per `docs/superpowers/specs/2026-12-16-polenmad-redesign-design.md`.

**Architecture:** Keep Angular NgModules + NGXS. Add design tokens (CSS variables + Tailwind theme), a small presentational kit under `apps/polenmad/src/app/ui/`, an onboarding feature with a functional `canActivate` guard, and rebuild shell/pages without Taiga. Extend settings with `onboardingComplete`; extend metrics state with `status` for loading/error.

**Tech Stack:** Angular 22, NGXS, Transloco, Tailwind, Jest (Nx), Archivo + Source Sans 3 via Google Fonts.

**Spec:** `docs/superpowers/specs/2026-12-16-polenmad-redesign-design.md`

## Global Constraints

- Light theme only; no dark mode.
- No Taiga components or styles in the final app; remove `@taiga-ui/*` from `apps/polenmad` build and then from root `package.json` when unused.
- Tokens: Cielo `#E7EEF4`, Piedra `#D5DEE7`, Tinta `#152033`, Azul estación `#2F5F8A`, Polen `#C8922A`, Niebla `#F7FAFC`, muy alto `#B33A2B`.
- Fonts: Archivo (brand/levels) + Source Sans 3 (UI/body).
- Metrics home = SeverityBar + PollenRow list (layout B). Onboarding = icon list, 2 steps (layout C).
- Gate metrics (and optionally settings entry from cold start) with `onboardingComplete === false` → `/onboarding`. Clearing all types later → empty metrics state, not re-onboarding.
- Settings changes apply live (persisted); no Save button.
- CTAs: “Continuar”, “Ver mi parte”, “Reintentar”. ES default; fix EN typos; no emoji-as-system.
- Region visible in metrics header; wire into `getMetrics` only if API already supports it — otherwise display-only + note in PR.
- No maps, push, auth.
- Prefer small focused files under `apps/polenmad/src/app/ui/` and `pages/onboarding/`.
- Run tests with `npx nx test polenmad --testPathPattern=<file>` (or project’s equivalent).

---

## File map

| Path | Responsibility |
|------|----------------|
| `apps/polenmad/src/styles/_tokens.scss` | CSS custom properties |
| `apps/polenmad/src/styles.scss` | Import tokens + Tailwind |
| `apps/polenmad/tailwind.config.js` | Theme colors/fonts from tokens |
| `apps/polenmad/src/index.html` | Fonts, `lang="es"`, title PolenMAD |
| `apps/polenmad/project.json` | Drop Taiga styles/assets |
| `apps/polenmad/src/app/pages/settings/state/*` | `onboardingComplete` + `CompleteOnboarding` action |
| `apps/polenmad/src/app/guards/onboarding-complete.guard.ts` | Redirect if incomplete |
| `apps/polenmad/src/app/pages/onboarding/**` | Onboarding page module + steps |
| `apps/polenmad/src/app/ui/**` | Presentational kit |
| `apps/polenmad/src/app/components/app-shell/**` | Replace header/tabs/footer |
| `apps/polenmad/src/app/pages/metrics/**` | Layout B + status states |
| `apps/polenmad/src/app/pages/settings/layout/**` | Taiga-free settings |
| `apps/polenmad/src/app/pages/about/layout/**` | About + cleaned i18n |
| `apps/polenmad/src/assets/i18n/**` | Copy updates |
| `apps/polenmad/src/app/app.module.ts` / `app.component.*` / `app-routing.module.ts` | Shell + routes without Taiga |

---

### Task 1: Design tokens, fonts, Tailwind theme

**Files:**
- Create: `apps/polenmad/src/styles/_tokens.scss`
- Modify: `apps/polenmad/src/styles.scss`
- Modify: `apps/polenmad/tailwind.config.js`
- Modify: `apps/polenmad/src/index.html`
- Modify: `apps/polenmad/project.json` (fonts stay via index; no Taiga removal yet)

**Interfaces:**
- Consumes: none
- Produces: CSS vars `--color-cielo`, `--color-piedra`, `--color-tinta`, `--color-azul-estacion`, `--color-polen`, `--color-niebla`, `--color-muy-alto`; Tailwind keys `cielo`, `piedra`, `tinta`, `azul`, `polen`, `niebla`, `muy-alto`; font families `archivo`, `sans` (Source Sans 3)

- [ ] **Step 1: Add token stylesheet**

Create `apps/polenmad/src/styles/_tokens.scss`:

```scss
:root {
  --color-cielo: #e7eef4;
  --color-piedra: #d5dee7;
  --color-tinta: #152033;
  --color-azul-estacion: #2f5f8a;
  --color-polen: #c8922a;
  --color-niebla: #f7fafc;
  --color-muy-alto: #b33a2b;
  --font-display: 'Archivo', system-ui, sans-serif;
  --font-body: 'Source Sans 3', system-ui, sans-serif;
}
```

- [ ] **Step 2: Wire styles + Tailwind**

In `apps/polenmad/src/styles.scss`, ensure order:

```scss
@use './styles/tokens';
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  margin: 0;
  background: var(--color-cielo);
  color: var(--color-tinta);
  font-family: var(--font-body);
}

h1, h2, .font-display {
  font-family: var(--font-display);
}
```

Update `apps/polenmad/tailwind.config.js` `theme.extend`:

```js
theme: {
  extend: {
    colors: {
      cielo: '#E7EEF4',
      piedra: '#D5DEE7',
      tinta: '#152033',
      azul: '#2F5F8A',
      polen: '#C8922A',
      niebla: '#F7FAFC',
      'muy-alto': '#B33A2B',
    },
    fontFamily: {
      display: ['Archivo', 'system-ui', 'sans-serif'],
      sans: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
    },
  },
},
```

- [ ] **Step 3: Fonts + document lang**

In `apps/polenmad/src/index.html`:

```html
<html lang="es">
  <head>
    ...
    <title>PolenMAD</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700&family=Source+Sans+3:wght@400;600;700&display=swap"
      rel="stylesheet"
    />
  </head>
```

- [ ] **Step 4: Verify build still serves styles**

Run: `npx nx build polenmad --configuration=development`  
Expected: SUCCESS (Taiga may still be present). Spot-check `dist` or serve that `body` background uses cielo.

- [ ] **Step 5: Commit**

```bash
git add apps/polenmad/src/styles/_tokens.scss apps/polenmad/src/styles.scss apps/polenmad/tailwind.config.js apps/polenmad/src/index.html
git commit -m "feat(polenmad): add redesign design tokens and fonts"
```

---

### Task 2: Settings — `onboardingComplete` + CompleteOnboarding

**Files:**
- Modify: `apps/polenmad/src/app/pages/settings/state/settings.model.ts`
- Modify: `apps/polenmad/src/app/pages/settings/state/settings.defaults.ts`
- Modify: `apps/polenmad/src/app/pages/settings/state/settings.actions.ts`
- Modify: `apps/polenmad/src/app/pages/settings/state/settings.state.ts`
- Create: `apps/polenmad/src/app/pages/settings/state/settings.state.spec.ts`

**Interfaces:**
- Consumes: existing `TogglePollenType`, `SetCatcherRegion`
- Produces:
  - `SettingsStateModel.onboardingComplete: boolean` (default `false`)
  - `CompleteOnboarding` action class
  - `SettingsState.onboardingComplete` selector
  - `SettingsState.hasActivePollenTypes` selector (optional helper)

- [ ] **Step 1: Write failing state tests**

Create `settings.state.spec.ts` using NGXS `NgxsModule.forRoot([SettingsState])` and `Store`:

```ts
it('defaults onboardingComplete to false', () => {
  expect(store.selectSnapshot(SettingsState.onboardingComplete)).toBe(false);
});

it('CompleteOnboarding sets onboardingComplete true', () => {
  store.dispatch(new CompleteOnboarding());
  expect(store.selectSnapshot(SettingsState.onboardingComplete)).toBe(true);
});

it('TogglePollenType still toggles active flag', () => {
  store.dispatch(new TogglePollenType('poac'));
  expect(store.selectSnapshot(SettingsState.pollenTypes)[0]).toEqual({
    type: 'poac',
    active: true,
  });
});
```

- [ ] **Step 2: Run tests — expect FAIL**

Run: `npx nx test polenmad --testPathPattern=settings.state.spec.ts`  
Expected: FAIL (missing `onboardingComplete` / `CompleteOnboarding`).

- [ ] **Step 3: Implement model, action, defaults, state**

```ts
// settings.model.ts
export interface SettingsStateModel {
  pollenTypes: PollenTypeSettings[];
  region: PollenCatcherRegionType;
  onboardingComplete: boolean;
}

// settings.defaults.ts
export const SETTINGS_STATE__DEFAULTS: SettingsStateModel = {
  pollenTypes: [],
  region: 'ciuu',
  onboardingComplete: false,
};

// settings.actions.ts
export class CompleteOnboarding {
  static readonly type = '[Settings] Complete Onboarding';
}

// settings.state.ts
@Selector()
static onboardingComplete(state: SettingsStateModel) {
  return state.onboardingComplete;
}

@Action(CompleteOnboarding)
completeOnboarding(ctx: StateContext<SettingsStateModel>) {
  ctx.setState(patch({ onboardingComplete: true }));
}
```

Note: NGXS storage plugin rehydrates old clients without the field — treat `undefined` as `false` in the selector:

```ts
static onboardingComplete(state: SettingsStateModel) {
  return state.onboardingComplete === true;
}
```

- [ ] **Step 4: Run tests — expect PASS**

Run: `npx nx test polenmad --testPathPattern=settings.state.spec.ts`  
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add apps/polenmad/src/app/pages/settings/state/
git commit -m "feat(polenmad): add onboardingComplete to settings state"
```

---

### Task 3: Onboarding guard + route scaffolding

**Files:**
- Create: `apps/polenmad/src/app/guards/onboarding-complete.guard.ts`
- Create: `apps/polenmad/src/app/guards/onboarding-complete.guard.spec.ts`
- Create: `apps/polenmad/src/app/pages/onboarding/onboarding-page.module.ts`
- Create: `apps/polenmad/src/app/pages/onboarding/onboarding-page-routing.module.ts`
- Create: `apps/polenmad/src/app/pages/onboarding/layout/onboarding-layout.component.{ts,html,scss}`
- Modify: `apps/polenmad/src/app/app-routing.module.ts`

**Interfaces:**
- Consumes: `SettingsState.onboardingComplete`, `Store`, `Router`
- Produces: `onboardingCompleteGuard: CanActivateFn` — if incomplete and navigating to protected routes → `/onboarding`; if complete and navigating to `/onboarding` → `/metrics`

- [ ] **Step 1: Write failing guard tests**

```ts
it('allows metrics when onboardingComplete is true', () => {
  store.reset({ settings: { ...SETTINGS_STATE__DEFAULTS, onboardingComplete: true } });
  expect(TestBed.runInInjectionContext(() =>
    onboardingCompleteGuard({} as any, {} as any)
  )).toBe(true);
});

it('redirects to /onboarding when incomplete', () => {
  store.reset({ settings: { ...SETTINGS_STATE__DEFAULTS, onboardingComplete: false } });
  const result = TestBed.runInInjectionContext(() =>
    onboardingCompleteGuard({} as any, {} as any)
  );
  expect(result).toEqual(jasmine.any(Object)); // UrlTree to /onboarding — use Router.parseUrl
});
```

Adapt asserts to Jest (`expect(...).toBeInstanceOf(UrlTree)` and `router.serializeUrl`).

- [ ] **Step 2: Run — expect FAIL** (guard file missing)

- [ ] **Step 3: Implement guard + stub onboarding page + routes**

```ts
export const onboardingCompleteGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);
  const complete = store.selectSnapshot(SettingsState.onboardingComplete);
  return complete ? true : router.parseUrl('/onboarding');
};

export const skipOnboardingIfCompleteGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);
  const complete = store.selectSnapshot(SettingsState.onboardingComplete);
  return complete ? router.parseUrl('/metrics') : true;
};
```

Routes in `app-routing.module.ts`:

```ts
{
  path: 'onboarding',
  canActivate: [skipOnboardingIfCompleteGuard],
  loadChildren: () =>
    import('./pages/onboarding/onboarding-page.module').then(
      (m) => m.OnboardingPageModule
    ),
},
{
  path: 'metrics',
  canActivate: [onboardingCompleteGuard],
  loadChildren: () =>
    import('./pages/metrics/metrics-page.module').then(
      (m) => m.MetricsPageModule
    ),
},
```

Stub `OnboardingLayoutComponent` template: `<p>Onboarding stub</p>`.

- [ ] **Step 4: Run guard tests — PASS; smoke `nx serve polenmad` redirects `/` → onboarding when incomplete**

- [ ] **Step 5: Commit**

```bash
git add apps/polenmad/src/app/guards apps/polenmad/src/app/pages/onboarding apps/polenmad/src/app/app-routing.module.ts
git commit -m "feat(polenmad): gate metrics behind onboarding guard"
```

---

### Task 4: UI kit — PrimaryButton, PollenRow, SeverityBar

**Files:**
- Create: `apps/polenmad/src/app/ui/ui.module.ts`
- Create: `apps/polenmad/src/app/ui/primary-button/primary-button.component.{ts,html,scss,spec.ts}`
- Create: `apps/polenmad/src/app/ui/pollen-row/pollen-row.component.{ts,html,scss,spec.ts}`
- Create: `apps/polenmad/src/app/ui/severity-bar/severity-bar.component.{ts,html,scss,spec.ts}`
- Create: `apps/polenmad/src/app/ui/severity-bar/severity-segments.ts`
- Create: `apps/polenmad/src/app/ui/severity-bar/severity-segments.spec.ts`

**Interfaces:**
- Consumes: `PollenLevelType`, pollen icon path from config
- Produces:
  - `PrimaryButtonComponent` `@Input() label: string; @Input() disabled = false; @Output() pressed`
  - `PollenRowComponent` `@Input() name: string; @Input() scientificName?: string; @Input() iconSrc: string; @Input() level: PollenLevelType; @Input() selected?: boolean; @Output() rowClick`
  - `buildSeveritySegments(levels: PollenLevelType[]): { level; flex: number; className: string }[]`
  - `SeverityBarComponent` `@Input() levels: PollenLevelType[]`

- [ ] **Step 1: Failing pure function tests for severity segments**

```ts
// severity-segments.spec.ts
import { buildSeveritySegments } from './severity-segments';

it('returns empty array for no levels', () => {
  expect(buildSeveritySegments([])).toEqual([]);
});

it('maps counts to flex weights', () => {
  const segs = buildSeveritySegments(['very_high', 'high', 'high', 'low']);
  expect(segs.find((s) => s.level === 'high')?.flex).toBe(2);
  expect(segs.find((s) => s.level === 'very_high')?.className).toContain('muy-alto');
});
```

- [ ] **Step 2: Run — FAIL**

- [ ] **Step 3: Implement `buildSeveritySegments` + components**

```ts
const LEVEL_CLASS: Record<PollenLevelType, string> = {
  very_high: 'bg-muy-alto',
  high: 'bg-polen',
  medium: 'bg-azul',
  low: 'bg-piedra',
};

export function buildSeveritySegments(levels: PollenLevelType[]) {
  const counts = new Map<PollenLevelType, number>();
  for (const level of levels) {
    counts.set(level, (counts.get(level) ?? 0) + 1);
  }
  const order: PollenLevelType[] = ['very_high', 'high', 'medium', 'low'];
  return order
    .filter((level) => (counts.get(level) ?? 0) > 0)
    .map((level) => ({
      level,
      flex: counts.get(level)!,
      className: LEVEL_CLASS[level],
    }));
}
```

`SeverityBar` template: horizontal flex bar, `height: 10px`, each segment `flex: {{ flex }}`, `aria-hidden` decorative + screen-reader summary via `aria-label` on the bar.

`PollenRow`: left icon 36×36, name + optional scientific (opacity 60%), right level label colored via level class. Clickable when `selected !== undefined` (onboarding/settings toggle mode).

`PrimaryButton`: full-width `bg-tinta text-niebla` padding, disabled opacity.

- [ ] **Step 4: Component specs — create + one behavior each (disabled button does not emit; rowClick fires)**

- [ ] **Step 5: Run tests — PASS; commit**

```bash
git add apps/polenmad/src/app/ui
git commit -m "feat(polenmad): add primary button, pollen row, severity bar"
```

---

### Task 5: AppShell (replace header / tabs / footer chrome)

**Files:**
- Create: `apps/polenmad/src/app/components/app-shell/app-shell.component.{ts,html,scss,spec.ts}`
- Create: `apps/polenmad/src/app/components/app-shell/app-shell.module.ts`
- Modify: `apps/polenmad/src/app/app.component.html`
- Modify: `apps/polenmad/src/app/app.module.ts`
- Modify: `apps/polenmad/src/assets/i18n/es.json`, `en.json` (tab labels: Parte / Ajustes / About)
- Deprecate usage of: `header`, `tabs`, `footer` in app shell (delete or stop importing after cutover)

**Interfaces:**
- Consumes: `RouterLink`, `RouterLinkActive`, Transloco
- Produces: `AppShellComponent` with brand wordmark “PolenMAD” (`font-display`) + nav links to `/metrics`, `/settings`, `/about`. Hide nav on `/onboarding` (input or router URL check).

- [ ] **Step 1: Spec — renders brand and three nav links**

- [ ] **Step 2: Implement shell HTML (no Taiga)**

```html
<header class="border-b border-piedra bg-niebla px-4 py-3">
  <div class="mx-auto flex max-w-3xl items-baseline justify-between gap-4">
    <a routerLink="/metrics" class="font-display text-lg font-semibold text-tinta no-underline">PolenMAD</a>
    @if (showNav) {
      <nav class="flex gap-3 text-sm text-azul">
        <a routerLink="/metrics" routerLinkActive="font-semibold">{{ 'TAB_METRICS' | transloco }}</a>
        <a routerLink="/settings" routerLinkActive="font-semibold">{{ 'TAB_SETTINGS' | transloco }}</a>
        <a routerLink="/about" routerLinkActive="font-semibold">{{ 'TAB_ABOUT' | transloco }}</a>
      </nav>
    }
  </div>
</header>
<main class="mx-auto max-w-3xl px-4 py-6">
  <ng-content />
</main>
```

Wire `app.component.html`:

```html
<polenmad-app-shell>
  <router-outlet />
</polenmad-app-shell>
```

Remove `<tui-root>`, header, tabs, footer.

Update i18n: `TAB_METRICS` → “Parte” / “Report”; fix “Prefencias” → “Ajustes” / “Settings”.

- [ ] **Step 3: Remove Taiga from `app.module` providers/imports (`provideTaiga`, `TuiRoot`) — keep feature Taiga temporarily if settings still needs it until Task 7**

If build breaks on settings still importing Taiga, leave feature modules for now; only strip root `tui-root`.

- [ ] **Step 4: Test + serve smoke**

- [ ] **Step 5: Commit**

```bash
git commit -m "feat(polenmad): replace chrome with AppShell wordmark nav"
```

---

### Task 6: Onboarding UI (layout C, 2 steps)

**Files:**
- Modify: `apps/polenmad/src/app/pages/onboarding/layout/*`
- Create: i18n `apps/polenmad/src/assets/i18n/onboarding/es.json`, `en.json` + register scope in Transloco if needed
- Use: `UiModule` (`PollenRow`, `PrimaryButton`), `CatcherRegionConfigMap`, `PollenCategoriesConfigMap`, NGXS actions

**Interfaces:**
- Consumes: `TogglePollenType`, `SetCatcherRegion`, `CompleteOnboarding`
- Produces: working `/onboarding` → step1 allergies (≥1 active to continue) → step2 station → “Ver mi parte” dispatches `CompleteOnboarding` + `router.navigate(['/metrics'])`

- [ ] **Step 1: Component tests for step gating**

```ts
it('disables Continuar when no active pollen types', () => { ... });
it('advances to step 2 when at least one active', () => { ... });
it('Ver mi parte dispatches CompleteOnboarding and navigates', () => { ... });
```

- [ ] **Step 2: Implement layout**

Step 1: title “Elige tus alergias”, list of `PollenRow` for each category in `PollenCategoriesConfigMap` (exclude `todos`/`unknown`), `selected` bound to active, click → `TogglePollenType`. Primary “Continuar”.

Step 2: title “Tu estación”, radio/list of catchers via `StationSelect` or rows; “Ver mi parte”.

Persist region default `ciuu` already in state.

- [ ] **Step 3: Register `onboarding` Transloco scope (mirror `about`/`settings` pattern)**

Keys: `TITLE_STEP1`, `TITLE_STEP2`, `CONTINUE`, `SEE_REPORT`, `HINT_STEP1`.

- [ ] **Step 4: Manual: cold load → onboarding → metrics**

- [ ] **Step 5: Commit**

```bash
git commit -m "feat(polenmad): implement two-step onboarding"
```

---

### Task 7: Metrics page — layout B + loading/error/empty

**Files:**
- Modify: `apps/polenmad/src/app/pages/metrics/state/metrics.model.ts`
- Modify: `apps/polenmad/src/app/pages/metrics/state/metrics.defaults.ts`
- Modify: `apps/polenmad/src/app/pages/metrics/state/metrics.state.ts`
- Modify: `apps/polenmad/src/app/pages/metrics/state/metrics.actions.ts` (optional `RetrieveMetricsFailed` or handle in same action)
- Modify: `apps/polenmad/src/app/pages/metrics/layout/metrics-layout.component.*`
- Modify: `apps/polenmad/src/app/modules/metrics/*` — replace `MetricCard` usage with `PollenRow` + `SeverityBar`; retire card/Taiga imports
- Create: `apps/polenmad/src/app/pages/metrics/state/metrics.state.spec.ts`
- Modify: pollen i18n if needed for “Hoy”

**Interfaces:**
- Consumes: `MetricsState.alergies`, `SettingsState.region`, `CatcherRegionConfigMap`, UI kit
- Produces:
  - `MetricsStateModel.status: 'idle' | 'loading' | 'success' | 'error'`
  - Selector or component-derived `levels: PollenLevelType[]` for the bar
  - Empty state when `alergies.length === 0` with CTA to `/settings`
  - Error state with “Reintentar” → dispatch `RetrieveMetrics`

- [ ] **Step 1: State tests for status transitions**

```ts
it('sets loading then success on RetrieveMetrics', fakeAsync(() => { ... }));
it('sets error when service throws', fakeAsync(() => { ... }));
```

Use a stub `MetricsService` with `of(...)` / `throwError(() => ...)`.

- [ ] **Step 2: Implement status in `retrieveMetrics`**

```ts
@Action(RetrieveMetrics)
retrieveMetrics(ctx: StateContext<MetricsStateModel>) {
  ctx.patchState({ status: 'loading' });
  return this.metricsService.getMetrics().pipe(
    tap((metrics) => ctx.patchState({ metrics, status: 'success' })),
    catchError((err) => {
      ctx.patchState({ status: 'error' });
      return throwError(() => err);
    })
  );
}
```

Prefer `catchError` returning `EMPTY` after patch so NGXS doesn’t surface unhandled errors — document choice in code comment.

- [ ] **Step 3: Rebuild metrics layout template**

```html
<p class="text-sm text-azul">Hoy · {{ regionName }}</p>
<p class="mb-4 text-base text-tinta/75">{{ 'pollen.METRICS__TITLE' | transloco }}</p>

@if (status === 'loading') { <polenmad-loading-state /> }
@else if (status === 'error') {
  <polenmad-error-retry (retry)="reload()" />
}
@else if (alergies.length === 0) {
  <polenmad-empty-hint ... routerLink="/settings" />
}
@else {
  <polenmad-severity-bar [levels]="levels" />
  @for (entry of alergies; track entry.value.type) {
    <polenmad-pollen-row ... />
  }
}
```

Resolve `regionName` from `CatcherRegionConfigMap` + transloco key. Levels = map alergies entries’ `polllenGrains.level`.

- [ ] **Step 4: Add minimal `LoadingState` / `ErrorRetry` / `EmptyHint` under `ui/` if not already created**

- [ ] **Step 5: Tests + commit**

```bash
git commit -m "feat(polenmad): rebuild metrics bulletin with status states"
```

---

### Task 8: Settings + About redesign (no Taiga) + i18n cleanup

**Files:**
- Modify: `apps/polenmad/src/app/pages/settings/**` — remove TuiSelect/Checkbox; reuse `PollenRow` toggles + native `<select>` or custom list for station
- Modify: `apps/polenmad/src/app/pages/about/**` — semantic HTML sections; pull strings without HTML blobs where possible
- Modify: `apps/polenmad/src/assets/i18n/about/en.json`, `es.json`, `settings/*`, fix EN typos (`Allergies`, `Pollen types`)
- Modify: settings/about modules — drop Taiga imports
- Delete unused: `footer`/`header`/`tabs` if fully unused; `metric-card` if unused

**Interfaces:**
- Consumes: same NGXS actions (live updates)
- Produces: settings page matching onboarding visual language; about page with donate link preserved

- [ ] **Step 1: Settings layout without Taiga; keep live `TogglePollenType` / `SetCatcherRegion`**

- [ ] **Step 2: About copy — plain paragraphs + lists; fix EN; remove emoji-dependent structure**

- [ ] **Step 3: Update component specs that mocked Taiga**

- [ ] **Step 4: Commit**

```bash
git commit -m "feat(polenmad): restyle settings and about without Taiga"
```

---

### Task 9: Remove Taiga from build and dependencies

**Files:**
- Modify: `apps/polenmad/project.json` — remove taiga less styles + icons asset glob
- Modify: `apps/polenmad/src/app/**` — grep purge `@taiga-ui`
- Modify: root `package.json` / lockfile — remove `@taiga-ui/*` if no other app uses them
- Grep whole repo for `@taiga-ui` before deleting packages

**Interfaces:** none

- [ ] **Step 1: `rg "@taiga-ui" apps/polenmad` — must be empty**

- [ ] **Step 2: Strip `project.json` styles/assets**

- [ ] **Step 3: `npx nx build polenmad` + `npx nx test polenmad` — both green**

- [ ] **Step 4: Remove unused Taiga packages from `package.json` if safe; `npm install` / lockfile update**

- [ ] **Step 5: Commit**

```bash
git commit -m "chore(polenmad): remove Taiga UI dependency"
```

---

### Task 10: Region visibility + API wiring check + polish

**Files:**
- Modify: metrics layout (already shows region) — verify catcher name i18n
- Inspect: `libs/data-access` `HttpMetricsService` / API DTO for catcher query param
- If API supports filter: pass `SettingsState.region` into `getMetrics(region)` and update abstract + mock
- If not: leave display-only; add short note under metrics header is enough (no fake filtering)
- Modify: `reset.css` / focus styles — visible `:focus-visible` ring using `azul`
- Add `@media (prefers-reduced-motion: reduce)` to disable entrance animation if any

**Interfaces:**
- Consumes: region from settings
- Produces: either `getMetrics(region?: PollenCatcherRegionType)` wired end-to-end, or explicit display-only behavior documented in PR

- [ ] **Step 1: Inspect API contract in `apps/api` and `HttpMetricsService`**

- [ ] **Step 2: Implement wiring OR document display-only in `docs/superpowers/plans` note / PR body**

- [ ] **Step 3: Accessibility pass — keyboard nav on toggles, focus rings, contrast on polen/muy-alto text**

- [ ] **Step 4: Final `nx test polenmad` + `nx build polenmad` + manual checklist from spec success criteria**

- [ ] **Step 5: Commit**

```bash
git commit -m "feat(polenmad): polish region display, a11y, and API wiring"
```

---

## Spec coverage checklist

| Spec requirement | Task |
|------------------|------|
| Tokens + fonts | 1 |
| Leave Taiga | 5 (start), 8–9 (finish) |
| onboardingComplete gate | 2, 3 |
| Onboarding layout C | 6 |
| Metrics layout B | 4, 7 |
| Loading/error/empty | 7 |
| Settings live edits | 8 |
| About voice / i18n | 8 |
| AppShell / no fixed footer | 5 |
| Region visible (+ API if possible) | 7, 10 |
| reduced motion / focus | 10 |
| Success criteria manual | 10 |

## Placeholder / consistency notes

- Action name is `CompleteOnboarding` everywhere.
- Selector `SettingsState.onboardingComplete` treats only `=== true` as complete (storage migration).
- Typo in domain `polllenGrains` is existing — do not rename in this plan.
- Selector name `alergies` is existing — keep to avoid drive-by refactors; optional rename out of scope.
