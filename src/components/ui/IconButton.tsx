"use client";

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import clsx from "clsx";

type IconButtonSize = "sm" | "md" | "lg";
type IconButtonVariant = "ghost" | "secondary" | "primary";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  size?: IconButtonSize;
  variant?: IconButtonVariant;
  label: string; // required for a11y (aria-label)
}

const sizeStyles: Record<IconButtonSize, string> = {
  sm: "h-7 w-7 [&>svg]:h-3.5 [&>svg]:w-3.5",
  md: "h-9 w-9 [&>svg]:h-5 [&>svg]:w-5",
  lg: "h-11 w-11 [&>svg]:h-6 [&>svg]:w-6",
};

const variantStyles: Record<IconButtonVariant, string> = {
  ghost: "text-muted hover:text-foreground hover:bg-surface-hover",
  secondary:
    "text-foreground border border-border bg-surface hover:bg-surface-hover",
  primary: "text-white bg-brand hover:bg-brand-light",
};

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton(
    { icon, size = "md", variant = "ghost", label, className, ...props },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type="button"
        aria-label={label}
        className={clsx(
          "inline-flex items-center justify-center rounded-lg cursor-pointer transition-colors",
          "focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2",
          "disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed",
          "active:scale-95",
          variantStyles[variant],
          sizeStyles[size],
          className,
        )}
        {...props}
      >
        {icon}
      </button>
    );
  },
);

export { IconButton };
export type { IconButtonProps };
