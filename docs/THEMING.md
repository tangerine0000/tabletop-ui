# Creating & Switching Theme Presets

`tabletop-ui` separates **structural tokens** (`tokens/base.tokens.json`: typography, spacing, radii, shadows, motion) from **color & pattern tokens** (`tokens/themes/<id>.tokens.json`).

## Built-in Presets
1. `saigon` (default) — Saigon Retro ("Gạch Bông & Bảng Hiệu")
2. `midnight-arcade` — Deep navy arcade table with coral-red & electric amber
3. `jade-imperial` — Imperial burgundy lacquer with jade-emerald & antique gold

## Switching Themes at Runtime

```ts
import { setTheme } from "tabletop-ui";
import "tabletop-ui/themes/midnight-arcade.css";

setTheme("midnight-arcade"); // sets data-theme="midnight-arcade" on <html>
```

## Adding a New Preset
1. Copy `tokens/themes/saigon.tokens.json` to `tokens/themes/<your-theme>.tokens.json`.
2. Update `id`, `name`, `description`, `colors`, and `effects` (`--table-pattern` SVG).
3. Run `npm run build:tokens` to regenerate `styles/tokens.css`, `styles/themes/<your-theme>.css`, and `src/tokens.generated.ts`.
