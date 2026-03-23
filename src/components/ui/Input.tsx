"use client";

import { forwardRef, type InputHTMLAttributes } from "react";
import clsx from "clsx";

type InputSize = "sm" | "md" | "lg";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  inputSize?: InputSize;
  error?: boolean;
  icon?: React.ReactNode;
}

const sizeStyles: Record<InputSize, string> = {
  sm: "h-8 text-xs px-2.5",
  md: "h-10 text-sm px-3",
  lg: "h-12 text-base px-4",
};

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { inputSize = "md", error = false, icon, className, ...props },
  ref,
) {
  return (
    <div className="relative w-full">
      {icon && (
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-muted [&>svg]:h-4 [&>svg]:w-4" aria-hidden="true">
          {icon}
        </div>
      )}
      <input
        ref={ref}
        aria-invalid={error || undefined}
        className={clsx(
          "w-full rounded-xl border bg-surface-alt/50 text-foreground",
          "transition-all duration-200 ease-out",
          "placeholder:text-muted",
          "focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand/70 focus:bg-surface",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          error
            ? "border-danger focus:ring-danger/50 focus:border-danger"
            : "border-border hover:border-muted hover:bg-surface-alt/80",
          sizeStyles[inputSize],
          icon && "pl-9",
          className,
        )}
        {...props}
      />
    </div>
  );
});

export { Input };
export type { InputProps };
