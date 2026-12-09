import { jsx as _jsx } from "react/jsx-runtime";
export function Badge({ variant = "neutral", className = "", children, ...rest }) {
    const classes = ["ui-badge", `ui-badge--${variant}`, className].filter(Boolean).join(" ");
    return (_jsx("span", { className: classes, ...rest, children: children }));
}
//# sourceMappingURL=Badge.js.map