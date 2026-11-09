"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import Image from "next/image";
import { testimonials, type Testimonial } from "@/lib/testimonials";
import { MotionHeading } from "@/animations/MotionHeading";
import { MagneticButton } from "@/components/MagneticControl";
import { gsap, ScrollTrigger, registerMotion } from "@/animations/gsap";
import { useMotion } from "@/animations/useMotion";
import styles from "./TestimonialsSection.module.css";

const categories = [
  "All Stories",
  "D2C & Retail",
  "B2B & Tech",
  "Growth & E-Commerce",
] as const;

type CategoryFilter = (typeof categories)[number];

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className={styles.stars} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} aria-hidden="true">
          ★
        </span>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All Stories");
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === "All Stories") return testimonials;
    return testimonials.filter((t) => t.category === selectedCategory);
  }, [selectedCategory]);

  // GSAP ScrollTrigger Entrance Animation
  useMotion(sectionRef, (element, { reduced }) => {
    if (reduced) return;
    registerMotion();

    const cards = element.querySelectorAll(`.${styles.card}`);
    if (!cards.length) return;

    gsap.fromTo(
      cards,
      {
        y: 36,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 78%",
          once: true,
        },
      }
    );
  });

  // Re-animate cards gently when filter changes
  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll(`.${styles.card}`);
    if (!cards.length) return;

    gsap.fromTo(
      cards,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: "power2.out" }
    );
  }, [selectedCategory]);

  return (
    <section ref={sectionRef} className={styles.section} id="testimonials">
      <div className="container">
        {/* Section Header */}
        <div className={styles.headingWrapper}>
          <div className={styles.headingContent}>
            <p className="eyebrow">Client experiences & stories</p>
            <MotionHeading as="h2">
              What People Say <span className="display-serif">About Us.</span>
            </MotionHeading>
            <p className={styles.subtitle}>
              Real experiences, meaningful connections, and stories that inspire us to do more.
            </p>
          </div>

          <div className={styles.controls} aria-label="Stories count">
            <span className={styles.pageIndicator}>
              Showing <strong>{filtered.length}</strong> of {testimonials.length} client stories
            </span>
          </div>
        </div>

        {/* Category Filters */}
        <div
          className={styles.filterBar}
          role="group"
          aria-label="Filter testimonials by business category"
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <MagneticButton
                key={cat}
                type="button"
                className={`${styles.filterButton} ${
                  isActive ? styles.filterButtonActive : ""
                }`}
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </MagneticButton>
            );
          })}
        </div>

        {/* Testimonial Cards Grid */}
        <div ref={gridRef} className={styles.grid}>
          {filtered.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </div>

        {/* Footer Disclaimer Bar */}
        <div className={styles.bottomBar}>
          <span>
            Dependable marketing partnerships across Pune, Mumbai, Bengaluru, Delhi NCR, and beyond.
          </span>
          <span className={styles.disclosure}>
            * Demonstration client stories illustrative of JIO Marketing services & frameworks.
          </span>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <article className={styles.card}>
      <div className={styles.cardTop}>
        <div className={styles.profile}>
          <div className={styles.avatarWrapper}>
            <Image
              src={item.image}
              alt={`Portrait of ${item.name}`}
              fill
              sizes="54px"
              className={styles.avatar}
              loading="lazy"
            />
          </div>
          <div className={styles.profileDetails}>
            <span className={styles.name}>{item.name}</span>
            <span className={styles.role}>
              {item.role}, {item.company}
            </span>
            <span className={styles.location}>
              <span aria-hidden="true">📍</span> {item.location}
            </span>
          </div>
        </div>
        <StarRating count={item.rating} />
      </div>

      <div className={styles.quoteWrapper}>
        <span className={styles.quoteWatermark} aria-hidden="true">
          “
        </span>
        <blockquote className={styles.quote}>
          <p>{item.quote}</p>
        </blockquote>
      </div>

      <div className={styles.cardBottom}>
        <span className={styles.tag}>{item.metricTag}</span>
        <span className={styles.disclosure}>Sample story</span>
      </div>
    </article>
  );
}
