# PolenMAD redesign — design spec

**Date:** 2026-12-16  
**App:** `apps/polenmad`  
**Status:** Draft for approval  

## Goal

Rediseñar de punta a punta la identidad visual y la UX de PolenMAD: utilidad personal para ver niveles de polen en Madrid sin depender del flujo PDF/PALINOCAM. Fuera de Taiga UI. Personalidad **urbana madrileña** con voz **cercana / indie** en el copy.

## Decisions locked

| Tema | Decisión |
|------|----------|
| Alcance | Visual + UX (onboarding, métricas, ajustes, about, estados) |
| Dirección | “Boletín del día” |
| Métricas layout | **B** — barra de severidad + filas con icono |
| Onboarding | Obligatorio; layout **C** — lista con iconos, 2 pasos (alergias → estación) |
| Librería UI | Salir de Taiga; kit propio |
| Tema | Solo light en este rediseño |
| Fuera de scope | Mapas, push/alertas, auth, dark mode |

## Product jobs

1. **Día 1:** Elegir alergias y estación → ver el parte.  
2. **Habitual:** Abrir y leer severidad de *mis* tipos, ordenados de mayor a menor, con estación visible.  
3. **Ajustar:** Cambiar tipos/estación en Ajustes; About explica el porqué y el donativo.

## Information architecture

| Ruta | Rol |
|------|-----|
| `/onboarding` | Gate solo si `onboardingComplete === false` (tras completar los 2 pasos pasa a `true`). Si luego el usuario deja 0 tipos en Ajustes → estado vacío en métricas, no re-onboarding |
| `/` → métricas | Boletín del día |
| `/settings` | Tipos + estación (misma familia visual que onboarding) |
| `/about` | Historia, créditos, donar — sin footer fijo en toda la app |

Nav: **PolenMAD** + Parte · Ajustes · About. Créditos al pie del scroll en About (o bloque final), no chrome fijo que robe viewport.

### Onboarding flow

1. Paso 1 — lista con iconos: toggle de tipos polínicos (≥1 requerido para continuar).  
2. Paso 2 — selección de estación captadora.  
3. CTA **“Ver mi parte”** → marca onboarding completo → métricas.

No skip. Se puede reeditar siempre desde Ajustes.

### Metrics flow

- Cabecera de contenido: fecha relativa (“Hoy”) + nombre de estación (azul estación).  
- `SeverityBar`: proporción visual de niveles de las alergias activas.  
- Lista `PollenRow` ordenada por severidad (muy alto → bajo), icono + nombre (+ nombre científico opcional en secundario) + etiqueta de nivel.  
- Región persistida y **visible**; cableada al fetch de métricas cuando la API lo permita (si hoy no filtra, la UI no miente: muestra estación elegida y documenta el gap técnico en implementación).

### States

| Estado | Comportamiento |
|--------|----------------|
| Loading | Skeleton o indicador quieto en zona de lista/barra |
| Error | Mensaje concreto + **Reintentar** |
| Vacío (0 tipos tras onboarding improbable) | CTA a Ajustes |
| Primer uso | Redirect a onboarding |

## Visual system

### Color

| Token | Hex | Uso |
|-------|-----|-----|
| `--color-cielo` | `#E7EEF4` | Fondo |
| `--color-piedra` | `#D5DEE7` | Bordes / divisores |
| `--color-tinta` | `#152033` | Texto, marca, botón primario |
| `--color-azul-estacion` | `#2F5F8A` | Marca secundaria, links, estación, selección |
| `--color-polen` | `#C8922A` | Señal “alto” |
| `--color-niebla` | `#F7FAFC` | Superficies / paneles |

Severidad (rampa propia, no Tailwind default):

| Nivel | Color orientativo |
|-------|-------------------|
| Bajo | tinta atenuada / piedra |
| Moderado | azul estación |
| Alto | polen `#C8922A` |
| Muy alto | rojo seco `#B33A2B` |

### Typography

- **Archivo** — marca, titulares, números/etiquetas de nivel.  
- **Source Sans 3** — UI, body, formularios.  
- Jerarquía por peso y tamaño; sin “una palabra en cursiva de color”; sin eyebrows ALL CAPS.

### Layout principles

- Mobile-first, alineación izquierda.  
- Un gesto memorable: la lectura de severidad (barra + filas), no cards con sombra genérica.  
- Motion: un momento de entrada al cargar el parte; el resto responde a acción del usuario. Respetar `prefers-reduced-motion`.  
- Brand visible en primera vista (nombre PolenMAD a escala de marca, no solo nav minúsculo).

### Anti-defaults

Evitar: cream+terracota, dark+ácido, broadsheet, grid de cards SaaS, purple accent, emojis como sistema visual, icono Flaticon CDN como logo.

## Components (kit mínimo)

- `AppShell` — header marca + nav  
- `SeverityBar`  
- `PollenRow`  
- `PollenToggle` / grid-lista de selección  
- `StationSelect`  
- `PrimaryButton`  
- `LoadingState` / `ErrorRetry` / `EmptyHint`  

Tokens en CSS variables + extensión Tailwind. Iconos de árboles: conservar assets locales útiles o sustituir por set coherente; **no** CDN Flaticon como marca.

## Copy / voice

- ES por defecto; EN corregido (sin typos actuales tipo “Alergies”).  
- Tono: segunda persona, frases cortas, CTAs literales (“Continuar”, “Ver mi parte”, “Reintentar”). Ajustes: cambios en vivo (persistidos), sin botón Guardar.  
- About: mantener la historia “lo construí porque fallaba el servicio oficial”, sin depender de emojis.  
- Language switcher: **fase 2** (opcional); al menos `html lang` alineado con idioma activo.

## Technical approach

- Angular app actual en `apps/polenmad`; quitar dependencia de Taiga (`tui-root`, islands/cards, theme).  
- NGXS + persistencia de settings se mantienen; añadir/usar flag de onboarding.  
- i18n Transloco: limpiar HTML embebido donde pase a templates Angular.  
- Stub/mock de datos: no bloquea el rediseño UI; corregir región→API en el mismo epic si el contrato ya existe.

## Success criteria

1. Usuario nuevo completa onboarding C y ve filas B con barra sin pantalla vacía.  
2. Identidad reconocible (Cielo/Tinta/Azul/Polen + Archivo) sin Taiga.  
3. Estación visible en el parte; ajustes cambian tipos y estación de forma obvia.  
4. Loading, error y vacío cubiertos.  
5. Responsive usable en móvil (chrome sin footer fijo).

## Out of scope (explicit)

Mapas, notificaciones, cuenta de usuario, dark mode, cambio de stack (seguir Angular/Nx), rediseño de `apps/api` salvo cablear región si ya hay endpoint.

## Open implementation notes

- Logo: wordmark tipográfico “PolenMAD” suficiente en v1; mark vectorial opcional después.  
- Si `getMetrics()` aún no acepta catcher: UI muestra estación; ticket de API enlazado en el plan de implementación.
