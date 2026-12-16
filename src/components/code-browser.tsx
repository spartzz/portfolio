"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui";
import { CodeFrame } from "@/components/code-frame";
import { fmtDate } from "@/content/site";
import type { Snippet } from "@/content/snippets";
import type { Tok } from "@/lib/highlight";

export type Item = Snippet & { label: string; lines: Tok[][]; total: number };

export function CodeBrowser({ items }: { items: Item[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [lang, setLang] = useState("All");
  const cats = useMemo(() => ["All", ...Array.from(new Set(items.map((i) => i.category)))], [items]);
  const langs = useMemo(() => ["All", ...Array.from(new Set(items.map((i) => i.label)))], [items]);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    return items
      .filter((i) => (cat === "All" || i.category === cat) && (lang === "All" || i.label === lang))
      .filter((i) => !t || [i.title, i.description, i.label, i.category, i.code].some((s) => s.toLowerCase().includes(t)))
      .sort((a, b) => b.updated.localeCompare(a.updated));
  }, [items, q, cat, lang]);

  return (
    <div className="wrap pb-24">
      <div className="grid gap-4 sm:grid-cols-[1fr_12rem]">
        <input className="field" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by title, language or code" aria-label="Search code" />
        <select className="field" value={lang} onChange={(e) => setLang(e.target.value)} aria-label="Filter by language">
          {langs.map((l) => <option key={l} value={l}>{l === "All" ? "All languages" : l}</option>)}
        </select>
      </div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {cats.map((c) => <button key={c} type="button" className="filter" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <p className="t-data mb-6 mt-10 text-right" aria-live="polite">{results.length} {results.length === 1 ? "snippet" : "snippets"}</p>

      {results.length > 0 ? (
        <div className="grid items-start gap-x-6 gap-y-12 lg:grid-cols-2">
          {results.map((i) => (
            <article key={i.slug}>
              <div className="mb-3 flex items-baseline justify-between gap-4">
                <h2 className="t-h3"><Link href={`/code/${i.slug}`} className="navlink !text-fg hover:!text-signal">{i.title}</Link></h2>
                <span className="t-data shrink-0">{i.category}</span>
              </div>
              <p className="t-small mb-4">{i.description}</p>
              <CodeFrame label={i.label} lines={i.lines} code={i.code} note={i.total > i.lines.length ? `Showing ${i.lines.length} of ${i.total} lines` : undefined} />
              <p className="t-data mt-3">Updated {fmtDate(i.updated)}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="panel flex flex-col items-start gap-4 p-8">
          <p className="t-body">No snippets match that search. Try another word or clear the filters.</p>
          <Button variant="line" size="sm" onClick={() => { setQ(""); setCat("All"); setLang("All"); }}>Clear filters</Button>
        </div>
      )}
    </div>
  );
}
