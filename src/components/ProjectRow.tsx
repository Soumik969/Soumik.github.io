import Link from "next/link";
import type { Project } from "@/content/projects";

/** One project in a ruled list: title, people and summary, with the dates and kind on the right. */
export function ProjectRow({ project: p }: { project: Project }) {
  return (
    <Link href={`/projects/${p.slug}/`} className="group grid gap-x-10 gap-y-2 py-7 sm:grid-cols-[minmax(0,1fr)_11rem]">
      <div>
        <h3 className="text-[1.3rem] leading-snug font-medium tracking-[-0.01em] decoration-accent decoration-1 underline-offset-[5px] group-hover:underline">
          {p.title}
        </h3>
        <p className="mt-2 max-w-[62ch] text-muted">{p.summary}</p>
        {p.people.length > 0 && <p className="mt-2 text-[0.95rem]">{p.people.join(", ")}</p>}
      </div>
      <p className="order-first text-[0.95rem] text-muted sm:order-none sm:pt-1">
        <span className="tabular-nums">{p.dates}</span>
        {p.kind && <span className="ml-3 sm:ml-0 sm:block">{p.kind}</span>}
      </p>
    </Link>
  );
}
