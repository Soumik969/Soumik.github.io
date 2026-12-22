/* eslint-disable @next/next/no-img-element -- static export: plain <img> keeps the base path handling simple */
import { profile } from "@/content/profile";
import { asset } from "@/lib/site";

/** Portrait photo that fills whatever box it is given; nothing until a photo is added. */
export function Profile({ className }: { className?: string }) {
  if (!profile.photo) return null;
  return (
    <div className={className}>
      <img
        src={asset(profile.photo)}
        alt={`${profile.name} working on a dilution refrigerator in the lab`}
        width={960}
        height={1280}
        fetchPriority="high"
        className="h-full w-full object-cover"
      />
    </div>
  );
}
