import { Button } from "@/components/ui";
import { Rail } from "@/components/rail";
import { FeaturedProject } from "@/components/featured-project";
import { ProjectList } from "@/components/project-list";
import { getProjects, getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Home() {
  const projects = await getProjects();
  const { site, stats } = await getSiteContent();
  const featured = projects.find((p) => p.featured);
  const latest = projects.filter((p) => p !== featured).sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 4);
  return (
    <main id="main">
      <section className="wrap pb-16 pt-20 md:pb-24 md:pt-32">
        <p className="t-data mb-8">{site.role}</p>
        <h1 className="t-display max-w-[15ch]">{site.headline}</h1>
        <div className="mt-12 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <p className="t-lead">{site.intro}</p>
          <div className="flex flex-wrap gap-3">
            <Button href="#work">See the work</Button>
            {site.github && <Button href={site.github} external variant="line">GitHub</Button>}
          </div>
        </div>
        <dl className="mt-20 grid grid-cols-3 border-t border-line">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-1 py-6 pr-4">
              <dt className="t-small">{s.label}</dt>
              <dd className="t-h1">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {featured && <Rail id="work" title="Featured" note="The project I would show you first."><FeaturedProject p={featured} /></Rail>}
      {latest.length > 0 && <Rail title="Latest work" note="Recently shipped or updated."><ProjectList items={latest} /><div className="mt-8"><Button href="/projects" variant="line">All projects</Button></div></Rail>}
    </main>
  );
}
