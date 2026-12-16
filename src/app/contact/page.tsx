import type { Metadata } from "next";
import { Button } from "@/components/ui";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Contact", description: "Get in touch or join the community." };

export default async function ContactPage() {
  const { site } = await getSiteContent();
  const channels = [
    { name: "Discord", text: "Join the community to ask questions, share feedback and hear about new releases.", href: site.discord, cta: "Join the Discord", primary: true },
    { name: "GitHub", text: "Browse the source code, report issues and follow new releases.", href: site.github, cta: "Open GitHub", primary: false },
    { name: "Email", text: "For private questions, bug reports and work enquiries.", href: site.email && `mailto:${site.email}`, cta: site.email, primary: false },
    ...site.socials.map((s) => ({ name: s.label, text: `Follow along on ${s.label}.`, href: s.href, cta: `Open ${s.label}`, primary: false })),
  ].filter((c) => c.href);

  return (
    <main id="main">
      <div className="wrap pb-14 pt-20 md:pt-28">
        <h1 className="t-display">Contact</h1>
        <p className="t-lead mt-6">Questions about a project, something that is not working, or an idea to talk through. Pick whichever channel suits you.</p>
      </div>
      <div className="wrap pb-24">
        <ul className="divide-y divide-line border-y border-line">
          {channels.map((c) => (
            <li key={c.name} className="grid items-center gap-x-8 gap-y-4 py-7 md:grid-cols-[12rem_1fr_auto]">
              <h2 className="t-h2">{c.name}</h2>
              <p className="t-body">{c.text}</p>
              <div><Button href={c.href as string} external={!String(c.href).startsWith("mailto:")} variant={c.primary ? "solid" : "line"}>{c.cta}</Button></div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
