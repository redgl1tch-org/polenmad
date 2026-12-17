# PolenMAD — visual restyle “Jardín suave”

**Date:** 2026-12-17  
**App:** `apps/polenmad`  
**Status:** Draft for approval  
**Supersedes visual system of:** `2026-12-16-polenmad-redesign-design.md` (IA/UX unchanged)

## Goal

Restyle the existing app to a **minimal, modern, colorful, rounded** look: soft botanical pastels (“jardín suave”), without changing product flows.

## Locked (unchanged)

- Routes: onboarding (2 steps), metrics, settings (tabs), about  
- Onboarding gate via `onboardingComplete`  
- Metrics: severity bar + pollen rows; loading / error / empty  
- Settings: live toggles; tabs for pollen types / region  
- No Taiga, no dark mode, no maps/auth/push  
- Deploy base path `/polenmad/` + Transloco base-href-aware loader  

## Visual system

### Principles

1. Soft color over chrome — pastel surfaces, little hairline structure.  
2. Roundness everywhere — `rounded-2xl` / full pills for chips and primary CTA.  
3. One memorable cue — severity chips (pastel fill + dark text).  
4. Quiet shell — header light, no hard urban “bulletin” edges.

### Color

| Token | Hex | Role |
|-------|-----|------|
| `--color-espuma` | `#F3F8F5` | Page background |
| `--color-hoja` | `#D8EDE3` | Soft panels, inactive tabs |
| `--color-tinta` | `#1C2B24` | Body / brand text |
| `--color-menta` | `#3D9B7A` | Brand accent, links, selected |
| `--color-polen` | `#E8C547` | High severity chip |
| `--color-petalo` | `#FFFFFF` | Elevated rows / surfaces |

**Severity chips** (background → text always `--color-tinta` or near-black for contrast):

| Level | Background |
|-------|------------|
| low | `#A8D5C4` |
| medium | `#7EB8E8` |
| high | `#E8C547` |
| very_high | `#E89B9B` |

Replace previous tokens: cielo, piedra, azul-estacion, niebla, muy-alto (map in Tailwind + SCSS).

### Typography

- **Nunito** (400/600/700) for brand, UI, and level labels — single family.  
- Drop Archivo + Source Sans 3 from `index.html` / tokens.

### Layout / components

- `AppShell`: `bg-espuma`, header `bg-petalo` + soft shadow or `rounded-b-2xl`, nav link active = menta.  
- `PrimaryButton`: full-width, `rounded-full`, `bg-menta`, white text.  
- `PollenRow`: `bg-petalo`, `rounded-2xl`, gap between rows (no hard top border); selection = menta ring/fill on checkbox circle.  
- `SeverityBar`: taller soft track, segment `rounded-full` gaps.  
- Settings tabs: pill or underlined soft; active = menta on hoja/petalo.  
- Onboarding / about: same tokens; about links menta.  
- Focus: `outline` menta, visible.  
- `prefers-reduced-motion`: keep existing global reduce rule.

### Anti-defaults

Avoid purple SaaS gradients, cream+terracotta pairing, broadsheet rules, identical shadowed card grids, ALL-CAPS eyebrows.

## Implementation scope

Touch tokens, Tailwind theme, fonts, and presentational classes in:

- `styles/_tokens.scss`, `styles.scss`, `tailwind.config.js`, `index.html`  
- `ui/*`, `app-shell`, metrics/settings/onboarding/about templates  

No NGXS/API/route changes unless a class rename forces a template edit.

## Success criteria

1. App reads pastel/rounded at a glance (espuma + chips).  
2. Severity remains distinguishable (contrast OK on chips).  
3. Flows unchanged; i18n and `/polenmad/` deploy still work.  
4. Light theme only; keyboard focus visible.

## Out of scope

New features, dark mode, illustration system, replacing tree PNGs (keep assets; frame them in rounded containers if needed).
