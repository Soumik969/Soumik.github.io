/** `arrived` turns true once the first page has loaded, so entrance effects can tell a fresh load from a move between pages. */
export const nav = { arrived: false };

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
