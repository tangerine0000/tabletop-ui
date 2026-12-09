# Game Design System (`tabletop-ui`)

Extracted from `monopoly-mayhem`, this design system establishes a unified visual language (**Saigon Retro — Gạch Bông & Bảng Hiệu**) across all web games while supporting switchable theme presets.

## 1. CSS Load Order

Import stylesheets in this order in your app entry (before game-specific CSS):

```ts
import "tabletop-ui/tokens.css";
import "tabletop-ui/fonts.css";
import "tabletop-ui/motion.css";
import "tabletop-ui/ui.css";
// Optional theme presets:
import "tabletop-ui/themes/midnight-arcade.css";
import "tabletop-ui/themes/jade-imperial.css";
```

## 2. Design Tokens

All values live in `tokens/base.tokens.json` and `tokens/themes/*.tokens.json`. Never hardcode raw colors (`#hex`, `rgb()`, `hsl()`) or off-scale font sizes in game stylesheets.

### Colors
- **Surfaces**: `--table`, `--table-deep`, `--plaster`, `--plaster-2`, `--paper`, `--white`
- **Text**: `--ink`, `--ink-2`, `--ink-3` (on light surfaces); `--table-text`, `--table-muted`, `--table-soft` (on dark table)
- **Brand & State**: `--son` (primary action), `--ochre` / `--gold` (money & highlights), `--river`, `--good`, `--warn`, `--online`
- **Transparency**: Use `color-mix(in srgb, var(--token) 30%, transparent)`

### Typography
- `--f-ui`: `Be Vietnam Pro` — all body, labels, and UI text (full Vietnamese diacritics)
- `--f-display` / `--f-title`: `Be Vietnam Pro Display` — buttons and headings
- `.font-title-poster`: opt-in `Phudu` uppercase display class
- `--f-ui-num` / `--f-display-num`: `Saigon Digits` — tabular-nums for money, scores, and counters
- **Scale**: `--fs-2xs` (10px), `--fs-xs` (11px), `--fs-sm` (12px), `--fs-md` (14px), `--fs-lg` (16px), `--fs-xl` (18px), `--fs-2xl` (22px), `--fs-3xl` (26px), `--fs-4xl` (34px), `--fs-5xl` (40px)
- **Weights**: `--fw-regular` (400), `--fw-semibold` (600), `--fw-bold` (700), `--fw-heavy` (700)

### Radius, Spacing & Elevation
- **Radius**: `--r-xs` (4px), `--r-sm` (10px), `--r-md` (14px), `--r-lg` (20px), `--r-pill` / `--r-round` (999px)
- **Spacing**: `--sp-1` (2px) through `--sp-12` (24px)
- **Elevation**: `--shadow-sm`, `--shadow-card`, `--shadow-pop`, `--shadow-well`, `--bevel-son`, `--bevel-ochre`, `--bevel-plaster`, `--bevel-sm`
- **Rule**: Cards and sheets are strictly 2D (no 3D CSS tilt).

## 3. React Components (`tabletop-ui/react`)

- `Button` (`primary`, `danger`, `gold`, `ghost`, `quiet`, `link`; `md` / `sm`; `wide`; `loading`; `action`)
- `IconButton` (`on-light` / `on-color`, required `label`)
- `Chip` (`selected`, `size`, `wide`)
- `Tabs`, `Tab`, `useRovingTabs`
- `Switch` (`checked`, `onChange`, `label`, `hint`)
- `Field`, `TextInput`, `Select`
- `Card`, `Sheet`, `SheetHead`, `SheetBody`
- `Modal`, `DialogShell`, `pushEscapeHandler`, `triggerTopEscape` (LIFO Escape stack + Tab focus trap + opener focus restore)
- `ErrorBoundary`
- `Badge` (`neutral`, `dark`, `gold`, `good`, `warn`, `danger`, `on-dark`)
- `Toast` (`neutral`, `good`, `danger`, optional `onClose`)
- `Avatar` (36 enamel-stamp avatars across 3 themes + 8 seat colors)
- `MoneyLabel` (`amount`, `currency`, `tone`: `default` | `plus` | `minus`)

## 4. 2D Canvas VFX Core (`tabletop-ui/vfx2d`)

- `createEmptyVfx2DState`, `createSpawnBurst`, `renderVfx2DFrame`, `buildJaggedBolt`, `drawStar`, `CONFETTI_COLORS`, `MAX_PARTICLES`, plus typed geometry/particle interfaces (`Vfx2DState`, `Vfx2DSpawnContext`, etc.).

## 5. Linter (`tabletop-ui-lint`)

Run `npx tabletop-ui-lint src` in any game repo (optionally passing `--ignore <dir>`) to enforce token usage and block raw colors or off-scale font sizes.

## 6. Antigravity Agent Plugin

Instead of copying rules manually, reference the bundled plugin from your repo's `.agents/plugins.json`:

```json
{
  "entries": [
    { "path": "web/node_modules/tabletop-ui/agent-plugins" }
  ]
}
```
