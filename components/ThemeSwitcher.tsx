"use client";
import { useEffect, useState } from "react";

const THEMES = [
  { id: "blue",    label: "Blue"    },
  { id: "emerald", label: "Emerald" },
  { id: "gold",    label: "Gold"    },
];

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<string>("blue");

  useEffect(() => {
    const saved = localStorage.getItem("arkf-theme") || "blue";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  function choose(next: string) {
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("arkf-theme", next);
  }

  return (
    <div className="flex gap-1 rounded-lg border px-1 py-1 bg-white/5 backdrop-blur">
      {THEMES.map(t => (
        <button
          key={t.id}
          onClick={()=>choose(t.id)}
          className={`px-2 py-1 text-xs rounded-md transition ${
            theme === t.id ? "bg-white/20 text-white" : "text-white/70 hover:text-white"
          }`}
          aria-pressed={theme===t.id}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
