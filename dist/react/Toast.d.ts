import type { ReactNode } from "react";
export type ToastVariant = "neutral" | "good" | "danger";
export interface ToastProps {
    variant?: ToastVariant;
    onClose?: () => void;
    closeLabel?: string;
    className?: string;
    children: ReactNode;
}
export declare function Toast({ variant, onClose, closeLabel, className, children, }: ToastProps): import("react").JSX.Element;
//# sourceMappingURL=Toast.d.ts.map