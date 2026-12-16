import type { ProjectStatus } from "@/components/ui";

/* ───────── Everything editable on the homepage lives in this file. ─────────
   Leave a link as "" and its button disappears. Later, the admin dashboard
   replaces `projects` with data from the database. */

export const site = {
  name: "spartzz",
  role: "Developer",
  headline: "I build scripts and tools that people keep using.",
  intro: "Replace this with two sentences about what you make and who it is for.",
  github: "https://github.com/spartzz",
  discord: "",   // paste your Discord invite link
  email: "",     // e.g. you@example.com
  url: "https://smurfscripts.up.railway.app", // change when you add your own domain
  socials: [] as { label: string; href: string }[], // e.g. { label: "YouTube", href: "https://..." }
};

// Add a page here only once it exists, so no link ever leads to a 404.
export const nav = [
  { label: "Projects", href: "/projects" },
  { label: "Code", href: "/code" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Placeholders. Replace with your real numbers.
export const stats = [
  { value: "00", label: "Projects created" },
  { value: "00", label: "Tools developed" },
  { value: "00", label: "Years of experience" },
];

export type Project = {
  slug: string; name: string; description: string; category: string; languages: string[];
  version: string; updated: string; status: ProjectStatus; featured?: boolean; thumbnail?: string; details?: string[];
  links: { source?: string; download?: string; demo?: string };
};

// Sample entries so the layout can be judged. Replace them from the admin dashboard later.
export const projects: Project[] = [
  { slug: "project-one", name: "Featured project name", description: "A short description of what this project does and who it helps. Two sentences is plenty.", category: "Tool", languages: ["TypeScript", "Python"], version: "1.0.0", updated: "2026-12-12", status: "active", featured: true, details: ["Use this space to explain the problem the project solves and how it works.", "Mention what makes it different, how to install it, and where to get help."], links: {} },
  { slug: "project-two", name: "Second project", description: "One line on what it does.", category: "Script", languages: ["Lua"], version: "0.9.2", updated: "2026-12-05", status: "updating", links: {} },
  { slug: "project-three", name: "Third project", description: "One line on what it does.", category: "Library", languages: ["Python"], version: "2.3.0", updated: "2026-11-20", status: "active", featured: true, links: {} },
  { slug: "project-four", name: "Fourth project", description: "One line on what it does.", category: "Tool", languages: ["JavaScript", "HTML"], version: "1.4.1", updated: "2026-10-02", status: "discontinued", links: {} },
];

export const fmtDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
