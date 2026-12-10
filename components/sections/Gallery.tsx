import Img from "../Img";
import { imgSource, type ImgSlug } from "@/lib/images";
import { INSTAGRAM_URL } from "@/lib/site";

type Shot = { slug: ImgSlug; alt: string };

const ROW_A: Shot[] = [
  { slug: "g-aerial", alt: "Aerial view of gladak roofs and plunge pools" },
  { slug: "g-yoga", alt: "Guests meditating in the shala" },
  { slug: "g-stairs", alt: "Timber-slatted stairway glowing at dusk" },
  { slug: "g-pool", alt: "Main pool with loungers under palms" },
  { slug: "g-robe", alt: "A guest relaxing in a robe" },
  { slug: "g-bar", alt: "The open-air bar at night" },
  { slug: "g-garden", alt: "Garden path through lush foliage" },
];
const ROW_B: Shot[] = [
  { slug: "g-pavilion", alt: "The central pavilion lounge" },
  { slug: "g-couple-bw", alt: "A couple on the walkway in black and white" },
  { slug: "g-shala", alt: "The timber shala with garden views" },
  { slug: "g-plunge", alt: "A guest in the jungle plunge pool" },
  { slug: "g-entry", alt: "The gladak entrance with a copper A emblem" },
  { slug: "g-redsauna", alt: "The infrared sauna" },
  { slug: "g-fire", alt: "Dining table by the fire" },
];

function Ribbon({ shots, dir, dur }: { shots: Shot[]; dir: "left" | "right"; dur: string }) {
  return (
    <div className="marquee-host relative min-h-[46vw] flex-1 overflow-hidden sm:min-h-[30vw] lg:min-h-0">
      <div className={`marquee marquee-${dir} absolute inset-y-0 left-0`} style={{ ["--dur" as string]: dur }}>
        {[0, 1].map((k) => (
          <ul key={k} className="flex h-full shrink-0" aria-hidden={k === 1 ? true : undefined}>
            {shots.map((s) => {
              const { width, height } = imgSource(s.slug);
              return (
                <li
                  key={s.slug}
                  className="zoom-host relative mr-[var(--tile-gap)] h-full shrink-0"
                  style={{ aspectRatio: `${width} / ${height}` }}
                >
                  <Img slug={s.slug} alt={k === 0 ? s.alt : ""} sizes="(min-width:1024px) calc(44vh * {r}), calc(46vw * {r})" className="img-cover absolute inset-0" />
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="frame flex flex-col gap-[var(--tile-gap)] bg-cream">
      <div className="flex flex-wrap items-end justify-between gap-4 px-[var(--gutter)] pb-3 pt-[var(--section-y)]">
        <h2 data-reveal className="h-section">
          Gallery
        </h2>
        <a
          data-reveal
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener"
          className="link-draw inline-flex min-h-11 items-center text-[16px] text-copper-ink"
        >
          Follow @theasamaia
        </a>
      </div>
      <Ribbon shots={ROW_A} dir="left" dur="70s" />
      <Ribbon shots={ROW_B} dir="right" dur="80s" />
    </section>
  );
}
