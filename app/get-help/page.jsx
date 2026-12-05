import Image from "next/image";
import Link from "next/link";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import NextPage from "../components/NextPage";
import SectionHeading from "../components/SectionHeading";
import {
  AlertIcon,
  CheckIcon,
  HeartIcon,
  PhoneIcon,
} from "../components/icons";

export const metadata = {
  title: "Get Help | SCAF",
  description:
    "Get help now. If you are in danger call 112. To report trafficking call NAPTIP 627 toll free. Talk to SCAF on +234 905 998 7650. You are not alone.",
};

const EMERGENCY = [
  {
    icon: AlertIcon,
    title: "In danger right now",
    text: "Call the Nigeria emergency number, 112. Do it now, from a safe place if you can.",
    href: "tel:112",
    label: "Call 112 now",
  },
  {
    icon: PhoneIcon,
    title: "Report trafficking",
    text: "NAPTIP toll free line 627, or 0703 000 0203. Report what you saw, even if you are not sure.",
    href: "tel:627",
    label: "Call 627 now",
  },
  {
    icon: HeartIcon,
    title: "Talk to SCAF",
    text: "Call or message us on +234 905 998 7650. We listen, we believe you, and we help.",
    href: "tel:+2349059987650",
    label: "Call SCAF",
  },
];

const IF_IN_DANGER = [
  "Get to a safe place if you can, and stay there.",
  "Call 112 or 627. You do not need to have all the answers.",
  "Tell someone you trust what is happening.",
  "Do not confront the trafficker yourself.",
  "If you can, keep your phone and your documents with you.",
];

const IF_HELPING = [
  "Be patient and kind. A frightened person may not speak at first.",
  "Do not promise what you cannot do.",
  "Do not confront the trafficker. It can put the victim in more danger.",
  "Call NAPTIP 627 or SCAF, and say what you saw.",
  "Write down what you saw: dates, places, what happened.",
];

const WHEN_YOU_REACH_OUT = [
  {
    step: "1",
    title: "We listen",
    text: "Tell us what happened, in your own words, at your own pace.",
  },
  {
    step: "2",
    title: "We believe you",
    text: "You will not be judged. What happened to you is not your fault.",
  },
  {
    step: "3",
    title: "We connect you to safe help",
    text: "Safety, care and the right authorities, as quickly as possible.",
  },
  {
    step: "4",
    title: "We stay with you",
    text: "From the first call to the new life after, SCAF walks with you.",
  },
];

export default function GetHelpPage() {
  return (
    <>
      <PageHero
        eyebrow="Get help"
        title="You are not alone. Help is here."
        lead="If you are in danger now, call for help right away. If you are worried about someone else, speak up. Help is one tap away."
      />

      {/* Emergency cards */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {EMERGENCY.map((card) => (
              <div
                key={card.title}
                className="flex flex-col rounded-3xl bg-scaf-blush p-7 ring-1 ring-purple-100"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-scaf text-white">
                  <card.icon className="h-6 w-6" />
                </span>
                <h2 className="mt-5 text-lg font-bold text-scaf">
                  {card.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {card.text}
                </p>
                <a
                  href={card.href}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-scaf-pink px-6 py-3 text-sm font-bold text-white transition hover:bg-scaf-pink-dark"
                >
                  <PhoneIcon className="h-4 w-4" />
                  {card.label}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety guidance */}
      <section className="bg-scaf-blush py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              align="left"
              eyebrow="If you are in danger"
              title="Stay safe first"
            />
            <ul className="mt-6 space-y-3">
              {IF_IN_DANGER.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-scaf text-white">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <span className="text-base text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="If you are helping someone else"
              title="How to help, safely"
            />
            <ul className="mt-6 space-y-3">
              {IF_HELPING.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-scaf text-white">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <span className="text-base text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What happens */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              align="left"
              eyebrow="What happens next"
              title="What happens when you reach out"
            />
            <div className="mt-8 space-y-5">
              {WHEN_YOU_REACH_OUT.map((item) => (
                <div key={item.step} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-scaf-pink text-base font-bold text-white">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-scaf">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Image
            src="/images/counselling.webp"
            alt="A counsellor listening with care to a person in a safe room"
            width={1920}
            height={1280}
            className="w-full rounded-3xl object-cover shadow-xl"
          />
        </div>
      </section>

      <CtaBand
        tone="pink"
        title="You can also help by giving."
        text="Your gift helps SCAF reach the next person who needs help."
        primary={{ href: "/donate", label: "Donate now" }}
        secondary={{ href: "/what-is-human-trafficking", label: "Learn the signs" }}
      />
      <NextPage href="/donate" label="Donate" />
    </>
  );
}
