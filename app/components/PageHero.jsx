// Page hero: purple banner with the page eyebrow, title and intro.
import { BrandMarkIcon } from "./icons";

export default function PageHero({ eyebrow, title, lead }) {
  return (
    <section className="relative overflow-hidden bg-scaf">
      {/* Soft pink glows, decoration only */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-scaf-pink/20 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-scaf-pink/10 blur-2xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8">
        <BrandMarkIcon className="mx-auto h-9 w-9 text-white" />
        {eyebrow && (
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-scaf-pink sm:text-sm">
            {eyebrow}
          </p>
        )}
        <h1 className="mx-auto mt-3 max-w-3xl text-2xl font-bold leading-snug text-white sm:text-3xl">
          {title}
        </h1>
        {lead && (
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            {lead}
          </p>
        )}
      </div>
    </section>
  );
}
