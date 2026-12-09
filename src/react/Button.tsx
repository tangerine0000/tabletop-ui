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

export function Button({
  variant = "primary",
  size = "md",
  wide = false,
  loading = false,
  disabled = false,
  action,
  className = "",
  type = "button",
  children,
  ...rest
}: ButtonProps) {
  const classes = [
    "ui-btn",
    `ui-btn--${variant}`,
    size === "sm" ? "ui-sm" : "",
    wide ? "ui-btn--wide" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      className={classes}
      data-action={action}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      {...rest}
    >
      {children}
    </button>
  );
}

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  tone?: "on-light" | "on-color";
  children: ReactNode;
}

export function IconButton({
  label,
  tone = "on-light",
  className = "",
  type = "button",
  children,
  ...rest
}: IconButtonProps) {
  const classes = ["ui-icon-btn", `ui-icon-btn--${tone}`, className].filter(Boolean).join(" ");
  return (
    <button type={type} className={classes} aria-label={label} {...rest}>
      {children}
    </button>
  );
}
