import type { ButtonHTMLAttributes, ReactNode } from "react";
export type ButtonVariant = "primary" | "danger" | "gold" | "ghost" | "quiet" | "link";
export type ButtonSize = "md" | "sm";
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    wide?: boolean;
    loading?: boolean;
    action?: string;
    children: ReactNode;
}
export declare function Button({ variant, size, wide, loading, disabled, action, className, type, children, ...rest }: ButtonProps): import("react").JSX.Element;
export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    label: string;
    tone?: "on-light" | "on-color";
    children: ReactNode;
}
export declare function IconButton({ label, tone, className, type, children, ...rest }: IconButtonProps): import("react").JSX.Element;
//# sourceMappingURL=Button.d.ts.map