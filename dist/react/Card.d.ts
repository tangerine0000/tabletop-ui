import type { HTMLAttributes, ReactNode } from "react";
export interface CardProps extends HTMLAttributes<HTMLDivElement> {
    paper?: boolean;
    children: ReactNode;
}
export declare function Card({ paper, className, children, ...rest }: CardProps): import("react").JSX.Element;
export interface SheetProps extends HTMLAttributes<HTMLDivElement> {
    size?: "sm" | "md" | "lg";
    label?: string;
    children: ReactNode;
}
export declare function Sheet({ size, label, className, children, ...rest }: SheetProps): import("react").JSX.Element;
export interface SheetHeadProps extends HTMLAttributes<HTMLDivElement> {
    tone?: "primary" | "light" | "dark";
    headColor?: string;
    children: ReactNode;
}
export declare function SheetHead({ tone, headColor, className, style, children, ...rest }: SheetHeadProps): import("react").JSX.Element;
export interface SheetBodyProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
}
export declare function SheetBody({ className, children, ...rest }: SheetBodyProps): import("react").JSX.Element;
//# sourceMappingURL=Card.d.ts.map