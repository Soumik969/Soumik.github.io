"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { cn } from "@/lib/cn";
import { CloseIcon, MenuIcon } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

/** `also`: other sections that count as this item for the active highlight. */
export const navItems: { label: string; href: string; also?: string[] }[] = [
  { label: "About", href: "/" },
  { label: "Works", href: "/projects/" },
  { label: "CV", href: "/cv/" },
  { label: "Photos", href: "/photos/", also: ["/travels/", "/food/"] },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
];

function isActive(pathname: string, href: string, also: string[] = []) {
  const path = pathname.replace(/index\.html$/, "").replace(/\/?$/, "/");
  return href === "/" ? path === "/" : [href, ...also].some((h) => path.startsWith(h));
}

export function Navbar() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const home = isActive(pathname, "/");
  const list = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  // Slide the underline to the current page's link; re-measure when the menu changes size (font loaded, window resized).
  useEffect(() => {
    const place = () => {
      const link = list.current?.querySelector<HTMLElement>('[aria-current="page"]');
      if (!bar.current) return;
      bar.current.style.opacity = link ? "1" : "0";
      if (link) bar.current.style.transform = `translateX(${link.offsetLeft}px) scaleX(${link.offsetWidth})`;
    };
    place();
    const ro = new ResizeObserver(place);
    if (list.current) ro.observe(list.current);
    return () => ro.disconnect();
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 bg-bg">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-accent focus:px-3 focus:py-1.5 focus:text-white dark:focus:text-bg"
      >
        Skip to content
      </a>
      <nav aria-label="Main">
        <div className="page-width flex h-16 items-center justify-between">
          {/* The front page already opens with the name in large type. */}
          {home ? (
            <span />
          ) : (
            <Link href="/" className="font-medium tracking-[-0.01em]">
              {profile.name}
            </Link>
          )}

          <div className="flex items-center gap-1 md:gap-6">
            <ul ref={list} className="relative hidden items-center gap-7 md:flex">
              {navItems.map((item) => {
                const active = isActive(pathname, item.href, item.also);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn("py-2 transition-colors hover:text-fg", active ? "text-fg" : "text-muted")}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <li aria-hidden role="presentation" className="pointer-events-none absolute bottom-0 left-0">
                <span ref={bar} className="block h-px w-px origin-left bg-accent opacity-0 transition-transform duration-500 ease-out" />
              </li>
            </ul>
            <ThemeToggle />
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded text-fg md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>
        </div>

        {open && (
          <ul id="mobile-menu" className="page-width border-b border-divider pt-1 pb-5 md:hidden">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href, item.also);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn("block py-2 text-[1.6rem] leading-tight font-medium tracking-[-0.02em]", active ? "text-accent" : "text-fg")}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </nav>
    </header>
  );
}
