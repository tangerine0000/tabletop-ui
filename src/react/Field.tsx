import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";

export interface FieldProps {
  label: string;
  htmlFor?: string;
  rightSlot?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function Field({ label, htmlFor, rightSlot, className = "", children }: FieldProps) {
  return (
    <div className={`ui-field ${className}`.trim()}>
      <div className="ui-field-label">
        <label htmlFor={htmlFor}>{label}</label>
        {rightSlot}
      </div>
      {children}
    </div>
  );
}

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  inputSize?: "md" | "sm";
}

export function TextInput({ inputSize = "md", className = "", ...rest }: TextInputProps) {
  const classes = ["ui-input", inputSize === "sm" ? "ui-sm" : "", className]
    .filter(Boolean)
    .join(" ");
  return <input className={classes} {...rest} />;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  inputSize?: "md" | "sm";
  children: ReactNode;
}

export function Select({ inputSize = "md", className = "", children, ...rest }: SelectProps) {
  const classes = ["ui-input", inputSize === "sm" ? "ui-sm" : "", className]
    .filter(Boolean)
    .join(" ");
  return (
    <select className={classes} {...rest}>
      {children}
    </select>
  );
}
