import { useEffect, useRef, type ReactNode } from "react";

type CloseHandler = () => void;

// Module-level LIFO stack so Escape always closes only the topmost open dialog/menu.
const modalStack: CloseHandler[] = [];
const handledEscapeEvents = new WeakSet<KeyboardEvent>();

export function pushEscapeHandler(handler: CloseHandler): () => void {
  modalStack.push(handler);
  return () => {
    const idx = modalStack.lastIndexOf(handler);
    if (idx !== -1) modalStack.splice(idx, 1);
  };
}

export function triggerTopEscape(ev?: KeyboardEvent): boolean {
  if (ev && handledEscapeEvents.has(ev)) {
    return true;
  }
  const top = modalStack[modalStack.length - 1];
  if (!top) return false;
  if (ev) handledEscapeEvents.add(ev);
  top();
  return true;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(",");

function getFocusable(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => !el.hasAttribute("hidden") && el.offsetParent !== null
  );
}

export interface DialogShellProps {
  open: boolean;
  onClose?: () => void;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  autoEscape?: boolean;
  labelledBy?: string;
  ariaLabel?: string;
  backdropClassName?: string;
  sheetClassName?: string;
  role?: "dialog" | "alertdialog";
  children: ReactNode;
}

export function DialogShell({
  open,
  onClose,
  closeOnBackdrop = true,
  closeOnEscape = true,
  autoEscape = false,
  labelledBy,
  ariaLabel,
  backdropClassName = "ui-backdrop",
  sheetClassName = "ui-sheet ui-modal",
  role = "dialog",
  children,
}: DialogShellProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    openerRef.current = document.activeElement as HTMLElement | null;

    const sheet = sheetRef.current;
    const focusables = getFocusable(sheet);
    if (focusables.length > 0) {
      focusables[0].focus({ preventScroll: true });
    } else if (sheet) {
      sheet.focus({ preventScroll: true });
    }

    const removeEsc =
      closeOnEscape && onCloseRef.current
        ? pushEscapeHandler(() => onCloseRef.current?.())
        : undefined;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && autoEscape && closeOnEscape) {
        triggerTopEscape(e);
        return;
      }
      if (e.key !== "Tab" || !sheetRef.current) return;
      const items = getFocusable(sheetRef.current);
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      removeEsc?.();
      const opener = openerRef.current;
      if (opener && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
    };
  }, [open, closeOnEscape, autoEscape]);

  if (!open) return null;

  return (
    <div
      className={backdropClassName}
      onClick={
        closeOnBackdrop && onClose
          ? (e) => {
              if (e.target === e.currentTarget) onClose();
            }
          : undefined
      }
    >
      <div
        ref={sheetRef}
        className={sheetClassName}
        role={role}
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-label={labelledBy ? undefined : ariaLabel}
        tabIndex={-1}
      >
        {children}
      </div>
    </div>
  );
}
