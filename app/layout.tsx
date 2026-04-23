/*
  app/layout.tsx
  --------------
  This is the ROOT LAYOUT. In Next.js App Router, every page is wrapped by this.
  Think of it as the outermost shell of your site — it renders once and persists
  across page navigations.

  What lives here:
  - Google Fonts (loaded via next/font — faster than a <link> tag)
  - <html> and <body> tags
  - Global metadata (tab title, description for SEO)
  - The <Nav> component (visible on every page)
*/

import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import { ThemeProvider } from "@/components/ThemeProvider";

/*
  next/font/google downloads and self-hosts fonts at build time.
  This is faster and more private than loading from fonts.googleapis.com.

  variable: "--font-inter" creates a CSS custom property we reference
  in tailwind.config.ts under fontFamily.sans.
*/
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap", // Show fallback font while Inter loads — prevents invisible text
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["800"], // We only use ExtraBold for display headings
  variable: "--font-syne",
  display: "swap",
});

/*
  Metadata is used by search engines and social media (Open Graph).
  Next.js injects these as <meta> tags in the <head> automatically.
*/
export const metadata: Metadata = {
  title: "Md Samin Alam — Developer",
  description:
    "Developer & CS grad based in Toronto. Building software, watching football, losing sleep over both.",
  openGraph: {
    title: "Md Samin Alam — Developer",
    description: "Developer & CS grad based in Toronto.",
    url: "https://mdsaminalam.com",
    siteName: "Md Samin Alam",
    locale: "en_CA",
    type: "website",
  },
};

export default function RootLayout({
  children, // "children" is whatever page is currently being rendered
}: {
  children: React.ReactNode;
}) {
  return (
    /*
      We attach the font CSS variables to <html> so they're available everywhere.
      suppressHydrationWarning is needed because ThemeProvider sets class="dark"
      on the server vs client and React would otherwise warn about the mismatch.
    */
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${syne.variable}`}>
      <body>
        {/*
          ThemeProvider wraps everything and handles dark/light mode.
          It reads the user's saved preference from localStorage so the
          correct theme loads instantly (no flash of wrong theme).
        */}
        <ThemeProvider>
          <Nav />
          {/* main wraps all page content */}
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
