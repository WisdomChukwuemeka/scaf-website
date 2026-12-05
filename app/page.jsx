import Image from "next/image";
import Link from "next/link";
import KnowTheSigns from "./components/KnowTheSigns";
import ProudlyNigerian from "./components/ProudlyNigerian";
import CtaBand from "./components/CtaBand";
import SectionNext from "./components/SectionNext";
import NextPage from "./components/NextPage";
import HeroSlideshow from "./components/HeroSlideshow";
import HeroTypewriter from "./components/HeroTypewriter";
import SectionHeading from "./components/SectionHeading";
import {
  ArrowRightIcon,
  HeartIcon,
  ShieldIcon,
  ScaleIcon,
  PhoneIcon,
  CheckIcon,
} from "./components/icons";

export const metadata = {
  title: "SCAF | Save Children and Adult Foundation",
  description:
    "SCAF is committed to transforming, protecting and obtaining justice for children and adults trafficked world wide. Learn the signs, get help, donate, volunteer.",
};

const PILLARS = [
  {
    icon: HeartIcon,
    title: "Transform",
    text: "Education, skills and steady care that help survivors rebuild their lives and stand on their own again.",
  },
  {
    icon: ShieldIcon,
    title: "Protect",
    text: "Safe shelter, counselling and support for children and adults escaping abuse and exploitation.",
  },
  {
    icon: ScaleIcon,
    title: "Obtain Justice",
    text: "Legal support and a voice that stands with survivors until justice is done.",
  },
];

