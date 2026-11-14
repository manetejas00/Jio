"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { MagneticButton, MagneticLink as Link } from "@/components/MagneticControl";
import { Arrow } from "@/components/Studio";
import { gsap, Observer, registerMotion } from "@/animations/gsap";
import { horizontalLoop, type HorizontalLoopTimeline } from "@/animations/horizontalLoop";

import { referenceProcess } from "@/lib/referenceContent";

interface ProcessStep {
  number: string;
  tag: string;
  badge: string;
  title: string;
  copy: string;
  items: string[];
  image: string;
  alt: string;
}

const localSteps: ProcessStep[] = [
  {
    number: "01",
    tag: "Stage 01 / Discovery & Research",
    badge: "Audit & Analysis",
    title: "Discover & audit",
    copy: "We discuss your goals, audience, offer, and current marketing. A review of your website and channels helps identify useful starting points and questions to explore.",
    items: [
      "Digital presence & website audit",
      "Audience research & search intent analysis",
      "Collaborative project brief & goal alignment",
    ],
    image: "/images/process/stage-01-discovery-audit.webp",
    alt: "Marketing discovery research, website audit notes, and collaborative project alignment",
  },
  {
    number: "02",
    tag: "Stage 02 / Strategic Roadmap",
    badge: "Strategy & Planning",
    title: "Strategy & planning",
    copy: "We recommend relevant services and agree on objectives, scope, budget, and timelines. The plan may bring together social media, branding, Meta Ads, creators, performance campaigns, or SEO.",
    items: [
      "Channel selection & resource allocation",
      "Content calendar & keyword roadmaps",
      "Clear campaign deliverables & timelines",
    ],
    image: "/images/process/stage-02-strategy-roadmap.webp",
    alt: "Strategic roadmap planning session, channel allocation, and campaign milestones",
  },
  {
    number: "03",
    tag: "Stage 03 / Multi-Channel Execution",
    badge: "Campaign Launch",
    title: "Create & launch",
    copy: "We develop the agreed content, coordinate approvals, set up campaigns, and prepare relevant website pages. We check the work and available tracking before launch.",
    items: [
      "Ad copywriting & visual creative",
      "SEO updates & content publishing",
      "Campaign setup & agreed measurement",
    ],
    image: "/images/process/stage-03-creative-launch.webp",
    alt: "Multi-channel campaign creative launch, ad deployment, and tracking activation",
  },
  {
    number: "04",
    tag: "Stage 04 / Review & Optimisation",
    badge: "Performance & Refinement",
    title: "Measure & refine",
    copy: "We review available data such as reach, engagement, website visits, enquiries, and campaign costs. Clear reporting helps explain what happened and where testing or adjustments may be useful.",
    items: [
      "Transparent performance reviews",
      "Conversion pathway adjustments",
      "Ongoing channel & campaign optimisation",
    ],
    image: "/images/process/stage-04-review-optimization.webp",
    alt: "Data-driven performance review, conversion pathway adjustments, and campaign optimization",
  },
];

const steps = localSteps.map((step,index)=>({
 ...step,
 reference: referenceProcess[index],
 items: step.items,
}));

// Duplicate steps to guarantee a seamless, gap-free infinite loop on all screen widths
const loopItems = [...steps, ...steps];

