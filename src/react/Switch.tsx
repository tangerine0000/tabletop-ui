import { useId } from "react";

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  hint?: string;
  disabled?: boolean;
  className?: string;
}

export function Switch({
  checked,
  onChange,
  label,
  hint,
  disabled = false,
  className = "",
}: SwitchProps) {
  const id = useId();
  return (
    <div className={`ui-switch-row ${className}`.trim()}>
      <label htmlFor={id}>
        <span>{label}</span>
        {hint ? <small>{hint}</small> : null}
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        className="ui-switch"
        onClick={() => onChange(!checked)}
      />
    </div>
  );
}
