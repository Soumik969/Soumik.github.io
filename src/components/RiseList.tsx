"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { nav, reducedMotion } from "@/lib/motion";

/** A <ul> whose items rise into place one after another as they come into view. */
export function RiseList({ className, children }: { className?: string; children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!list.current || reducedMotion()) return;
    let first = true;
    const seen = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting);
      visible.forEach((e, i) => {
        seen.unobserve(e.target);
        // On a fresh load the first items are already on screen: leave them alone.
        if (first && !nav.arrived) return;
        e.target.animate([{ opacity: 0, translate: "0 36px" }, {}], {
          duration: 650,
          delay: (first ? 250 : 0) + i * 80,
          easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
          fill: "backwards",
        });
      });
      first = false;
    });
    for (const item of list.current.children) seen.observe(item);
    return () => seen.disconnect();
  }, []);

  return (
    <ul ref={list} className={className}>
      {children}
    </ul>
  );
}
