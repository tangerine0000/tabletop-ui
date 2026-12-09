import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function Field({ label, htmlFor, rightSlot, className = "", children }) {
    return (_jsxs("div", { className: `ui-field ${className}`.trim(), children: [_jsxs("div", { className: "ui-field-label", children: [_jsx("label", { htmlFor: htmlFor, children: label }), rightSlot] }), children] }));
}
export function TextInput({ inputSize = "md", className = "", ...rest }) {
    const classes = ["ui-input", inputSize === "sm" ? "ui-sm" : "", className]
        .filter(Boolean)
        .join(" ");
    return _jsx("input", { className: classes, ...rest });
}
export function Select({ inputSize = "md", className = "", children, ...rest }) {
    const classes = ["ui-input", inputSize === "sm" ? "ui-sm" : "", className]
        .filter(Boolean)
        .join(" ");
    return (_jsx("select", { className: classes, ...rest, children: children }));
}
//# sourceMappingURL=Field.js.map