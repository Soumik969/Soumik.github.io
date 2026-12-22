import type { Metadata } from "next";
import Link from "next/link";
import { Decode } from "@/components/Decode";
import { PageHeader } from "@/components/PageHeader";
import { Profile } from "@/components/Profile";
import { profile } from "@/content/profile";
import { publications } from "@/content/publications";

export const metadata: Metadata = { alternates: { canonical: "./" } };

export default function About() {
  const paper = publications[0];

  return (
    <article>
      <PageHeader
        title={
          <>
            <span className="font-bold">
              <Decode text={profile.firstName} onLoad />
            </span>{" "}
            <Decode text={profile.lastName} onLoad offset={profile.firstName.length} />
          </>
        }
      />

      <Profile />

      <div className="prose-page">
        <p>Welcome!</p>
        <p>
          I&apos;m Soumik, an undergraduate in Engineering Physics at{" "}
          <a href={profile.instituteUrl} target="_blank" rel="noopener noreferrer">
            IIT Bombay
          </a>{" "}
          (2023 – 2027), pursuing an Honors in Physics.
        </p>
        <p>{profile.researchInterests}</p>
        <p className="overflow-hidden rounded-lg border border-divider bg-tint px-4 py-3 text-[0.95rem]">
          Our paper{" "}
          <a href={paper.url} target="_blank" rel="noopener noreferrer">
            {paper.title}
          </a>{" "}
          with Prof. Thomas Schmidt&apos;s group (University of Luxembourg) is on arXiv and in revision at Physical Review B.
        </p>
        <p>
          More about my work is on the <Link href="/projects/">Works</Link> page and in my <Link href="/cv/">CV</Link>. When I&apos;m not doing physics, I
          travel and take <Link href="/photos/">photos</Link>.
        </p>
      </div>
    </article>
  );
}
