import type { Metadata } from "next";
import { CodeBrowser, type Item } from "@/components/code-browser";
import { getSnippets } from "@/lib/db";

export const dynamic = "force-dynamic";
import { highlight, languages } from "@/lib/highlight";

export const metadata: Metadata = { title: "Code Library", description: "Scripts, snippets and modules I find useful." };

export default async function CodePage() {
  const snippets = await getSnippets();
  const items: Item[] = await Promise.all(snippets.map(async (s) => ({
    ...s, label: languages[s.language] ?? s.language, total: s.code.split("\n").length, lines: await highlight(s.code, s.language, 10),
  })));
  return (
    <main id="main">
      <div className="wrap pb-14 pt-20 md:pt-28">
        <h1 className="t-display">Code Library</h1>
        <p className="t-lead mt-6">Scripts, snippets and modules worth keeping. Copy what you need.</p>
      </div>
      <CodeBrowser items={items} />
    </main>
  );
}
