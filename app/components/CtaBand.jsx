// Call to action band: a title, short text and one or two buttons.
import Link from "next/link";
import { ArrowRightIcon } from "./icons";

export default function CtaBand({
  tone = "purple",
  title,
  text,
  primary,
  secondary,
}) {
  // Tone picks the background colour: purple is the default,
  // pink and dark are the other options.
  const bg =
    tone === "pink"
      ? "bg-scaf-pink"
      : tone === "dark"
        ? "bg-scaf-dark"
        : "bg-scaf";
  const primaryBtn =
    tone === "pink"
      ? "bg-white text-scaf hover:bg-purple-50"
      : "bg-scaf-pink text-white hover:bg-scaf-pink-dark";

  return (
    <section className={`${bg} py-14 sm:py-16`}>
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="text-xl font-bold leading-snug text-white sm:text-2xl">
          {title}
        </h2>
        {text && (
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-white/85">
            {text}
          </p>
        )}
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={primary.href}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-bold shadow-lg transition ${primaryBtn}`}
          >
            {primary.label}
            <ArrowRightIcon className="h-5 w-5" />
          </Link>
          {secondary && (
            <Link
              href={secondary.href}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white px-7 py-3 text-base font-bold text-white transition hover:bg-white/10"
            >
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
