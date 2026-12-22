"use client";

import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { nav } from "@/lib/motion";

/** Fades each page in when the visitor moves to it (.page-in in globals.css). */
export function PageFade({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    nav.arrived = true;
  }, []);

  return (
    <div key={pathname} className="page-in">
      {children}
    </div>
  );
}
