import { Button, Status, Tag, Version } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import type { Project } from "@/content/site";

export function FeaturedProject({ p }: { p: Project }) {
  return (
    <Reveal>
      <article className="panel grid overflow-hidden lg:grid-cols-[5fr_7fr]">
        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <div className="flex items-center gap-4"><Status s={p.status} /><Version v={p.version} /></div>
          <h3 className="t-h1">{p.name}</h3>
          <p className="t-body">{p.description}</p>
          <div className="flex flex-wrap gap-2">{p.languages.map((l) => <Tag key={l}>{l}</Tag>)}</div>
          <div className="mt-auto flex flex-wrap gap-3 pt-4">
            <Button href={`/projects/${p.slug}`} variant={p.links.download ? "line" : "solid"}>Details</Button>
            {p.links.download && <Button href={p.links.download} external>Download</Button>}
            {p.links.source && <Button href={p.links.source} external variant="line">Source</Button>}
            {p.links.demo && <Button href={p.links.demo} external variant="quiet">Live demo</Button>}
          </div>
        </div>
        <div className="preview-bg relative min-h-64 border-t border-line lg:border-l lg:border-t-0">
          {p.thumbnail
            ? <img src={p.thumbnail} alt={`${p.name} preview`} className="absolute inset-0 h-full w-full object-cover" />
            : <span aria-hidden className="absolute inset-0 grid place-items-center font-display text-[9rem] leading-none text-line-hi">{p.name[0]}</span>}
        </div>
      </article>
    </Reveal>
  );
}
