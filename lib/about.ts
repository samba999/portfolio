/*
  lib/about.ts
  ------------
  All the content for your About page lives here.
  Edit this file to update anything — no need to touch the components.

  Think of this as your "CMS" for the about page.
*/

// --- The intro paragraphs ---
// These render as the main body text in the top section.
// Keep each paragraph to 2–4 sentences. You can add more objects to the array.
export const introParagraphs = [
  `I'm Samin — a CS graduate and developer based in Toronto. I build things
   for the web, with a particular interest in the intersection of AI and
   practical tooling. Right now that means a lot of Python, TypeScript, and
   asking large language models to do useful work.`,

  `I grew up obsessed with technology in every form — computers, game consoles,
   robotics, cars, anything with a circuit in it. That obsession became a
   degree, and the degree became a career. The obsession never really went away.`,

  `Outside of code I'm an occassional football player(soccer for you NA people also AUS), a gamer (too many hours logged to admit),
   and a lifelong Manchester United supporter. The last one requires the most
   resilience of the three.`,
];

// --- Skills / tools ---
// Grouped by category. Add or remove groups freely.
export const skills = [
  {
    category: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "HTML/CSS"],
  },
  {
    category: "Frameworks",
    items: ["Next.js", "React", "FastAPI", "Tailwind CSS"],
  },
  {
    category: "Tools & platforms",
    items: ["Git", "PostgreSQL", "SQLite", "Vercel", "Claude API"],
  },
  {
    category: "Interests",
    items: ["AI tooling", "Web performance", "Developer experience", "Computer vision"],
  },
];

// --- Timeline ---
// Professional and personal milestones, newest first.
// Type can be "work" | "edu" | "personal" — controls the accent colour.
export type TimelineEvent = {
  year: string;
  title: string;
  subtitle: string;
  type: "work" | "edu" | "personal";
};

export const timeline: TimelineEvent[] = [
  {
    year: "2025",
    title: "Building in public",
    subtitle: "Contract Lens, this portfolio, and whatever comes next.",
    type: "work",
  },
  {
    year: "2025",
    title: "Shipped Aufeuo",
    subtitle: "Full-stack e-commerce platform — designed, built, and deployed.",
    type: "work",
  },
  {
    year: "2024",
    title: "CS degree completed",
    subtitle: "Graduated with an undergraduate degree in Computer Science.",
    type: "edu",
  },
  {
    year: "2023",
    title: "First production deploy",
    subtitle: "Shipped a real product used by real people. Terrifying. Worth it.",
    type: "work",
  },
  {
    year: "2019",
    title: "Arrived in Toronto",
    subtitle: "New city, new chapter. Still figuring out the winters.",
    type: "personal",
  },
  {
    year: "2001",
    title: "Player 1 entered",
    subtitle: "Born. Assigned Manchester United fan status shortly after.",
    type: "personal",
  },
];

// --- Interests ---
// The personal side — shown as a grid of cards.
export const interests = [
  {
    label: "Football",
    detail: "Manchester United supporter since before I could make good decisions. No regrets.",
    icon: "◈", // We use simple geometric shapes — no emoji (keeps the design clean)
  },
  {
    label: "Video games",
    detail: "From FIFA to FromSouls games to strategy deep-dives. Gaming is where I decompress.",
    icon: "◈",
  },
  {
    label: "Photography",
    detail: "Street and travel. I find it slows you down — you start noticing things you'd otherwise walk past.",
    icon: "◈",
  },
  {
    label: "Technology",
    detail: "Computers, robotics, electric vehicles, space. If it has a chip or a motor, I'm interested.",
    icon: "◈",
  },
];

// --- Contact links ---
export const contactLinks = [
  { label: "Email", value: "saminalamswe@gmail.com", href: "mailto:saminalamswe@gmail.com" },
  { label: "GitHub", value: "github.com/samba999", href: "https://github.com/samba999" },
  { label: "LinkedIn", value: "https://www.linkedin.com/in/md-samin-alam/", href: "https://www.linkedin.com/in/md-samin-alam/" },
];
