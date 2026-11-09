"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "./gsap";
import { useMotion } from "./useMotion";

const revealTargets = "section:not(.page-intro):not(.hero), .grid-2 > article, .grid-3 > article, .services-list > article, .rich-copy, .brand-story, .contact-grid, .faq, .cart-layout > div";

/** Own the existing reveals inside the page's hydrated client boundary. */
export function PageMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useMotion(scope, element => {
    element.querySelectorAll<HTMLElement>(revealTargets).forEach(target => {
      gsap.from(target, {
        y: 24,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out",
        scrollTrigger: { trigger: target, start: "top 90%", once: true },
      });
    });
  });
  // This wrapper creates no layout box; section positioning stays unchanged.
  return <div ref={scope} data-page-motion="" style={{ display: "contents" }}>{children}</div>;
}
