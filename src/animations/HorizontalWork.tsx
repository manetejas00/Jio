"use client";

import { motionAllowed } from "@/animations/MotionPreference";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { projects } from "@/lib/studio";
import { MagneticButton } from "@/components/MagneticControl";
import { ProjectCard } from "./ProjectCard";

export function HorizontalWork() {
  const scope = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const targetIndex = useRef(0);
  const [index, setIndex] = useState(0);

  function positions() {
    const wrapper = wrapperRef.current;
    const cards = stripRef.current?.querySelectorAll<HTMLElement>("[data-gallery-index]");
    if (!wrapper || !cards?.length) return [];
    const maximum = Math.max(0, wrapper.scrollWidth - wrapper.clientWidth);
    const first = cards[0].offsetLeft;
    return Array.from(cards, (card) => Math.min(maximum, Math.max(0, card.offsetLeft - first)));
  }

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const strip = stripRef.current;
    if (!wrapper || !strip) return;
    let settleTimer: ReturnType<typeof setTimeout>;

    function settled() {
      const stops = positions();
      if (!stops.length) return;
      const maximum = stops[stops.length - 1];
      const nearest = maximum > 0 && wrapper!.scrollLeft >= maximum - 2
        ? stops.length - 1
        : stops.reduce((best, stop, i) =>
            Math.abs(stop - wrapper!.scrollLeft) < Math.abs(stops[best] - wrapper!.scrollLeft) ? i : best, 0);
      targetIndex.current = nearest;
      setIndex(nearest);
    }

    function update() {
      const maximum = Math.max(0, wrapper!.scrollWidth - wrapper!.clientWidth);
      scope.current?.style.setProperty("--gallery-progress", String(maximum ? wrapper!.scrollLeft / maximum : 0));
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settled, 150);
    }

    function resized() {
      const stops = positions();
      wrapper!.scrollTo({ left: stops[targetIndex.current] ?? 0, behavior: "instant" });
      update();
    }

    wrapper.addEventListener("scroll", update, { passive: true });
    wrapper.addEventListener("scrollend", settled);
    const observer = new ResizeObserver(resized);
    observer.observe(wrapper);
    observer.observe(strip);
    update();
    return () => {
      clearTimeout(settleTimer);
      observer.disconnect();
      wrapper.removeEventListener("scroll", update);
      wrapper.removeEventListener("scrollend", settled);
    };
  }, []);

  function goTo(next: number) {
    const wrapper = wrapperRef.current;
    const stops = positions();
    if (!wrapper || !stops.length) return;
    const selected = Math.max(0, Math.min(stops.length - 1, next));
    targetIndex.current = selected;
    setIndex(selected);
    wrapper.scrollTo({ left: stops[selected], behavior: motionAllowed() ? "smooth" : "instant" });
  }

  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const destinations: Record<string, number> = {
      ArrowLeft: targetIndex.current - 1,
      ArrowRight: targetIndex.current + 1,
      Home: 0,
      End: projects.length - 1,
    };
    if (!(event.key in destinations)) return;
    event.preventDefault();
    goTo(destinations[event.key]);
  }

  return (
    <div ref={scope} className="horizontal-work horiz-gallery-section" data-gallery-mode="native">
      <div className="container">
        <div className="horizontal-controls">
          <p aria-live="polite" aria-atomic="true">
            Marketing concepts <span>/ {String(index + 1).padStart(2, "0")}—{String(projects.length).padStart(2, "0")}</span>
          </p>
          <div>
            <MagneticButton type="button" aria-label="Previous concept" disabled={index === 0}
              onClick={() => goTo(targetIndex.current - 1)}>
              <span className="arrow-left" aria-hidden="true">←</span>
            </MagneticButton>
            <MagneticButton type="button" aria-label="Next concept" disabled={index === projects.length - 1}
              onClick={() => goTo(targetIndex.current + 1)}>
              <span className="arrow-right" aria-hidden="true">→</span>
            </MagneticButton>
          </div>
        </div>
      </div>
      <div className="container-fluid">
        <div ref={wrapperRef} className="horiz-gallery-wrapper horizontal-viewport" tabIndex={0}
          role="region" aria-roledescription="carousel" aria-label="Digital marketing concepts gallery" onKeyDown={handleKey}>
          <div ref={stripRef} className="horiz-gallery-strip horizontal-track">
            {projects.map((project, cardIndex) => (
              <div key={project.id} className="project-wrap horizontal-item" data-gallery-index={cardIndex}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="container"><div className="horizontal-meter" aria-hidden="true"><span /></div></div>
    </div>
  );
}
