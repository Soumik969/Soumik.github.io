import type { ReactNode } from "react";

/** A page section with its heading in a narrow left column on wide screens. */
export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mb-20 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-x-10">
      <h2 id={id} className="mb-4 text-[1.05rem] font-medium text-accent lg:sticky lg:top-24 lg:mb-0 lg:self-start lg:pt-7">
        {title}
      </h2>
      {children}
    </section>
  );
}
