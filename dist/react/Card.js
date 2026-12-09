import { jsx as _jsx } from "react/jsx-runtime";
export function Card({ paper = false, className = "", children, ...rest }) {
    const classes = ["ui-card", paper ? "ui-card--paper" : "", className].filter(Boolean).join(" ");
    return (_jsx("div", { className: classes, ...rest, children: children }));
}
export function Sheet({ size = "sm", label, className = "", children, ...rest }) {
    const classes = [
        "ui-sheet",
        size === "md" ? "ui-sheet--md" : "",
        size === "lg" ? "ui-sheet--lg" : "",
        className,
    ]
        .filter(Boolean)
        .join(" ");
    return (_jsx("div", { className: classes, role: label ? "dialog" : undefined, "aria-label": label, ...rest, children: children }));
}
export function SheetHead({ tone = "primary", headColor, className = "", style, children, ...rest }) {
    const classes = [
        "ui-sheet-head",
        tone === "light" ? "ui-sheet-head--light" : "",
        tone === "dark" ? "ui-sheet-head--dark" : "",
        className,
    ]
        .filter(Boolean)
        .join(" ");
    const mergedStyle = headColor
        ? { ...style, "--head": headColor }
        : style;
    return (_jsx("div", { className: classes, style: mergedStyle, ...rest, children: children }));
}
export function SheetBody({ className = "", children, ...rest }) {
    return (_jsx("div", { className: `ui-sheet-body ${className}`.trim(), ...rest, children: children }));
}
//# sourceMappingURL=Card.js.map