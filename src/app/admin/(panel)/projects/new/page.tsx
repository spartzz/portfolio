import { ProjectForm } from "@/components/admin/project-form";
import { getProjects } from "@/lib/db";

export default async function NewProject({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const [{ e }, all] = await Promise.all([searchParams, getProjects()]);
  return (<><h1 className="t-h1 mb-10">New project</h1><ProjectForm categories={[...new Set(all.map((p) => p.category))]} error={e} /></>);
}
