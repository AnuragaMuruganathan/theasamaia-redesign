import Img from "../Img";
import type { ImgSlug } from "@/lib/images";
import { BOOKING_URL, WHATSAPP_URL } from "@/lib/site";

const PACKAGES: { slug: ImgSlug; name: string; line: string; alt: string; position?: string }[] = [
  {
    slug: "pkg-signature",
    name: "Exhale signature retreat",
    line: "Four days of breathwork, contrast therapy, movement and massage.",
    alt: "Guests meditating together in the shala",
  },
  {
    slug: "pkg-fitness",
    name: "Ultimate fitness retreat",
    line: "Private training, breathwork and restorative spa treatments.",
    alt: "A guest training with a stability ball in the gym",
    position: "50% 30%",
  },
  {
    slug: "pkg-honeymoon",
    name: "Honeymoon package",
    line: "Couples massage, spa rituals and a Balinese blessing ceremony.",
    alt: "A couple walking hand in hand through the gardens",
    position: "50% 35%",
  },
  {
    slug: "pkg-host",
    name: "Host your retreat",
    line: "Ten gladaks for up to 20 adults, with in-house facilitators.",
    alt: "A retreat group relaxing around the stone fire pit",
  },
];

export default function Packages() {
  return (
    <section id="packages" className="frame flex flex-col bg-ivory">
      <div className="flex flex-col gap-4 px-[var(--gutter)] py-[var(--section-y)] md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          <h2 data-reveal className="h-section">
            Wellness packages
          </h2>
          <p data-reveal className="lede max-w-[52ch]">
            Curated stays that balance gentle pampering with healthy living. Members save 20% when booking direct.
          </p>
        </div>
        <a data-reveal href={BOOKING_URL} target="_blank" rel="noopener" className="btn btn-line self-start md:self-auto">
          Book direct
        </a>
      </div>

      <ul className="grid min-h-0 flex-1 grid-cols-1 gap-[var(--tile-gap)] sm:grid-cols-2 lg:grid-cols-4">
        {PACKAGES.map((p) => (
          <li key={p.slug} data-reveal className="zoom-host relative min-h-[78vw] sm:min-h-[62vw] lg:min-h-0">
            <Img
              slug={p.slug}
              alt={p.alt}
              sizes="(min-width:1024px) max(25vw, calc(78vh * {r})), (min-width:640px) max(50vw, calc(70vw * {r})), max(100vw, calc(78vw * {r}))"
              position={p.position}
              className="img-cover absolute inset-0"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-[linear-gradient(to_top,rgba(20,22,28,0.85)_10%,rgba(20,22,28,0))] px-6 pb-4 pt-20 text-cream">
              <h3 className="h-card">{p.name}</h3>
              <p className="text-[14px] leading-snug text-cream/85">{p.line}</p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener"
                className="link-draw inline-flex min-h-11 w-fit items-center gap-2 text-[15px] font-medium text-copper-light"
                aria-label={`Enquire about the ${p.name}`}
              >
                Enquire
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
