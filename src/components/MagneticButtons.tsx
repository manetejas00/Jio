"use client";

import { useEffect } from "react";
import { useMotionPreference } from "@/animations/MotionPreference";
import { magneticButton } from "@/animations/magneticButton";

/** Registers hydrated reusable controls once, including streamed/dynamic content. */
export function MagneticButtons() {
  const { reduced } = useMotionPreference();
  useEffect(() => {
    if (reduced) return;
    const preference = matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const cleanups = new Map<HTMLElement, { dispose: () => void; strength: number }>();
    let frame = 0;
    function refresh() {
      frame = 0;
      const eligible = new Map<HTMLElement, number>();
      if (preference.matches) document.querySelectorAll<HTMLElement>("[data-magnetic-zone]").forEach(zone => {
        const btn = zone.querySelector<HTMLElement>(":scope > [data-magnetic-mounted='true']");
        if (!btn || btn.matches(":disabled, [aria-disabled='true']") || zone.closest("[inert], [data-magnetic='off']")) return;
        if (btn instanceof HTMLButtonElement && btn.type !== "button") return;
        const value = Number(zone.dataset.magneticStrength ?? 0.25);
        eligible.set(zone, Number.isFinite(value) ? value : 0.25);
      });
      for (const [zone, entry] of cleanups) {
        if (!eligible.has(zone) || eligible.get(zone) !== entry.strength) { entry.dispose(); cleanups.delete(zone); }
      }
      for (const [zone, strength] of eligible) if (!cleanups.has(zone)) {
        const btn = zone.firstElementChild as HTMLElement;
        cleanups.set(zone, { dispose: magneticButton(zone, btn, strength), strength });
      }
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(refresh); }
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true,
      attributeFilter: ["disabled", "aria-disabled", "inert", "type", "data-magnetic", "data-magnetic-mounted", "data-magnetic-strength"] });
    preference.addEventListener("change", schedule);
    refresh();
    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      preference.removeEventListener("change", schedule);
      for (const entry of cleanups.values()) entry.dispose();
      cleanups.clear();
    };
  }, [reduced]);
  return null;
}
