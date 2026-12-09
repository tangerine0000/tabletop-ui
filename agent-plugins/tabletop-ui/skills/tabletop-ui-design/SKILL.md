---
name: tabletop-ui-design
description: Build, theme, or audit game UI screens, components, and 2D Canvas VFX using the tabletop-ui design system and tabletop-ui-lint.
---

# `tabletop-ui` Design System Workflow

Use this workflow whenever building new game UI, choosing themes/tokens, or resolving `tabletop-ui-lint` issues:

1. **Bootstrap Entrypoint Order:**
   Import stylesheets before game styles:
   ```ts
   import "tabletop-ui/tokens.css";
   import "tabletop-ui/fonts.css";
   import "tabletop-ui/motion.css";
   import "tabletop-ui/ui.css";
   // Optional theme preset:
   import "tabletop-ui/themes/midnight-arcade.css";
   ```
   Call `setTheme("midnight-arcade")` from `"tabletop-ui"` if switching away from `"saigon"`.

2. **Choose Primitives & Assets First:**
   - Modals/dialogs: use `Modal` or `DialogShell` (with `pushEscapeHandler` / `triggerTopEscape`) from `"tabletop-ui/react"`.
   - Tabs: combine `Tabs`/`Tab` with `useRovingTabs` for arrow-key accessibility.
   - Forms/actions: `Button` (`primary` | `danger` | `gold` | `ghost` | `quiet` | `link`, `loading` prop), `IconButton`, `Chip`, `Switch`, `Field`, `TextInput`, `Select`.
   - Avatars/icons/money/audio: `Avatar`, `MoneyLabel`, `AVATARS`/`ICONS` from `"tabletop-ui/assets"`, `createSoundEngine` from `"tabletop-ui/audio"`.
   - Canvas 2D VFX: import `createEmptyVfx2DState`, `createSpawnBurst`, `renderVfx2DFrame`, `buildJaggedBolt`, `drawStar` from `"tabletop-ui/vfx2d"`.

3. **Keep Tokens Clean:**
   - Replace hardcoded colors with `var(--...)` or `color-mix(in srgb, var(--token) 30%, transparent)`.
   - Game-specific colors (like card decks or board tiles) belong in your game's local `tokens.css` (which `tabletop-ui-lint` allows automatically).
   - Canvas/WebGL files that draw dynamic runtime palettes should be excluded via `--ignore` in your `lint:ds` script.

4. **Verify Before Finishing:**
   Run the consumer's `lint:ds` script (or `npx tabletop-ui-lint src`) and confirm exit code `0`, then verify desktop & mobile layouts with zero 404 font requests.
