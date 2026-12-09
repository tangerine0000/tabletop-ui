import { jsx as _jsx } from "react/jsx-runtime";
import { DialogShell } from "./DialogShell";
export function Modal({ open, onClose, label, className = "", role = "dialog", closeOnBackdrop = true, closeOnEscape = true, children, }) {
    return (_jsx(DialogShell, { open: open, onClose: onClose, ariaLabel: label, role: role, closeOnBackdrop: closeOnBackdrop, closeOnEscape: closeOnEscape, autoEscape: true, backdropClassName: `ui-backdrop ${className}`.trim(), sheetClassName: "ui-modal", children: children }));
}
//# sourceMappingURL=Modal.js.map