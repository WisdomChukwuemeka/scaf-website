import Image from "next/image";
import Link from "next/link";
import CtaBand from "../components/CtaBand";
import NextPage from "../components/NextPage";
import SectionHeading from "../components/SectionHeading";
import { ArrowRightIcon, CheckIcon } from "../components/icons";

export const metadata = {
  title: "What We Do | SCAF",
  description:
    "What SCAF does: transform, protect and obtain justice for children and adults trafficked world wide, through safe care, counselling, education and legal support.",
};

const PILLARS = [
  {
    image: "/images/children-learning.webp",
    alt: "Children learning together in a bright classroom",
    eyebrow: "Transform",
    title: "Education and skills that rebuild a life",
    text: "Trafficking steals years from a child and a future from an adult. We help give them back, with learning, skills and care that build confidence and hope.",
    points: [
      "School fees, books and uniform so children return to school",
      "Skills training for adults starting again",
      "Care that builds confidence and hope",
    ],
  },
  {
    image: "/images/counselling.webp",
    alt: "A counsellor listening with care to a person in a safe room",
    eyebrow: "Protect",
    title: "Safe care for children and adults escaping abuse",
    text: "Safety comes first. A survivor needs a safe place, a listening ear and steady support before anything else can begin.",
    points: [
      "Safe shelter and a listening ear",
      "Counselling and steady support",
      "Help for families to stay safe together",
    ],
  },
  {
    image: "/images/hope-light.webp",
    alt: "A child and an adult holding hands, walking toward warm light",
    eyebrow: "Obtain Justice",
    title: "Standing with survivors until justice is done",
    text: "Those who exploit others must answer for it. SCAF stands with survivors, helps them report, and walks with them through the search for justice.",
    points: [
      "Legal support and guidance",
      "Help to report to the right authorities",
      "A voice that will not go quiet",
    ],
  },
];

const STEPS = [
  {
    step: "1",
    title: "Listen",
    text: "We listen first, without judgement, and believe what we are told.",
  },
  {
    step: "2",
    title: "Protect",
    text: "We help the person reach safety and the care they need right away.",
  },
  {
    step: "3",
    title: "Restore",
    text: "Counselling, schooling and skills help a survivor heal and grow.",
  },
  {
    step: "4",
    title: "Rebuild",
    text: "A new life takes shape: school, work, family, and freedom.",
  },
];

export default function WhatWeDoPage() {
  return (
    <>
      {/* Heading inside the image, bottom right on desktop */}
      <section className="relative overflow-hidden bg-scaf">
        <div className="relative h-[300px] w-full sm:h-[380px] lg:h-[520px]">
          <Image
            src="/images/hero-family.webp"
            alt="A family safe and smiling together at home"
            fill
            priority
            className="object-cover"
          />
          <div
            className="absolute inset-0 hidden bg-gradient-to-t from-scaf-dark/50 via-transparent to-transparent lg:block"
            aria-hidden="true"
          />
        </div>
        <div className="relative lg:absolute lg:inset-x-0 lg:bottom-8">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-0">
            <div className="rounded-3xl bg-scaf-dark/75 p-6 backdrop-blur-sm sm:p-8 lg:ml-auto lg:max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-scaf-pink-light">
                What we do
              </p>
              <h1 className="mt-3 text-2xl font-bold leading-snug text-white sm:text-3xl">
                From rescue to a new life, we walk with survivors.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-white/90">
                SCAF transforms, protects and obtains justice. Here is how
                that looks in real life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What SCAF does: one section per promise, image and text alternate sides */}
      {PILLARS.map((pillar, index) => (
        <section
          key={pillar.eyebrow}
          className={index % 2 === 0 ? "bg-white py-16 sm:py-20" : "bg-scaf-blush py-16 sm:py-20"}
        >
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <Image
              src={pillar.image}
              alt={pillar.alt}
              width={1920}
              height={1280}
              className={`w-full rounded-3xl object-cover shadow-xl ${index % 2 === 1 ? "lg:order-2" : ""}`}
            />
            <div className={index % 2 === 1 ? "lg:order-1" : ""}>
              <SectionHeading
                align="left"
                eyebrow={pillar.eyebrow}
                title={pillar.title}
                lead={pillar.text}
              />
              <ul className="mt-6 space-y-3">
                {pillar.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-scaf text-white">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    <span className="text-base font-medium text-slate-700">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      {/* How we work */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How we work"
            title="Four steps, one promise: we stay with you"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl bg-scaf-blush p-6 ring-1 ring-purple-100"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-scaf-pink text-base font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-scaf">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="bg-scaf py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-scaf-pink-light">
              In the community
            </p>
            <h2 className="mt-3 text-xl font-bold leading-snug text-white sm:text-2xl">
              Prevention starts before trafficking does
            </h2>
            <p className="mt-4 text-base leading-relaxed text-purple-100">
              SCAF goes into communities and schools to teach children,
              parents and neighbours how trafficking works and how to spot it.
              A community that knows the signs is a community that protects
              its children.
            </p>
            <Link
              href="/volunteers"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-scaf-pink px-6 py-3 text-sm font-bold text-white transition hover:bg-scaf-pink-dark"
            >
              Join us as a volunteer
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <Image
            src="/images/community-outreach.webp"
            alt="Volunteers in purple shirts sharing food and care with mothers and children"
            width={1920}
            height={1280}
            className="w-full rounded-3xl object-cover shadow-xl"
          />
        </div>
      </section>

      <CtaBand
        title="Help SCAF do this work."
        text="Your gift or your time keeps a child safe and moves a survivor toward freedom."
        primary={{ href: "/donate", label: "Donate now" }}
        secondary={{ href: "/volunteers", label: "Volunteer" }}
      />
      <NextPage href="/our-work" label="Our Work" />
    </>
  );
}
