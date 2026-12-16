import Link from "next/link";
import { saveProject } from "@/app/admin/actions";
import { Button } from "@/components/ui";
import type { Project } from "@/content/site";

const Field = ({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) => (
  <label className="grid gap-1.5"><span className="t-small">{label}</span>{children}{hint && <span className="t-data">{hint}</span>}</label>
);

export function ProjectForm({ project, categories, error }: { project?: Project; categories: string[]; error?: string }) {
  const today = new Date().toISOString().slice(0, 10);
  return (
    <form action={saveProject} className="grid max-w-3xl gap-6">
      {error && <p role="alert" className="panel p-4 text-sm text-warn">{error}</p>}
      <input type="hidden" name="oldSlug" value={project?.slug ?? ""} />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name"><input className="field" name="name" defaultValue={project?.name} required maxLength={80} /></Field>
        <Field label="Web address (slug)" hint="Used in the page link. Leave empty to create it from the name."><input className="field" name="slug" defaultValue={project?.slug} maxLength={60} /></Field>
      </div>
      <Field label="Short description"><input className="field" name="description" defaultValue={project?.description} maxLength={220} /></Field>
      <Field label="Full description" hint="Separate paragraphs with a blank line."><textarea className="field" name="details" rows={7} defaultValue={project?.details?.join("\n\n")} /></Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Category"><input className="field" name="category" list="cats" defaultValue={project?.category} maxLength={40} /></Field>
        <Field label="Languages" hint="Separate with commas."><input className="field" name="languages" defaultValue={project?.languages.join(", ")} /></Field>
        <Field label="Version"><input className="field" name="version" defaultValue={project?.version ?? "1.0.0"} maxLength={20} /></Field>
        <Field label="Last updated"><input className="field" type="date" name="updated" defaultValue={project?.updated ?? today} /></Field>
        <Field label="Status">
          <select className="field" name="status" defaultValue={project?.status ?? "active"}>
            <option value="active">Active</option><option value="updating">Updating</option><option value="discontinued">Discontinued</option>
          </select>
        </Field>
        <label className="flex items-center gap-3 self-end pb-3"><input type="checkbox" name="featured" defaultChecked={project?.featured} className="h-4 w-4 accent-[var(--color-signal)]" /><span>Featured project</span></label>
      </div>
      <datalist id="cats">{categories.map((c) => <option key={c} value={c} />)}</datalist>
      <div className="grid gap-6 sm:grid-cols-3">
        <Field label="Source code link"><input className="field" type="url" name="source" defaultValue={project?.links.source} placeholder="https://" /></Field>
        <Field label="Download link"><input className="field" type="url" name="download" defaultValue={project?.links.download} placeholder="https://" /></Field>
        <Field label="Live demo link"><input className="field" type="url" name="demo" defaultValue={project?.links.demo} placeholder="https://" /></Field>
      </div>
      <Field label="Thumbnail" hint="PNG, JPEG, WebP or GIF, up to 2 MB.">
        <input className="field pt-2.5 file:mr-3 file:border-0 file:bg-transparent file:text-fg-2" type="file" name="thumbnail" accept="image/png,image/jpeg,image/webp,image/gif" />
      </Field>
      {project?.thumbnail && (
        <div className="flex items-center gap-4">
          <img src={project.thumbnail} alt="Current thumbnail" className="h-20 w-32 rounded-[6px] border border-line-hi object-cover" />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="removeThumb" className="accent-[var(--color-signal)]" />Remove thumbnail</label>
        </div>
      )}
      <div className="flex items-center gap-3 border-t border-line pt-6">
        <Button type="submit">Save project</Button>
        <Link href="/admin" className="btn btn-quiet">Cancel</Link>
      </div>
    </form>
  );
}
