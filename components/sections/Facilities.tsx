import Img from "../Img";
import type { ImgSlug } from "@/lib/images";

type Tile = { slug: ImgSlug; name: string; line: string; alt: string; area: string; sizes: string };

const TILES: Tile[] = [
  {
    slug: "pool",
    name: "Main pool",
    line: "25 metres of saltwater framed by ironwood decking",
    alt: "The stone-clad saltwater pool reflecting palms and sun loungers",
    area: "lg:col-[2/4] lg:row-[1/2]",
    sizes: "(min-width:1024px) max(48vw, calc(50vh * {r})), max(100vw, calc(46vw * {r}))",
  },
  {
    slug: "coldpool",
    name: "Hot and cold pools",
    line: "Subterranean contrast therapy",
    alt: "Stone stairway descending to the subterranean plunge pool",
    area: "lg:col-[4/5] lg:row-[1/3]",
    sizes: "(min-width:1024px) max(24vw, calc(100vh * {r})), max(50vw, calc(46vw * {r}))",
  },
  {
    slug: "gym",
    name: "24-hour gym",
    line: "Pilates Cadillac and Reformer",
    alt: "Two guests on treadmills in the timber gym",
    area: "lg:col-[1/2] lg:row-[2/3]",
    sizes: "(min-width:1024px) max(26vw, calc(50vh * {r})), max(50vw, calc(46vw * {r}))",
  },
  {
    slug: "sauna",
    name: "Salt and infrared sauna",
    line: "Hand-mined Himalayan salt",
    alt: "Red-lit infrared sauna with a garden window",
    area: "lg:col-[2/3] lg:row-[2/3]",
    sizes: "(min-width:1024px) max(24vw, calc(50vh * {r})), max(50vw, calc(46vw * {r}))",
  },
  {
    slug: "library",
    name: "Library",
    line: "A custom-designed reading room",
    alt: "The library lounge with timber shelving and artworks",
    area: "lg:col-[3/4] lg:row-[2/3]",
    sizes: "(min-width:1024px) max(24vw, calc(50vh * {r})), max(50vw, calc(46vw * {r}))",
  },
];

export default function Facilities() {
  return (
    <section
      id="facilities"
      className="frame grid grid-cols-2 gap-[var(--tile-gap)] bg-cream lg:grid-cols-[1.08fr_1fr_1fr_1fr] lg:grid-rows-2"
    >
      <div className="col-span-2 flex min-h-0 flex-col gap-3 overflow-hidden bg-sand/60 px-[var(--gutter)] pt-[var(--section-y)] pb-[var(--section-y)] lg:col-span-1 lg:col-start-1 lg:row-start-1 lg:pb-0">
        <h2 data-reveal className="h-section">
          Resort facilities
        </h2>
        <p data-reveal className="lede">
          From contrast pools to a custom library, every space is made for slowing down.
        </p>
        {/* the original site's tuberose illustration fills the rest of the tile */}
        <span aria-hidden="true" className="relative hidden min-h-0 flex-1 lg:block">
          <Img slug="ill-tuberose" alt="" className="absolute inset-0 h-full w-full object-contain object-[85%_100%]" />
        </span>
      </div>

      {TILES.map((t) => (
        <figure
          key={t.slug}
          className={`zoom-host group relative m-0 min-h-[46vw] sm:min-h-[34vw] lg:min-h-0 ${t.area} ${
            t.slug === "pool" ? "col-span-2" : ""
          }`}
        >
          <Img slug={t.slug} alt={t.alt} sizes={t.sizes} className="img-cover absolute inset-0" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgba(20,22,28,0.72),rgba(20,22,28,0))] px-5 pb-4 pt-12 text-cream">
            <span className="block text-[16px] font-medium">{t.name}</span>
            <span className="block text-[13px] text-cream/85">{t.line}</span>
          </figcaption>
        </figure>
      ))}
    </section>
  );
}
