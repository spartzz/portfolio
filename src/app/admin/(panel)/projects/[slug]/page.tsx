import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/admin/project-form";
import { getProject, getProjects } from "@/lib/db";

export default async function EditProject({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ e?: string }> }) {
  const [{ slug }, { e }] = await Promise.all([params, searchParams]);
  const [project, all] = await Promise.all([getProject(slug), getProjects()]);
  if (!project) notFound();
  return (<><h1 className="t-h1 mb-10">{project.name}</h1><ProjectForm project={project} categories={[...new Set(all.map((p) => p.category))]} error={e} /></>);
}
