"use client";

import { useMemo, useRef, useState } from "react";
import { MagneticButton } from "@/components/MagneticControl";
import { projects } from "@/lib/studio";
import { WorkCard } from "./Studio";
import { useFlipFilter } from "@/animations/useFlipFilter";

const categories = [
  "All concepts",
  "Website Marketing",
  "SEO",
  "Advertising",
  "Social Media",
];

export function WorkGallery() {
  const [filter, setFilter] = useState("All concepts");
  const gallery = useRef<HTMLDivElement>(null);

  const visible = useMemo(
    () => (filter === "All concepts" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  // GSAP Flexbox Filtering implementation from official demo
  const { recordBeforeFilter } = useFlipFilter(gallery, "[data-flip-id]", filter, {
    duration: 0.6,
    ease: "power1.inOut",
    stagger: 0.04,
    scale: true,
    absolute: true,
  });

  function select(label: string) {
    if (label === filter) return;
    recordBeforeFilter();
    setFilter(label);
  }

  return (
    <>
      <div className="filter-row" role="group" aria-label="Filter digital marketing concepts">
        {categories.map((label) => (
          <MagneticButton
            className="filter-button"
            key={label}
            type="button"
            aria-pressed={filter === label}
            onClick={() => select(label)}
          >
            {label}
          </MagneticButton>
        ))}
      </div>
      <p className="visually-hidden" aria-live="polite">
        Showing {visible.length} digital marketing concepts
      </p>
      <div ref={gallery} className="grid-2 work-gallery">
        {visible.map((p) => (
          <WorkCard project={p} key={p.id} />
        ))}
      </div>
    </>
  );
}
