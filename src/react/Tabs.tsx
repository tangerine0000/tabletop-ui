import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";

export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  size?: "md" | "sm";
  children: ReactNode;
}

export function Tabs({ size = "md", className = "", children, ...rest }: TabsProps) {
  const classes = ["ui-tabs", size === "sm" ? "ui-sm" : "", className].filter(Boolean).join(" ");
  return (
    <div role="tablist" className={classes} {...rest}>
      {children}
    </div>
  );
}

export interface TabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  children: ReactNode;
}

export function Tab({
  selected = false,
  className = "",
  type = "button",
  children,
  ...rest
}: TabProps) {
  const classes = ["ui-tab", className].filter(Boolean).join(" ");
  return (
    <button type={type} role="tab" aria-selected={selected} className={classes} {...rest}>
      {children}
    </button>
  );
}
