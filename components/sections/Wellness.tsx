"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Img from "../Img";
import type { ImgSlug } from "@/lib/images";
import { onTabKey, swapClass } from "@/lib/tabs";

const ITEMS: { name: string; line: string; slug: ImgSlug; alt: string }[] = [
  {
    name: "Breathwork",
    line: "Conscious, guided breathing with our resident practitioner to calm the mind and release held tension.",
    slug: "breathwork",
    alt: "Three guests seated cross-legged during a breathwork session",
  },
  {
    name: "Contrast therapy",
    line: "Subterranean 40°C hot and 7.5°C cold pools: an ancient ritual for recovery, sleep and mood.",
    slug: "contrast",
    alt: "Aerial view of the hot and cold contrast therapy pools",
  },
  {
    name: "Fitness",
    line: "A 24-hour gym with Pilates Cadillac and Reformer, plus one-to-one personal training.",
    slug: "fitness",
    alt: "Two guests training with kettlebells in the gym",
  },
  {
    name: "Spa",
    line: "Award-winning treatments by intuitive therapists, from the 90-minute signature massage to facials.",
    slug: "spa",
    alt: "Therapists giving a massage in the spa's timber treatment room",
  },
  {
    name: "Yoga",
    line: "Daily classes for every level in our open-sided shala, wrapped in garden light.",
    slug: "yoga",
    alt: "Guests practising yoga in the shala",
  },
  {
    name: "More experiences",
    line: "Sound healing, bodywork and Uluwatu's legendary surf, a short walk from your door.",
    slug: "experiences",
    alt: "A surfer riding a turquoise barrel wave off Uluwatu",
  },
];

export default function Wellness() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const host = useRef<HTMLElement>(null);
  const visible = useRef(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.4 });
    if (host.current) io.observe(host.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => visible.current && setI((v) => (v + 1) % ITEMS.length), 4800);
    return () => clearInterval(t);
  }, [auto]);

  const pick = (n: number) => {
    setAuto(false);
    setI(n);
  };
  const item = ITEMS[i];

  return (
    <section ref={host} id="wellness" className="frame on-dark grid bg-night text-cream lg:grid-cols-12">
      <div className="relative min-h-[70vw] overflow-hidden sm:min-h-[56vw] lg:col-span-7 lg:min-h-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={item.slug}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Img slug={item.slug} alt={item.alt} sizes="(min-width:1024px) max(58vw, calc(100vh * {r})), max(100vw, calc(70vw * {r}))" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex min-w-0 flex-col justify-center gap-5 px-[var(--gutter)] py-[var(--section-y)] lg:col-span-5">
        <div className="flex flex-col gap-3">
          <h2 data-reveal className="h-section">
            Wellness experience
          </h2>
          <p data-reveal className="lede max-w-[40ch]">
            Let our restorative resort help you reconnect, recharge and rebalance.
          </p>
        </div>

        <ul data-reveal className="flex flex-col" role="tablist" aria-label="Wellness experiences" aria-orientation="vertical">
          {ITEMS.map((it, n) => (
            <li key={it.name} role="presentation" className="border-b border-cream/12">
              <button
                type="button"
                role="tab"
                id={`wellness-tab-${n}`}
                aria-selected={n === i}
                aria-controls="wellness-panel"
                tabIndex={n === i ? 0 : -1}
                onClick={() => pick(n)}
                onMouseEnter={() => pick(n)}
                onKeyDown={(e) => onTabKey(e, n, ITEMS.length, pick)}
                className={`group flex min-h-11 w-full items-center justify-between py-[clamp(4px,0.75vh,10px)] text-left text-[clamp(19px,min(1.9vw,3.9vh),30px)] font-light transition-colors duration-300 ${
                  n === i ? "text-copper-light" : "text-cream/70 hover:text-cream"
                }`}
              >
                <span>{it.name}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className={`h-5 w-5 transition-[opacity,transform] duration-300 ${n === i ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </li>
          ))}
        </ul>

        {/* every line shares one grid cell, so the block keeps the height of the longest line */}
        <div
          id="wellness-panel"
          role="tabpanel"
          aria-labelledby={`wellness-tab-${i}`}
          className="grid text-[15px] leading-relaxed"
        >
          {ITEMS.map((it, n) => (
            <p
              key={it.name}
              aria-hidden={n !== i}
              className={`col-start-1 row-start-1 max-w-[46ch] text-cream/80 transition-[opacity,transform] ${swapClass(n === i)}`}
            >
              {it.line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
