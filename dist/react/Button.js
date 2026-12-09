import { jsx as _jsx } from "react/jsx-runtime";
export function Button({ variant = "primary", size = "md", wide = false, loading = false, disabled = false, action, className = "", type = "button", children, ...rest }) {
    const classes = [
        "ui-btn",
        `ui-btn--${variant}`,
        size === "sm" ? "ui-sm" : "",
        wide ? "ui-btn--wide" : "",
        className,
    ]
        .filter(Boolean)
        .join(" ");
    return (_jsx("button", { type: type, className: classes, "data-action": action, "aria-busy": loading || undefined, disabled: disabled || loading, ...rest, children: children }));
}
export function IconButton({ label, tone = "on-light", className = "", type = "button", children, ...rest }) {
    const classes = ["ui-icon-btn", `ui-icon-btn--${tone}`, className].filter(Boolean).join(" ");
    return (_jsx("button", { type: type, className: classes, "aria-label": label, ...rest, children: children }));
}
//# sourceMappingURL=Button.js.map