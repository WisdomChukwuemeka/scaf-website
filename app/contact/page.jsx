// Contact page: visit, call or message the SCAF team.
"use client";

import { useState } from "react";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import NextPage from "../components/NextPage";
import SectionHeading from "../components/SectionHeading";
import { MailIcon, MapPinIcon, PhoneIcon } from "../components/icons";

const CARDS = [
  {
    icon: MapPinIcon,
    title: "Visit us",
    text: "#2 Salvation Close, off 114 Rumpokwu Eneka Road, Port Harcourt, Rivers State, Nigeria",
    href: null,
    label: null,
  },
  {
    icon: PhoneIcon,
    title: "Call us",
    text: "+234 905 998 7650",
    href: "tel:+2349059987650",
    label: "Call now",
  },
  {
    icon: MailIcon,
    title: "Email us",
    text: "scippra@gmail.com",
    href: "mailto:scippra@gmail.com",
    label: "Send an email",
  },
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function send() {
    const subject = encodeURIComponent("Message from the SCAF website");
    const body = encodeURIComponent(
      `Name: ${name}\nContact: ${contact}\n\n${message}`
    );
    window.location.href = `mailto:scippra@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to us."
        lead="Questions, ideas, or a wish to help? Write to us. We read every message."
      />

      {/* Contact cards: visit, call, email */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-3xl bg-scaf-blush p-7 ring-1 ring-purple-100"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-scaf text-white">
                  <card.icon className="h-6 w-6" />
                </span>
                <h2 className="mt-5 text-lg font-bold text-scaf">
                  {card.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {card.text}
                </p>
                {card.href && (
                  <a
                    href={card.href}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-scaf-pink hover:text-scaf-pink-dark"
                  >
                    {card.label}
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Message form: name, contact, message */}
          <div className="mx-auto mt-12 max-w-2xl">
            <SectionHeading
              eyebrow="Send a message"
              title="Write to SCAF"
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
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help, or how would you like to help?"
                  className="mt-1.5 w-full resize-y rounded-2xl border-2 border-slate-200 px-4 py-3 text-base outline-none focus:border-scaf-pink"
                />
              </label>
              <button
                type="button"
                onClick={send}
                className="inline-flex w-full items-center justify-center rounded-full bg-scaf-pink px-7 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-scaf-pink-dark"
              >
                Send message
              </button>
              {sent && (
                <p className="rounded-2xl bg-scaf-blush p-4 text-sm leading-relaxed text-scaf">
                  Thank you. Your email app should now be open with your
                  message. Send it, and the SCAF team will reply.
                </p>
              )}
            </div>
            {/* Urgent help note: call, do not wait for email */}
            <div className="mt-8 rounded-3xl bg-scaf p-6 text-center">
              <p className="text-base font-bold text-white">
                If you need urgent help, do not wait for an email reply.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-purple-100">
                Call 112 in an emergency, or NAPTIP 627, toll free, to report
                trafficking.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Stand with a child. Stand with an adult. Stand with SCAF."
        text="Give, volunteer, or simply share this page. Every act of help brings someone closer to freedom."
        primary={{ href: "/donate", label: "Donate now" }}
        secondary={{ href: "/get-help", label: "Get help" }}
      />
      <NextPage href="/" label="Back to home" />
    </>
  );
}
