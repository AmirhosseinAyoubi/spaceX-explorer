"use client";

import { forwardRef, type SelectHTMLAttributes } from "react";
import clsx from "clsx";

type SelectSize = "sm" | "md" | "lg";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  selectSize?: SelectSize;
  error?: boolean;
}

const sizeStyles: Record<SelectSize, string> = {
  sm: "h-8 text-xs px-2 pr-7",
  md: "h-10 text-sm px-3 pr-8",
  lg: "h-12 text-base px-4 pr-9",
};

const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { selectSize = "md", error = false, className, children, ...props },
  ref,
) {
  return (
    <select
      ref={ref}
      className={clsx(
        "w-full appearance-none rounded-lg border bg-surface text-foreground transition-colors",
        "bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22%2394a3b8%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M5.23%207.21a.75.75%200%20011.06.02L10%2011.168l3.71-3.938a.75.75%200%20111.08%201.04l-4.25%204.5a.75.75%200%2001-1.08%200l-4.25-4.5a.75.75%200%2001.02-1.06z%22%20clip-rule%3D%22evenodd%22%2F%3E%3C%2Fsvg%3E')]",
        "bg-[length:1.25rem_1.25rem] bg-[position:right_0.5rem_center] bg-no-repeat",
        "focus:outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        error
          ? "border-danger focus:ring-danger/50 focus:border-danger"
          : "border-border hover:border-muted",
        sizeStyles[selectSize],
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
});

export { Select };
export type { SelectProps };
