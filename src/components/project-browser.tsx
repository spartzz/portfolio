"use client";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui";
import { ProjectList } from "@/components/project-list";
import { ProjectTile } from "@/components/project-tile";
import type { Project } from "@/content/site";

type Sort = "updated" | "name" | "status";
const rank = { active: 0, updating: 1, discontinued: 2 };

export function ProjectBrowser({ projects }: { projects: Project[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState<Sort>("updated");
  const cats = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);
  const browsing = !q.trim() && cat === "All";
  const featured = browsing ? projects.filter((p) => p.featured) : [];

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    return projects
      .filter((p) => (cat === "All" || p.category === cat))
      .filter((p) => !t || [p.name, p.description, p.category, ...p.languages].some((s) => s.toLowerCase().includes(t)))
      .filter((p) => !(browsing && p.featured))
      .sort((a, b) => sort === "name" ? a.name.localeCompare(b.name)
        : sort === "status" ? rank[a.status] - rank[b.status] || b.updated.localeCompare(a.updated)
        : b.updated.localeCompare(a.updated));
  }, [projects, q, cat, sort, browsing]);

  const reset = () => { setQ(""); setCat("All"); };

  return (
    <div className="wrap pb-24">
      <div className="grid gap-4 sm:grid-cols-[1fr_12rem]">
        <input className="field" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, language or category" aria-label="Search projects" />
        <select className="field" value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort projects">
          <option value="updated">Recently updated</option>
          <option value="name">Name, A to Z</option>
          <option value="status">Status</option>
        </select>
      </div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {cats.map((c) => <button key={c} type="button" className="filter" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      </div>

      {featured.length > 0 && (
        <section className="mt-14" aria-labelledby="feat">
          <h2 id="feat" className="t-h2 mb-6">Featured</h2>
          <div className="grid items-start gap-6 lg:grid-cols-[7fr_5fr]">
            {featured.map((p, i) => <ProjectTile key={p.slug} p={p} tall={i === 0} />)}
          </div>
        </section>
      )}

      <section className="mt-14" aria-labelledby="all">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 id="all" className="t-h2">{browsing ? "All projects" : "Results"}</h2>
          <p className="t-data" aria-live="polite">{results.length} {results.length === 1 ? "project" : "projects"}</p>
        </div>
        {results.length > 0 ? <ProjectList items={results} /> : (
          <div className="panel flex flex-col items-start gap-4 p-8">
            <p className="t-body">Nothing matches that search. Try a different word or clear the filters.</p>
            <Button variant="line" size="sm" onClick={reset}>Clear filters</Button>
          </div>
        )}
      </section>
    </div>
  );
}
