import Image from "next/image";
import PageHero from "../components/PageHero";
import ProudlyNigerian from "../components/ProudlyNigerian";
import CtaBand from "../components/CtaBand";
import NextPage from "../components/NextPage";
import SectionHeading from "../components/SectionHeading";
import {
  HeartIcon,
  ShieldIcon,
  ScaleIcon,
  SunIcon,
} from "../components/icons";

export const metadata = {
  title: "About SCAF | Save Children and Adult Foundation",
  description:
    "About the Save Children and Adult Foundation: who we are, what we believe, and our mission to transform, protect and obtain justice for children and adults trafficked world wide.",
};

const THEMES = [
  {
    src: "/images/children-learning.webp",
    alt: "Children learning together in a bright classroom",
    title: "Child",
    text: "Every child deserves safety, schooling and a childhood free from work, fear and abuse.",
  },
  {
    src: "/images/counselling.webp",
    alt: "A counsellor listening with care to a person in a safe room",
    title: "Adult",
    text: "Every adult deserves dignity, a safe place to heal, and the chance to start again.",
  },
  {
    src: "/images/community-outreach.webp",
    alt: "Volunteers in purple shirts sharing food and care with mothers and children",
    title: "Help",
    text: "Help that shows up: in communities, in schools, in homes, wherever a child or adult needs it.",
  },
];

const VALUES = [
  {
    icon: HeartIcon,
    title: "Dignity",
    text: "Every person matters. We treat every survivor with respect, kindness and care.",
  },
  {
    icon: ShieldIcon,
    title: "Protection",
    text: "Safety comes first. We work to keep children and adults safe from harm.",
  },
  {
    icon: ScaleIcon,
    title: "Justice",
    text: "Those who exploit others must answer for it. We stand with survivors until justice is done.",
  },
  {
    icon: SunIcon,
    title: "Hope",
    text: "No story is finished. With care, education and support, a new life is possible.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About SCAF"
        title="We stand with children and adults. Until they are free."
        lead="SCAF is committed to transforming, protecting and obtaining justice for children and adults trafficked world wide."
      />

      {/* Who we are */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Image
            src="/images/community-outreach.webp"
            alt="Volunteers in purple shirts sharing food and care with mothers and children"
            width={1920}
            height={1280}
            className="w-full rounded-3xl object-cover shadow-xl"
          />
          <div>
            <SectionHeading
              align="left"
              eyebrow="Who we are"
              title="A foundation built on one belief: freedom belongs to everyone"
              lead="SCAF, the Save Children and Adult Foundation, works in Port Harcourt and beyond to fight human trafficking and to help the people it hurts."
            />
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              We work in communities, in schools and with families. We raise
              awareness so people can recognise trafficking, we support
              survivors with safe care and counselling, and we help children
              return to school and adults rebuild their lives.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Our name says who we serve: children and adults. Trafficking
              does not choose one age, so neither do we.
            </p>
          </div>
        </div>
      </section>

      {/* Child Adult Help */}
      <section className="bg-scaf-blush py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our heart"
            title="Child. Adult. Help."
            lead="Three words guide everything SCAF does."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {THEMES.map((theme) => (
              <article
                key={theme.title}
                className="overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-slate-100"
              >
                <Image
                  src={theme.src}
                  alt={theme.alt}
                  width={1920}
                  height={1280}
                  className="h-48 w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-scaf">
                    {theme.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {theme.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What we believe"
            title="Four values we never compromise"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="rounded-3xl bg-scaf-blush p-6 ring-1 ring-purple-100"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-scaf text-white">
                  <value.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-scaf">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {value.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission restated */}
      <section className="bg-scaf py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-scaf-pink-light">
            Our mission
          </p>
          <p className="mt-4 text-xl font-bold leading-snug text-white sm:text-2xl">
            &ldquo;SCAF is committed to transforming, protecting and obtaining
            justice for children and adults trafficked world wide.&rdquo;
          </p>
          <p className="mt-5 text-base leading-relaxed text-purple-100">
            That is the promise behind every visit, every call, every lesson
            and every gift. If you share it, join us.
          </p>
        </div>
      </section>

      <ProudlyNigerian next={{ href: "#where-we-are", label: "Where we are" }} />

      {/* Where we are */}
      <section id="where-we-are" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-3xl bg-scaf-blush p-8 text-center ring-1 ring-purple-100 sm:p-10">
            <h2 className="text-xl font-black text-scaf">Where we are</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              #2 Salvation Close, off 114 Rumpokwu Eneka Road, Port Harcourt,
              Rivers State, Nigeria
            </p>
            <p className="mt-2 text-base text-slate-700">
              Call us:{" "}
              <a
                href="tel:+2349059987650"
                className="font-bold text-scaf-pink hover:text-scaf-pink-dark"
              >
                +234 905 998 7650
              </a>
            </p>
            <p className="mt-1 text-base text-slate-700">
              Email:{" "}
              <a
                href="mailto:scippra@gmail.com"
                className="font-bold text-scaf-pink hover:text-scaf-pink-dark"
              >
                scippra@gmail.com
              </a>
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Stand with a child. Stand with an adult. Stand with SCAF."
        text="Give, volunteer, or simply share this page. Every act of help brings someone closer to freedom."
        primary={{ href: "/donate", label: "Donate now" }}
        secondary={{ href: "/contact", label: "Volunteer" }}
      />
      <NextPage href="/what-is-human-trafficking" label="What is human trafficking" />
    </>
  );
}
