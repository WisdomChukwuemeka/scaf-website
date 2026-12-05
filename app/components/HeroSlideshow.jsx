// Hero slideshow: nine photos crossfading slowly behind the hero text.
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const SLIDES = [
  {
    src: "/images/hero/slide-1.webp",
    alt: "A mother holding her two smiling children",
  },
  {
    src: "/images/hero/slide-2.webp",
    alt: "A safe and smiling family together at home",
  },
  {
    src: "/images/hero/slide-3.webp",
    alt: "A mother and child smiling together in warm light",
  },
  {
    src: "/images/hero/slide-4.webp",
    alt: "Children playing and laughing together outside",
  },
  {
    src: "/images/hero/slide-5.webp",
    alt: "A family sharing a happy moment together",
  },
  {
    src: "/images/hero/slide-6.webp",
    alt: "A mother and father smiling with their young daughter in a sunny garden",
  },
  {
    src: "/images/hero/slide-7.webp",
    alt: "Nigerian schoolchildren laughing together in a bright schoolyard",
  },
  {
    src: "/images/hero/slide-8.webp",
    alt: "A grandmother hugging her smiling grandchild at home",
  },
  {
    src: "/images/hero/slide-9.webp",
    alt: "A young family walking together holding hands in a park at sunset",
  },
];

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);

  // Change photo every 5 seconds. Each photo fades in slowly (1.8 seconds)
  // while the old one fades out, so the change feels gentle, never a hard cut.
  // If the visitor prefers reduced motion, keep the first photo still.
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // All nine photos sit on top of each other. Only the current one is
  // visible; the rest are transparent. The top and bottom edges fade softly
  // into the purple background so the photos blend in, with no hard edges.
  return (
    <div
      className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_88%,transparent)]"
      role="img"
      aria-label="Photographs of happy, safe families and children, changing slowly, one fading gently into the next"
    >
      {SLIDES.map((slide, i) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt=""
          fill
          sizes="100vw"
          priority={i === 0}
          className={`object-cover transition-[opacity_1.8s_ease-in-out,transform_6.5s_ease-out] ${
            i === index ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        />
      ))}
    </div>
  );
}
