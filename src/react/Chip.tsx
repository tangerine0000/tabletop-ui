import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  size?: "md" | "sm";
  wide?: boolean;
  children: ReactNode;
}

export function Chip({
  selected = false,
  size = "md",
  wide = false,
  className = "",
  type = "button",
  children,
  ...rest
}: ChipProps) {
  const classes = [
    "ui-chip",
    size === "sm" ? "ui-sm" : "",
    wide ? "ui-chip--wide" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} aria-pressed={selected} {...rest}>
      {children}
    </button>
  );
}
