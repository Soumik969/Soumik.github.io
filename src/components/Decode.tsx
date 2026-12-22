"use client";

import { useEffect, useState } from "react";
import { nav, reducedMotion } from "@/lib/motion";

const GLYPHS = "ABCDEFGHJKLMNOPRSTUVXYZabcdeghknopqrsuvxyz#%&*";
const TICK_MS = 35;

/**
 * Text whose letters scramble and settle from left to right. The real letters stay in place (transparent) underneath,
 * so nothing shifts and screen readers get the plain text. `onLoad` also plays it when the site is first opened;
 * otherwise it plays only on arrival from another page.
 */
export function Decode({ text, onLoad = false, offset = 0 }: { text: string; onLoad?: boolean; offset?: number }) {
  // One stand-in per letter, "" once it has settled; null when idle.
  const [glyphs, setGlyphs] = useState<string[] | null>(null);

  useEffect(() => {
    if (reducedMotion() || !(onLoad || nav.arrived)) return;
    let tick = 0;
    const id = setInterval(() => {
      const next = [...text].map((c, i) => (c === " " || tick > 8 + (i + offset) * 1.6 ? "" : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]));
      tick++;
      if (next.some(Boolean)) return setGlyphs(next);
      clearInterval(id);
      setGlyphs(null);
    }, TICK_MS);
    return () => clearInterval(id);
  }, [text, onLoad, offset]);

  if (!glyphs) return text;
  return [...text].map((c, i) =>
    glyphs[i] ? (
      <span key={i} className="relative">
        <span className="opacity-0">{c}</span>
        <span aria-hidden className="absolute inset-0 flex justify-center text-accent">
          {glyphs[i]}
        </span>
      </span>
    ) : (
      <span key={i}>{c}</span>
    ),
  );
}
