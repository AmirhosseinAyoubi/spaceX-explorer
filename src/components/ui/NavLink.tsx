import clsx from "clsx";
import NextLink, { type LinkProps as NextLinkProps } from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type NavLinkVariant = "default" | "muted" | "brand";

interface NavLinkProps
  extends NextLinkProps,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof NextLinkProps> {
  variant?: NavLinkVariant;
  active?: boolean;
  children: ReactNode;
}

const variantStyles: Record<NavLinkVariant, string> = {
  default: "text-foreground hover:text-brand",
  muted: "text-muted hover:text-foreground",
  brand: "text-brand hover:text-brand-light",
};

export function NavLink({
  variant = "default",
  active = false,
  className,
  children,
  ...props
}: NavLinkProps) {
  return (
    <NextLink
      className={clsx(
        "transition-colors",
        active ? "text-brand" : variantStyles[variant],
        className,
      )}
      aria-current={active ? "page" : undefined}
      {...props}
    >
      {children}
    </NextLink>
  );
}

// ExternalLink

interface ExternalLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
}

export function ExternalLink({
  className,
  children,
  ...props
}: ExternalLinkProps) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={clsx("text-brand hover:underline transition-colors", className)}
      {...props}
    >
      {children}
    </a>
  );
}
