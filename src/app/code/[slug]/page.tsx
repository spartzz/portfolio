import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CodeFrame } from "@/components/code-frame";
import { fmtDate } from "@/content/site";
import { snippets } from "@/content/snippets";
import { highlight, languages } from "@/lib/highlight";

export const dynamicParams = false;
export const generateStaticParams = () => snippets.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = snippets.find((x) => x.slug === slug);
  return s ? { title: s.title, description: s.description } : {};
}

export default async function SnippetPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = snippets.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const s = snippets[i];
  const next = snippets[(i + 1) % snippets.length];
  const lines = await highlight(s.code, s.language);
  return (
    <main id="main" className="wrap pb-24 pt-12 md:pt-16">
      <Link href="/code" className="navlink t-data inline-block py-2">Back to Code Library</Link>
      <h1 className="t-display mt-8 max-w-[18ch]">{s.title}</h1>
      <p className="t-lead mt-6">{s.description}</p>
      <p className="t-data mt-6">{s.category} · {languages[s.language] ?? s.language} · Updated {fmtDate(s.updated)}</p>
      <div className="mt-12"><CodeFrame label={languages[s.language] ?? s.language} lines={lines} code={s.code} /></div>
      {next.slug !== s.slug && (
        <Link href={`/code/${next.slug}`} className="group mt-24 block border-t border-line pt-8">
          <span className="t-data">Next snippet</span>
          <span className="t-h1 mt-2 block transition-colors duration-200 group-hover:text-signal">{next.title}</span>
        </Link>
      )}
    </main>
  );
}
