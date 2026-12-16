import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button, Status, Tag, Version } from "@/components/ui";
import { fmtDate, projects } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const facts: [string, React.ReactNode][] = [
    ["Category", p.category], ["Status", <Status key="s" s={p.status} />], ["Version", <Version key="v" v={p.version} />],
    ["Last updated", fmtDate(p.updated)], ["Languages", <span key="l" className="flex flex-wrap justify-end gap-2">{p.languages.map((l) => <Tag key={l}>{l}</Tag>)}</span>],
  ];
  return (
    <main id="main" className="wrap pb-24 pt-12 md:pt-16">
      <Link href="/projects" className="navlink t-data inline-block py-2">Back to projects</Link>
      <h1 className="t-display mt-8 max-w-[18ch]">{p.name}</h1>
      <p className="t-lead mt-6">{p.description}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        {p.links.download && <Button href={p.links.download} external>Download</Button>}
        {p.links.source && <Button href={p.links.source} external variant="line">Source code</Button>}
        {p.links.demo && <Button href={p.links.demo} external variant="quiet">Live demo</Button>}
      </div>

      <div className="preview-bg panel relative mt-14 min-h-72 overflow-hidden md:min-h-[26rem]">
        {p.thumbnail
          ? <img src={p.thumbnail} alt={`${p.name} preview`} className="absolute inset-0 h-full w-full object-cover" />
          : <span aria-hidden className="absolute inset-0 grid place-items-center font-display text-[12rem] leading-none text-line-hi">{p.name[0]}</span>}
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_21rem]">
        <div className="space-y-5">
          {p.details?.map((d, k) => <p key={k} className="t-body">{d}</p>)}
        </div>
        <dl className="border-t border-line">
          {facts.map(([k, v]) => (
            <div key={k} className="flex items-center justify-between gap-6 border-b border-line py-3.5">
              <dt className="t-small">{k}</dt><dd className="text-[0.9375rem] text-fg-2">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      {next.slug !== p.slug && (
        <Link href={`/projects/${next.slug}`} className="group mt-24 block border-t border-line pt-8">
          <span className="t-data">Next project</span>
          <span className="t-h1 mt-2 block transition-colors duration-200 group-hover:text-signal">{next.name}</span>
        </Link>
      )}
    </main>
  );
}
