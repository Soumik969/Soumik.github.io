/** Shared by the page curtain and the entrance effects. */

/** `arrived` turns true once the visitor has moved between pages with the curtain, so entrance effects know they start hidden behind it. */
export const nav = { arrived: false };

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
