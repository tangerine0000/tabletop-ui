import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ICON_CLOSE } from "../assets/icons";
export function Toast({ variant = "neutral", onClose, closeLabel = "Close", className = "", children, }) {
    const classes = ["ui-toast", `ui-toast--${variant}`, className].filter(Boolean).join(" ");
    return (_jsxs("div", { className: classes, role: variant === "danger" ? "alert" : "status", children: [_jsx("span", { className: "ui-toast-text", children: children }), onClose ? (_jsx("button", { type: "button", className: "ui-toast-close", "aria-label": closeLabel, onClick: onClose, dangerouslySetInnerHTML: { __html: ICON_CLOSE } })) : null] }));
}
//# sourceMappingURL=Toast.js.map