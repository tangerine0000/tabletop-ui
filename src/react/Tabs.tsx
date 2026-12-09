import {
  useCallback,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";

export function useRovingTabs<T extends string>(
  keys: readonly T[],
  activeKey: T,
  onChange: (key: T) => void
) {
  const onKeyDown = useCallback(
    (e: KeyboardEvent<HTMLElement>) => {
      const idx = keys.indexOf(activeKey);
      if (idx === -1 || keys.length === 0) return;
      let nextIdx: number | null = null;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % keys.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + keys.length) % keys.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = keys.length - 1;
      if (nextIdx === null) return;
      e.preventDefault();
      const nextKey = keys[nextIdx];
      onChange(nextKey);
      const tablist = e.currentTarget.closest('[role="tablist"]');
      const nextTab = tablist?.querySelectorAll<HTMLElement>('[role="tab"]')[nextIdx];
      nextTab?.focus();
    },
    [keys, activeKey, onChange]
  );

  return { onKeyDown };
}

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
