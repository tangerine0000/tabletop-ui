import type { ReactNode } from "react";
import { DialogShell } from "./DialogShell";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  label: string;
  className?: string;
  role?: "dialog" | "alertdialog";
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  children: ReactNode;
}

export function Modal({
  open,
  onClose,
  label,
  className = "",
  role = "dialog",
  closeOnBackdrop = true,
  closeOnEscape = true,
  children,
}: ModalProps) {
  return (
    <DialogShell
      open={open}
      onClose={onClose}
      ariaLabel={label}
      role={role}
      closeOnBackdrop={closeOnBackdrop}
      closeOnEscape={closeOnEscape}
      autoEscape
      backdropClassName={`ui-backdrop ${className}`.trim()}
      sheetClassName="ui-modal"
    >
      {children}
    </DialogShell>
  );
}
