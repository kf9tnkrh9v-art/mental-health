"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const enabled = document.documentElement.classList.contains("dark");
    document.documentElement.style.colorScheme = enabled ? "dark" : "light";
    setIsDark(enabled);
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    root.style.colorScheme = next ? "dark" : "light";
    window.localStorage.setItem("theme", next ? "dark" : "light");
    setIsDark(next);
  }

  return (
    <Button
      aria-label="切换深色模式"
      aria-pressed={isDark}
      className="h-9 w-9 px-0"
      onClick={toggleTheme}
      title={isDark ? "切换到浅色模式" : "切换到夜间模式"}
      type="button"
      variant="ghost"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  );
}
