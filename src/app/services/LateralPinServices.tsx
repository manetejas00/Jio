"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { MagneticLink as Link } from "@/components/MagneticControl";
import { Arrow } from "@/components/Studio";
import { referenceServices as services } from "@/lib/referenceContent";
import { gsap, ScrollTrigger, registerMotion } from "@/animations/gsap";

const serviceMedia: Record<string, { src: string; alt: string; badge: string }> = {
  seo: {
    src: "/images/services/seo-search-architecture.webp",
    alt: "Search Engine Optimization strategy, crawl diagnostics, and keyword intelligence",
    badge: "Organic Search",
  },
  social: {
    src: "/images/services/social-media-production.webp",
    alt: "Social media marketing, content creation, and creator production in commercial studio",
    badge: "Community & Channels",
  },
  advertising: {
    src: "/images/services/digital-advertising-campaigns.webp",
    alt: "Digital advertising campaign management, multi-channel ad sets, and ROAS tracking",
    badge: "Paid Campaigns",
  },
  content: {
    src: "/images/services/content-creative-editorial.webp",
    alt: "Content creation, brand styling, color swatches, and editorial design workflow",
    badge: "Editorial & Creative",
  },
  website: {
    src: "/images/services/website-conversion-optimization.webp",
    alt: "Website marketing, responsive UX layout, and conversion path optimization",
    badge: "Conversion Optimization",
  },
  branding: {
    src: "/images/services/branding-visual-identity.webp",
    alt: "Branding, corporate visual identity design system, and digital brand guidelines",
    badge: "Visual Identity",
  },
};

export function LateralPinServices() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const sync = () => setDesktop(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    registerMotion();

    const section = sectionRef.current;
    const list = listRef.current;
    const fill = fillRef.current;
    const slidesContainer = slidesRef.current;
    if (!section || !list || !fill || !slidesContainer) return;

    const listItems = gsap.utils.toArray<HTMLElement>("li", list);
    const slides = gsap.utils.toArray<HTMLElement>(".lateral-slide", slidesContainer);

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const theme = getComputedStyle(section);
      const activeColor = theme.getPropertyValue("--color-primary").trim();
      const mutedColor = theme.getPropertyValue("--color-muted").trim();

      // Recreate exact timeline and ScrollTrigger pattern from CodePen pomvabo
      const tl = gsap.timeline({
        scrollTrigger: {
          id: "lateral-services-pin",
          trigger: section,
          start: "top top",
          end: "+=" + listItems.length * 55 + "%",
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const step = Math.min(
              listItems.length - 1,
              Math.floor(self.progress * listItems.length)
            );
            setActiveIndex(step);
          },
        },
      });

      // First element visible, set the initial marker scale
      gsap.set(fill, {
        scaleY: 1 / listItems.length,
        transformOrigin: "top left",
      });

      // Set initial state for slides and list items
      listItems.forEach((item, i) => {
        const previousItem = listItems[i - 1];
        if (previousItem) {
          tl.set(item, { color: activeColor, opacity: 1 }, 0.5 * i)
            .to(
              slides[i],
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.2,
                ease: "power2.out",
              },
              "<"
            )
            .set(previousItem, { color: mutedColor, opacity: 0.55 }, "<")
            .to(
              slides[i - 1],
              {
                autoAlpha: 0,
                y: -15,
                duration: 0.2,
                ease: "power2.in",
              },
              "<"
            );
        } else {
          gsap.set(item, { color: activeColor, opacity: 1 });
          gsap.set(slides[i], { autoAlpha: 1, y: 0 });
        }
      });

      // Progress bar fill down to 100%
      tl.to(
        fill,
        {
          scaleY: 1,
          transformOrigin: "top left",
          ease: "none",
          duration: tl.duration(),
        },
        0
      ).to({}, { duration: 0.15 }); // small pause at the end before un-pinning

      // Also listen to hash changes for deep linking
      const hash = window.location.hash.replace("#", "");
      if (hash) {
        const targetIdx = services.findIndex((s) => s.id === hash);
        if (targetIdx !== -1) {
          setTimeout(() => {
            const st = ScrollTrigger.getById("lateral-services-pin");
            if (st) {
              const progress = targetIdx / (services.length - 1);
              const targetScroll = st.start + (st.end - st.start) * progress;
              window.scrollTo({ top: targetScroll + 2, behavior: "smooth" });
            }
          }, 350);
        }
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  const handleItemClick = (index: number) => {
    const st = ScrollTrigger.getById("lateral-services-pin");
    if (st) {
      const progress = index / (services.length - 1);
      const targetScroll = st.start + (st.end - st.start) * progress;
      window.scrollTo({ top: targetScroll + 2, behavior: "smooth" });
    } else {
      const targetElem = document.getElementById(services[index].id);
      if (targetElem) {
        targetElem.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <section ref={sectionRef} className="lateral-pin-section" aria-label="Services Showcase">
      <div className="lateral-pin-content">
        {/* Left Column: Lateral Track & Interactive Services List */}
        <aside className="lateral-nav-col" aria-label="Services Navigation">
          <div className="lateral-track">
            <div ref={fillRef} className="lateral-fill" />
          </div>
          <ul ref={listRef} className="lateral-list" role="tablist">
            {services.map((s, idx) => {
              const isActive = activeIndex === idx;
              return (
                <li
                  key={s.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={s.id}
                  tabIndex={0}
                  className={`lateral-item ${isActive ? "is-active" : ""}`}
                  onClick={() => handleItemClick(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleItemClick(idx);
                    }
                  }}
                >
                  <span className="lateral-item-num">/{s.number}</span>
                  <span className="lateral-item-title">{s.title}</span>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Right Column: Stacked Service Slides */}
        <div ref={slidesRef} className="lateral-right-col">
          {services.map((s, idx) => {
            const media = serviceMedia[s.id] || {
              src: "/images/services/digital-advertising-campaigns.webp",
              alt: s.title,
              badge: "Digital Service",
            };
            const isActive = activeIndex === idx;

            return (
              <div
                key={s.id}
                className={`lateral-slide ${isActive ? "is-active" : ""}`}
                role="tabpanel"
                aria-hidden={desktop && !isActive}
              >
                <article id={s.id} className="lateral-card">
                  <div className="lateral-card-body">
                    <div className="lateral-card-header">
                      <span className="number">/{s.number}</span>
                      <p className="eyebrow" style={{ marginBottom: 0 }}>
                        {s.short}
                      </p>
                    </div>
                    <h2>{s.title}</h2>
                    <p className="lateral-card-copy">{s.copy}</p>
                    <ul className="list">
                      {s.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <div style={{ marginTop: "auto" }}>
                      <Link
                        className="text-link"
                        href={`/contact?service=${s.id}`}
                      >
                        Discuss {s.title.toLowerCase()} <Arrow />
                      </Link>
                    </div>
                  </div>

                  <div className="lateral-card-media">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      width={640}
                      height={480}
                      className="lateral-media-img"
                      priority={idx === 0}
                    />
                    <span className="lateral-media-badge">{media.badge}</span>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
