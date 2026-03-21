import clsx from "clsx";
import type { HTMLAttributes, ReactNode } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  spacing?: "sm" | "md" | "lg";
}

const spacingStyles = {
  sm: "py-6 sm:py-8",
  md: "py-8 sm:py-12",
  lg: "py-12 sm:py-16",
};

export function Section({
  spacing = "md",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={clsx(spacingStyles[spacing], className)}
      {...props}
    >
      {children}
    </section>
  );
}
