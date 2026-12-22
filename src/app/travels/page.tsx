import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/Icons";
import { PageHeader } from "@/components/PageHeader";
import { PhotoGallery } from "@/components/PhotoGallery";
import { photoPlaces } from "@/content/photos";

export const metadata: Metadata = {
  title: "Travels",
  description: "Travel photos by Soumik Sahoo from a summer in Europe (Luxembourg, Belgium, France, Germany and Switzerland) and a day in Istanbul.",
  alternates: { canonical: "travels/" },
};

const places = photoPlaces.filter((p) => p.slug !== "food");
const groups = places.map((p) => ({ ...p, meta: `${p.country}, ${p.date}` }));

export default function Travels() {
  return (
    <>
      <PageHeader title="Travels" />
      <nav aria-label="Places" className="">
        <ul className="flex max-w-[52rem] flex-wrap gap-x-6 gap-y-1 text-[1.1rem]">
          {places.map((p) => (
            <li key={p.slug}>
              <a href={`#${p.slug}`} className="text-muted transition-colors hover:text-fg">
                {p.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <PhotoGallery groups={groups} />

      <p className="mt-16 text-[1.25rem]">
        Want to see my cooking skills?{" "}
        <Link href="/food/" className="link inline-flex items-center gap-1.5">
          Let’s have a look <ArrowRightIcon size={14} />
        </Link>
      </p>

      <p className="mt-12">
        <Link href="/photos/" className="link inline-flex items-center gap-2">
          <ArrowLeftIcon size={16} /> Favourite photos
        </Link>
      </p>
    </>
  );
}
