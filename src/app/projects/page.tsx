import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { PublicationList } from "@/components/PublicationList";
import { RiseList } from "@/components/RiseList";
import { projectCategories, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Works",
  description: "Publications, research and course projects by Soumik Sahoo.",
  alternates: { canonical: "projects/" },
};

export default function Works() {
  return (
    <>
      <PageHeader title="Works" />
      <section aria-labelledby="cat-publications" className="mb-12">
        <h2 id="cat-publications" className="mb-6 border-b border-divider pb-2 text-right text-[1.5rem] leading-tight font-light text-muted">
          Publications
        </h2>
        <PublicationList />
      </section>
      {projectCategories.map((cat) => (
        <section key={cat} aria-labelledby={`cat-${cat.toLowerCase().replace(/\s+/g, "-")}`} className="mb-12">
          <h2
            id={`cat-${cat.toLowerCase().replace(/\s+/g, "-")}`}
            className="mb-6 border-b border-divider pb-2 text-right text-[1.5rem] leading-tight font-light text-muted"
          >
            {cat}
          </h2>
          <RiseList className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects
              .filter((p) => p.category === cat)
              .map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={p} />
                </li>
              ))}
          </RiseList>
        </section>
      ))}
    </>
  );
}
