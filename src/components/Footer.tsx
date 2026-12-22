import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="page-width mt-24 flex flex-wrap items-center justify-between gap-4 py-8 text-[0.95rem] text-muted">
      <p>© 2026 Soumik Sahoo</p>
      <SocialLinks />
    </footer>
  );
}
