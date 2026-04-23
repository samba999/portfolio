import type { Config } from "tailwindcss";

const config: Config = {
  // darkMode: "class" means dark mode is toggled by adding the class "dark"
  // to a parent element (we'll put it on <html>), not by OS preference alone.
  darkMode: "class",

  // Tell Tailwind which files to scan for class names so unused styles get purged.
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      // --- FONTS ---
      // We load Syne (display) and Inter (body) from Google Fonts in layout.tsx.
      // These names must match exactly what you pass to next/font/google.
      fontFamily: {
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },

      // --- COLORS ---
      // Naming convention: bg-* for backgrounds, ink-* for text, accent for the red-orange.
      colors: {
        // Light mode surfaces
        bg: {
          primary: "#F4F2EE",   // warm off-white — main page background
          secondary: "#ECEAE5", // slightly darker — card fills, tag pills
        },
        // Dark mode surfaces (used with dark: prefix in JSX)
        dark: {
          primary: "#0E0E0C",   // warm near-black — main page background
          secondary: "#161614", // slightly lighter — card fills, tag pills
        },
        // Text
        ink: {
          primary: "#0C0C0B",   // near-black — headings, body
          secondary: "#6B6860", // mid-gray — descriptions, labels
          tertiary: "#A8A6A0",  // light-gray — metadata, timestamps
        },
        // Dark mode text
        chalk: {
          primary: "#F0EEE9",   // near-white — headings, body
          secondary: "#8A8880", // mid-gray — descriptions
          tertiary: "#4A4845",  // dark-gray — metadata
        },
        // The one accent — used sparingly for maximum impact
        accent: "#E5421E",
      },

      // --- LETTER SPACING ---
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.03em",
        tight: "-0.02em",
        normal: "0em",
        wide: "0.08em",
        wider: "0.12em",
      },
    },
  },
  plugins: [],
};

export default config;
