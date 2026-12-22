import Link from "next/link";
import { me, publications } from "@/content/publications";
import { Fragment } from "react";

/** Numbered list of papers: title, authors (own name in bold), venue and links. */
export function PublicationList() {
  return (
    <ol className="space-y-5">
      {publications.map((p) => (
        <li key={p.url} className="grid grid-cols-[auto_1fr] gap-x-3">
          <span className="pt-0.5 text-sm text-muted tabular-nums">[{p.year}]</span>
          <div>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="font-medium transition-colors hover:text-accent">
              {p.title}
            </a>
            <p className="mt-1 text-[0.95rem] text-fg/85">
              {p.authors.map((a, i) => (
                <Fragment key={a}>
                  {i > 0 && ", "}
                  {a === me ? <strong className="font-semibold">{a}</strong> : a}
                </Fragment>
              ))}
            </p>
            <p className="mt-0.5 text-sm text-muted">
              <em>{p.venue}</em>
              {p.status && <> · {p.status}</>}
            </p>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="link">
                arXiv
              </a>
              {p.pdf && (
                <a href={p.pdf} target="_blank" rel="noopener noreferrer" className="link">
                  PDF
                </a>
              )}
              {p.project && (
                <Link href={`/projects/${p.project}/`} className="link">
                  Project
                </Link>
              )}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
