"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, Flip, ScrollTrigger, registerMotion } from "@/animations/gsap";
import { motionAllowed } from "@/animations/MotionPreference";

export interface FlipFilterOptions {
  duration?: number;
  ease?: string;
  stagger?: number;
  scale?: boolean;
  absolute?: boolean;
  onEnter?: (elements: Element[]) => gsap.core.Tween | void;
  onLeave?: (elements: Element[]) => gsap.core.Tween | void;
}

/**
 * Reusable hook reproducing the official GSAP Flexbox Filtering demo.
 * Captures layout state before filter changes and coordinates smooth repositioning,
 * entering, and exiting transitions using GSAP Flip.
 */
export function useFlipFilter<T extends HTMLElement>(
  containerRef: React.RefObject<T | null>,
  targetSelector: string,
  dependency: unknown,
  options: FlipFilterOptions = {}
) {
  const snapshotRef = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const prevHeightRef = useRef<number>(0);

  // Call this right before updating state/filters to snapshot the starting positions
  const recordBeforeFilter = () => {
    if (!motionAllowed() || !containerRef.current) return;
    registerMotion();
    const container = containerRef.current;
    snapshotRef.current = Flip.getState(container.querySelectorAll(targetSelector));
    prevHeightRef.current = container.getBoundingClientRect().height;
  };

  useLayoutEffect(() => {
    if (!snapshotRef.current || !containerRef.current) return;
    registerMotion();

    const container = containerRef.current;
    const finalHeight = container.offsetHeight;

    const ctx = gsap.context(() => {
      Flip.from(snapshotRef.current!, {
        targets: container.querySelectorAll(targetSelector),
        duration: options.duration ?? 0.6,
        ease: options.ease ?? "power1.inOut",
        stagger: options.stagger ?? 0.04,
        scale: options.scale ?? true,
        absolute: options.absolute ?? true, // Key property from the official flexbox-filtering demo
        onEnter: (elements) => {
          if (options.onEnter) {
            return options.onEnter(elements);
          }
          return gsap.fromTo(
            elements,
            { opacity: 0, scale: 0.85, y: 16 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.45,
              ease: "power2.out",
              clearProps: "transform,opacity",
            }
          );
        },
        onLeave: (elements) => {
          if (options.onLeave) {
            return options.onLeave(elements);
          }
          return gsap.to(elements, {
            opacity: 0,
            scale: 0.85,
            y: 12,
            duration: 0.35,
            ease: "power2.in",
          });
        },
        onComplete: () => {
          ScrollTrigger.refresh();
        },
      });

      // Smooth container height transition to avoid layout pop
      if (prevHeightRef.current && prevHeightRef.current !== finalHeight) {
        gsap.fromTo(
          container,
          { height: prevHeightRef.current },
          {
            height: finalHeight,
            duration: options.duration ?? 0.6,
            ease: options.ease ?? "power1.inOut",
            clearProps: "height",
          }
        );
      }
    }, container);

    snapshotRef.current = null;
    return () => ctx.revert();
  }, [dependency, options, targetSelector, containerRef]);

  return { recordBeforeFilter };
}
