"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Img from "../Img";
import type { ImgSlug } from "@/lib/images";
import { onTabKey, swapClass } from "@/lib/tabs";
import { BOOKING_URL, WHATSAPP_URL } from "@/lib/site";

const ROOMS: {
  name: string;
  beds: string;
  line: string;
  slug: ImgSlug;
  alt: string;
  position?: string;
  villa?: boolean;
}[] = [
  {
    name: "Gladak Studio",
    beds: "Sleeps 2, one king bed",
    line: "A pitched roof, picture window, curated canvases and an indoor-outdoor bathroom.",
    slug: "gladak-studio",
    alt: "Gladak Studio writing desk beside a picture window onto the garden",
    position: "50% 55%",
  },
  {
    name: "Asa Maia Suite",
    beds: "Sleeps 2, one super king bed",
    line: "Light-flooded and designer-led, with soaring ceilings and a bluestone tub.",
    slug: "suite-king",
    alt: "Asa Maia Suite with king bed, corner sofa and garden doors",
  },
  {
    name: "Asa Maia Twin Suite",
    beds: "Sleeps 2, two queen beds",
    line: "Bluestone, copper, rattan and teak, with a private porch and open-sky shower.",
    slug: "suite-twin",
    alt: "Twin suite porch lit at dusk among tropical plants",
  },
  {
    name: "Villa Dragonfly",
    beds: "Family villa, three bedrooms",
    line: "A clifftop family home with ocean views, private pool, sauna and ice bath.",
    slug: "villa",
    alt: "Villa Dragonfly's garden lawn and frangipani trees",
    position: "50% 70%",
    villa: true,
  },
];

const AMENITIES = ["Copper or bluestone bathtub", "Indoor-outdoor shower", "Imported linen", "Bose sound system"];

export default function Stay() {
  const [i, setI] = useState(0);
  const room = ROOMS[i];

  return (
    <section id="stay" className="frame grid bg-ivory lg:grid-cols-12">
      <div className="order-2 flex min-w-0 flex-col justify-center gap-5 px-[var(--gutter)] py-[var(--section-y)] lg:order-1 lg:col-span-5">
        <div className="flex flex-col gap-3">
          <h2 data-reveal className="h-section">
            An intimate stay
          </h2>
          <p data-reveal className="lede max-w-[44ch]">
            Ten century-old Javanese gladaks, hand-picked in East Java and rebuilt in Uluwatu as freestanding suites.
          </p>
        </div>

        <ul data-reveal role="tablist" aria-label="Rooms and villa" aria-orientation="vertical" className="flex flex-col border-t border-ink/10">
          {ROOMS.map((r, n) => (
            <li key={r.name} role="presentation" className="border-b border-ink/10">
              <button
                type="button"
                role="tab"
                id={`stay-tab-${n}`}
                aria-selected={n === i}
                aria-controls="stay-panel"
                tabIndex={n === i ? 0 : -1}
                onClick={() => setI(n)}
                onKeyDown={(e) => onTabKey(e, n, ROOMS.length, setI)}
                className="group flex min-h-11 w-full items-center justify-between gap-4 py-[clamp(6px,1.7vh,16px)] text-left"
              >
                <span
                  className={`text-[clamp(17px,1.4vw,21px)] transition-colors duration-300 ${
                    n === i ? "font-medium text-copper-ink" : "text-ink/75 group-hover:text-ink"
                  }`}
                >
                  {r.name}
                </span>
                <span className="text-[13px] text-muted">{r.beds}</span>
              </button>
            </li>
          ))}
        </ul>

        <div id="stay-panel" role="tabpanel" aria-labelledby={`stay-tab-${i}`} className="grid">
          {ROOMS.map((r, n) => (
            <p
              key={r.name}
              aria-hidden={n !== i}
              className={`col-start-1 row-start-1 max-w-[46ch] text-[15px] leading-relaxed text-ink/85 transition-[opacity,transform] ${swapClass(n === i)}`}
            >
              {r.line}
            </p>
          ))}
        </div>

        <ul data-reveal className="flex flex-wrap gap-[var(--tile-gap)]">
          {AMENITIES.map((a) => (
            <li key={a} className="bg-sand/70 px-3 py-[6px] text-[13px] text-ink/85">
              {a}
            </li>
          ))}
        </ul>

        <div data-reveal className="flex flex-wrap gap-3">
          {room.villa ? (
            <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="btn btn-copper">
              Enquire about the villa
            </a>
          ) : (
            <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn btn-copper">
              Check availability
            </a>
          )}
          <a href="#facilities" className="btn btn-line">
            Resort facilities
          </a>
        </div>
      </div>

      <div className="relative order-1 min-h-[72vw] overflow-hidden sm:min-h-[56vw] lg:order-2 lg:col-span-7 lg:min-h-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={room.slug}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Img slug={room.slug} alt={room.alt} sizes="(min-width:1024px) max(58vw, calc(100vh * {r})), max(100vw, calc(72vw * {r}))" position={room.position} />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
