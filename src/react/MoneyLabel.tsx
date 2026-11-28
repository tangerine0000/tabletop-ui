import type { HTMLAttributes } from "react";

export interface MoneyLabelProps extends HTMLAttributes<HTMLSpanElement> {
  amount: number;
  currency?: string;
  tone?: "default" | "plus" | "minus";
  locale?: string;
}

export function MoneyLabel({
  amount,
  currency = "đ",
  tone = "default",
  locale = "vi-VN",
  className = "",
  ...rest
}: MoneyLabelProps) {
  const formatted = Math.abs(amount).toLocaleString(locale);
  const sign = tone === "plus" ? "+" : tone === "minus" ? "−" : amount < 0 ? "−" : "";
  const classes = [
    "ui-money",
    tone === "plus" ? "ui-money--plus" : "",
    tone === "minus" ? "ui-money--minus" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes} {...rest}>
      {sign}
      {formatted}
      {currency}
    </span>
  );
}
