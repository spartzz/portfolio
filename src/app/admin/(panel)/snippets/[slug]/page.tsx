import { notFound } from "next/navigation";
import { SnippetForm } from "@/components/admin/snippet-form";
import { getCategories, getSnippet } from "@/lib/db";

export default async function EditSnippet({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ e?: string }> }) {
  const [{ slug }, { e }] = await Promise.all([params, searchParams]);
  const [snippet, cats] = await Promise.all([getSnippet(slug), getCategories()]);
  if (!snippet) notFound();
  return (<><h1 className="t-h1 mb-10">{snippet.title}</h1><SnippetForm snippet={snippet} categories={cats.map((c) => c.name)} error={e} /></>);
}
