import clsx from "clsx";
import type { ReactNode } from "react";
import { ExternalLink } from "./NavLink";

interface LinkButtonProps {
  href: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function LinkButton({ href, icon, children, className }: LinkButtonProps) {
  return (
    <ExternalLink
      href={href}
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm",
        "no-underline hover:bg-surface-hover hover:no-underline transition-colors",
        className,
      )}
    >
      {icon}
      {children}
    </ExternalLink>
  );
}