export function ProcessStage() {
  const [activeStage, setActiveStage] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const loopRef = useRef<HorizontalLoopTimeline | null>(null);

  useEffect(() => {
    registerMotion();

    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;

    const panels = gsap.utils.toArray<HTMLElement>(".process-panel", track);

    // Initialize the GSAP horizontal infinite loop
    const loop = horizontalLoop(panels, {
      paused: true,
      repeat: -1,
      speed: 1,
      snap: 1,
      paddingRight: 32,
      onChange: (_item, index) => {
        setActiveStage(index % steps.length);
      },
    });

    loopRef.current = loop;

    // Observe gestures: touch, wheel, pointer
    const observer = Observer.create({
      target: viewport,
      type: "wheel,touch,pointer",
      tolerance: 20,
      preventDefault: false,
      onChangeX: (self) => {
        if (Math.abs(self.deltaX) > 25) {
          if (self.deltaX < 0) {
            loop.next({ duration: 0.65, ease: "power2.out" });
          } else {
            loop.previous({ duration: 0.65, ease: "power2.out" });
          }
        }
      },
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        loop.previous({ duration: 0.65, ease: "power2.out" });
      } else if (e.key === "ArrowRight") {
        loop.next({ duration: 0.65, ease: "power2.out" });
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      observer.kill();
      loop.kill();
      loopRef.current = null;
    };
  }, []);

  const goToStage = (targetIndex: number) => {
    const loop = loopRef.current;
    if (!loop) return;

    const current = loop.current();
    const currentModulo = current % steps.length;
    let delta = targetIndex - currentModulo;

    if (delta > steps.length / 2) delta -= steps.length;
    if (delta < -steps.length / 2) delta += steps.length;

    loop.toIndex(current + delta, { duration: 0.75, ease: "power3.inOut" });
  };

  const handleNext = () => {
    loopRef.current?.next({ duration: 0.65, ease: "power2.out" });
  };

  const handlePrev = () => {
    loopRef.current?.previous({ duration: 0.65, ease: "power2.out" });
  };

  return (
    <section className="process-loop-section" aria-label="Digital Marketing Process">
      <div className="container">
        {/* Stage Pills Navigation */}
        <nav className="process-pills-bar" aria-label="Process stages tabs">
          {steps.map((step, idx) => {
            const isActive = activeStage === idx;
            return (
              <button
                key={step.number}
                type="button"
                className={`process-pill ${isActive ? "is-active" : ""}`}
                onClick={() => goToStage(idx)}
                aria-pressed={isActive}
              >
                <span className="process-pill-num">/{step.number}</span>
                <span>{step.title}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Infinite Looped Panels Viewport */}
      <div
        ref={viewportRef}
        className="process-loop-viewport"
        tabIndex={0}
        role="region"
        aria-label="Interactive infinite looped process panels"
      >
        <div ref={trackRef} className="process-loop-track">
          {loopItems.map((step, idx) => {
            const stageIndex = idx % steps.length;
            const isCurrent = activeStage === stageIndex;

            return (
              <div
                key={`${step.number}-${idx}`}
                className={`process-panel ${isCurrent ? "is-active" : "is-inactive"}`}
                data-stage-index={stageIndex}
              >
                <article className="process-panel-card">
                  <span className="process-watermark" aria-hidden="true">
                    {step.number}
                  </span>

                  <div className="process-panel-body">
                    <p className="eyebrow" style={{ marginBottom: 0 }}>
                      {step.tag}
                    </p>
                    <h2>{step.title}</h2>
                    <p className="process-panel-copy">{step.reference.copy}</p><p className="process-panel-copy">{step.copy}</p>{step.reference.tag!==step.tag&&<p className="eyebrow">{step.reference.tag}</p>}

                    <ul className="process-panel-items">
                      {step.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <div style={{ marginTop: "auto" }}>
                      <Link
                        className="text-link"
                        href={`/contact?service=comprehensive`}
                      >
                        Discuss {step.title.toLowerCase()} <Arrow />
                      </Link>
                    </div>
                  </div>

                  <div className="process-panel-media">
                    <Image
                      src={step.image}
                      alt={step.alt}
                      width={640}
                      height={480}
                      priority={idx < 2}
                    />
                    <span className="process-panel-badge">{step.badge}</span>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Controls Bar */}
      <div className="container">
        <div className="process-loop-footer">
          <div className="process-loop-indicator">
            <span>Current Stage:</span>
            <strong>
              0{activeStage + 1} / 0{steps.length}
            </strong>
            <span style={{ opacity: 0.6 }}>• Drag, scroll, or use arrows to explore</span>
          </div>

          <div className="process-loop-buttons">
            <MagneticButton
              type="button"
              className="button button-secondary"
              aria-label="Previous process stage"
              onClick={handlePrev}
            >
              <span className="arrow-left" aria-hidden="true">
                ←
              </span>
            </MagneticButton>
            <MagneticButton
              type="button"
              className="button button-secondary"
              aria-label="Next process stage"
              onClick={handleNext}
            >
              <span className="arrow-right" aria-hidden="true">
                →
              </span>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
