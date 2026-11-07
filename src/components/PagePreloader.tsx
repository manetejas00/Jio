"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "@/animations/gsap";
import { motionAllowed } from "@/animations/MotionPreference";
import styles from "./PagePreloader.module.css";

const STATUS_MESSAGES = [
  "Initializing digital architecture…",
  "Loading strategic assets…",
  "Optimizing interface…",
  "Ready.",
];

export function PagePreloader() {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);
  const [status, setStatus] = useState(STATUS_MESSAGES[0]);
  const [percent, setPercent] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    // Check if preloader has already run in this window session
    const hasLoaded = sessionStorage.getItem("jio_preloader_complete");
    if (hasLoaded || !motionAllowed()) {
      setHidden(true);
      setRemoved(true);
      return;
    }

    const stage = stageRef.current;
    const fill = fillRef.current;
    const container = containerRef.current;
    if (!stage || !fill || !container) return;

    // Lock body scrolling during preloader
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const progressObj = { value: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setStatus(STATUS_MESSAGES[3]);
        sessionStorage.setItem("jio_preloader_complete", "true");

        // Premium exit transition matching Experience Mode
        gsap.to(stage, {
          scale: 0.94,
          opacity: 0,
          duration: 0.4,
          ease: "power2.inOut",
        });

        gsap.to(container, {
          opacity: 0,
          duration: 0.5,
          delay: 0.15,
          ease: "power3.inOut",
          onComplete: () => {
            document.body.style.overflow = prevOverflow;
            setHidden(true);
            setRemoved(true);
          },
        });
      },
    });

    tlRef.current = tl;

    // Stage entrance
    gsap.fromTo(
      stage,
      { opacity: 0, scale: 0.92, y: 12 },
      { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "power2.out" }
    );

    // Progress increments
    tl.to(progressObj, {
      value: 45,
      duration: 0.28,
      ease: "power2.out",
      onUpdate: () => {
        const p = Math.round(progressObj.value);
        setPercent(p);
        if (fill) fill.style.width = `${p}%`;
      },
    })
      .add(() => setStatus(STATUS_MESSAGES[1]))
      .to(progressObj, {
        value: 82,
        duration: 0.25,
        ease: "power1.inOut",
        onUpdate: () => {
          const p = Math.round(progressObj.value);
          setPercent(p);
          if (fill) fill.style.width = `${p}%`;
        },
      })
      .add(() => setStatus(STATUS_MESSAGES[2]))
      .to(progressObj, {
        value: 100,
        duration: 0.2,
        ease: "power2.in",
        onUpdate: () => {
          const p = Math.round(progressObj.value);
          setPercent(p);
          if (fill) fill.style.width = `${p}%`;
        },
      });

    // Failsafe timeout in case animation is interrupted
    const failsafe = setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      setHidden(true);
      setRemoved(true);
    }, 1200);

    return () => {
      clearTimeout(failsafe);
      document.body.style.overflow = prevOverflow;
      tl.kill();
    };
  }, []);

  if (removed) return null;

  return (
    <aside
      ref={containerRef}
      className={`${styles.preloader} ${hidden ? styles.hidden : ""}`}
      aria-label="Loading JIO Marketing"
      role="status"
      aria-live="polite"
    >
      <div className={styles.backdrop} aria-hidden="true" />
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.emblemWrapper}>
          <div className={styles.glowRing} aria-hidden="true" />
          <Image
            src="/brand/jio-marketing-logo-transparent.png"
            alt="JIO Marketing"
            width={72}
            height={72}
            priority
            className={styles.emblem}
          />
        </div>
        <h2 className={styles.brandTitle}>JIO Marketing</h2>
        <p className={styles.statusText}>{status}</p>
        <div className={styles.barTrack} aria-hidden="true">
          <div ref={fillRef} className={styles.barFill} />
        </div>
        <span className={styles.percent} aria-hidden="true">
          {percent}%
        </span>
      </div>
    </aside>
  );
}
