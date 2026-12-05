"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import NextPage from "../components/NextPage";
import SectionHeading from "../components/SectionHeading";
import { CheckIcon, HeartIcon, PhoneIcon } from "../components/icons";

const AMOUNTS = [5000, 10000, 25000, 50000, 100000];

const IMPACT = [
  "Safe shelter and food for a survivor",
  "Counselling and care to help them heal",
  "School fees, books and uniform so a child can return to school",
  "Skills training for an adult starting again",
  "Legal support to seek justice",
];

export default function DonatePage() {
  const [amount, setAmount] = useState(10000);
  const [other, setOther] = useState(false);
  const [custom, setCustom] = useState("");
  const [frequency, setFrequency] = useState("One time");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const chosen = other ? custom : amount;
  const formatted = chosen
    ? `₦${Number(chosen).toLocaleString("en-NG")}`
    : "a gift";

  function give() {
    const subject = encodeURIComponent("SCAF Donation");
    const body = encodeURIComponent(
      `Hello SCAF team,\n\nI would like to give ${formatted} (${frequency}).\n\nName: ${name}\nEmail: ${email}\n\nPlease share how to complete my gift. Thank you.`
    );
    window.location.href = `mailto:scippra@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  function copyLink() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
      });
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Donate"
        title="Give freedom. Give a future."
        lead="Your gift helps SCAF rescue, shelter, counsel and educate children and adults escaping trafficking."
      />

      {/* Gift picker: amount, frequency, your details, then give */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Choose your gift"
              title="How much would you like to give?"
            />
            <div className="mt-7 grid grid-cols-3 gap-3">
              {AMOUNTS.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => {
                    setAmount(value);
                    setOther(false);
                  }}
                  className={`rounded-2xl border-2 px-3 py-3.5 text-base font-bold transition ${
                    !other && amount === value
                      ? "border-scaf-pink bg-scaf-pink text-white"
                      : "border-slate-200 bg-white text-scaf hover:border-scaf-pink"
                  }`}
                >
                  ₦{value.toLocaleString("en-NG")}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setOther(true)}
                className={`rounded-2xl border-2 px-3 py-3.5 text-base font-bold transition ${
                  other
                    ? "border-scaf-pink bg-scaf-pink text-white"
                    : "border-slate-200 bg-white text-scaf hover:border-scaf-pink"
                }`}
              >
                Other
              </button>
            </div>
            {other && (
              <label className="mt-4 block">
                <span className="text-sm font-semibold text-slate-700">
                  Your amount (naira)
                </span>
                <input
                  type="number"
                  min="100"
                  value={custom}
                  onChange={(e) => setCustom(e.target.value)}
                  placeholder="Enter an amount"
                  className="mt-1.5 w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-base outline-none focus:border-scaf-pink"
                />
              </label>
            )}
            <div className="mt-5 grid grid-cols-2 gap-3">
              {["One time", "Monthly"].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFrequency(option)}
                  className={`rounded-2xl border-2 px-3 py-3 text-base font-bold transition ${
                    frequency === option
                      ? "border-scaf bg-scaf text-white"
                      : "border-slate-200 bg-white text-scaf hover:border-scaf"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            <div className="mt-6 space-y-4">
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">
                  Your name
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1.5 w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-base outline-none focus:border-scaf-pink"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">
                  Your email
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-base outline-none focus:border-scaf-pink"
                />
              </label>
              <button
                type="button"
                onClick={give}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-scaf-pink px-7 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-scaf-pink-dark"
              >
                <HeartIcon className="h-5 w-5" />
                Continue to give {formatted}
              </button>
              {sent && (
                <p className="rounded-2xl bg-scaf-blush p-4 text-sm leading-relaxed text-scaf">
                  Thank you. Your email app should now be open with your gift
                  details. Send it, and the SCAF team will reply with how to
                  complete your gift.
                </p>
              )}
            </div>
            <div className="mt-6 rounded-3xl bg-scaf-blush p-6 ring-1 ring-purple-100">
              <h2 className="text-lg font-bold text-scaf">
                Give by bank transfer
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                To give by bank transfer, contact the SCAF team and we will
                share the foundation&apos;s account details with you.
              </p>
              <a
                href="tel:+2349059987650"
                className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-scaf-pink hover:text-scaf-pink-dark"
              >
                <PhoneIcon className="h-4 w-4" />
                Call +234 905 998 7650
              </a>
            </div>
          </div>

          <div>
            <Image
              src="/images/children-learning.webp"
              alt="Children learning together in a bright classroom"
              width={1920}
              height={1280}
              className="w-full rounded-3xl object-cover shadow-xl"
            />
            <div className="mt-8">
              <SectionHeading
                align="left"
                eyebrow="Your gift"
                title="What your gift supports"
              />
              <ul className="mt-6 space-y-3">
                {IMPACT.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-scaf text-white">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    <span className="text-base text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-slate-500">
                SCAF is committed to transforming, protecting and obtaining
                justice for children and adults trafficked world wide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Other ways to give */}
      <section className="bg-scaf-blush py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="More ways to help"
            title="Not ready to give? There is still so much you can do"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-3xl bg-white p-7 shadow-md ring-1 ring-slate-100">
              <h3 className="text-lg font-bold text-scaf">Volunteer</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Give your time and your skills. Outreach, awareness, events,
                and more.
              </p>
              <Link
                href="/volunteers"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-scaf-pink hover:text-scaf-pink-dark"
              >
                Become a volunteer
              </Link>
            </div>
            <div className="rounded-3xl bg-white p-7 shadow-md ring-1 ring-slate-100">
              <h3 className="text-lg font-bold text-scaf">Share this page</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Someone you know may be the next person to give, volunteer, or
                get help.
              </p>
              <button
                type="button"
                onClick={copyLink}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-scaf-pink hover:text-scaf-pink-dark"
              >
                {copied ? "Link copied" : "Copy page link"}
              </button>
            </div>
            <div className="rounded-3xl bg-white p-7 shadow-md ring-1 ring-slate-100">
              <h3 className="text-lg font-bold text-scaf">Partner with SCAF</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                A business, church or community group can stand with SCAF in a
                bigger way.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-scaf-pink hover:text-scaf-pink-dark"
              >
                Talk to us about partnering
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="If you or someone you know needs help, you are not alone."
        text="Call NAPTIP 627, toll free, or reach SCAF directly. Help is one tap away, any time."
        primary={{ href: "/get-help", label: "Get help now" }}
        secondary={{ href: "/volunteers", label: "Volunteer" }}
      />
      <NextPage href="/contact" label="Contact" />
    </>
  );
}
