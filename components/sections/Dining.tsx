import Img from "../Img";
import { WHATSAPP_URL } from "@/lib/site";

const NOTES = ["Primarily organic", "Seed-oil free", "Gluten-free options", "Vegan and pescatarian dishes"];

export default function Dining() {
  return (
    <section id="dining" className="frame grid bg-sand/60 lg:grid-cols-12">
      <div className="grid min-h-[96vw] grid-cols-[1.05fr_1fr] grid-rows-2 gap-[var(--tile-gap)] sm:min-h-[66vw] lg:col-span-7 lg:min-h-0">
        <div className="zoom-host relative row-span-2">
          <Img
            slug="food-man"
            alt="A guest enjoying a dinner plate at the restaurant"
            sizes="(min-width:1024px) max(30vw, calc(100vh * {r})), max(52vw, calc(96vw * {r}))"
            position="50% 40%"
            className="img-cover absolute inset-0"
          />
        </div>
        <div className="zoom-host relative">
          <Img
            slug="food-bowls"
            alt="Corn, salsa and guacamole on a timber board"
            sizes="(min-width:1024px) max(28vw, calc(50vh * {r})), max(48vw, calc(48vw * {r}))"
            className="img-cover absolute inset-0"
          />
        </div>
        <div className="zoom-host relative">
          <Img
            slug="food-tea"
            alt="Ginger tea with fresh lime on a tray"
            sizes="(min-width:1024px) max(28vw, calc(50vh * {r})), max(48vw, calc(48vw * {r}))"
            className="img-cover absolute inset-0"
          />
        </div>
      </div>

      <div className="flex min-h-0 min-w-0 flex-col lg:col-span-5 lg:pl-[var(--tile-gap)]">
        <div className="relative flex flex-col gap-4 px-[var(--gutter)] py-[var(--section-y)]">
          <h2 data-reveal className="h-section">
            Eat &amp; drink
          </h2>
          <p data-reveal className="lede max-w-[44ch]">
            Conscious cuisine that packs both flavour and a nutritional punch: seasonal, vegan-leaning and rooted in
            Indonesia.
          </p>
          <ul data-reveal className="grid grid-cols-2 gap-[var(--tile-gap)]">
            {NOTES.map((n) => (
              <li key={n} className="bg-ivory px-4 py-3 text-[14px] leading-snug">
                {n}
              </li>
            ))}
          </ul>
          <div data-reveal className="flex items-end justify-between gap-4">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="btn btn-copper">
              Reserve a table
            </a>
            <span className="hidden h-[clamp(70px,11vh,112px)] w-[clamp(58px,9vh,92px)] shrink-0 sm:block" aria-hidden="true">
              <Img slug="ill-kingfisher" alt="" className="h-full w-full object-contain" />
            </span>
          </div>
        </div>
        <div className="zoom-host relative min-h-[56vw] flex-1 sm:min-h-[40vw] lg:min-h-0">
          <Img
            slug="food-table"
            alt="Guests sharing dinner at a long timber table"
            sizes="(min-width:1024px) max(42vw, calc(40vh * {r})), max(100vw, calc(56vw * {r}))"
            className="img-cover absolute inset-0"
          />
        </div>
      </div>
    </section>
  );
}
