"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DARK_CSS, LIGHT_CSS } from "@/lib/theme-vars";

type Theme = "light" | "dark" | "system";

interface ThemeContextValue {
  theme: Theme;
  resolvedTheme: "light" | "dark";
  setTheme: (theme: Theme) => void;
  toggle: () => void;
  mounted: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = "spacex-theme";
const STYLE_ID = "theme-override";

function getSystemTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function resolveTheme(theme: Theme): "light" | "dark" {
  return theme === "system" ? getSystemTheme() : theme;
}

function applyThemeStyle(theme: Theme) {
  const existing = document.getElementById(STYLE_ID) as HTMLStyleElement | null;

  if (theme === "system") {
    existing?.remove();
    return;
  }

  const style = existing || document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = theme === "dark" ? DARK_CSS : LIGHT_CSS;
  if (!existing) {
    document.head.appendChild(style);
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {

  const [mounted, setMounted] = useState(false);
  const [theme, setThemeState] = useState<Theme>("system");
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("dark");

  // Read stored theme on mount
  useLayoutEffect(() => {
    const stored = (localStorage.getItem(STORAGE_KEY) as Theme) ?? "system";
    setThemeState(stored);
    setResolvedTheme(resolveTheme(stored));
    applyThemeStyle(stored);
    setMounted(true);
  }, []);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => {
      if (theme === "system") {
        setResolvedTheme(getSystemTheme());
      }
    };
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, [theme]);

  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme);
    setResolvedTheme(resolveTheme(newTheme));
    localStorage.setItem(STORAGE_KEY, newTheme);
    applyThemeStyle(newTheme);
  }, []);

  const toggle = useCallback(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }, [resolvedTheme, setTheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, resolvedTheme, setTheme, toggle, mounted }),
    [theme, resolvedTheme, setTheme, toggle, mounted],
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

const NOOP = () => {};

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext) ?? {
    theme: "system",
    resolvedTheme: "dark",
    setTheme: NOOP,
    toggle: NOOP,
    mounted: false,
  };
}
