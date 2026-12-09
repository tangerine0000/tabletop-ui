import type { ReactNode } from "react";
export interface ModalProps {
    open: boolean;
    onClose: () => void;
    label: string;
    className?: string;
    role?: "dialog" | "alertdialog";
    closeOnBackdrop?: boolean;
    closeOnEscape?: boolean;
    children: ReactNode;
}
export declare function Modal({ open, onClose, label, className, role, closeOnBackdrop, closeOnEscape, children, }: ModalProps): import("react").JSX.Element;
//# sourceMappingURL=Modal.d.ts.map