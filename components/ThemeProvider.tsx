"use client";
/*
  components/ThemeProvider.tsx
  ----------------------------
  This component manages the dark/light mode state for the whole site.

  HOW IT WORKS:
  1. On first load, it checks localStorage for a saved preference.
     If none, it falls back to the user's OS preference (prefers-color-scheme).
  2. It adds/removes the "dark" class on <html>.
     Tailwind's darkMode: "class" config means all our "dark:" classes
     respond to this.
  3. It exposes a useTheme() hook so any component can toggle the theme
     or read the current value.

  "use client" is required because this component uses:
  - useState (React state)
  - useEffect (runs in the browser after mount)
  - localStorage (browser-only API)
*/

import { createContext, useContext, useEffect, useState } from "react";

// --- Types ---
type Theme = "light" | "dark";

// The shape of what useTheme() returns
type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};

// createContext sets up the "channel" that passes theme data down the tree
const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  toggleTheme: () => {},
});

// --- Provider component ---
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Start with "light" as a safe default — will be corrected in useEffect
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    /*
      This runs once after the component mounts in the browser.
      We check for a saved preference, then apply it.
    */
    const saved = localStorage.getItem("theme") as Theme | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    // Priority: saved preference > OS preference > default (light)
    const initial: Theme = saved ?? (prefersDark ? "dark" : "light");
    setTheme(initial);
    applyTheme(initial);
  }, []);

  // Adds or removes "dark" class on <html> and saves to localStorage
  function applyTheme(t: Theme) {
    const root = document.documentElement; // <html> element
    if (t === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", t);
  }

  function toggleTheme() {
    const next: Theme = theme === "light" ? "dark" : "light";
    setTheme(next);
    applyTheme(next);
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// --- Hook ---
// Any component can call useTheme() to get { theme, toggleTheme }
export function useTheme() {
  return useContext(ThemeContext);
}
