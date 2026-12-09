import { jsx as _jsx } from "react/jsx-runtime";
export function Chip({ selected = false, size = "md", wide = false, className = "", type = "button", children, ...rest }) {
    const classes = [
        "ui-chip",
        size === "sm" ? "ui-sm" : "",
        wide ? "ui-chip--wide" : "",
        className,
    ]
        .filter(Boolean)
        .join(" ");
    return (_jsx("button", { type: type, className: classes, "aria-pressed": selected, ...rest, children: children }));
}
//# sourceMappingURL=Chip.js.map