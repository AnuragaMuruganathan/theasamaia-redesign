import type { KeyboardEvent } from "react";

const KEYS = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"];

/** Arrow / Home / End navigation for a WAI-ARIA tablist with roving tabindex. */
export function onTabKey(e: KeyboardEvent<HTMLElement>, n: number, len: number, select: (i: number) => void) {
  if (!KEYS.includes(e.key)) return;
  e.preventDefault();
  const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
  const next = e.key === "Home" ? 0 : e.key === "End" ? len - 1 : (n + step + len) % len;
  select(next);
  e.currentTarget.closest('[role="tablist"]')?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
}

/** Class names for stacked text variants: the outgoing one leaves fast, the incoming one waits, so they never overlap. */
export function swapClass(active: boolean) {
  return active
    ? "opacity-100 translate-y-0 duration-500 delay-200"
    : "pointer-events-none opacity-0 translate-y-2 duration-200 delay-0";
}
