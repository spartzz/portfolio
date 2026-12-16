import { getSiteContent } from "@/lib/db";

export async function SiteFooter() {
  const { site } = await getSiteContent();
  const links = [
    { label: "GitHub", href: site.github },
    { label: "Discord", href: site.discord },
    { label: "Email", href: site.email && `mailto:${site.email}` },
    ...site.socials,
  ].filter((l) => l.href);
  return (
    <footer id="contact" className="border-t border-line">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1fr_auto] md:py-24">
        <div>
          <h2 className="t-h1">Have something in mind?</h2>
          <p className="t-body mt-4">Questions about a project, a bug to report, or work to talk about. Reach me on any of these.</p>
        </div>
        <ul className="flex flex-col gap-3 text-[1.0625rem]">
          {links.map((l) => (
            <li key={l.label}><a className="navlink" href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{l.label}</a></li>
          ))}
        </ul>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-2 border-t border-line py-6 t-data">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>{site.role}</span>
      </div>
    </footer>
  );
}
