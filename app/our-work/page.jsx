// Our Work page: outreach, counselling and children back to learning, plus the Proudly Nigerian band.
import Image from "next/image";
import PageHero from "../components/PageHero";
import ProudlyNigerian from "../components/ProudlyNigerian";
import NextPage from "../components/NextPage";

export const metadata = {
  title: "Our Work | SCAF",
  description:
    "See SCAF's work in the community: outreach, counselling and support, and children back to learning in Port Harcourt, Nigeria.",
};

const WORK = [
  {
    image: "/images/community-outreach.webp",
    alt: "SCAF volunteers in purple shirts talking with people in the community",
    title: "Community outreach",
    text: "We go out to meet people where they are, teaching families how trafficking works, how recruiters operate, and how to keep children and adults safe.",
  },
  {
    image: "/images/counselling.webp",
    alt: "A counsellor listening carefully to a woman during a counselling session",
    title: "Counselling and support",
    text: "Survivors of trafficking and abuse are met with patience, privacy and care, with someone to listen and steady support for as long as healing takes.",
  },
  {
    image: "/images/children-learning.webp",
    alt: "Children learning together happily in a classroom",
    title: "Children back to learning",
    text: "Every child taken out of forced labour deserves a desk, a book and a future. We help children return to learning and to being children again.",
  },
];

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Help you can see, in the community"
        lead="SCAF's work happens face to face, in neighbourhoods, in quiet counselling rooms, and in classrooms where children get their childhood back."
      />
      {/* Work cards: outreach, counselling, children back to learning */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {WORK.map((item) => (
              <article
                key={item.title}
                className="overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-slate-100"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={1920}
                  height={1280}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-6">
                  <h2 className="text-lg font-bold text-scaf">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {/* Proudly Nigerian band: flag background, Port Harcourt roots */}
      <ProudlyNigerian />
      <NextPage href="/volunteers" label="Volunteers" />
    </>
  );
}
