"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

function headerOffset() {
  const h = document.querySelector<HTMLElement>("[data-site-header]");
  return h ? h.offsetHeight : 0;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = id === "home" ? 0 : Math.round(el.getBoundingClientRect().top + window.scrollY - headerOffset());
  const lenis = window.__lenis;
  if (lenis) {
    lenis.start();
    lenis.scrollTo(top, { duration: 1.1, force: true });
  } else {
    window.scrollTo({ top, behavior: "smooth" });
  }
}

/** Reveal-on-entry with a plain IntersectionObserver: cheap on phones, never leaves content hidden. */
function setupReveals() {
  const pending = new Set(document.querySelectorAll<HTMLElement>("[data-reveal]"));
  const show = (els: HTMLElement[]) => {
    els.forEach((el, k) => {
      if (!pending.has(el)) return;
      pending.delete(el);
      el.style.transitionDelay = `${Math.min(k, 5) * 60}ms`;
      el.classList.add("is-in");
      io.unobserve(el);
    });
  };
  const io = new IntersectionObserver(
    (entries) => {
      const entering = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
      if (!entering.length) return;
      // anything already above the fold line (e.g. after a menu jump) is revealed too
      const limit = window.innerHeight * 1.1;
      const above = [...pending].filter((el) => el.getBoundingClientRect().top < limit);
      show([...new Set([...entering, ...above])]);
    },
    { rootMargin: "0px 0px 12% 0px", threshold: 0 },
  );
  pending.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

export default function MotionRoot() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches;
    const cleanups: Array<() => void> = [];

    // in-page anchors land exactly under the sticky header
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      if (!id || !document.getElementById(id)) return;
      e.preventDefault();
      scrollToId(id);
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);
    cleanups.push(() => document.removeEventListener("click", onClick));

    // footer height feeds the last-section + footer fit
    const footer = document.querySelector<HTMLElement>("[data-site-footer]");
    const ro = new ResizeObserver(() => {
      if (footer) document.documentElement.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
    });
    if (footer) ro.observe(footer);
    cleanups.push(() => ro.disconnect());

    if (!reduce) cleanups.push(setupReveals());

    // smooth scroll + in-frame parallax only for mouse/trackpad desktops; phones keep native scrolling
    let cancelled = false;
    if (!reduce && finePointer) {
      Promise.all([import("lenis"), import("gsap"), import("gsap/ScrollTrigger")]).then(
        ([{ default: LenisCtor }, { default: gsap }, { ScrollTrigger }]) => {
          if (cancelled) return;
          gsap.registerPlugin(ScrollTrigger);
          const lenis = new LenisCtor({ duration: 1.05, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
          window.__lenis = lenis;
          lenis.on("scroll", ScrollTrigger.update);
          const tick = (t: number) => lenis.raf(t * 1000);
          gsap.ticker.add(tick);
          gsap.ticker.lagSmoothing(0);
          const ctx = gsap.context(() => {
            gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
              gsap.fromTo(
                el,
                { yPercent: -5 },
                {
                  yPercent: 5,
                  ease: "none",
                  scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
                },
              );
            });
          });
          const refresh = () => ScrollTrigger.refresh();
          window.addEventListener("load", refresh);
          document.fonts?.ready.then(refresh);
          cleanups.push(() => {
            window.removeEventListener("load", refresh);
            ctx.revert();
            gsap.ticker.remove(tick);
            lenis.destroy();
            window.__lenis = undefined;
          });
        },
      );
    }

    // deep link on first load
    if (location.hash.length > 1) {
      const id = decodeURIComponent(location.hash.slice(1));
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) window.scrollTo(0, Math.round(el.getBoundingClientRect().top + window.scrollY - headerOffset()));
      }, 60);
    }

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
