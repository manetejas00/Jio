"use client";

import { gsap } from "gsap";

/** One stationary hit zone, one moving control. No global pointer listener. */
export function magneticButton(zone: HTMLElement, btn: HTMLElement, strength = 0.25) {
  const originalTransform = btn.style.transform;
  const originalWillChange = btn.style.willChange;
  const context = gsap.context(() => { gsap.set(btn, { x: 0, y: 0 }); }, zone);
  let tween: gsap.core.Tween | undefined;
  const available = () => !btn.matches(":disabled, [aria-disabled='true'], :focus-visible") &&
    !btn.closest("[inert], [data-magnetic='off']") &&
    !(btn instanceof HTMLButtonElement && btn.type !== "button");

  function move(e: MouseEvent) {
    if (!available() || document.hidden) { reset(); return; }
    const rect = zone.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = gsap.utils.mapRange(rect.left, rect.right, -rect.width / 2, rect.width / 2, e.clientX);
    const y = gsap.utils.mapRange(rect.top, rect.bottom, -rect.height / 2, rect.height / 2, e.clientY);
    btn.style.willChange = "transform";
    tween = gsap.to(btn, {
        x: x * strength,
        y: y * strength,
        duration: 0.4,
        ease: "power2.out",
        overwrite: true,
    });
  }

  function leave() {
    tween = gsap.to(btn, {
        x: 0, y: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.4)",
        overwrite: true,
        onComplete: () => { btn.style.willChange = originalWillChange; },
    });
  }

  function reset() {
    tween?.kill();
    gsap.set(btn, { x: 0, y: 0 });
    btn.style.willChange = originalWillChange;
  }
  function focus() { if (btn.matches(":focus-visible")) reset(); }
  zone.addEventListener("mousemove", move);
  zone.addEventListener("mouseleave", leave);
  btn.addEventListener("focus", focus);
  // Stop a translated hit target immediately when its page moves or hides.
  window.addEventListener("scroll", reset, { passive: true, capture: true });
  window.addEventListener("resize", reset);
  document.addEventListener("visibilitychange", reset);
  zone.dataset.magneticReady = "true";
  btn.dataset.magneticReady = "true";

  return () => {
    zone.removeEventListener("mousemove", move);
    zone.removeEventListener("mouseleave", leave);
    btn.removeEventListener("focus", focus);
    window.removeEventListener("scroll", reset, true);
    window.removeEventListener("resize", reset);
    document.removeEventListener("visibilitychange", reset);
    tween?.kill();
    context.revert();
    btn.style.transform = originalTransform;
    btn.style.willChange = originalWillChange;
    delete zone.dataset.magneticReady;
    delete btn.dataset.magneticReady;
  };
}
