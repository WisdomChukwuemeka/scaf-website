// Next page button: takes the visitor to the next page in the flow.
import Link from "next/link";
import { ArrowRightIcon } from "./icons";

export default function NextPage({ href, label }) {
  return (
    <div className="bg-white py-8">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <Link
          href={href}
          className="inline-flex items-center gap-2 rounded-full border-2 border-scaf px-6 py-3 text-sm font-bold text-scaf transition hover:bg-scaf hover:text-white"
        >
          Next: {label}
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
