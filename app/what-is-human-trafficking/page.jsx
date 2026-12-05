import PageHero from "../components/PageHero";
import KnowTheSigns from "../components/KnowTheSigns";
import CtaBand from "../components/CtaBand";
import NextPage from "../components/NextPage";
import SectionHeading from "../components/SectionHeading";
import {
  BriefcaseIcon,
  HeartBrokenIcon,
  HomeIcon,
  HammerIcon,
  ChildIcon,
  CheckIcon,
} from "../components/icons";

export const metadata = {
  title: "What is Human Trafficking | SCAF",
  description:
    "Human trafficking involves emotional and physical subjection through forced labour, sexual schemes of innocent individuals with aims of exploiting them for profit. Learn the forms, the signs, including child labour, and what to do.",
};

const FORMS = [
  {
    icon: HammerIcon,
    title: "Forced labour",
    text: "People made to work long hours in farms, homes, building sites and markets, with little or no pay, and no freedom to leave.",
  },
  {
    icon: HeartBrokenIcon,
    title: "Sexual exploitation",
    text: "Children and adults forced into sex for someone else's profit. No one ever agrees to this freely.",
  },
  {
    icon: HomeIcon,
    title: "Domestic servitude",
    text: "People, often young girls, taken to work in a home where they are overworked, unpaid, isolated and sometimes abused.",
  },
  {
    icon: ChildIcon,
    title: "Child labour",
    text: "Children forced to work and mistreated: hawking on the streets, carrying heavy loads, working in farms or homes, instead of going to school and playing like children should.",
  },
  {
    icon: BriefcaseIcon,
    title: "Child trafficking",
    text: "Children taken from their families and moved, sometimes across borders, to be exploited for work or sex.",
  },
];

const MORE_SIGNS = [
  "Not free to come and go as they please",
  "No control over their own documents, phone or money",
  "Afraid, anxious, or always watched by someone else",
  "Injuries, or signs of being hurt",
  "Answers that sound rehearsed, or someone else answers for them",
  "Living where they work, in poor conditions",
  "A child who works long hours and never goes to school",
  "A child who is always tired, hungry or afraid",
];

const MYTHS = [
  {
    myth: "Trafficking only happens in other countries.",
    fact: "It happens everywhere, including here in Nigeria, in cities and in villages.",
  },
  {
    myth: "Victims are always taken by force.",
    fact: "Many are tricked with false promises of a job, school or a better life.",
  },
  {
    myth: "It is always strangers who do it.",
    fact: "It can be someone the victim knows and trusts, even a family friend or relative.",
  },
];

export default function TraffickingPage() {
  return (
    <>
      <PageHero
        eyebrow="What is human trafficking"
        title="Know it. See it. Stop it."
        lead="Human trafficking is when a person is controlled and used by another person for profit. It is a crime, and it is happening around us."
      />

      {/* Definition */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-scaf-pink">
            The definition
          </p>
          <p className="mt-4 text-2xl font-bold leading-snug text-scaf sm:text-3xl">
            &ldquo;Human trafficking involves emotional and physical subjection
            through forced labour, sexual schemes of innocent individuals with
            aims of exploiting them for profit.&rdquo;
          </p>
          <p className="mt-5 text-base leading-relaxed text-slate-600">
            In plain words: a trafficker lies to a person, or to their family,
            with a promise of a job, school or a better life. Then the person
            is controlled, threatened, and made to work or to be used, while
            someone else takes the money. The victim cannot leave, cannot
            speak freely, and often cannot call for help.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            It can happen to a child or an adult, a boy or a girl, rich or
            poor. No one is too careful to be tricked, and no victim is ever
            to blame.
          </p>
        </div>
      </section>

      {/* Forms */}
      <section className="bg-scaf-blush py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The forms it takes"
            title="Trafficking wears many faces"
            lead="It is not one thing. It hides inside work, inside homes, inside promises. These are the forms it takes most often."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FORMS.map((form) => (
              <article
                key={form.title}
                className="rounded-3xl bg-white p-7 shadow-md ring-1 ring-slate-100"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-scaf text-white">
                  <form.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-scaf">
                  {form.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {form.text}
                </p>
              </article>
            ))}
            <article className="flex flex-col justify-center rounded-3xl bg-scaf p-7 text-white shadow-md">
              <h3 className="text-lg font-bold">Child labour is trafficking too</h3>
              <p className="mt-2 text-sm leading-relaxed text-purple-100">
                When a child is forced to work, mistreated and kept out of
                school, that child is being exploited. A child belongs in
                school, not in labour.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Know the Signs */}
      <KnowTheSigns showLink={false} />

      {/* More signs */}
      <section className="bg-scaf-blush py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="More signs to watch for"
            title="One sign may not mean trafficking. Several together should worry you."
          />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {MORE_SIGNS.map((sign) => (
              <li key={sign} className="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-purple-100">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-scaf text-white">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium leading-relaxed text-slate-700">
                  {sign}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-sm leading-relaxed text-slate-600">
            Trust what you see. If something feels wrong, it is better to
            report it and be wrong than to stay silent and be right.
          </p>
        </div>
      </section>

      {/* Myths */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Myths and facts"
            title="What people get wrong about trafficking"
          />
          <div className="mt-10 space-y-4">
            {MYTHS.map((item) => (
              <div
                key={item.myth}
                className="rounded-3xl bg-scaf-blush p-6 ring-1 ring-purple-100 sm:p-7"
              >
                <p className="text-base font-bold text-scaf">
                  Myth: {item.myth}
                </p>
                <p className="mt-2 text-base leading-relaxed text-slate-700">
                  Fact: {item.fact}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        tone="pink"
        title="See something? Say something."
        text="If you suspect trafficking, or a child forced to work, report it. Your call could save a life."
        primary={{ href: "/get-help", label: "Report a case" }}
        secondary={{ href: "/donate", label: "Donate" }}
      />
      <NextPage href="/what-we-do" label="What we do" />
    </>
  );
}
