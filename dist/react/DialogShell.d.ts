import { type ReactNode } from "react";
type CloseHandler = () => void;
export declare function pushEscapeHandler(handler: CloseHandler): () => void;
export declare function triggerTopEscape(ev?: KeyboardEvent): boolean;
export interface DialogShellProps {
    open: boolean;
    onClose?: () => void;
    closeOnBackdrop?: boolean;
    closeOnEscape?: boolean;
    autoEscape?: boolean;
    labelledBy?: string;
    ariaLabel?: string;
    backdropClassName?: string;
    sheetClassName?: string;
    role?: "dialog" | "alertdialog";
    children: ReactNode;
}
export declare function DialogShell({ open, onClose, closeOnBackdrop, closeOnEscape, autoEscape, labelledBy, ariaLabel, backdropClassName, sheetClassName, role, children, }: DialogShellProps): import("react").JSX.Element | null;
export {};
//# sourceMappingURL=DialogShell.d.ts.map