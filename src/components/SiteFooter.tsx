"use client";

import { MotionPreferenceControl } from "@/animations/MotionPreference";
import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useMotion } from "@/animations/useMotion";
import { MotionHeading } from "@/animations/MotionHeading";
import { MagneticLink as Link } from "@/components/MagneticControl";
import { BrandLogo } from "./BrandLogo";
import styles from "./SiteFooter.module.css";

// SVG path definitions from CodePen bGeZvpO ("Footer Bounce Based on Scroll Speed")
const down = "M0-0.3C0-0.3,464,156,1139,156S2278-0.3,2278-0.3V683H0V-0.3z";
const center = "M0-0.3C0-0.3,464,0,1139,0s1139-0.3,1139-0.3V683H0V-0.3z";
const up = "M0-0.3C0-0.3,464,-156,1139,-156S2278-0.3,2278-0.3V683H0V-0.3z";

export function SiteFooter() {
  const scope = useRef<HTMLElement>(null);

  useMotion(scope, (element, { desktop }) => {
    // 1. Column and branding reveal
    const columns = element.querySelectorAll("[data-footer-columns]>div");
    gsap.timeline({ scrollTrigger: { trigger: element, start: "top 93%", once: true } })
      .from(columns, { y: desktop ? 30 : 16, opacity: 0, stagger: 0.09, duration: 0.65, ease: "power3.out" }, 0)
      .from(element.querySelector(".brand-logo"), { scale: 0.9, y: 12, duration: 0.8, ease: "power3.out" }, 0.05);

    // 2. Exact CodePen bGeZvpO velocity-based elastic footer morph
    const bouncyPath = element.querySelector<SVGPathElement>("#footer-bouncy-path");
    if (bouncyPath) {
      ScrollTrigger.create({
        trigger: element,
        start: "top bottom",
        toggleActions: "play pause resume reverse",
        onEnter: (self) => {
          const velocity = self.getVelocity();
          const variation = gsap.utils.clamp(0, 0.85, Math.abs(velocity) / 10000);
          gsap.fromTo(
            bouncyPath,
            { morphSVG: down },
            {
              duration: 2,
              morphSVG: center,
              ease: `elastic.out(${1 + variation}, ${Math.max(0.2, 1 - variation)})`,
              overwrite: "auto",
            }
          );
        },
        onEnterBack: (self) => {
          const velocity = self.getVelocity();
          const variation = gsap.utils.clamp(0, 0.85, Math.abs(velocity) / 10000);
          gsap.fromTo(
            bouncyPath,
            { morphSVG: up },
            {
              duration: 2,
              morphSVG: center,
              ease: `elastic.out(${1 + variation}, ${Math.max(0.2, 1 - variation)})`,
              overwrite: "auto",
            }
          );
        },
      });
    }
  });

  return (
    <footer ref={scope} className={styles.footer}>
      {/* Elastic background SVG */}
      <div className={styles.bouncyWrapper} aria-hidden="true">
        <svg
          id="footer-img"
          className={styles.bouncySvg}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 2278 683"
          preserveAspectRatio="none"
        >
          <path
            id="footer-bouncy-path"
            className={styles.bouncyPath}
            d={center}
          />
        </svg>
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.top} data-footer-columns>
          <div>
            <Link href="/" aria-label="JIO Marketing home">
              <BrandLogo />
            </Link>
            <p>
              Dependable digital marketing services.
              <br />
              Grow your online presence and reach the right audience.
            </p>
          </div>
          <div>
            <MotionHeading as="h2">Explore</MotionHeading>
            <Link href="/about">About us</Link>
            <Link href="/services">Our services</Link>
            <Link href="/work">Our work</Link>
            <Link href="/process">Our process</Link>
          </div>
          <div>
            <MotionHeading as="h2">Get started</MotionHeading>
            <Link href="/contact">
              Start a project <span className="arrow" aria-hidden="true">↗</span>
            </Link>
            <Link href="/style">Our approach</Link>
            <Link href="/shop">Marketing resources</Link>
          </div>
          <div className={styles.note}>
            <span className="eyebrow">JIO Marketing</span>
            <p>
              A dependable digital marketing company helping businesses improve visibility, engage audiences, and achieve online growth.
            </p>
            <Link className="text-link" href="/contact">
              Start a conversation <span className="arrow" aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>© 2026 JIO Marketing. All rights reserved.</p>
          <div>
            <Link href="/account">Client portal</Link>
            <Link href="/cart">Resource bag</Link>
            <Link href="/privacy">Privacy</Link>
            <MotionPreferenceControl />
          </div>
          <span>Built for digital growth.</span>
        </div>
      </div>
    </footer>
  );
}
