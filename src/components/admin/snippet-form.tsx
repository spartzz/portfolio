import Link from "next/link";
import { saveSnippet } from "@/app/admin/actions";
import { Field } from "@/components/admin/field";
import { Button } from "@/components/ui";
import type { Snippet } from "@/content/snippets";
import { languages } from "@/lib/highlight";

export function SnippetForm({ snippet, categories, error }: { snippet?: Snippet; categories: string[]; error?: string }) {
  return (
    <form action={saveSnippet} className="grid max-w-3xl gap-6">
      {error && <p role="alert" className="panel p-4 text-sm text-warn">{error}</p>}
      <input type="hidden" name="oldSlug" value={snippet?.slug ?? ""} />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Title"><input className="field" name="title" defaultValue={snippet?.title} required maxLength={80} /></Field>
        <Field label="Web address (slug)" hint="Leave empty to create it from the title."><input className="field" name="slug" defaultValue={snippet?.slug} maxLength={60} /></Field>
      </div>
      <Field label="Description"><input className="field" name="description" defaultValue={snippet?.description} maxLength={220} /></Field>
      <div className="grid gap-6 sm:grid-cols-3">
        <Field label="Language">
          <select className="field" name="language" defaultValue={snippet?.language ?? "typescript"}>
            {Object.entries(languages).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </Field>
        <Field label="Category"><input className="field" name="category" list="cats" defaultValue={snippet?.category} maxLength={40} /></Field>
        <Field label="Last updated"><input className="field" type="date" name="updated" defaultValue={snippet?.updated ?? new Date().toISOString().slice(0, 10)} /></Field>
      </div>
      <datalist id="cats">{categories.map((c) => <option key={c} value={c} />)}</datalist>
      <Field label="Code"><textarea className="field font-mono text-[0.8125rem] leading-6" name="code" rows={16} wrap="off" spellCheck={false} defaultValue={snippet?.code} required /></Field>
      <div className="flex items-center gap-3 border-t border-line pt-6">
        <Button type="submit">Save snippet</Button>
        <Link href="/admin/snippets" className="btn btn-quiet">Cancel</Link>
      </div>
    </form>
  );
}
