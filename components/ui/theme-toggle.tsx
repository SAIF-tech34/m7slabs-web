"use client";

import { useMemo } from "react";
import { useThemeStore } from "@/stores/useThemeStore";
import { Button } from "./button";

export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const hydrated = useThemeStore((state) => state.hydrated);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  const label = useMemo(
    () => (theme === "light" ? "Switch to dark mode" : "Switch to light mode"),
    [theme]
  );

  return (
    <Button
      type="button"
      variant="ghost"
      aria-label={label}
      onClick={toggleTheme}
      disabled={!hydrated}
      className="gap-2 text-sm"
    >
      <span className="inline-block h-2 w-2 rounded-full bg-[var(--color-primary)]" aria-hidden />
      {theme === "light" ? "Light" : "Dark"}
    </Button>
  );
}
