import { profile } from "@/content/profile";
import { asset } from "@/lib/site";

/** Email, GitHub and CV as plain text links. */
export function SocialLinks() {
  const items = [
    { label: "Email", href: `mailto:${profile.emails.personal}` },
    { label: "GitHub", href: profile.github, external: true },
    { label: "CV", href: asset(profile.cvPath), external: true },
  ];
  return (
    <ul className="flex items-center gap-6">
      {items.map((i) => (
        <li key={i.label}>
          <a href={i.href} {...(i.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="transition-colors hover:text-fg">
            {i.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
