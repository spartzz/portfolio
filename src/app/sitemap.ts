import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getProjects } from "@/lib/db";
import { snippets } from "@/content/snippets";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const base = site.url.replace(/\/$/, "");
  return [
    ...["", "/projects", "/code", "/about", "/contact"].map((p) => ({ url: base + p })),
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}`, lastModified: new Date(p.updated) })),
    ...snippets.map((s) => ({ url: `${base}/code/${s.slug}`, lastModified: new Date(s.updated) })),
  ];
}
