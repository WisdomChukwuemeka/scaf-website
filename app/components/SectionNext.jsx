// Next section button: takes the visitor to the next section on the page.
import Link from "next/link";
import { ArrowDownIcon } from "./icons";

export default function SectionNext({ href, label, light = false }) {
  return (
    <div className="mt-10 text-center">
      <Link
        href={href}
        className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-bold transition ${
          light
            ? "border-white/50 text-white hover:bg-white/10"
            : "border-scaf/25 bg-white text-scaf shadow-sm hover:border-scaf-pink hover:text-scaf-pink"
        }`}
      >
        Next: {label}
        <ArrowDownIcon className="h-4 w-4" />
      </Link>
    </div>
  );
}
