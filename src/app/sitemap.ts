import type { MetadataRoute } from "next";
import { projects, site } from "@/content/site";
import { snippets } from "@/content/snippets";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  return [
    ...["", "/projects", "/code", "/about", "/contact"].map((p) => ({ url: base + p })),
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}`, lastModified: new Date(p.updated) })),
    ...snippets.map((s) => ({ url: `${base}/code/${s.slug}`, lastModified: new Date(s.updated) })),
  ];
}
