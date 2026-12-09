export type ThemeId = "jade-imperial" | "midnight-arcade" | "saigon";
export interface ThemeMeta {
    id: ThemeId;
    name: string;
    description: string;
    colors: Record<string, string>;
    effects: Record<string, string>;
}
export declare const PLAYER_COLORS: readonly ["#d6453b", "#2f7fd0", "#2f9b62", "#8a55c9", "#d97706", "#0d9488", "#db2777", "#8b5e34"];
export declare const BASE_TOKENS: {
    readonly typography: {
        readonly "--f-ui": "'Be Vietnam Pro', system-ui, -apple-system, 'Segoe UI', sans-serif";
        readonly "--f-display": "'Be Vietnam Pro Display', 'Be Vietnam Pro', system-ui, -apple-system, 'Segoe UI', sans-serif";
        readonly "--f-title": "'Be Vietnam Pro Display', 'Be Vietnam Pro', system-ui, sans-serif";
        readonly "--f-ui-num": "'Saigon Digits', var(--f-ui)";
        readonly "--f-display-num": "'Saigon Digits', var(--f-display)";
    };
    readonly fontSize: {
        readonly "--fs-2xs": "10px";
        readonly "--fs-xs": "11px";
        readonly "--fs-sm": "12px";
        readonly "--fs-md": "14px";
        readonly "--fs-lg": "16px";
        readonly "--fs-xl": "18px";
        readonly "--fs-2xl": "22px";
        readonly "--fs-3xl": "26px";
        readonly "--fs-4xl": "34px";
        readonly "--fs-5xl": "40px";
        readonly "--fs-board-xs": "1.2cqw";
        readonly "--fs-board-sm": "1.28cqw";
        readonly "--fs-board-md": "1.38cqw";
        readonly "--fs-board-lg": "1.6cqw";
        readonly "--fs-board-xl": "2.6cqw";
        readonly "--fs-stage-xs": "clamp(9px, 2.8cqw, 11px)";
        readonly "--fs-stage-sm": "clamp(10px, 3.4cqw, 14px)";
        readonly "--fs-stage-md": "clamp(10px, 3.6cqw, 15px)";
        readonly "--fs-stage-lg": "clamp(10px, 4cqw, 18px)";
        readonly "--fs-stage-title": "clamp(13px, 5cqw, 24px)";
    };
    readonly fontWeight: {
        readonly "--fw-regular": "400";
        readonly "--fw-semibold": "600";
        readonly "--fw-bold": "700";
        readonly "--fw-heavy": "700";
    };
    readonly layout: {
        readonly "--topbar-h": "60px";
        readonly "--z-base": "0";
        readonly "--z-hud": "15";
        readonly "--z-floating": "24";
        readonly "--z-stage": "25";
        readonly "--z-inspect": "26";
        readonly "--z-banner": "28";
        readonly "--z-topbar": "30";
        readonly "--z-mobile-icons": "32";
        readonly "--z-drawer": "38";
        readonly "--z-modal": "40";
        readonly "--z-menu": "45";
        readonly "--z-guard": "48";
        readonly "--z-notify": "50";
        readonly "--z-toast": "60";
    };
    readonly radius: {
        readonly "--r-xs": "4px";
        readonly "--r-sm": "10px";
        readonly "--r-md": "14px";
        readonly "--r-lg": "20px";
        readonly "--r-pill": "999px";
        readonly "--r-round": "999px";
    };
    readonly spacing: {
        readonly "--sp-1": "2px";
        readonly "--sp-2": "4px";
        readonly "--sp-3": "6px";
        readonly "--sp-4": "8px";
        readonly "--sp-5": "10px";
        readonly "--sp-6": "12px";
        readonly "--sp-8": "16px";
        readonly "--sp-10": "20px";
        readonly "--sp-12": "24px";
    };
    readonly shadow: {
        readonly "--shadow-sm": "0 2px 6px rgba(0, 0, 0, .16)";
        readonly "--shadow-card": "0 1px 0 rgba(255, 255, 255, .6) inset, 0 10px 24px -10px rgba(0, 0, 0, .45), 0 2px 4px rgba(0, 0, 0, .18)";
        readonly "--shadow-pop": "0 30px 60px -20px rgba(0, 0, 0, .6), 0 8px 16px rgba(0, 0, 0, .25)";
        readonly "--shadow-well": "inset 0 2px 12px rgba(0, 0, 0, .3)";
        readonly "--shadow-panel": "0 8px 24px rgba(11, 36, 33, .34)";
        readonly "--shadow-btn": "0 2px 0 rgba(31, 26, 21, .25)";
    };
    readonly motion: {
        readonly "--ease-out": "cubic-bezier(0.23, 1, 0.32, 1)";
        readonly "--ease-in-out": "cubic-bezier(0.77, 0, 0.175, 1)";
        readonly "--ease-drawer": "cubic-bezier(0.32, 0.72, 0, 1)";
    };
    readonly tiers: {
        readonly "--tier-silver": "#64748b";
        readonly "--tier-silver-border": "#94a3b8";
        readonly "--tier-silver-bg": "#f1f5f9";
        readonly "--tier-silver-bg-end": "#cbd5e1";
        readonly "--tier-silver-ink": "#1e293b";
        readonly "--tier-gold": "#d97706";
        readonly "--tier-gold-border": "#f59e0b";
        readonly "--tier-gold-bg": "#fffbeb";
        readonly "--tier-gold-bg-end": "#fde68a";
        readonly "--tier-gold-ink": "#78350f";
        readonly "--tier-prismatic": "#7c3aed";
        readonly "--tier-prismatic-border": "#8b5cf6";
        readonly "--tier-prismatic-bg": "#f5f3ff";
        readonly "--tier-prismatic-bg-mid": "#ede9fe";
        readonly "--tier-prismatic-bg-end": "#e0f2fe";
        readonly "--tier-prismatic-ink": "#4c1d95";
    };
};
export declare const THEMES: Record<ThemeId, ThemeMeta>;
export declare const THEME_IDS: readonly ThemeId[];
//# sourceMappingURL=tokens.generated.d.ts.map