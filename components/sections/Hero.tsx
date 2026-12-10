"use client";

import { useEffect, useRef } from "react";
import { preload } from "react-dom";
import { motion } from "framer-motion";
import { BOOKING_URL } from "@/lib/site";

const LINES = [
  ["The", "perfect", "setting"],
  ["to", "find", "yourself"],
].map((line, li) => line.map((word, wi) => ({ word, i: li * 3 + wi })));
const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  // the poster is the first paint of the hero (LCP), so fetch it before anything else
  preload("/img/hero-poster-1280.webp", { as: "image", fetchPriority: "high" });

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      v.removeAttribute("autoplay");
      return;
    }
    v.play().catch(() => {});
  }, []);

  return (
    <section id="home" className="frame relative min-h-[calc(100svh-var(--header-offset))] bg-night text-cream">
      <video
        ref={video}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/img/hero-poster-1280.webp"
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src="/media/hero-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
        <source src="/media/hero.mp4" type="video/mp4" />
      </video>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(20,22,28,0.78)_0%,rgba(20,22,28,0.35)_42%,rgba(20,22,28,0)_70%)]"
      />

      <div className="relative flex h-full min-h-[inherit] flex-col justify-end px-[var(--gutter)] pb-[clamp(28px,6vh,64px)]">
        <h1 className="h-display max-w-[15ch]">
          {LINES.map((line, li) => (
            <span key={li} className="block">
              {line.map(({ word, i }) => {
                return (
                  <span key={word} className="mr-[0.28em] inline-block overflow-hidden pb-[0.06em] align-bottom last:mr-0">
                    <motion.span
                      className="inline-block"
                      initial={{ y: "105%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease }}
                    >
                      {word}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          ))}
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75, ease }}
          className="mt-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-[44ch] text-[clamp(15px,1.2vw,18px)] leading-relaxed text-cream/90">
            A luxury wellness retreat in Uluwatu, Bali. Mindful, generous and genuinely restorative.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn btn-copper">
              Book your stay
            </a>
            <a href="#wellness" className="btn btn-line btn-line-light">
              Explore wellness
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
