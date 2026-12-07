"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { THEME_STORAGE_KEY } from "@/lib/theme-storage";

export type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");

  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    const initial: Theme =
      saved === "dark" || saved === "light"
        ? saved
        : query.matches
          ? "dark"
          : "light";

    // Re-assert after hydration so a saved choice can never be reset by the
    // server-rendered markup.
    applyTheme(initial);
    setThemeState(initial);

    const followSystem = () => {
      if (window.localStorage.getItem(THEME_STORAGE_KEY)) return;
      const next: Theme = query.matches ? "dark" : "light";
      applyTheme(next);
      setThemeState(next);
    };

    const syncAcrossTabs = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY) return;
      if (event.newValue !== "light" && event.newValue !== "dark") return;
      applyTheme(event.newValue);
      setThemeState(event.newValue);
    };

    query.addEventListener("change", followSystem);
    window.addEventListener("storage", syncAcrossTabs);

    return () => {
      query.removeEventListener("change", followSystem);
      window.removeEventListener("storage", syncAcrossTabs);
    };
  }, []);

  const setTheme = useCallback((next: Theme) => {
    applyTheme(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Private browsing: the choice simply is not remembered.
    }
    setThemeState(next);
  }, []);

  const toggle = useCallback(() => {
    setTheme(readTheme() === "dark" ? "light" : "dark");
  }, [setTheme]);

  const value = useMemo(
    () => ({ theme, setTheme, toggle }),
    [theme, setTheme, toggle],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  return (
    context ?? {
      theme: "light",
      setTheme: () => {},
      toggle: () => {},
    }
  );
}
