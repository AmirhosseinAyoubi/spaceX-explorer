import clsx from "clsx";
import type { HTMLAttributes, ReactNode } from "react";

interface LaunchGridProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function LaunchGrid({ className, children, ...props }: LaunchGridProps) {
  return (
    <div
      className={clsx(
        "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
