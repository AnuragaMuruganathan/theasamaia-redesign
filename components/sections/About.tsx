import Img from "../Img";
import type { ImgSlug } from "@/lib/images";

const FACTS = [
  "Ten restored Javanese gladaks",
  "Saltwater pool and hot-cold plunge",
  "Salt and infrared sauna",
  "A short walk to Thomas Beach",
];

const PRESS: { slug: ImgSlug; name: string }[] = [
  { slug: "press-forbes", name: "Forbes" },
  { slug: "press-travelandleisureasia", name: "Travel + Leisure Asia" },
  { slug: "press-vogue", name: "Vogue" },
  { slug: "press-tatler-logo2", name: "Tatler" },
  { slug: "press-destinasian-logo", name: "DestinAsian" },
  { slug: "press-honeycombers-logo", name: "Honeycombers" },
  { slug: "press-theaustralian", name: "The Australian" },
  { slug: "press-the-sydney-morning-herald", name: "The Sydney Morning Herald" },
  { slug: "press-chanel-news-asia", name: "CNA" },
  { slug: "press-jetsetter", name: "Jetsetter" },
];

export default function About() {
  return (
    <section id="about" className="frame grid bg-cream lg:grid-cols-12">
      <div className="flex min-w-0 flex-col justify-center gap-[clamp(16px,2.8vh,24px)] px-[var(--gutter)] py-[var(--section-y)] lg:col-span-5">
        <div className="flex flex-col gap-[clamp(12px,2vh,20px)]">
          <h2 data-reveal className="h-section lg:text-[clamp(28px,min(3.05vw,5.2vh),50px)]">
            A place without pressure, without pretence
          </h2>
          <p data-reveal className="lede max-w-[46ch]">
            A peaceful, private enclave in Uluwatu, made to help you reconnect, recharge and rebalance.
          </p>
          <ul data-reveal className="grid grid-cols-2 gap-[var(--tile-gap)]">
            {FACTS.map((f) => (
              <li key={f} className="bg-ivory px-4 py-[clamp(10px,1.9vh,18px)] text-[clamp(14px,1.8vh,16px)] leading-snug text-ink">
                {f}
              </li>
            ))}
          </ul>
          <div data-reveal>
            <a href="#stay" className="btn btn-line">
              Discover the gladaks
            </a>
          </div>
        </div>

        <div data-reveal className="marquee-host overflow-hidden border-t border-ink/10 pt-4" aria-label="As featured in">
          <div className="marquee marquee-left" style={{ ["--dur" as string]: "38s" }}>
            {[0, 1].map((k) => (
              <ul key={k} className="flex shrink-0 items-center" aria-hidden={k === 1 ? true : undefined}>
                {PRESS.map((p) => (
                  <li key={p.slug} className="mr-10 h-9 w-[96px] shrink-0 opacity-70 grayscale">
                    <Img slug={p.slug} alt={k === 0 ? p.name : ""} className="h-full w-full object-contain" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      <div className="relative min-h-[78vw] overflow-hidden sm:min-h-[60vw] lg:col-span-7 lg:min-h-0">
        <div className="absolute inset-y-0 left-[16%] right-0 overflow-hidden">
          <div data-parallax className="absolute inset-x-0 -top-[6%] h-[112%]">
            <Img
              slug="walkway-bw"
              alt="Timber walkway curving through the tropical garden at The Asa Maia"
              sizes="(min-width:1024px) max(50vw, calc(112vh * {r})), max(84vw, calc(78vw * {r}))"
              position="60% 50%"
            />
          </div>
        </div>
        <div
          data-reveal
          className="absolute bottom-[7%] left-0 w-[46%] border-[4px] border-l-0 border-cream lg:w-[44%]"
        >
          <div className="aspect-[3/2] overflow-hidden">
            <Img
              slug="aerial"
              alt="Aerial view of the resort's thatched gladaks and pool among the trees"
              sizes="(min-width:1024px) 26vw, 46vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
