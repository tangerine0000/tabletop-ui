import type { HTMLAttributes } from "react";
export interface MoneyLabelProps extends HTMLAttributes<HTMLSpanElement> {
    amount: number;
    currency?: string;
    tone?: "default" | "plus" | "minus";
    locale?: string;
}
export declare function MoneyLabel({ amount, currency, tone, locale, className, ...rest }: MoneyLabelProps): import("react").JSX.Element;
//# sourceMappingURL=MoneyLabel.d.ts.map