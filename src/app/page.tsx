import type { Metadata } from "next";
import Link from "next/link";
import { Decode } from "@/components/Decode";
import { Profile } from "@/components/Profile";
import { profile } from "@/content/profile";
import { publications } from "@/content/publications";

export const metadata: Metadata = { alternates: { canonical: "./" } };

export default function About() {
  const paper = publications[0];

  return (
    <article className="home">
      <h1 className="home-name">
        <span className="block">
          <Decode text={profile.firstName} onLoad />
        </span>{" "}
        <span className="block">
          <Decode text={profile.lastName} onLoad offset={profile.firstName.length} />
        </span>
      </h1>

      <Profile className="home-photo" />

      <div className="home-text prose-page">
        <p>Welcome!</p>
        <p>
          I&apos;m Soumik, an undergraduate in Engineering Physics at{" "}
          <a href={profile.instituteUrl} target="_blank" rel="noopener noreferrer">
            IIT Bombay
          </a>{" "}
          <span className="whitespace-nowrap">(2023 – 2027)</span>, pursuing an Honors in Physics.
        </p>
        <p>{profile.researchInterests}</p>
        <p className="border-y border-divider py-4">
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
