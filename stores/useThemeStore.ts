"use client";

import { create } from "zustand";

type Theme = "light" | "dark";

type ThemeState = {
  theme: Theme;
  hydrated: boolean;
  initialize: () => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const applyTheme = (theme: Theme) => {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme;
  }
};

const persistTheme = (theme: Theme) => {
  if (typeof window !== "undefined") {
    window.localStorage.setItem("theme", theme);
  }
};

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: "light",
  hydrated: false,
  initialize: () => {
    if (typeof window === "undefined") {
      return;
    }

    const stored = window.localStorage.getItem("theme") as Theme | null;
    const systemPrefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const theme = stored ?? (systemPrefersDark ? "dark" : "light");

    applyTheme(theme);
    set({ theme, hydrated: true });
  },
  setTheme: (theme) => {
    applyTheme(theme);
    persistTheme(theme);
    set({ theme, hydrated: true });
  },
  toggleTheme: () => {
    const nextTheme = get().theme === "light" ? "dark" : "light";
    get().setTheme(nextTheme);
  },
}));
