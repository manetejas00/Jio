"use client";

import { motionAllowed } from "@/animations/MotionPreference";
import { useRef } from "react";
import { projects } from "@/lib/studio";
import { MagneticButton } from "@/components/MagneticControl";
import { gsap, ScrollTrigger, registerMotion } from "./gsap";
import { useMotion } from "./useMotion";
import { ProjectCard } from "./ProjectCard";

export function HorizontalWork() {
  const scope = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const pinTrigger = useRef<ScrollTrigger | null>(null);
  const scrollTween = useRef<gsap.core.Tween | null>(null);

  useMotion(scope, (element, { desktop, fine }) => {
    if (!desktop || !fine) return;
    registerMotion();

    const wrapper = wrapperRef.current;
    const strip = stripRef.current;
    if (!wrapper || !strip) return;

    let pinWrapWidth = strip.scrollWidth;
    let horizontalScrollLength = Math.max(0, pinWrapWidth - window.innerWidth);

    function refresh() {
      if (!strip) return;
      pinWrapWidth = strip.scrollWidth;
      horizontalScrollLength = Math.max(0, pinWrapWidth - window.innerWidth);
    }

    refresh();

    // Exact animation reproduction from GreenSock CodePen dydpJzY:
    // Pinning and horizontal scrolling on .horiz-gallery-wrapper and .horiz-gallery-strip
    const tween = gsap.to(strip, {
      scrollTrigger: {
        id: "horiz-gallery-scroll",
        trigger: wrapper,
        pin: wrapper,
        start: "center center",
        end: () => `+=${pinWrapWidth}`,
        scrub: true,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          element.style.setProperty("--gallery-progress", String(self.progress));
        },
      },
      x: () => -horizontalScrollLength,
      ease: "none",
    });

    pinTrigger.current = tween.scrollTrigger ?? null;
    ScrollTrigger.addEventListener("refreshInit", refresh);

    function handleFocus(event: FocusEvent) {
      if (!(event.target as HTMLElement).matches(":focus-visible")) return;
      wrapper!.scrollLeft = 0;
      const card = (event.target as HTMLElement).closest<HTMLElement>("[data-gallery-index]");
      if (!card || !pinTrigger.current) return;
      const i = Number(card.dataset.galleryIndex);
      const progress = i / (projects.length - 1);
      scrollTween.current = gsap.to(window, {
        scrollTo: {
          y: pinTrigger.current.start + progress * (pinTrigger.current.end - pinTrigger.current.start),
          autoKill: true,
        },
        duration: 0.5,
        ease: "power2.out",
      });
    }

    element.addEventListener("focusin", handleFocus);

    return () => {
      ScrollTrigger.removeEventListener("refreshInit", refresh);
      element.removeEventListener("focusin", handleFocus);
      pinTrigger.current = null;
      scrollTween.current?.kill();
    };
  });

  function navigate(direction: number) {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const trigger = pinTrigger.current;
    if (trigger) {
      const target = gsap.utils.clamp(0, 1, trigger.progress + direction / (projects.length - 1));
      scrollTween.current = gsap.to(window, {
        scrollTo: {
          y: trigger.start + target * (trigger.end - trigger.start),
          autoKill: true,
        },
        duration: 0.65,
        ease: "power3.inOut",
        overwrite: "auto",
      });
    } else {
      wrapper.scrollBy({
        left: direction * wrapper.clientWidth * 0.85,
        behavior: !motionAllowed() ? "auto" : "smooth",
      });
    }
  }

  return (
    <div ref={scope} className="horizontal-work horiz-gallery-section">
      <div className="container">
        <div className="horizontal-controls">
          <p>
            Marketing concepts <span>/ 01—04</span>
          </p>
          <div>
            <MagneticButton
              type="button"
              aria-label="Previous concept"
              onClick={() => navigate(-1)}
            >
              <span className="arrow-left" aria-hidden="true">
                ←
              </span>
            </MagneticButton>
            <MagneticButton
              type="button"
              aria-label="Next concept"
              onClick={() => navigate(1)}
            >
              <span className="arrow-right" aria-hidden="true">
                →
              </span>
            </MagneticButton>
          </div>
        </div>
      </div>

      <div className="container-fluid">
        <div
          ref={wrapperRef}
          className="horiz-gallery-wrapper horizontal-viewport"
          tabIndex={0}
          role="region"
          aria-label="Digital marketing concepts gallery"
        >
          <div ref={stripRef} className="horiz-gallery-strip horizontal-track">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="project-wrap horizontal-item"
                data-gallery-index={index}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="horizontal-meter" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}
