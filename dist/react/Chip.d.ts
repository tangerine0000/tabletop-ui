import type { ButtonHTMLAttributes, ReactNode } from "react";
export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    selected?: boolean;
    size?: "md" | "sm";
    wide?: boolean;
    children: ReactNode;
}
export declare function Chip({ selected, size, wide, className, type, children, ...rest }: ChipProps): import("react").JSX.Element;
//# sourceMappingURL=Chip.d.ts.map