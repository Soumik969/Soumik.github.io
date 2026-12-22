"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { nav, reducedMotion } from "@/lib/motion";
import { BASE_PATH } from "@/lib/site";

/** Time for all stripes to cover the page; matches .curtain in globals.css. */
const COVER_MS = 380;
/** If the next page has not arrived by then, uncover anyway. */
const GIVE_UP_MS = 4000;

/**
 * Colour stripes that sweep over the content when a link to another page of the site is clicked, and lift off
 * once that page is there. Links work normally without JavaScript, with reduced motion, and in new tabs.
 */
export function PageCurtain() {
  const router = useRouter();
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      if (!link || !link.href || link.target || link.hasAttribute("download")) return;
      const url = new URL(link.href);
      // Pages end in "/"; anything else on this site is a file (a photo or PDF).
      if (url.origin !== location.origin || !url.pathname.endsWith("/") || url.pathname === location.pathname) return;
      const from = location.pathname.slice(BASE_PATH.length);
      const to = url.pathname.slice(BASE_PATH.length);
      if (!url.pathname.startsWith(BASE_PATH) || from.startsWith("/admin") || to.startsWith("/admin") || reducedMotion()) return;

      const el = curtain.current;
      if (!el) return;
      e.preventDefault(); // next/link leaves the navigation to us
      if (el.dataset.phase === "cover") return;
      const href = to + url.search + url.hash;
      nav.arrived = true;
      el.dataset.phase = "cover";
      router.prefetch(href);
      clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        router.push(href);
        timer.current = window.setTimeout(() => (el.dataset.phase = "lift"), GIVE_UP_MS);
      }, COVER_MS);
    };
    // Capture phase: runs before the click handler of next/link.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  useEffect(() => {
    const el = curtain.current;
    if (!el || el.dataset.phase !== "cover") return;
    clearTimeout(timer.current);
    // Two frames, so the new page is painted before it is uncovered.
    requestAnimationFrame(() => requestAnimationFrame(() => (el.dataset.phase = "lift")));
  }, [pathname]);

  return (
    <div ref={curtain} aria-hidden className="curtain">
      <i />
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}
