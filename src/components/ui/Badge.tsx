import clsx from "clsx";
import type { ReactNode } from "react";

type BadgeVariant = "success" | "failure" | "upcoming" | "default";

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: "bg-success/15 text-success border-success/25",
  failure: "bg-danger/15 text-danger border-danger/25",
  upcoming: "bg-warning/15 text-warning border-warning/25",
  default: "bg-muted/15 text-muted border-muted/25",
};

export function Badge({ variant = "default", children, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function StatusBadge({
  success,
  upcoming,
}: {
  success: boolean | null;
  upcoming: boolean;
}) {
  if (upcoming) return <Badge variant="upcoming">Upcoming</Badge>;
  if (success === true) return <Badge variant="success">Success</Badge>;
  if (success === false) return <Badge variant="failure">Failed</Badge>;
  return <Badge variant="default">Unknown</Badge>;
}
