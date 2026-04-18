"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme") as Theme | null;
    if (current === "light" || current === "dark") setTheme(current);
    setMounted(true);
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button
      onClick={toggle}
      aria-label={`Cambiar a tema ${theme === "dark" ? "claro" : "oscuro"}`}
      className="group relative flex h-9 items-center gap-2 border border-border px-3 font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim transition-colors hover:border-border-strong hover:text-text"
    >
      <span
        aria-hidden
        className="relative h-1.5 w-1.5 rounded-full bg-text-dim transition-all group-hover:bg-accent"
      />
      {mounted ? (
        theme === "dark" ? "modo / nocturno" : "modo / diurno"
      ) : (
        "modo / ——"
      )}
    </button>
  );
}
