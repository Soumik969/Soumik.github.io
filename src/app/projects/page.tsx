import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProjectRow } from "@/components/ProjectRow";
import { PublicationList } from "@/components/PublicationList";
import { RiseList } from "@/components/RiseList";
import { Section } from "@/components/Section";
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
      <Section id="cat-publications" title="Publications">
        <PublicationList />
      </Section>
      {projectCategories.map((cat) => (
        <Section key={cat} id={`cat-${cat.toLowerCase().replace(/\s+/g, "-")}`} title={cat}>
          <RiseList className="divide-y divide-divider border-t border-divider">
            {projects
              .filter((p) => p.category === cat)
              .map((p) => (
                <li key={p.slug}>
                  <ProjectRow project={p} />
                </li>
              ))}
          </RiseList>
        </Section>
      ))}
    </>
  );
}
