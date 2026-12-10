import Img from "../Img";
import { ChatIcon, FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, TripadvisorIcon } from "../Icons";
import {
  ADDRESS,
  BOOKING_URL,
  EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  MAP_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  TRIPADVISOR_URL,
  WHATSAPP_URL,
} from "@/lib/site";

const row = "flex min-h-11 items-center gap-3 py-[clamp(6px,1vh,10px)] text-[15px] leading-snug";

export default function Contact() {
  return (
    <section id="contact" className="frame frame-last grid gap-[var(--tile-gap)] bg-cream md:grid-cols-3">
      <div className="relative min-h-[80vw] overflow-hidden bg-night sm:min-h-[52vw] md:min-h-0">
        <Img
          slug="walkway-bw"
          alt=""
          sizes="(min-width:768px) max(34vw, calc(100vh * {r})), max(100vw, calc(80vw * {r}))"
          position="30% 50%"
          className="img-cover absolute inset-0 opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(20,22,28,0.55),rgba(20,22,28,0.1)_70%)]"
        />
        <div className="absolute inset-0 grid place-items-center p-8">
          <span className="block w-[min(72%,300px)]" data-reveal>
            <Img slug="logo" alt="The Asa Maia, Reinspired" className="h-auto w-full" />
          </span>
        </div>
      </div>

      <div className="flex min-w-0 flex-col justify-center gap-4 bg-ivory px-[var(--gutter)] py-[var(--section-y)] md:px-[clamp(24px,3vw,48px)]">
        <h2 data-reveal className="h-section">
          Contact us
        </h2>
        <ul data-reveal className="flex flex-col divide-y divide-ink/10">
          <li>
            <a href={MAP_URL} target="_blank" rel="noopener" className={`${row} hover:text-copper-ink`}>
              <PinIcon className="h-4 w-4 shrink-0 text-copper" />
              <span>{ADDRESS}</span>
            </a>
          </li>
          <li>
            <a href={PHONE_HREF} className={`${row} hover:text-copper-ink`}>
              <PhoneIcon className="h-4 w-4 shrink-0 text-copper" />
              <span>{PHONE_DISPLAY}</span>
            </a>
          </li>
          <li>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener" className={`${row} hover:text-copper-ink`}>
              <ChatIcon className="h-4 w-4 shrink-0 text-copper" />
              <span>WhatsApp chat</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${EMAIL}`} className={`${row} hover:text-copper-ink`}>
              <MailIcon className="h-4 w-4 shrink-0 text-copper" />
              <span>{EMAIL}</span>
            </a>
          </li>
        </ul>
        <div data-reveal className="flex gap-2">
          {[
            { href: INSTAGRAM_URL, label: "Instagram", Icon: InstagramIcon },
            { href: FACEBOOK_URL, label: "Facebook", Icon: FacebookIcon },
            { href: TRIPADVISOR_URL, label: "Tripadvisor", Icon: TripadvisorIcon },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener"
              aria-label={label}
              className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink transition-colors duration-300 hover:border-copper hover:bg-copper hover:text-white"
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>

      <div className="relative flex min-w-0 flex-col justify-center gap-5 overflow-hidden bg-copper-light px-[var(--gutter)] py-[var(--section-y)] md:px-[clamp(24px,3vw,48px)]">
        <h2 data-reveal className="h-section">
          Book directly
        </h2>
        <p data-reveal className="max-w-[36ch] text-[15px] leading-relaxed text-ink/85">
          Best rate guaranteed. Members save 20% and enjoy a complimentary 90-minute signature massage on stays of two
          nights or more.
        </p>
        <div data-reveal className="flex flex-wrap gap-3">
          <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn bg-ink text-cream hover:bg-night">
            Book now
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="btn btn-line">
            WhatsApp us
          </a>
        </div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 right-3 hidden h-[clamp(110px,22vh,190px)] w-[clamp(80px,16vh,138px)] opacity-80 lg:block"
        >
          <Img slug="ill-paradise" alt="" className="h-full w-full object-contain object-bottom" />
        </span>
      </div>
    </section>
  );
}
