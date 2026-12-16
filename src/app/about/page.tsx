import type { Metadata } from "next";
import { Rail } from "@/components/rail";
import { Tag } from "@/components/ui";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> { return { title: "About", description: (await getSiteContent()).about.intro[0] }; }

export default async function AboutPage() {
  const { about } = await getSiteContent();
  const [lead, ...rest] = about.intro;
  return (
    <main id="main">
      <div className="wrap pb-16 pt-20 md:pt-28">
        <h1 className="t-display">About</h1>
        <p className="t-lead mt-8">{lead}</p>
        {rest.map((p, i) => <p key={i} className="t-body mt-5">{p}</p>)}
      </div>

      <Rail title="Interests">
        <ul className="flex flex-wrap gap-x-10 gap-y-3">{about.interests.map((i) => <li key={i} className="t-h2">{i}</li>)}</ul>
      </Rail>

      <Rail title="Technologies" note="What I work with day to day.">
        <dl className="border-t border-line">
          {about.technologies.map((g) => (
            <div key={g.group} className="grid items-center gap-3 border-b border-line py-5 sm:grid-cols-[10rem_1fr]">
              <dt className="t-small">{g.group}</dt>
              <dd className="flex flex-wrap gap-2">{g.items.map((t) => <Tag key={t}>{t}</Tag>)}</dd>
            </div>
          ))}
        </dl>
      </Rail>

      <Rail title="Philosophy" note="How I approach building things.">
        <div className="grid border-y border-line sm:grid-cols-3">
          {about.philosophy.map((p) => (
            <div key={p.title} className="py-6 sm:border-l sm:border-line sm:px-6 sm:first:border-l-0 sm:first:pl-0">
              <h3 className="t-h2">{p.title}</h3>
              <p className="t-body mt-3">{p.text}</p>
            </div>
          ))}
        </div>
      </Rail>

      <Rail title="Timeline" note="Projects and progress over time.">
        <ol className="space-y-10 border-l border-line-hi pl-8">
          {about.timeline.map((t, i) => (
            <li key={i} className="relative">
              <span aria-hidden className="absolute top-2 h-[11px] w-[11px] -left-[calc(2rem+6px)] rounded-full border border-signal bg-ink" />
              <p className="t-data">{t.date}</p>
              <h3 className="t-h3 mt-1">{t.title}</h3>
              <p className="t-body mt-1">{t.text}</p>
            </li>
          ))}
        </ol>
      </Rail>
      <div className="pb-12" />
    </main>
  );
}
