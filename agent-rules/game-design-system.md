# AI Agent Rules: `tabletop-ui` Design System

Copy this file into `.agents/rules/game-design-system.md` (or `.claude/rules/`) in every new game repository.

## Mandatory Rules
1. **Always use `tabletop-ui` CSS & components** — import `tokens.css`, `fonts.css`, `motion.css`, `ui.css` at the app root.
2. **Never hardcode raw colors** (`#hex`, `rgb()`, `hsl()`) in game CSS/TSX. Always use CSS variables from `tokens.css` (e.g. `var(--table)`, `var(--paper)`, `var(--son)`, `var(--ochre)`).
3. **Never hardcode font sizes** — always use `--fs-xs` through `--fs-5xl` (or relative `em`).
4. **Use `tabletop-ui/react` primitives** (`Button`, `Card`, `Sheet`, `Modal`, `Chip`, `Tabs`, `Switch`, `Field`, `Badge`, `Toast`, `Avatar`, `MoneyLabel`) instead of building custom buttons, modals, or cards from scratch.
5. **Vietnamese typography** — keep `Be Vietnam Pro` for UI, `Phudu` for large display titles, and `Saigon Digits` (`.num`) for numbers.
6. **Run `npx tabletop-ui-lint src` before finishing** any UI task.
