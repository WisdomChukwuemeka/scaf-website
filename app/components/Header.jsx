// Header: emergency bar, logo, main navigation and the Get Help and Donate buttons.
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CloseIcon, MenuIcon, PhoneIcon } from "./icons";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/what-we-do", label: "What We Do" },
  { href: "/#know-the-signs", label: "Know the Signs" },
  { href: "/our-work", label: "Our Work" },
  { href: "/volunteers", label: "Volunteers" },
  { href: "/get-help", label: "Get Help" },
  { href: "/donate", label: "Donate" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50">
      {/* Emergency bar: 112 and NAPTIP 627, always visible at the top */}
      <div className="bg-scaf text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-xs font-semibold sm:justify-between sm:px-6 sm:text-sm lg:px-8">
          <p className="flex min-w-0 items-center gap-2">
            <PhoneIcon className="h-4 w-4 shrink-0 text-scaf-pink" />
            <span className="truncate">
              In danger now? Call 112. To report trafficking, call NAPTIP 627,
              toll free.
            </span>
          </p>
          <Link
            href="/get-help"
            className="hidden shrink-0 rounded-full bg-scaf-pink px-3 py-1 text-xs font-bold text-white transition hover:bg-scaf-pink-dark sm:block"
          >
            Get Help Now
          </Link>
        </div>
      </div>

      {/* Logo, main menu and action buttons */}
      <div className="border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center" aria-label="SCAF home">
            <Image
              src="/images/logo/scaf-logo-purple-on-white.png"
              alt="SCAF, Save Children and Adult Foundation"
              width={703}
              height={291}
              className="h-11 w-auto sm:h-12"
              priority
            />
          </Link>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition ${
                  pathname === link.href
                    ? "bg-scaf-blush text-scaf"
                    : "text-slate-700 hover:bg-slate-100 hover:text-scaf"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Link
              href="/get-help"
              className="rounded-full border-2 border-scaf px-4 py-2 text-sm font-bold text-scaf transition hover:bg-scaf hover:text-white"
            >
              Get Help
            </Link>
            <Link
              href="/donate"
              className="rounded-full bg-scaf-pink px-5 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-scaf-pink-dark"
            >
              Donate
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-scaf transition hover:bg-scaf-blush xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu: opens under the header on small screens */}
        {open && (
          <nav
            className="border-t border-slate-200 bg-white px-4 pb-6 pt-2 sm:px-6 xl:hidden"
            aria-label="Mobile"
          >
            <ul className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <li key={link.href} className="border-b border-slate-100 last:border-0">
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block py-3 text-base font-semibold ${
                      pathname === link.href ? "text-scaf-pink" : "text-scaf-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                href="/get-help"
                onClick={() => setOpen(false)}
                className="rounded-full border-2 border-scaf px-4 py-3 text-center text-sm font-bold text-scaf"
              >
                Get Help
              </Link>
              <Link
                href="/donate"
                onClick={() => setOpen(false)}
                className="rounded-full bg-scaf-pink px-4 py-3 text-center text-sm font-bold text-white"
              >
                Donate
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
