# tabletop-ui

Hệ thống Design System, UI Kit & 2D Canvas VFX dùng chung cho toàn bộ các tựa game web, trích xuất từ **`monopoly-mayhem`**.

## Bao gồm những gì?
- **Design Tokens** (`tokens/base.tokens.json` + `tokens/themes/*.tokens.json`): màu sắc, typography, layout/z-index, spacing, radius, shadows, bevels, motion.
- **3 Theme Presets** đổi nóng qua `setTheme(...)`:
  - `saigon` (mặc định — Saigon Retro *Gạch Bông & Bảng Hiệu*)
  - `midnight-arcade` (bàn xanh đêm + đỏ san hô + vàng hổ phách)
  - `jade-imperial` (sơn mài đỏ đô + ngọc bích + vàng cổ)
- **Self-hosted Fonts** (`fonts/`): `Be Vietnam Pro` (tiếng Việt chuẩn), `Phudu` (opt-in `.font-title-poster`), `Saigon Digits` (số tabular).
- **React UI Kit** (`tabletop-ui/react`): `Button`, `IconButton`, `Chip`, `Tabs`, `Tab`, `useRovingTabs`, `Switch`, `Field`, `TextInput`, `Select`, `Card`, `Sheet`, `SheetHead`, `SheetBody`, `Modal`, `DialogShell`, `pushEscapeHandler`, `triggerTopEscape`, `ErrorBoundary`, `Badge`, `Toast`, `Avatar`, `MoneyLabel`.
- **36 SVG Avatars & 29 UI Icons** (`tabletop-ui/assets`): 3 bộ avatar (Phương tiện, Động vật, Đặc sản Sài Gòn — 12 mẫu/bộ) + 8 màu ghế người chơi.
- **WebAudio SFX Kit** (`tabletop-ui/audio`): hiệu ứng âm thanh tổng hợp không cần file mp3.
- **2D Canvas VFX Core** (`tabletop-ui/vfx2d`): particle engine, shockwaves, lightning bolts, quadratic energy beams, light pillars.
- **Design System Linter** (`tabletop-ui-lint`): CLI kiểm tra màu raw, font-size ngoài scale, inline style (`--ignore` + inline disable).
- **Antigravity Agent Plugin** (`agent-plugins/tabletop-ui/`): nạp tự động qua `.agents/plugins.json`, không cần copy-paste thủ công.

## Cài đặt vào dự án game mới

```bash
npm install github:tangerine0000/tabletop-ui#v0.1.1
```

> Lưu ý cho npm 12+: thêm `allow-git=root` vào file `.npmrc` của dự án consumer để cho phép cài đặt dependency từ GitHub.

## Sử dụng nhanh

```tsx
import "tabletop-ui/tokens.css";
import "tabletop-ui/fonts.css";
import "tabletop-ui/motion.css";
import "tabletop-ui/ui.css";
import "tabletop-ui/themes/midnight-arcade.css";

import { setTheme } from "tabletop-ui";
import { Button, Card, Avatar, DialogShell } from "tabletop-ui/react";
import { playSound } from "tabletop-ui/audio";
import { createEmptyVfx2DState, renderVfx2DFrame } from "tabletop-ui/vfx2d";
```

## Scripts trong repo này
- `npm run dev` — Mở trang Showcase/Gallery xem trực quan toàn bộ token, component, avatar, icon, âm thanh
- `npm run build` — Build tokens, SVG assets, thư viện TypeScript (`dist/`) và Showcase (`dist-showcase/`)
- `npm run typecheck` — Kiểm tra TypeScript
- `npm run lint:ds` — Chạy design-system linter trên `showcase/`
