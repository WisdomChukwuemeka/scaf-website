// Footer: mission, quick links, ways to get involved and contact details.
import Image from "next/image";
import Link from "next/link";
import { MailIcon, MapPinIcon, PhoneIcon } from "./icons";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About SCAF" },
  { href: "/what-is-human-trafficking", label: "What is Human Trafficking" },
  { href: "/what-we-do", label: "What We Do" },
  { href: "/volunteers", label: "Volunteers" },
  { href: "/get-help", label: "Get Help" },
  { href: "/donate", label: "Donate" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-scaf-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand and mission */}
          <div>
            <Image
              src="/images/logo/scaf-logo-white-on-purple.png"
              alt="SCAF, Save Children and Adult Foundation"
              width={346}
              height={150}
              className="h-14 w-auto"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
              SCAF is committed to transforming, protecting and obtaining
              justice for children and adults trafficked world wide.
            </p>
          </div>

          {/* Quick links: every page on the site */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-scaf-pink">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ways to get involved: donate, volunteer, learn, get help */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-scaf-pink">
              Get Involved
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/donate" className="transition hover:text-white">
                  Donate to protect a child
                </Link>
              </li>
              <li>
                <Link href="/volunteers" className="transition hover:text-white">
                  Volunteer with SCAF
                </Link>
              </li>
              <li>
                <Link href="/what-we-do" className="transition hover:text-white">
                  See what we do
                </Link>
              </li>
              <li>
                <Link href="/get-help" className="transition hover:text-white">
                  Get help now
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact details: address, phone, email, NAPTIP report box */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-scaf-pink">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex gap-3">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-scaf-pink" />
                <span>
                  #2 Salvation Close, off 114 Rumpokwu Eneka Road, Port
                  Harcourt, Rivers State, Nigeria
                </span>
              </li>
              <li className="flex gap-3">
                <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-scaf-pink" />
                <a href="tel:+2349059987650" className="transition hover:text-white">
                  +234 905 998 7650
                </a>
              </li>
              <li className="flex gap-3">
                <MailIcon className="mt-0.5 h-5 w-5 shrink-0 text-scaf-pink" />
                <a
                  href="mailto:scippra@gmail.com"
                  className="break-all transition hover:text-white"
                >
                  scippra@gmail.com
                </a>
              </li>
            </ul>
            <div className="mt-5 rounded-2xl bg-white/10 p-4">
              <p className="text-sm font-bold">Report trafficking</p>
              <p className="mt-1 text-sm text-white/80">
                NAPTIP toll free line:{" "}
                <a href="tel:627" className="font-bold text-white">
                  627
                </a>{" "}
                or{" "}
                <a href="tel:+2347030000203" className="font-bold text-white">
                  0703 000 0203
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-white/60 sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>© 2026 Save Children and Adult Foundation. All rights reserved.</p>
          <p>Photos on this site are illustrative images created for SCAF.</p>
        </div>
      </div>
    </footer>
  );
}
