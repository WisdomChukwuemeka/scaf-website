// Know the Signs: photo cards that help people recognise abuse.
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import SectionNext from "./SectionNext";
import { ArrowRightIcon } from "./icons";

const SIGNS = [
  {
    src: "/images/sign-cannot-speak.webp",
    alt: "A young woman looks down while a hand rests heavily on her shoulder. Text on the image reads: She is never allowed to speak for herself.",
  },
  {
    src: "/images/sign-forced-labour.webp",
    alt: "A tired man sits alone in worn clothes. Text on the image reads: He works every day and is never paid.",
  },
  {
    src: "/images/sign-documents-taken.webp",
    alt: "A young woman stands by a window with empty hands. Text on the image reads: Her passport and phone were taken from her.",
  },
  {
    src: "/images/sign-child-afraid.webp",
    alt: "A young child sits alone in a doorway beside school books. Text on the image reads: A child who is afraid, alone, and never in school.",
  },
  {
    src: "/images/sign-child-labour.webp",
    alt: "A young boy carries a heavy basket of goods through a market. Text on the image reads: A child forced to work instead of going to school.",
  },
];

export default function KnowTheSigns({ showLink = true, next }) {
  return (
    <section id="know-the-signs" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Know the Signs"
          title="Trafficking hides in plain sight. Learn to see it."
          lead="Most victims do not ask for help themselves. Someone has to notice. If any of these sound familiar, speak up. Your call could save a life."
        />
        {/* Sign photo cards: five awareness photos with the warning written on each one */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {SIGNS.map((sign) => (
            <figure
              key={sign.src}
              className="overflow-hidden rounded-3xl shadow-md ring-1 ring-slate-200"
            >
              <Image
                src={sign.src}
                alt={sign.alt}
                width={1920}
                height={1280}
                className="h-auto w-full"
              />
            </figure>
          ))}
        </div>
        {/* Awareness note: these are illustrations, not photos of real victims */}
        <p className="mt-5 text-center text-xs text-slate-500">
          These are awareness illustrations created to help people recognise
          abuse. They are not photos of real victims.
        </p>
        {/* Action buttons: get help or learn all the signs */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/get-help"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-scaf-pink px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-scaf-pink-dark"
          >
            I need help or I want to report
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          {showLink && (
            <Link
              href="/what-is-human-trafficking"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-scaf px-6 py-3 text-sm font-bold text-scaf transition hover:bg-scaf hover:text-white"
            >
              Learn all the signs
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          )}
        </div>
        {next && <SectionNext href={next.href} label={next.label} />}
      </div>
    </section>
  );
}
