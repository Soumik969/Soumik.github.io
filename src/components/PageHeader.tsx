import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Decode } from "./Decode";

/** Page title + one-line description. `compact` is for long titles (project pages, posts). */
export function PageHeader({ title, description, compact = false }: { title: ReactNode; description?: ReactNode; compact?: boolean }) {
  return (
    <header className={compact ? "pt-12 pb-10 sm:pt-20 sm:pb-14" : "pt-12 pb-8 sm:pt-20 sm:pb-12"}>
      <h1
        className={cn(
          "font-medium tracking-[-0.035em]",
          compact ? "max-w-[22ch] text-[2.1rem] leading-[1.08] sm:text-[3.25rem]" : "text-[3.25rem] leading-none sm:text-[5rem]",
        )}
      >
        {typeof title === "string" && !compact ? <Decode text={title} /> : title}
      </h1>
      {description && <p className="mt-5 max-w-[58ch] text-[1.1rem] text-muted">{description}</p>}
    </header>
  );
}
