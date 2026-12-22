import Link from "next/link";
import { Fragment } from "react";
import { me, publications } from "@/content/publications";

/** Papers in a ruled list: title, authors (own name set off), venue and links. */
export function PublicationList() {
  return (
    <ol className="divide-y divide-divider border-t border-divider">
      {publications.map((p) => (
        <li key={p.url} className="py-7">
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block max-w-[24ch] text-[1.7rem] leading-[1.15] font-medium tracking-[-0.02em] decoration-accent decoration-1 underline-offset-[6px] hover:underline sm:max-w-[30ch] sm:text-[2.1rem]"
          >
            {p.title}
          </a>
          <p className="mt-4 text-muted">
            {p.authors.map((a, i) => (
              <Fragment key={a}>
                {i > 0 && ", "}
                {a === me ? <strong className="font-medium text-fg">{a}</strong> : a}
              </Fragment>
            ))}
          </p>
          <p className="mt-1 text-muted">
            {p.venue}
            {p.status && <>. {p.status}</>}
          </p>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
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
        </li>
      ))}
    </ol>
  );
}
