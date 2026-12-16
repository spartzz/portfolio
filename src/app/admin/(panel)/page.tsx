import Link from "next/link";
import { removeProject } from "@/app/admin/actions";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { Button, Status, Version } from "@/components/ui";
import { fmtDate } from "@/content/site";
import { dbConfigured, getProjects } from "@/lib/db";

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ saved?: string; deleted?: string }> }) {
  const sp = await searchParams;
  if (!dbConfigured()) {
    return (
      <div className="panel max-w-2xl space-y-3 p-6">
        <h1 className="t-h2">Connect the database</h1>
        <p className="t-body">The admin needs a Postgres database. In Railway, add a PostgreSQL database to the project and give your portfolio service a <code className="font-mono text-sm">DATABASE_URL</code> variable that points to it. Until then the public site shows sample content.</p>
      </div>
    );
  }
  const projects = await getProjects();
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="t-h1">Projects</h1>
        <Button href="/admin/projects/new">New project</Button>
      </div>
      {(sp.saved || sp.deleted) && <p role="status" className="panel mt-6 p-4 text-sm">{sp.saved ? "Project saved." : "Project deleted."}</p>}
      {projects.length === 0 ? (
        <p className="t-body mt-10">No projects yet. Add the first one with the button above.</p>
      ) : (
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {projects.map((p) => (
            <li key={p.slug} className="grid items-center gap-x-6 gap-y-2 py-4 md:grid-cols-[minmax(0,1fr)_auto]">
              <div className="min-w-0">
                <Link href={`/admin/projects/${p.slug}`} className="t-h3 hover:text-signal">{p.name}</Link>
                <p className="t-data mt-1">{p.category}{p.featured ? " · Featured" : ""} · Updated {fmtDate(p.updated)}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <Status s={p.status} /><Version v={p.version} />
                <Link href={`/admin/projects/${p.slug}`} className="btn btn-line btn-sm">Edit</Link>
                <form action={removeProject}><input type="hidden" name="slug" value={p.slug} /><ConfirmButton message={`Delete "${p.name}"? This cannot be undone.`}>Delete</ConfirmButton></form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
