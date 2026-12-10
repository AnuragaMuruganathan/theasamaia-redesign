"use client";

import { useEffect, useRef, useState } from "react";
import Img from "../Img";
import { TRIPADVISOR_URL } from "@/lib/site";
import { onTabKey, swapClass } from "@/lib/tabs";

const QUOTES = [
  {
    name: "Billy Gleeson",
    when: "August 2025",
    text: "The facilities are five-star in every sense. It honestly felt like a home away from home: safe, calming, restorative.",
  },
  {
    name: "Matt Tatkow",
    when: "July 2025",
    text: "Definitely the best hotel experience I have had. Natural materials, not a piece of plastic in sight. Wish I stayed longer.",
  },
  {
    name: "Timea Ramirez",
    when: "July 2025",
    text: "Staying at The Asa Maia is like opening your eyes to the heart and soul of Bali.",
  },
];

export default function Reviews() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const host = useRef<HTMLElement>(null);
  const visible = useRef(false);
  const choose = (n: number) => {
    setAuto(false);
    setI(n);
  };

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.4 });
    if (host.current) io.observe(host.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => visible.current && setI((v) => (v + 1) % QUOTES.length), 6500);
    return () => clearInterval(t);
  }, [auto]);


  return (
    <section ref={host} id="reviews" className="frame on-dark grid bg-night text-cream lg:grid-cols-12">
      <div className="relative min-h-[80vw] overflow-hidden sm:min-h-[56vw] lg:col-span-5 lg:min-h-0">
        <div data-parallax className="absolute inset-x-0 -top-[6%] h-[112%]">
          <Img
            slug="g-couple-bw"
            alt="A couple walking the garden walkway, in black and white"
            sizes="(min-width:1024px) max(42vw, calc(112vh * {r})), max(100vw, calc(80vw * {r}))"
            position="50% 45%"
          />
        </div>
      </div>

      <div className="relative flex min-w-0 flex-col justify-center gap-5 px-[var(--gutter)] py-[var(--section-y)] lg:col-span-7 lg:pl-[clamp(32px,5vw,80px)]">
        <h2 data-reveal className="h-section">
          Guest voices
        </h2>

        {/* all quotes share one grid cell: the block is as tall as the longest quote, so nothing shifts */}
        <div
          id="reviews-panel"
          role="tabpanel"
          aria-labelledby={`reviews-tab-${i}`}
          className="grid text-[clamp(20px,min(2vw,3.6vh),30px)] font-light leading-[1.45]"
        >
          {QUOTES.map((x, n) => (
            <figure
              key={x.name}
              aria-hidden={n !== i}
              className={`col-start-1 row-start-1 m-0 transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] ${swapClass(n === i)}`}
            >
              <blockquote className="max-w-[34ch]">&ldquo;{x.text}&rdquo;</blockquote>
              <figcaption className="mt-5 text-[15px] font-normal text-cream/70">
                <span className="text-copper-light">{x.name}</span>, {x.when}
              </figcaption>
            </figure>
          ))}
        </div>

        <div data-reveal className="flex flex-wrap gap-2" role="tablist" aria-label="Choose a review">
          {QUOTES.map((x, n) => (
            <button
              key={x.name}
              type="button"
              role="tab"
              id={`reviews-tab-${n}`}
              aria-selected={n === i}
              aria-controls="reviews-panel"
              tabIndex={n === i ? 0 : -1}
              onClick={() => choose(n)}
              onKeyDown={(e) => onTabKey(e, n, QUOTES.length, choose)}
              className={`min-h-11 rounded-full border px-4 text-[14px] transition-colors duration-200 ${
                n === i ? "border-copper-light bg-copper-light text-ink" : "border-cream/25 text-cream/80 hover:border-cream/60"
              }`}
            >
              {x.name}
            </button>
          ))}
        </div>

        <a
          data-reveal
          href={TRIPADVISOR_URL}
          target="_blank"
          rel="noopener"
          className="link-draw inline-flex min-h-11 w-fit items-center text-[15px] text-cream/85"
        >
          Rated 4.8 out of 5 by travellers on Tripadvisor
        </a>
      </div>
    </section>
  );
}
