/* eslint-disable @next/next/no-img-element -- static export: plain <img> keeps the base path handling simple */
import { photoPlaces } from "@/content/photos";
import { asset } from "@/lib/site";

/** Three rows of three; the fifth is the one that starts out filling the screen. None of these repeat the highlights below. */
const picks = [
  "luxembourg/20260606-144715",
  "strasbourg/20260711-115222",
  "interlaken/20260725-174801",
  "bruges/20260627-111917",
  "basel/20260712-055614",
  "interlaken/20260725-175338",
  "trier/20260708-1901220",
  "saarburg/20260719-173710",
  "solothurn/20260711-211022",
];

const photos = picks.map((pick) => {
  const photo = photoPlaces.flatMap((p) => p.photos).find((ph) => ph.src === `/photos/${pick}.jpg`);
  if (!photo) throw new Error(`PhotoZoom.tsx: no photo "${pick}"`);
  return photo;
});

/**
 * One photo across the whole window that shrinks into a grid of nine as you scroll. All CSS (.photo-zoom in globals.css),
 * tied to the scroll position; browsers without scroll-driven animations, and reduced motion, show the finished grid.
 */
export function PhotoZoom() {
  return (
    <div className="photo-zoom">
      <div className="photo-zoom-view">
        <div className="photo-zoom-grid">
          {photos.map((ph, i) => (
            <img key={ph.src} src={asset(i === 4 ? ph.src : ph.thumb)} alt={ph.alt} decoding="async" fetchPriority={i === 4 ? "high" : "auto"} />
          ))}
        </div>
      </div>
    </div>
  );
}
