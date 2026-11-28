import { useCallback, useEffect, useState } from "react";
import type { ThemeId } from "../types/curriculum";

export const THEME_STORAGE_KEY = "lsl-theme";

const VALID_THEMES: readonly ThemeId[] = ["classic", "kids", "grown"];

function readSavedTheme(): ThemeId {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved && (VALID_THEMES as readonly string[]).includes(saved)) {
      return saved as ThemeId;
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
  return "classic";
}

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeId>(readSavedTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  const setTheme = useCallback((nextTheme: ThemeId) => {
    setThemeState(nextTheme);
  }, []);

  return { theme, setTheme } as const;
}
