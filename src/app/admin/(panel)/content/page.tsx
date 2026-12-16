import { saveContent } from "@/app/admin/actions";
import { Field, Notice } from "@/components/admin/field";
import { Button } from "@/components/ui";
import { getSiteContent } from "@/lib/db";

const H = ({ children }: { children: React.ReactNode }) => <h2 className="t-h2 border-t border-line pt-8">{children}</h2>;

export default async function ContentAdmin({ searchParams }: { searchParams: Promise<{ saved?: string; e?: string }> }) {
  const [sp, { site, stats, about }] = await Promise.all([searchParams, getSiteContent()]);
  return (
    <>
      <h1 className="t-h1">Site content</h1>
      <p className="t-body mt-4">Everything here appears on the public site as soon as you save. Empty links are hidden.</p>
      <form action={saveContent} className="mt-10 grid max-w-3xl gap-6">
        {sp.saved && <Notice>Site content saved.</Notice>}
        {sp.e && <p role="alert" className="panel p-4 text-sm text-warn">{sp.e}</p>}

        <H>Identity</H>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Name (shown in the header)"><input className="field" name="name" defaultValue={site.name} maxLength={40} required /></Field>
          <Field label="Role"><input className="field" name="role" defaultValue={site.role} maxLength={40} /></Field>
        </div>
        <Field label="Homepage headline"><input className="field" name="headline" defaultValue={site.headline} maxLength={160} /></Field>
        <Field label="Short introduction"><textarea className="field" name="intro" rows={3} defaultValue={site.intro} maxLength={400} /></Field>

        <H>Links</H>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="GitHub profile"><input className="field" type="url" name="github" defaultValue={site.github} placeholder="https://github.com/…" /></Field>
          <Field label="Discord invite"><input className="field" type="url" name="discord" defaultValue={site.discord} placeholder="https://discord.gg/…" /></Field>
          <Field label="Email"><input className="field" type="email" name="email" defaultValue={site.email} /></Field>
        </div>
        <Field label="Other links" hint="One per line: Label | https://link"><textarea className="field" name="socials" rows={3} defaultValue={site.socials.map((s) => `${s.label} | ${s.href}`).join("\n")} /></Field>

        <H>Homepage numbers</H>
        {[0, 1, 2].map((i) => (
          <div key={i} className="grid gap-6 sm:grid-cols-[8rem_1fr]">
            <Field label="Number"><input className="field" name={`sv${i}`} defaultValue={stats[i]?.value} maxLength={12} /></Field>
            <Field label="Label"><input className="field" name={`sl${i}`} defaultValue={stats[i]?.label} maxLength={40} /></Field>
          </div>
        ))}

        <H>About page</H>
        <Field label="Introduction" hint="Separate paragraphs with a blank line. The first one is shown larger."><textarea className="field" name="aIntro" rows={6} defaultValue={about.intro.join("\n\n")} /></Field>
        <Field label="Interests" hint="Separate with commas."><input className="field" name="aInterests" defaultValue={about.interests.join(", ")} /></Field>
        <Field label="Technologies" hint="One group per line: Group: item, item, item"><textarea className="field" name="aTech" rows={4} defaultValue={about.technologies.map((g) => `${g.group}: ${g.items.join(", ")}`).join("\n")} /></Field>
        <Field label="Philosophy" hint="One per line: Title | Text"><textarea className="field" name="aPhil" rows={4} defaultValue={about.philosophy.map((p) => `${p.title} | ${p.text}`).join("\n")} /></Field>
        <Field label="Timeline" hint="One per line: Date | Title | Text"><textarea className="field" name="aTime" rows={5} defaultValue={about.timeline.map((t) => `${t.date} | ${t.title} | ${t.text}`).join("\n")} /></Field>
        <div className="border-t border-line pt-6"><Button type="submit">Save site content</Button></div>
      </form>
    </>
  );
}
