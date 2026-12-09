import { THEMES, THEME_IDS } from "./tokens.generated";
const DEFAULT_THEME = "saigon";
export function setTheme(theme, root) {
    const target = root ?? (typeof document !== "undefined" ? document.documentElement : null);
    if (!target)
        return;
    target.setAttribute("data-theme", theme);
}
export function getTheme(root) {
    const target = root ?? (typeof document !== "undefined" ? document.documentElement : null);
    const current = target?.getAttribute("data-theme");
    if (current && THEME_IDS.includes(current)) {
        return current;
    }
    return DEFAULT_THEME;
}
export function listThemes() {
    return THEME_IDS.map((id) => THEMES[id]);
}
//# sourceMappingURL=theme.js.map