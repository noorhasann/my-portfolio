"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { THEME_MAP, THEMES } from "@/data/themes";

interface ThemeContextValue {
  themeId: string;
  mode: "light" | "dark";
  setThemeId: (id: string) => void;
  toggleLightDark: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  themeId: "cream",
  mode: "light",
  setThemeId: () => {},
  toggleLightDark: () => {},
});

function applyThemeToDocument(id: string) {
  const def = THEME_MAP[id] ?? THEMES[0];
  const root = document.documentElement;
  root.setAttribute("data-theme", def.id);
  root.style.setProperty("--canvas-base", def.vars.canvasBase);
  root.style.setProperty("--canvas-grid", def.vars.canvasGrid);
  root.style.setProperty("--surface", def.vars.surface);
  root.style.setProperty("--raised", def.vars.raised);
  root.style.setProperty("--ink", def.vars.ink);
  root.style.setProperty("--ink-muted", def.vars.inkMuted);
  root.style.setProperty("--ink-subtle", def.vars.inkSubtle);
  root.style.setProperty("--accent", def.vars.accent);
  root.style.setProperty("--accent-ink", def.vars.accentInk);
  root.style.setProperty("--border", def.vars.border);
  root.style.setProperty("--shadow-ink", def.vars.shadowInk);
  root.style.setProperty("--hair", def.vars.hair);
  root.style.setProperty("--c0", def.vars.c0);
  root.style.setProperty("--c1", def.vars.c1);
  root.style.setProperty("--c2", def.vars.c2);
  root.style.setProperty("--c3", def.vars.c3);
  root.style.setProperty("--c4", def.vars.c4);
  root.style.setProperty(
    "--mark",
    `color-mix(in srgb, ${def.vars.accent} 65%, ${def.vars.surface})`
  );
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeId, setThemeIdState] = useState<string>("cream");

  useEffect(() => {
    const saved = window.localStorage.getItem("nh-theme");
    const initial = saved && THEME_MAP[saved] ? saved : "cream";
    setThemeIdState(initial);
    applyThemeToDocument(initial);
  }, []);

  const setThemeId = (id: string) => {
    const valid = THEME_MAP[id] ? id : "cream";
    setThemeIdState(valid);
    window.localStorage.setItem("nh-theme", valid);
    applyThemeToDocument(valid);
  };

  const toggleLightDark = () => {
    const current = THEME_MAP[themeId] ?? THEMES[0];
    setThemeId(current.mode === "light" ? "tokyo-night" : "cream");
  };

  const mode = (THEME_MAP[themeId] ?? THEMES[0]).mode;

  return (
    <ThemeContext.Provider
      value={{ themeId, mode, setThemeId, toggleLightDark }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
