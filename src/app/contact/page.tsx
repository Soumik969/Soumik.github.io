import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { profile } from "@/content/profile";
import { asset } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to get in touch with Soumik Sahoo.",
  alternates: { canonical: "contact/" },
};

export default function Contact() {
  const rows = [
    { label: "Personal email", text: profile.emails.personal, href: `mailto:${profile.emails.personal}` },
    { label: "Academic email", text: profile.emails.academic, href: `mailto:${profile.emails.academic}` },
    { label: "GitHub", text: `github.com/${profile.githubHandle}`, href: profile.github, external: true },
    { label: "CV", text: "Download (PDF)", href: asset(profile.cvPath), external: true },
  ];

  return (
    <>
      <PageHeader title="Contact" />
      <p className="mb-12 max-w-[58ch] text-[1.1rem]">
        I’m always happy to talk about research, projects or collaborations, especially around quantum devices and topological systems. Email is the quickest
        way to reach me.
      </p>
      <dl className="divide-y divide-divider border-y border-divider">
        {rows.map((r) => (
          <div key={r.label} className="grid gap-x-10 gap-y-1 py-5 sm:grid-cols-[13rem_minmax(0,1fr)] sm:items-baseline">
            <dt className="text-muted">{r.label}</dt>
            <dd>
              <a
                href={r.href}
                {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="link text-[1.2rem] tracking-[-0.01em] break-words sm:text-[1.6rem]"
              >
                {r.text}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
