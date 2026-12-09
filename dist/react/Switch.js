import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from "react";
export function Switch({ checked, onChange, label, hint, disabled = false, className = "", }) {
    const id = useId();
    return (_jsxs("div", { className: `ui-switch-row ${className}`.trim(), children: [_jsxs("label", { htmlFor: id, children: [_jsx("span", { children: label }), hint ? _jsx("small", { children: hint }) : null] }), _jsx("button", { id: id, type: "button", role: "switch", "aria-checked": checked, disabled: disabled, className: "ui-switch", onClick: () => onChange(!checked) })] }));
}
//# sourceMappingURL=Switch.js.map