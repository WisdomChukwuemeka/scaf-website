// Hero typewriter: types the headline, then retypes its ending in a loop.
"use client";

import { useEffect, useState } from "react";

const FULL = "No child or adult should be bought, sold or silenced.";
const PREFIX = "No child or adult should be ";
const ENDING = "bought, sold or silenced.";

export default function HeroTypewriter() {
  const [count, setCount] = useState(0);
  const [mode, setMode] = useState("type");

  // Four phases, looping forever: type the full line, hold it, delete only
  // the ending ("bought, sold or silenced"), pause, then type the ending
  // again. The first part of the line never disappears.
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setCount(FULL.length);
      setMode("hold");
      return;
    }
    let timer;
    if (mode === "type") {
      if (count < FULL.length) {
        timer = setTimeout(() => setCount(count + 1), 55);
      } else {
        timer = setTimeout(() => setMode("hold"), 2000);
      }
    } else if (mode === "hold") {
      timer = setTimeout(() => setMode("delete"), 0);
    } else if (mode === "delete") {
      if (count > PREFIX.length) {
        timer = setTimeout(() => setCount(count - 1), 28);
      } else {
        timer = setTimeout(() => setMode("pause"), 900);
      }
    } else if (mode === "pause") {
      timer = setTimeout(() => setMode("type"), 0);
    }
    return () => clearTimeout(timer);
  }, [count, mode]);

  const prefixShown = FULL.slice(0, Math.min(count, PREFIX.length));
  const endingShown = count > PREFIX.length ? FULL.slice(PREFIX.length, count) : "";

  return (
    <h1
      aria-label={FULL}
      className="min-h-[3lh] text-3xl font-black leading-tight text-white max-[400px]:min-h-[4lh] sm:text-4xl"
    >
      <span aria-hidden="true">
        {prefixShown}
        <span className="text-scaf-pink-light">{endingShown}</span>
        <span className="animate-blink ml-1 inline-block h-[0.95em] w-[3px] translate-y-[0.08em] bg-scaf-pink-light" />
      </span>
    </h1>
  );
}
