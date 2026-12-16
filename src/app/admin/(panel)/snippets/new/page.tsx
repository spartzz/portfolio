import { SnippetForm } from "@/components/admin/snippet-form";
import { getCategories } from "@/lib/db";

export default async function NewSnippet({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const [{ e }, cats] = await Promise.all([searchParams, getCategories()]);
  return (<><h1 className="t-h1 mb-10">New snippet</h1><SnippetForm categories={cats.map((c) => c.name)} error={e} /></>);
}
