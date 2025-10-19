"use client";
import { useEffect, useState } from "react";

type ThemeKey = "blue" | "emerald" | "gold" | "qb";

const THEMES: ThemeKey[] = ["qb","blue","emerald","gold"];

export default function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeKey>("qb");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem("arkf:theme")) as ThemeKey | null;
    const initial: ThemeKey = saved && THEMES.includes(saved) ? saved : "qb";
    setTheme(initial);
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", initial);
    }
  }, []);

  function cycle() {
    const idx = THEMES.indexOf(theme);
    const next = THEMES[(idx + 1) % THEMES.length];
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("arkf:theme", next);
  }

  return (
    <button
      onClick={cycle}
      className="rounded-lg border px-3 py-1.5 text-sm font-semibold hover:bg-white/40"
      style={{ borderColor: "var(--edge)" }}
      aria-label="Toggle theme"
      title="Toggle theme"
    >
      Theme: {theme.toUpperCase()}
    </button>
  );
}
