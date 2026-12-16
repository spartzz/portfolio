import Link from "next/link";
import { Status, Tag, Version } from "@/components/ui";
import { fmtDate, type Project } from "@/content/site";

export function ProjectList({ items }: { items: Project[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((p) => (
        <li key={p.slug}><Link href={`/projects/${p.slug}`} className="group grid gap-x-8 gap-y-4 py-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div>
            <h3 className="t-h3 transition-colors duration-200 group-hover:text-signal">{p.name}</h3>
            <p className="t-body mt-1">{p.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">{p.languages.map((l) => <Tag key={l}>{l}</Tag>)}</div>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 md:justify-end">
            <Status s={p.status} /><Version v={p.version} /><span className="t-data">{fmtDate(p.updated)}</span>
          </div>
        </Link></li>
      ))}
    </ul>
  );
}
