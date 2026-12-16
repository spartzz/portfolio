import Link from "next/link";
import { removeSnippet } from "@/app/admin/actions";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { Notice } from "@/components/admin/field";
import { Button } from "@/components/ui";
import { fmtDate } from "@/content/site";
import { getSnippets } from "@/lib/db";
import { languages } from "@/lib/highlight";

export default async function SnippetsAdmin({ searchParams }: { searchParams: Promise<{ saved?: string; deleted?: string }> }) {
  const [sp, items] = await Promise.all([searchParams, getSnippets()]);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4"><h1 className="t-h1">Snippets</h1><Button href="/admin/snippets/new">New snippet</Button></div>
      {(sp.saved || sp.deleted) && <div className="mt-6"><Notice>{sp.saved ? "Snippet saved." : "Snippet deleted."}</Notice></div>}
      {items.length === 0 ? <p className="t-body mt-10">No snippets yet. Add the first one with the button above.</p> : (
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {items.map((s) => (
            <li key={s.slug} className="grid items-center gap-x-6 gap-y-2 py-4 md:grid-cols-[minmax(0,1fr)_auto]">
              <div className="min-w-0">
                <Link href={`/admin/snippets/${s.slug}`} className="t-h3 hover:text-signal">{s.title}</Link>
                <p className="t-data mt-1">{languages[s.language] ?? s.language} · {s.category} · Updated {fmtDate(s.updated)}</p>
              </div>
              <div className="flex items-center gap-5">
                <Link href={`/admin/snippets/${s.slug}`} className="btn btn-line btn-sm">Edit</Link>
                <form action={removeSnippet}><input type="hidden" name="slug" value={s.slug} /><ConfirmButton message={`Delete "${s.title}"? This cannot be undone.`}>Delete</ConfirmButton></form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
