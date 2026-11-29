import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";

export type Theme = "dark" | "light";

export interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const STORAGE_KEY = "latitude_theme";

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * Helper to read the saved theme safely from localStorage.
 * Falls back to "dark" if localStorage is unavailable or empty.
 */
function readStoredTheme(): Theme {
  try {
    return localStorage.getItem(STORAGE_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

/**
 * Applies the CSS class ("light" vs default dark) to the <html> and <body> elements.
 * Kept separate from React state updaters so side-effects stay clean and predictable.
 */
function applyThemeToDocument(theme: Theme): void {
  if (typeof document === "undefined") return;
  const isLight = theme === "light";
  document.documentElement.classList.toggle("light", isLight);
  document.body?.classList.toggle("light", isLight);
}

/**
 * ThemeProvider manages the global dark/light color theme across the app
 * and keeps preferences synced with localStorage and other open browser tabs.
 */
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Deterministic initial state so SSR HTML matches first client hydration render cleanly
  const [theme, setThemeState] = useState<Theme>("dark");

  // Ref always mirrors the latest theme so toggleTheme stays a stable zero-arg callback
  const themeRef = useRef<Theme>(theme);

  // Hydrate saved theme preference on client mount without breaking SSR hydration
  useEffect(() => {
    const stored = readStoredTheme();
    if (stored !== "dark") {
      setThemeState(stored);
    } else {
      applyThemeToDocument("dark");
    }
  }, []);

  // Sync CSS classes on <html>/<body> and keep themeRef current whenever theme changes
  useEffect(() => {
    themeRef.current = theme;
    applyThemeToDocument(theme);
  }, [theme]);

  /**
   * Updates the active theme, saves it to localStorage, and notifies any listeners.
   */
  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem(STORAGE_KEY, newTheme);
      window.dispatchEvent(new CustomEvent("latitude_theme_change", { detail: newTheme }));
    } catch (e) {
      console.error("Failed to persist theme setting:", e);
    }
  }, []);

  /**
   * Switches between "dark" and "light" mode cleanly outside any state updater.
   */
  const toggleTheme = useCallback(() => {
    const nextTheme: Theme = themeRef.current === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  }, [setTheme]);

  // Listen for theme updates from other browser tabs (storage event) or custom scripts
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && (e.newValue === "dark" || e.newValue === "light")) {
        setThemeState(e.newValue);
      }
    };

    const handleCustomThemeChange = (e: Event) => {
      const detail = (e as CustomEvent<Theme>).detail;
      if (detail === "dark" || detail === "light") {
        setThemeState(detail);
      }
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener("latitude_theme_change", handleCustomThemeChange);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("latitude_theme_change", handleCustomThemeChange);
    };
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Custom hook to read or toggle the current dark/light theme anywhere inside <ThemeProvider>.
 */
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
