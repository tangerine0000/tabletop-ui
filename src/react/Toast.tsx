import type { ReactNode } from "react";
import { ICON_CLOSE } from "../assets/icons";

export type ToastVariant = "neutral" | "good" | "danger";

export interface ToastProps {
  variant?: ToastVariant;
  onClose?: () => void;
  closeLabel?: string;
  className?: string;
  children: ReactNode;
}

export function Toast({
  variant = "neutral",
  onClose,
  closeLabel = "Close",
  className = "",
  children,
}: ToastProps) {
  const classes = ["ui-toast", `ui-toast--${variant}`, className].filter(Boolean).join(" ");
  return (
    <div
      className={classes}
      role={variant === "danger" ? "alert" : "status"}
    >
      <span className="ui-toast-text">{children}</span>
      {onClose ? (
        <button
          type="button"
          className="ui-toast-close"
          aria-label={closeLabel}
          onClick={onClose}
          dangerouslySetInnerHTML={{ __html: ICON_CLOSE }}
        />
      ) : null}
    </div>
  );
}
