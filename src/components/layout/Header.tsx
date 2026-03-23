"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useCallback, useEffect } from "react";
import {
  Bars3Icon,
  XMarkIcon,
  RocketLaunchIcon,
  SunIcon,
  MoonIcon,
} from "@heroicons/react/24/outline";
import clsx from "clsx";
import { NAV_ITEMS } from "@/config/navigation";
import { Container } from "@/components/ui/Container";
import { Text } from "@/components/ui/Typography";
import { IconButton } from "@/components/ui/IconButton";
import { useTheme } from "@/components/ui/ThemeToggle";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobile = useCallback(() => setMobileOpen((o) => !o), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMobile();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [mobileOpen, closeMobile]);

  const { resolvedTheme, toggle, mounted } = useTheme();
  const themeToggle = mounted ? (
    <IconButton
      icon={resolvedTheme === "dark" ? <SunIcon /> : <MoonIcon />}
      label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
      variant="ghost"
      size="md"
      onClick={toggle}
    />
  ) : (
    <div className="h-9 w-9" />
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-surface/80 backdrop-blur-xl">
      <Container as="nav" className="flex h-16 items-center justify-between" aria-label="Main navigation">
        <Link
          href="/"
          className="flex items-center gap-2.5 transition-opacity hover:opacity-80"
          onClick={closeMobile}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand/10">
            <RocketLaunchIcon className="h-5 w-5 text-brand" aria-hidden="true" />
          </div>
          <Text as="span" size="lg" weight="bold" className="tracking-tight">
            SpaceX{" "}
            <Text as="span" size="lg" weight="bold" className="text-brand">
              Explorer
            </Text>
          </Text>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          <ul className="flex items-center gap-0.5 rounded-xl bg-surface-alt/50 p-1" role="list">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={clsx(
                      "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-brand text-white shadow-sm"
                        : "text-muted hover:text-foreground",
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="ml-2">
            {themeToggle}
          </div>
        </div>

        {/* Mobile: theme toggle + hamburger */}
        <div className="md:hidden flex items-center gap-1">
          {themeToggle}
          <IconButton
            icon={mobileOpen ? <XMarkIcon /> : <Bars3Icon />}
            label={mobileOpen ? "Close menu" : "Open menu"}
            size="md"
            variant="ghost"
            onClick={toggleMobile}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          />
        </div>
      </Container>

      {/* Mobile nav drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-border bg-surface"
        >
          <ul className="p-2 space-y-0.5" role="list">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={closeMobile}
                    className={clsx(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-brand text-white"
                        : "text-muted hover:text-foreground hover:bg-surface-hover",
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