const WHAT_WE_DO = [
  "Safe care and counselling for survivors",
  "Schooling and skills for children",
  "Legal support to seek justice",
  "Community outreach and awareness",
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-scaf">
        <HeroSlideshow />
        <div
          className="absolute inset-0 bg-scaf-dark/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-scaf-dark/40 via-scaf-dark/35 to-scaf-dark/25"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24 lg:px-8">
          <div className="max-w-2xl animate-fade-up text-center [text-shadow:0_2px_16px_rgba(0,0,0,0.55)] lg:text-left">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-scaf-pink-light">
              Save Children and Adult Foundation
            </p>
            <div className="mt-4">
              <HeroTypewriter />
            </div>
            <p className="mt-5 text-lg font-bold leading-relaxed text-white">
              &ldquo;SCAF is committed to transforming, protecting and
              obtaining justice for children and adults trafficked world
              wide.&rdquo;
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="/donate"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-scaf-pink px-7 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-scaf-pink-dark"
              >
                Donate now
                <ArrowRightIcon className="h-5 w-5" />
              </Link>
              <Link
                href="/get-help"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-bold text-scaf shadow-lg transition hover:bg-purple-50"
              >
                Get help now
              </Link>
              <Link
                href="#know-the-signs"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white px-7 py-3.5 text-base font-bold text-white transition hover:bg-white/10"
              >
                Know the signs
              </Link>
            </div>
            <p className="mt-6 text-base font-bold text-white">
              Based in Port Harcourt, Nigeria. Help is free and open to
              everyone.
            </p>
            <svg
              className="mx-auto mt-5 block lg:mx-0"
              width="150"
              height="34"
              viewBox="0 0 150 34"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 6c14 15 38 24 69 24S130 21 144 6"
                stroke="#ff3399"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <circle cx="75" cy="7" r="4.5" fill="#ff7abd" />
            </svg>
            <p className="mt-5 flex items-center justify-center gap-2 text-sm font-bold text-white lg:justify-start">
              <PhoneIcon className="h-4 w-4 shrink-0 text-scaf-pink-light" />
              Report trafficking: call NAPTIP 627, toll free, any time.
            </p>
          </div>
        </div>
        <div className="relative px-4 pb-10">
          <SectionNext href="#mission" label="Our mission" light />
        </div>
      </section>

      {/* Mission */}
      <section id="mission" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-scaf-pink">
            Our mission
          </p>
          <p className="mt-4 text-xl font-bold leading-snug text-scaf sm:text-2xl">
            &ldquo;SCAF is committed to transforming, protecting and obtaining
            justice for children and adults trafficked world wide.&rdquo;
          </p>
          <p className="mt-5 text-base leading-relaxed text-slate-600">
            Human trafficking steals freedom from children and adults. SCAF
            exists to give it back, through rescue, safe care, education and
            justice, so that every survivor can live free and full.
          </p>
          <SectionNext href="#what-scaf-does" label="What SCAF does" />
        </div>
      </section>

      {/* Pillars */}
      <section id="what-scaf-does" className="bg-scaf-blush py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What SCAF does"
            title="Three promises to every survivor"
            lead="Everything we do rests on three words: transform, protect, obtain justice."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-3xl bg-white p-7 shadow-md ring-1 ring-slate-100"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-scaf text-white">
                  <pillar.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-scaf">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {pillar.text}
                </p>
                <Link
                  href="/what-we-do"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-scaf-pink hover:text-scaf-pink-dark"
                >
                  Learn more
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
          <SectionNext href="#what-is-trafficking" label="What is human trafficking" />
        </div>
      </section>

      {/* What is trafficking teaser */}
      <section id="what-is-trafficking" className="bg-scaf-dark py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Image
            src="/images/hope-light.webp"
            alt="A child and an adult holding hands, walking toward warm light"
            width={1920}
            height={1280}
            className="w-full rounded-3xl object-cover shadow-xl"
          />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-scaf-pink-light">
              What is human trafficking
            </p>
            <h2 className="mt-3 text-2xl font-black leading-tight text-white">
              It is closer than you think.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-purple-100">
              &ldquo;Human trafficking involves emotional and physical
              subjection through forced labour, sexual schemes of innocent
              individuals with aims of exploiting them for profit.&rdquo;
            </p>
            <p className="mt-4 text-base leading-relaxed text-purple-100">
              It happens in cities and in villages, to children and to adults.
              Knowing what it looks like is the first step to stopping it.
            </p>
            <Link
              href="/what-is-human-trafficking"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-scaf-pink px-6 py-3 text-sm font-bold text-white transition hover:bg-scaf-pink-dark"
            >
              Learn what trafficking is
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <SectionNext href="#know-the-signs" label="Know the signs" light />
          </div>
        </div>
      </section>

      {/* Know the Signs */}
      <KnowTheSigns next={{ href: "#what-we-do", label: "What we do" }} />

      {/* What we do preview */}
      <section id="what-we-do" className="bg-scaf-blush py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              align="left"
              eyebrow="What we do"
              title="We walk with survivors, from rescue to a new life"
              lead="From the first call for help to the day a survivor stands on their own, SCAF is there."
            />
            <ul className="mt-6 space-y-3">
              {WHAT_WE_DO.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-scaf text-white">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <span className="text-base font-medium text-slate-700">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/what-we-do"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-scaf px-6 py-3 text-sm font-bold text-white transition hover:bg-scaf-dark"
            >
              See all we do
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <Image
            src="/images/counselling.webp"
            alt="A counsellor listening with care to a person in a safe room"
            width={1920}
            height={1280}
            className="w-full rounded-3xl object-cover shadow-xl"
          />
        </div>
        <SectionNext href="#proudly-nigerian" label="Proudly Nigerian" />
      </section>

      <ProudlyNigerian next={{ href: "#donate", label: "Donate" }} />

      {/* Donate band */}
      <section id="donate" className="bg-scaf-pink py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-2xl font-black leading-tight text-white">
              Your gift puts a child back in school.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-pink-50">
              A gift to SCAF helps provide safe shelter, counselling, school
              fees and the care a survivor needs to heal. Give once, or give
              every month. Every gift matters.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/donate"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-bold text-scaf shadow-lg transition hover:bg-purple-50"
              >
                Donate now
                <ArrowRightIcon className="h-5 w-5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white px-7 py-3.5 text-base font-bold text-white transition hover:bg-white/10"
              >
                Become a volunteer
              </Link>
            </div>
          </div>
          <Image
            src="/images/children-learning.webp"
            alt="Children learning together in a bright classroom"
            width={1920}
            height={1280}
            className="w-full rounded-3xl object-cover shadow-xl"
          />
        </div>
        <SectionNext href="#get-help" label="Get help" light />
      </section>

      <div id="get-help">
        <CtaBand
          title="If you or someone you know needs help, you are not alone."
          text="Call NAPTIP 627, toll free, or reach SCAF directly. Help is one tap away, any time."
          primary={{ href: "/get-help", label: "Get help now" }}
          secondary={{ href: "/donate", label: "Donate" }}
        />
      </div>
      <NextPage href="/about" label="About SCAF" />
    </>
  );
}
