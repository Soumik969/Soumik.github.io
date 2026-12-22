import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ExternalIcon } from "@/components/Icons";
import { PageHeader } from "@/components/PageHeader";
import { RichText } from "@/components/RichText";
import { getProject, projects } from "@/content/projects";
import { asset, isExternal } from "@/lib/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.summary, alternates: { canonical: `projects/${p.slug}/` } };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  const role = p.category === "Research" ? "Supervisor" : "Instructor";
  const meta: [string, string][] = [
    ["Dates", p.dates],
    ...(p.people.length ? [[p.people.length > 1 ? `${role}s` : role, p.people.join(", ")] as [string, string]] : []),
    ...(p.kind ? [[p.category === "Course Projects" ? "Course" : "Type", p.kind] as [string, string]] : []),
    ["Institution", p.institution],
    ...(p.note ? [["Status", p.note] as [string, string]] : []),
  ];

  return (
    <article>
      <PageHeader compact title={p.title} description={p.summary} />

      <div className="grid gap-x-10 gap-y-10 border-t border-divider pt-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <dl className="grid content-start gap-5 sm:grid-cols-2 lg:grid-cols-1">
          {meta.map(([k, v]) => (
            <div key={k}>
              <dt className="text-[0.95rem] text-muted">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        <div className="max-w-[68ch]">
          <ul className="space-y-5">
            {p.details.map((d) => (
              <li key={d}>
                <RichText text={d} />
              </li>
            ))}
          </ul>

          <p className="mt-10 text-[0.95rem] text-muted">Keywords: {p.keywords.join(", ")}</p>

          {p.links && p.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {p.links.map((l) => (
                <a key={l.href} href={isExternal(l.href) ? l.href : asset(l.href)} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  {l.label} <ExternalIcon size={14} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <p className="mt-16">
        <Link href="/projects/" className="link inline-flex items-center gap-2">
          <ArrowLeftIcon size={16} /> All works
        </Link>
      </p>
    </article>
  );
}
