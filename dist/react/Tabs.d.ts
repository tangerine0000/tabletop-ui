import { type ButtonHTMLAttributes, type HTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
export declare function useRovingTabs<T extends string>(keys: readonly T[], activeKey: T, onChange: (key: T) => void): {
    onKeyDown: (e: KeyboardEvent<HTMLElement>) => void;
};
export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
    size?: "md" | "sm";
    children: ReactNode;
}
export declare function Tabs({ size, className, children, ...rest }: TabsProps): import("react").JSX.Element;
export interface TabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    selected?: boolean;
    children: ReactNode;
}
export declare function Tab({ selected, className, type, children, ...rest }: TabProps): import("react").JSX.Element;
//# sourceMappingURL=Tabs.d.ts.map