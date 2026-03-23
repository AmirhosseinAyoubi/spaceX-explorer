"use client";

import {
  forwardRef,
  useId,
  useState,
  useRef,
  useEffect,
  type SelectHTMLAttributes,
  type ReactNode,
} from "react";
import clsx from "clsx";
import { ChevronDownIcon, CheckIcon } from "@heroicons/react/24/outline";
import { Text } from "./Typography";

interface SelectOption {
  value: string;
  label: string;
  icon?: ReactNode;
}

interface CustomSelectProps {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  "aria-label"?: string;
}

const sizeStyles = {
  sm: "h-8 text-xs px-2.5",
  md: "h-10 text-sm px-3",
  lg: "h-12 text-base px-4",
};

export function CustomSelect({
  options,
  value,
  onChange,
  placeholder = "Select...",
  size = "md",
  className,
  "aria-label": ariaLabel,
}: CustomSelectProps) {
  const listboxId = useId();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((o) => o.value === value);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open]);

  return (
    <div ref={containerRef} className={clsx("relative", className)}>
      <button
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        onClick={() => setOpen((o) => !o)}
        className={clsx(
          "flex w-full items-center justify-between gap-2 rounded-xl border cursor-pointer",
          "transition-all duration-200 ease-out",
          "bg-surface-alt/50 focus:outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand",
          open ? "border-brand ring-2 ring-brand/50" : "border-border hover:border-muted/70",
          sizeStyles[size],
        )}
      >
        <span className={clsx("truncate", selectedOption ? "text-foreground" : "text-muted")}>
          {selectedOption?.label ?? placeholder}
        </span>
        <ChevronDownIcon
          className={clsx(
            "h-4 w-4 shrink-0 text-muted transition-transform duration-200",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          className="absolute top-full left-0 z-50 mt-1 w-full rounded-xl border border-border bg-surface py-1 shadow-xl shadow-black/10 overflow-auto max-h-60"
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={clsx(
                  "flex items-center gap-2 px-3 py-2 cursor-pointer transition-colors",
                  isSelected
                    ? "bg-brand/10 text-brand"
                    : "text-foreground hover:bg-surface-hover",
                )}
              >
                {option.icon && (
                  <span className="[&>svg]:h-4 [&>svg]:w-4 shrink-0" aria-hidden="true">
                    {option.icon}
                  </span>
                )}
                <Text
                  as="span"
                  size={size === "sm" ? "xs" : "sm"}
                  weight={isSelected ? "medium" : "normal"}
                  className="flex-1"
                >
                  {option.label}
                </Text>
                {isSelected && (
                  <CheckIcon className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

type NativeSelectSize = "sm" | "md" | "lg";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  selectSize?: NativeSelectSize;
  error?: boolean;
}

const nativeSizeStyles: Record<NativeSelectSize, string> = {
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
        "w-full appearance-none rounded-lg border bg-surface text-foreground cursor-pointer transition-colors",
        "bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22%2394a3b8%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M5.23%207.21a.75.75%200%20011.06.02L10%2011.168l3.71-3.938a.75.75%200%20111.08%201.04l-4.25%204.5a.75.75%200%2001-1.08%200l-4.25-4.5a.75.75%200%2001.02-1.06z%22%20clip-rule%3D%22evenodd%22%2F%3E%3C%2Fsvg%3E')]",
        "bg-[length:1.25rem_1.25rem] bg-[position:right_0.5rem_center] bg-no-repeat",
        "focus:outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        error
          ? "border-danger focus:ring-danger/50 focus:border-danger"
          : "border-border hover:border-muted",
        nativeSizeStyles[selectSize],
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
