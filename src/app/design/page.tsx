import type { Metadata } from "next";
import { Button, Tag, Status, Version } from "@/components/ui";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = { title: "Design system", robots: { index: false } };

const colors = [
  ["ink", "#08090c", "Page background"], ["raise", "#0d1016", "Panels, code frames"], ["panel", "#131720", "Hover and pressed surfaces"],
  ["line", "#1c212c", "Hairlines and dividers"], ["line-hi", "#2c3445", "Borders on controls"],
  ["fg", "#e9ebf1", "Headings, primary button"], ["fg-2", "#a6adbd", "Body copy"], ["fg-3", "#6c7388", "Metadata"],
  ["signal", "#86a2ff", "Focus, links, current page. The only blue"],
];
const scale = [["t-display", "Built to be used", "Hero only"], ["t-h1", "Project name", "Page titles"], ["t-h2", "Latest work", "Section titles"], ["t-h3", "Release notes", "Item titles"]];

function Section({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <section className="rail">
      <header className="lg:sticky lg:top-8 lg:self-start">
        <h2 className="t-h2">{title}</h2>
        <p className="t-small mt-2 max-w-[28ch]">{note}</p>
      </header>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default function DesignSystem() {
  return (
    <main>
      <div className="wrap pt-24 pb-16">
        <p className="t-data mb-6">Internal reference. Not linked from the site.</p>
        <h1 className="t-display">Design system</h1>
        <p className="t-lead mt-8">Near-black surfaces, hairline structure, one quiet blue, and a serif voice for titles. Everything below is built from these tokens.</p>
      </div>

      <div className="wrap">
        <Section title="Colour" note="Surfaces step up in tiny increments. Blue appears only where something is interactive or current.">
          <ul className="panel divide-y divide-line overflow-hidden">
            {colors.map(([n, hex, role]) => (
              <li key={n} className="grid grid-cols-[3.5rem_1fr] items-center gap-4 p-3 sm:grid-cols-[3.5rem_8rem_6rem_1fr]">
                <span className="h-9 rounded-[4px] border border-line-hi" style={{ background: hex }} />
                <span className="t-h3">{n}</span>
                <span className="t-data font-[family-name:var(--font-mono)]">{hex}</span>
                <span className="t-small col-span-2 sm:col-span-1">{role}</span>
              </li>
            ))}
          </ul>
          <p className="t-small mt-4">Status: <span className="status ml-2">Ok #7cc9a0</span> <span className="status ml-4" data-s="updating">Warn #d9b45f</span> <span className="status ml-4" data-s="discontinued">Off #8a8f9e</span></p>
        </Section>

        <Section title="Typography" note="Instrument Serif for titles, Schibsted Grotesk for interface and reading, JetBrains Mono for code only.">
          <div className="divide-y divide-line">
            {scale.map(([c, s, use]) => (
              <div key={c} className="flex flex-wrap items-baseline justify-between gap-x-8 py-5">
                <span className={`${c} max-w-full break-words`}>{s}</span>
                <span className="t-data">{c.replace("t-", "")} · {use}</span>
              </div>
            ))}
          </div>
          <p className="t-body mt-8">Body copy sits at 62 characters per line in a muted grey, so headings carry the weight. Small data like dates, sizes and counts uses tabular figures: 2026-12-15, 1,284 downloads, 48 KB.</p>
        </Section>

        <Section title="Controls" note="Solid is off-white, not blue. It is reserved for the one action that matters on a screen.">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Download</Button><Button variant="line">View source</Button><Button variant="quiet">Live demo</Button>
            <Button size="sm">Download</Button><Button size="sm" variant="line">Copy</Button><Button disabled>Unavailable</Button>
          </div>
          <div className="mt-8 grid max-w-xl gap-3 sm:grid-cols-[1fr_auto]">
            <input className="field" type="search" placeholder="Search projects" aria-label="Search projects" />
            <Button variant="line">Filter</Button>
          </div>
        </Section>

        <Section title="Project metadata" note="Status is a dot. Version is monospace. Languages are plain chips.">
          <div className="panel flex flex-wrap items-center gap-x-6 gap-y-3 p-5">
            <Status s="active" /><Status s="updating" /><Status s="discontinued" />
            <span className="h-4 w-px bg-line-hi" />
            <Version v="2.4.1" /><Tag>TypeScript</Tag><Tag>Python</Tag><Tag>Lua</Tag>
            <span className="t-data">Updated 12 Dec 2026</span>
          </div>
        </Section>

        <Section title="Code frame" note="The container used in the Code Library. Syntax colours are tokens too.">
          <figure className="panel overflow-hidden">
            <figcaption className="flex items-center justify-between border-b border-line px-4 py-2.5">
              <span className="t-data font-[family-name:var(--font-mono)]">debounce.ts</span>
              <Tag mono>TypeScript</Tag>
            </figcaption>
            <pre className="t-code overflow-x-auto p-4"><code>
<span className="tk-com">{"// Delay a call until input has settled"}</span>{"\n"}
<span className="tk-kw">export function</span> <span className="tk-fn">debounce</span><span className="tk-p">{"<"}</span>T <span className="tk-kw">extends</span> <span className="tk-p">(...a: any[]) =&gt; void{">"}(</span>fn: T, ms = <span className="tk-num">200</span><span className="tk-p">) {"{"}</span>{"\n"}
{"  "}<span className="tk-kw">let</span> id: <span className="tk-fn">ReturnType</span><span className="tk-p">{"<"}</span><span className="tk-kw">typeof</span> setTimeout<span className="tk-p">{">"}</span>;{"\n"}
{"  "}<span className="tk-kw">return</span> <span className="tk-p">((</span>...args<span className="tk-p">) =&gt; {"{"}</span> clearTimeout(id); id = setTimeout(() =&gt; fn(...args), ms); <span className="tk-p">{"}"}) </span><span className="tk-kw">as</span> T;{"\n"}
<span className="tk-p">{"}"}</span>
            </code></pre>
          </figure>
        </Section>

        <Section title="Motion" note="Things move when the person acts. One fade on scroll for content, nothing else on its own.">
          <dl className="grid max-w-md grid-cols-[8rem_1fr] gap-y-2 t-small">
            <dt>Hover, focus</dt><dd className="t-data">180ms · ease-out</dd>
            <dt>Press</dt><dd className="t-data">120ms · 1px down</dd>
            <dt>Reveal</dt><dd className="t-data">700ms · ease-out · 10px</dd>
            <dt>Reduced motion</dt><dd className="t-data">All transitions off</dd>
          </dl>
          <Reveal className="panel mt-8 max-w-md p-5"><p className="t-body">This panel fades in once when it enters the viewport.</p></Reveal>
        </Section>
      </div>
    </main>
  );
}
