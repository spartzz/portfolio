import Link from "next/link";
import { Status, Tag, Version } from "@/components/ui";
import type { Project } from "@/content/site";

export function ProjectTile({ p, tall }: { p: Project; tall?: boolean }) {
  return (
    <Link href={`/projects/${p.slug}`} className="panel group flex flex-col overflow-hidden transition-colors duration-200 hover:border-line-hi">
      <div className={`preview-bg relative border-b border-line ${tall ? "min-h-80" : "min-h-44"}`}>
        {p.thumbnail
          ? <img src={p.thumbnail} alt="" className="absolute inset-0 h-full w-full object-cover" />
          : <span aria-hidden className="absolute inset-0 grid place-items-center font-display text-[7rem] leading-none text-line-hi">{p.name[0]}</span>}
      </div>
      <div className="flex flex-col gap-3 p-6">
        <div className="flex items-center gap-4"><Status s={p.status} /><Version v={p.version} /></div>
        <h3 className="t-h2 transition-colors duration-200 group-hover:text-signal">{p.name}</h3>
        <p className="t-body">{p.description}</p>
        <div className="mt-1 flex flex-wrap gap-2">{p.languages.map((l) => <Tag key={l}>{l}</Tag>)}</div>
      </div>
    </Link>
  );
}
