// Section heading: small pink eyebrow, title and intro text, centred or left aligned.
import { BrandMarkIcon } from "./icons";

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "center",
}) {
  const alignClass = align === "left" ? "text-left" : "text-center";
  const leadClass = align === "left" ? "" : "mx-auto";
  return (
    <div
      className={`${alignClass} max-w-3xl ${align === "center" ? "mx-auto" : ""}`}
    >
      <BrandMarkIcon
        className={`h-7 w-7 text-scaf ${align === "center" ? "mx-auto" : ""}`}
      />
      {eyebrow && (
        <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-scaf-pink sm:text-sm">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 text-xl font-bold leading-snug text-scaf sm:text-2xl">
        {title}
      </h2>
      {lead && (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed text-slate-600 ${leadClass}`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
