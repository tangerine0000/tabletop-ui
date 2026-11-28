# tabletop-ui

Hệ thống Design System & UI Kit dùng chung cho toàn bộ các tựa game web, trích xuất từ **Cờ Tỷ Phú Sài Gòn (`monopoly-mayhem`)**.

## Bao gồm những gì?
- **Design Tokens** (`tokens/base.tokens.json` + `tokens/themes/*.tokens.json`): màu sắc, typography, spacing, radius, shadows, bevels.
- **3 Theme Presets** đổi nóng qua `setTheme(...)`:
  - `saigon` (mặc định — Saigon Retro *Gạch Bông & Bảng Hiệu*)
  - `midnight-arcade` (bàn xanh đêm + đỏ san hô + vàng hổ phách)
  - `jade-imperial` (sơn mài đỏ đô + ngọc bích + vàng cổ)
- **Self-hosted Fonts** (`fonts/`): `Be Vietnam Pro` (hiển thị tiếng Việt chuẩn), `Phudu` (tiêu đề lớn), `Saigon Digits` (số tabular).
- **React UI Kit** (`tabletop-ui/react`): `Button`, `IconButton`, `Chip`, `Tabs`, `Switch`, `Field`, `TextInput`, `Select`, `Card`, `Sheet`, `Modal`, `Badge`, `Toast`, `Avatar`, `MoneyLabel`.
- **20 SVG Avatars & 29 UI Icons** (`tabletop-ui/assets`): 3 bộ avatar (Phương tiện, Động vật, Đặc sản Sài Gòn) + 8 màu ghế người chơi.
- **WebAudio SFX Kit** (`tabletop-ui/audio`): hiệu ứng âm thanh tổng hợp không cần file mp3.
- **Design System Linter** (`tabletop-ui-lint`): CLI kiểm tra tự động màu raw, font-size ngoài scale, inline style.
- **AI Agent Rules** (`agent-rules/game-design-system.md`): file rule để AI code game mới luôn tuân thủ đúng chuẩn.

## Cài đặt vào dự án game mới

```bash
npm install git+https://github.com/tangerine0000/tabletop-ui.git
```

## Sử dụng nhanh

```tsx
import "tabletop-ui/tokens.css";
import "tabletop-ui/fonts.css";
import "tabletop-ui/motion.css";
import "tabletop-ui/ui.css";
import "tabletop-ui/themes/midnight-arcade.css";

import { setTheme } from "tabletop-ui";
import { Button, Card, Avatar } from "tabletop-ui/react";
import { playSound } from "tabletop-ui/audio";
```

## Scripts trong repo này
- `npm run dev` — Mở trang Showcase/Gallery xem trực quan toàn bộ token, component, avatar, icon, âm thanh
- `npm run build` — Build tokens, SVG assets, thư viện TypeScript (`dist/`) và Showcase (`dist-showcase/`)
- `npm run typecheck` — Kiểm tra TypeScript
- `npm run lint:ds` — Chạy design-system linter trên `showcase/`
