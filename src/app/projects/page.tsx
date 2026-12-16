import type { Metadata } from "next";
import { ProjectBrowser } from "@/components/project-browser";
import { projects } from "@/content/site";

export const metadata: Metadata = { title: "Projects", description: "Scripts, tools and software I have built." };

export default function ProjectsPage() {
  return (
    <main id="main">
      <div className="wrap pb-14 pt-20 md:pt-28">
        <h1 className="t-display">Projects</h1>
        <p className="t-lead mt-6">Scripts, tools and software. Search by name or language, or filter by category.</p>
      </div>
      <ProjectBrowser projects={projects} />
    </main>
  );
}
