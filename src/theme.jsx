import React, { createContext, useContext, useEffect, useState } from "react";

export const themeOptions = [
  {
    id: "classic",
    label: "Classic",
    title: "Liquid Glass Classic",
    body: "The calm, Apple-inspired default: airy surfaces, soft depth, and restrained premium motion.",
  },
  {
    id: "editorial",
    label: "Editorial",
    title: "Editorial Luxe",
    body: "A warmer, serif-forward mode for narrative launch pages, portfolios, and story-led showcases.",
  },
  {
    id: "signal",
    label: "Signal",
    title: "Signal Product",
    body: "A crisper, product-minded mode for SaaS shells, dense dashboards, and sharper operational UI.",
  },
];

const STORAGE_KEY = "aetherpane-theme";
const ThemeContext = createContext(null);

function getThemeById(themeId) {
  return themeOptions.find((theme) => theme.id === themeId) ?? themeOptions[0];
}

function getInitialThemeId() {
  if (typeof window === "undefined") {
    return themeOptions[0].id;
  }

  const storedTheme = window.localStorage.getItem(STORAGE_KEY);
  return getThemeById(storedTheme).id;
}

export function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState(getInitialThemeId);
  const theme = getThemeById(themeId);

  if (typeof document !== "undefined") {
    document.documentElement.dataset.theme = themeId;
  }

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, themeId);
    document.documentElement.dataset.theme = themeId;
  }, [themeId]);

  return (
    <ThemeContext.Provider value={{ theme, themeId, setThemeId, themes: themeOptions }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context;
}
