import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  paper?: boolean;
  children: ReactNode;
}

export function Card({ paper = false, className = "", children, ...rest }: CardProps) {
  const classes = ["ui-card", paper ? "ui-card--paper" : "", className].filter(Boolean).join(" ");
  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}

export interface SheetProps extends HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg";
  label?: string;
  children: ReactNode;
}

export function Sheet({ size = "sm", label, className = "", children, ...rest }: SheetProps) {
  const classes = [
    "ui-sheet",
    size === "md" ? "ui-sheet--md" : "",
    size === "lg" ? "ui-sheet--lg" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      role={label ? "dialog" : undefined}
      aria-label={label}
      {...rest}
    >
      {children}
    </div>
  );
}

export interface SheetHeadProps extends HTMLAttributes<HTMLDivElement> {
  tone?: "primary" | "light" | "dark";
  headColor?: string;
  children: ReactNode;
}

export function SheetHead({
  tone = "primary",
  headColor,
  className = "",
  style,
  children,
  ...rest
}: SheetHeadProps) {
  const classes = [
    "ui-sheet-head",
    tone === "light" ? "ui-sheet-head--light" : "",
    tone === "dark" ? "ui-sheet-head--dark" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const mergedStyle = headColor
    ? ({ ...style, "--head": headColor } as CSSProperties)
    : style;

  return (
    <div className={classes} style={mergedStyle} {...rest}>
      {children}
    </div>
  );
}

export interface SheetBodyProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function SheetBody({ className = "", children, ...rest }: SheetBodyProps) {
  return (
    <div className={`ui-sheet-body ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}
