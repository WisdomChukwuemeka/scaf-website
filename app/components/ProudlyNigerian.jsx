import Image from "next/image";
import Link from "next/link";
import SectionNext from "./SectionNext";
import { ArrowRightIcon } from "./icons";

export default function ProudlyNigerian({ next }) {
  return (
    <section id="proudly-nigerian" className="relative overflow-hidden bg-white py-16 sm:py-20">
      {/* Nigerian flag as a faded background image, so the text stays readable */}
      <Image
        src="/images/nigeria-flag.webp"
        alt=""
        fill
        className="object-cover opacity-[0.14]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-scaf-pink">
          Proudly Nigerian
        </p>
        <h2 className="mt-3 text-xl font-bold leading-snug text-scaf sm:text-2xl">
          Rooted in Port Harcourt. Standing for Nigeria.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
          SCAF works from Port Harcourt, Rivers State, and stands with
          children and adults across Nigeria. This is our home, and these are
          our people.
        </p>
        <div
          className="mt-6 flex items-center justify-center gap-2"
          aria-hidden="true"
        >
          <span className="h-2 w-10 rounded-full bg-[#008751]" />
          <span className="h-2 w-10 rounded-full bg-slate-200" />
          <span className="h-2 w-10 rounded-full bg-[#008751]" />
        </div>
        <Link
          href="/about"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-scaf px-6 py-3 text-sm font-bold text-white transition hover:bg-scaf-dark"
        >
          More about SCAF
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
        {next && <SectionNext href={next.href} label={next.label} />}
      </div>
    </section>
  );
}
