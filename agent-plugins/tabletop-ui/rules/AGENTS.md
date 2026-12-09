# `tabletop-ui` Design System Rules

This repository consumes `tabletop-ui` as its shared UI, typography, theme, audio, and 2D Canvas VFX design system.

## Non-Negotiable Rules
1. **CSS Load Order:** Import `tabletop-ui/tokens.css`, `tabletop-ui/fonts.css`, `tabletop-ui/motion.css`, and `tabletop-ui/ui.css` (plus an optional `tabletop-ui/themes/<id>.css`) at the app root **before** game-specific stylesheets.
2. **Tokens Over Raw Values:** Never hardcode raw colors (`#hex`, `rgb()`, `hsl()`) or off-scale `font-size` values in UI CSS or TSX. Use tokens from `tokens.css` (e.g., `var(--table)`, `var(--paper)`, `var(--son)`, `var(--ochre)`, `var(--fs-2xs)`–`var(--fs-5xl)`), or `color-mix(in srgb, var(--token) <pct>%, transparent)`.
3. **2D Cards & Sheets:** All property, asset, and action cards/sheets must remain strictly 2D (no 3D CSS perspective tilt) with clear primary vs. secondary visual hierarchy.
4. **Vietnamese Typography:** Preserve `Be Vietnam Pro` for UI/display (`--f-ui`, `--f-display`, `--f-title`), `Phudu` only for opt-in `.font-title-poster` headers, and `Saigon Digits` (`.num` / `MoneyLabel`) for tabular figures. Verify Vietnamese diacritics render cleanly.
5. **Reuse Shared Primitives:** Prefer `tabletop-ui/react` (`Button`, `IconButton`, `Chip`, `Tabs`, `useRovingTabs`, `Switch`, `Field`, `TextInput`, `Select`, `Card`, `Sheet`, `Modal`, `DialogShell`, `ErrorBoundary`, `Badge`, `Toast`, `Avatar`, `MoneyLabel`), `tabletop-ui/assets`, `tabletop-ui/audio`, and `tabletop-ui/vfx2d` over hand-rolled duplicates.
6. **Verify Before Finishing UI Work:** Run `npx tabletop-ui-lint src` (or the project's `lint:ds` script).
