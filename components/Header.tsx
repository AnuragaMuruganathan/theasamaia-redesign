"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Img from "./Img";
import { BOOKING_URL, NAV } from "@/lib/site";
import { scrollToId } from "./MotionRoot";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  // highlight the section in view
  useEffect(() => {
    const ids = NAV.map((n) => n.id);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // lock page scroll behind the mobile menu
  useEffect(() => {
    const lenis = window.__lenis;
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    // keep keyboard focus inside the open menu
    document.querySelectorAll("main, footer").forEach((el) => el.toggleAttribute("inert", open));
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      data-site-header
      className={`sticky top-0 z-50 h-[var(--header-h)] bg-cream transition-shadow duration-300 ${
        scrolled ? "shadow-[0_1px_0_rgba(29,28,26,0.08)]" : ""
      }`}
    >
      <div className="mx-auto flex h-full items-center justify-between gap-6 px-[var(--gutter)]">
        <a href="#home" className="flex min-h-11 shrink-0 items-center gap-3" translate="no">
          <span className="block h-[38px] w-[47px]">
            <Img slug="logo-mark" alt="" className="h-full w-full object-contain" priority />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-light tracking-[0.3em] text-copper-ink">THE ASA MAIA</span>
            <span className="mt-[6px] text-[11px] font-medium tracking-[0.5em] text-copper-ink">REINSPIRED</span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-[clamp(14px,1.7vw,30px)] lg:flex">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              aria-current={active === n.id ? "true" : undefined}
              className={`link-draw py-[10px] text-[length:var(--nav-size)] transition-colors duration-200 ${
                active === n.id ? "text-copper-ink" : "text-ink hover:text-copper-ink"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn btn-copper hidden !min-h-[44px] sm:inline-flex">
            Book now
          </a>
          <button
            type="button"
            className="relative grid h-11 w-11 place-items-center lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`absolute h-px w-6 bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[5px]"}`}
            />
            <span
              className={`absolute h-px w-6 bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[5px]"}`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 flex flex-col justify-between overflow-y-auto overscroll-contain bg-cream px-[var(--gutter)] pb-8 pt-4 lg:hidden"
          >
            <ul className="flex flex-col">
              {NAV.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-ink/10"
                >
                  <a
                    href={`#${n.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      // wait until the menu has released the scroll lock, then land on the section
                      requestAnimationFrame(() =>
                        requestAnimationFrame(() => {
                          scrollToId(n.id);
                          history.replaceState(null, "", `#${n.id}`);
                        }),
                      );
                    }}
                    className="block py-3 text-[26px] font-light uppercase tracking-[0.06em] text-ink"
                  >
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn btn-copper w-full">
              Book now
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
