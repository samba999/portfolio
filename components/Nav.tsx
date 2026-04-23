"use client";
/*
  components/Nav.tsx
  ------------------
  The navigation bar — rendered on every page via layout.tsx.

  Things happening here:
  - Logo (MSA in Syne display font)
  - Navigation links (work, writing, gallery, about)
  - Live clock (updates every second)
  - Dark/light mode toggle

  "use client" is needed because we use:
  - useState + useEffect (for the clock)
  - useTheme() (reads/writes theme state)
*/

import Link from "next/link";
import { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";

export default function Nav() {
  const { theme, toggleTheme } = useTheme();

  // --- Live clock ---
  const [time, setTime] = useState("");

  useEffect(() => {
    // Format: HH:MM:SS
    function tick() {
      const d = new Date();
      const h = String(d.getHours()).padStart(2, "0");
      const m = String(d.getMinutes()).padStart(2, "0");
      const s = String(d.getSeconds()).padStart(2, "0");
      setTime(`${h}:${m}:${s}`);
    }
    tick(); // Run immediately so there's no empty flash on load
    const id = setInterval(tick, 1000);
    return () => clearInterval(id); // Cleanup: stop the interval when Nav unmounts
  }, []);

  // Navigation links — add more pages here as you build them
  const links = [
    { label: "work", href: "/#work" },
    { label: "writing", href: "/writing" },
    { label: "gallery", href: "/gallery" },
    { label: "about", href: "/about" },
  ];

  return (
    /*
      sticky top-0 z-50: Nav stays at the top of the viewport when you scroll.
      backdrop-blur: subtle frosted-glass effect if content scrolls behind it.
      border-b: the thin divider line beneath the nav.
    */
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-3.5
                    border-b border-ink-primary/10 dark:border-chalk-primary/10
                    bg-bg-primary/90 dark:bg-dark-primary/90 backdrop-blur-sm
                    transition-colors duration-300">

      {/* Logo */}
      <Link
        href="/"
        className="font-display font-extrabold text-sm tracking-tight
                   text-ink-primary dark:text-chalk-primary
                   hover:text-accent transition-colors duration-150"
      >
        MSA
      </Link>

      {/* Navigation links */}
      <ul className="flex gap-6 list-none">
        {links.map(({ label, href }) => (
          <li key={label}>
            <Link
              href={href}
              className="text-[13px] text-ink-secondary dark:text-chalk-secondary
                         hover:text-ink-primary dark:hover:text-chalk-primary
                         transition-colors duration-150"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Right side: clock + theme toggle */}
      <div className="flex items-center gap-3">
        {/* Live clock — hidden on small screens so nav doesn't overflow */}
        <span className="hidden sm:block text-[12px] tabular-nums
                         text-ink-tertiary dark:text-chalk-tertiary">
          {time}
        </span>

        {/*
          Theme toggle button.
          aria-label is important for screen readers — tells them what the button does.
        */}
        <button
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          className="relative w-9 h-5 rounded-full border
                     border-ink-primary/20 dark:border-chalk-primary/10
                     bg-bg-secondary dark:bg-dark-secondary
                     transition-colors duration-200"
        >
          {/*
            The sliding circle inside the toggle.
            translate-x-0 = left (light mode)
            translate-x-4 = right (dark mode)
          */}
          <span
            className={`absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full
                        transition-all duration-200
                        ${theme === "dark"
                          ? "translate-x-4 bg-accent"
                          : "translate-x-0 bg-ink-secondary"
                        }`}
          />
        </button>
      </div>
    </nav>
  );
}
