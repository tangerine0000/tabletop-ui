import { THEMES, THEME_IDS, type ThemeId, type ThemeMeta } from "./tokens.generated";

const DEFAULT_THEME: ThemeId = "saigon";

export function setTheme(theme: ThemeId, root?: HTMLElement | null): void {
  const target = root ?? (typeof document !== "undefined" ? document.documentElement : null);
  if (!target) return;
  target.setAttribute("data-theme", theme);
}

export function getTheme(root?: HTMLElement | null): ThemeId {
  const target = root ?? (typeof document !== "undefined" ? document.documentElement : null);
  const current = target?.getAttribute("data-theme") as ThemeId | null;
  if (current && THEME_IDS.includes(current)) {
    return current;
  }
  return DEFAULT_THEME;
}

export function listThemes(): ThemeMeta[] {
  return THEME_IDS.map((id) => THEMES[id]);
}
