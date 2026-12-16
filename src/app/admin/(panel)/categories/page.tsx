import { renameCategory } from "@/app/admin/actions";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { Notice } from "@/components/admin/field";
import { getCategories } from "@/lib/db";

export default async function Categories({ searchParams }: { searchParams: Promise<{ saved?: string; e?: string }> }) {
  const [sp, cats] = await Promise.all([searchParams, getCategories()]);
  return (
    <>
      <h1 className="t-h1">Categories</h1>
      <p className="t-body mt-4">Categories are created when you use them on a project or snippet. Rename one here to change it everywhere. Renaming to a name that already exists merges the two.</p>
      {sp.saved && <div className="mt-6"><Notice>Categories updated.</Notice></div>}
      {sp.e && <p role="alert" className="panel mt-6 p-4 text-sm text-warn">{sp.e}</p>}
      {cats.length === 0 ? <p className="t-body mt-10">No categories yet.</p> : (
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {cats.map((c) => (
            <li key={c.name} className="grid items-center gap-x-6 gap-y-3 py-4 md:grid-cols-[1fr_auto]">
              <div><p className="t-h3">{c.name}</p><p className="t-data mt-1">{c.projects} {c.projects === 1 ? "project" : "projects"} · {c.snippets} {c.snippets === 1 ? "snippet" : "snippets"}</p></div>
              <div className="flex flex-wrap items-center gap-3">
                <form action={renameCategory} className="flex gap-2">
                  <input type="hidden" name="from" value={c.name} />
                  <input className="field !h-[2.125rem] w-44 !text-sm" name="to" defaultValue={c.name} maxLength={40} aria-label={`New name for ${c.name}`} />
                  <button type="submit" className="btn btn-line btn-sm">Rename</button>
                </form>
                {c.name !== "General" && (
                  <form action={renameCategory}><input type="hidden" name="from" value={c.name} /><input type="hidden" name="to" value="General" />
                    <ConfirmButton message={`Move everything in "${c.name}" to General?`}>Remove</ConfirmButton></form>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
