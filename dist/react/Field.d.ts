import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";
export interface FieldProps {
    label: string;
    htmlFor?: string;
    rightSlot?: ReactNode;
    className?: string;
    children: ReactNode;
}
export declare function Field({ label, htmlFor, rightSlot, className, children }: FieldProps): import("react").JSX.Element;
export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
    inputSize?: "md" | "sm";
}
export declare function TextInput({ inputSize, className, ...rest }: TextInputProps): import("react").JSX.Element;
export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
    inputSize?: "md" | "sm";
    children: ReactNode;
}
export declare function Select({ inputSize, className, children, ...rest }: SelectProps): import("react").JSX.Element;
//# sourceMappingURL=Field.d.ts.map