import clsx from "clsx";
import type { ReactNode } from "react";

type BadgeVariant = "success" | "failure" | "upcoming" | "default";

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: "bg-success/10 text-success ring-success/20",
  failure: "bg-danger/10 text-danger ring-danger/20",
  upcoming: "bg-brand/10 text-brand ring-brand/20",
  default: "bg-muted/10 text-muted ring-muted/20",
};

export function Badge({ variant = "default", children, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center shrink-0 rounded-full ring-1 ring-inset px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase",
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
