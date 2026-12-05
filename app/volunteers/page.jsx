"use client";

import { useState } from "react";
import Image from "next/image";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import NextPage from "../components/NextPage";
import SectionHeading from "../components/SectionHeading";
import {
  BookIcon,
  HeartIcon,
  MegaphoneIcon,
  UsersIcon,
} from "../components/icons";

const WAYS = [
  {
    icon: UsersIcon,
    title: "Community outreach",
    text: "Join our visits to communities, sharing food, care and the truth about trafficking with families.",
  },
  {
    icon: MegaphoneIcon,
    title: "Awareness in schools",
    text: "Help teach children, parents and teachers how to recognise trafficking and stay safe.",
  },
  {
    icon: HeartIcon,
    title: "Fundraising and events",
    text: "Help organise events and raise the funds that keep SCAF's work going.",
  },
  {
    icon: BookIcon,
    title: "Skills and professional help",
    text: "Teachers, counsellors, lawyers, drivers, designers: your skill can serve a survivor.",
  },
];

export default function VolunteersPage() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function send() {
    const subject = encodeURIComponent("I want to volunteer with SCAF");
    const body = encodeURIComponent(
      `Name: ${name}\nContact: ${contact}\n\n${message}`
    );
    window.location.href = `mailto:scippra@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <>
      <PageHero
        eyebrow="Volunteers"
        title="Give your time. Change a life."
        lead="SCAF runs on willing hands and open hearts. Join us."
      />

      {/* Ways to volunteer */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Ways to volunteer"
            title="There is a place for you here"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WAYS.map((way) => (
              <div
                key={way.title}
                className="rounded-3xl bg-scaf-blush p-6 ring-1 ring-purple-100"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-scaf text-white">
                  <way.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-scaf">
                  {way.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {way.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who can volunteer */}
      <section className="bg-scaf-blush py-16 sm:py-20">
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
              eyebrow="Who can volunteer"
              title="Anyone with a willing heart"
              lead="No special training is needed to start. We will guide you, and you will learn as you serve."
            />
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Volunteers are the hands of SCAF in the community. Whether you
              have an hour a week or a skill to share, your time becomes
              safety, learning and hope for someone who needs it.
            </p>
          </div>
        </div>
      </section>

      {/* Sign up form */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Join us"
            title="Tell us you want to volunteer"
            lead="Three fields, nothing more. Name, contact, message."
          />
          <div className="mt-8 space-y-4">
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
                Your contact
              </span>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Email or phone number"
                className="mt-1.5 w-full rounded-2xl border-2 border-slate-200 px-4 py-3 text-base outline-none focus:border-scaf-pink"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">
                Your message
              </span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us how you would like to help"
                className="mt-1.5 w-full resize-y rounded-2xl border-2 border-slate-200 px-4 py-3 text-base outline-none focus:border-scaf-pink"
              />
            </label>
            <button
              type="button"
              onClick={send}
              className="inline-flex w-full items-center justify-center rounded-full bg-scaf-pink px-7 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-scaf-pink-dark"
            >
              I want to volunteer
            </button>
            {sent && (
              <p className="rounded-2xl bg-scaf-blush p-4 text-sm leading-relaxed text-scaf">
                Thank you. Your email app should now be open with your
                message. Send it, and the SCAF team will be in touch.
              </p>
            )}
          </div>
        </div>
      </section>

      <CtaBand
        title="No time to volunteer? You can still help."
        text="A gift to SCAF does the work your hands cannot do today."
        primary={{ href: "/donate", label: "Donate now" }}
      />
      <NextPage href="/get-help" label="Get help" />
    </>
  );
}
