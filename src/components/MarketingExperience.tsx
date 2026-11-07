"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "@/animations/gsap";
import { useMotionPreference } from "@/animations/MotionPreference";
import styles from "./MarketingExperience.module.css";

interface Agent {
  id: string;
  name: string;
  color: string;
  action: string;
  targetSelector: string;
  startX: number;
  startY: number;
}

const AGENTS: Agent[] = [
  {
    id: "seo",
    name: "01 / SEO Strategist",
    color: "#a1fe3e",
    action: "Auditing keyword intent & search structure",
    targetSelector: "h1",
    startX: 120,
    startY: 200,
  },
  {
    id: "creative",
    name: "02 / Creative Lead",
    color: "#4afbad",
    action: "Refining visual hierarchy & brand rhythm",
    targetSelector: ".display-serif",
    startX: 640,
    startY: 180,
  },
  {
    id: "ads",
    name: "03 / Paid Media Lead",
    color: "#5df8fd",
    action: "Configuring audience conversion parameters",
    targetSelector: ".actions",
    startX: 300,
    startY: 420,
  },
  {
    id: "content",
    name: "04 / Content Director",
    color: "#eefefe",
    action: "Crafting multi-channel value messaging",
    targetSelector: ".lead",
    startX: 520,
    startY: 340,
  },
];

export function MarketingExperience() {
  const [active, setActive] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [typedText, setTypedText] = useState("");
  const { reduced } = useMotionPreference();
  const containerRef = useRef<HTMLDivElement>(null);
  const ctxRef = useRef<gsap.Context | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Play gentle synthesized chime when sound is enabled
  const playChime = useCallback((freq = 440) => {
    if (!soundEnabled) return;
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.36);
    } catch {
      // AudioContext not allowed or unsupported
    }
  }, [soundEnabled]);

  // Handle hotkeys (Alt+Shift+S to toggle, Escape to close)
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && active) {
        setActive(false);
      } else if (e.altKey && e.shiftKey && (e.key.toLowerCase() === "s" || e.code === "KeyS")) {
        e.preventDefault();
        setActive((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [active]);

  // Run or tear down the GSAP collaborative cursor animation
  useEffect(() => {
    if (!active || reduced) {
      if (ctxRef.current) {
        ctxRef.current.revert();
        ctxRef.current = null;
      }
      return;
    }

    const stage = containerRef.current;
    if (!stage) return;

    // Typewriter effect simulation
    const phrases = [
      "Auditing high-intent keywords...",
      "Aligning multi-channel content roadmap...",
      "Optimizing conversion pathways across devices...",
      "JIO Marketing collaborative strategy in motion.",
    ];
    let phraseIdx = 0;
    let charIdx = 0;
    let typingTimer: NodeJS.Timeout;

    function typeNext() {
      const current = phrases[phraseIdx];
      if (charIdx <= current.length) {
        setTypedText(current.slice(0, charIdx));
        charIdx++;
        typingTimer = setTimeout(typeNext, 45);
      } else {
        typingTimer = setTimeout(() => {
          charIdx = 0;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          typeNext();
        }, 2200);
      }
    }
    typeNext();

    // GSAP context for the overlay animation
    const ctx = gsap.context(() => {
      const cursorEls = stage.querySelectorAll<HTMLElement>("[data-agent-cursor]");
      const selectBox = stage.querySelector<HTMLElement>("[data-selection-box]");
      const crosshairs = stage.querySelectorAll<SVGElement>("[data-crosshair]");
      const connector = stage.querySelector<SVGPathElement>("[data-connector-path]");

      // Entrance animation for HUD and cursors
      gsap.from(stage.querySelector(`.${styles.hudBar}`), {
        y: -40,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
      });

      gsap.from(cursorEls, {
        scale: 0.4,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "back.out(1.8)",
      });

      // Collaborative cursor motion timelines
      AGENTS.forEach((agent, i) => {
        const cursor = cursorEls[i];
        if (!cursor) return;

        const tl = gsap.timeline({ repeat: -1, yoyo: true });
        const targetEl = document.querySelector<HTMLElement>(agent.targetSelector);
        const rect = targetEl?.getBoundingClientRect();

        const destX = rect ? rect.left + rect.width * (0.2 + 0.2 * i) : agent.startX + 200;
        const destY = rect ? rect.top + window.scrollY * 0.1 : agent.startY + 150;

        tl.to(cursor, {
          x: destX,
          y: destY,
          duration: 3 + i * 0.8,
          ease: "power2.inOut",
          onStart: () => playChime(320 + i * 110),
        })
          .to(cursor, {
            x: destX + (i % 2 === 0 ? 60 : -60),
            y: destY + (i % 2 === 0 ? -40 : 50),
            duration: 2.4,
            ease: "sine.inOut",
          })
          .to(cursor, {
            x: agent.startX,
            y: agent.startY,
            duration: 3.2,
            ease: "power3.inOut",
          });
      });

      // Animated selection marquee box
      if (selectBox) {
        const heroHeading = document.querySelector<HTMLElement>("h1");
        if (heroHeading) {
          const rect = heroHeading.getBoundingClientRect();
          gsap.set(selectBox, {
            left: rect.left - 16,
            top: rect.top - 12,
            width: rect.width + 32,
            height: rect.height + 24,
            opacity: 0,
            scale: 0.98,
          });

          gsap.to(selectBox, {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            delay: 0.6,
            ease: "power2.out",
          });
        }
      }

      // Animated crosshair markers pulse
      if (crosshairs.length) {
        gsap.to(crosshairs, {
          opacity: 0.8,
          rotation: 90,
          transformOrigin: "center center",
          stagger: 0.2,
          duration: 4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // Animated connector path draw
      if (connector) {
        const len = connector.getTotalLength ? connector.getTotalLength() : 800;
        gsap.fromTo(
          connector,
          { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 2.8, ease: "power2.out", repeat: -1, repeatDelay: 1 }
        );
      }
    }, stage);

    ctxRef.current = ctx;

    return () => {
      clearTimeout(typingTimer);
      ctx.revert();
      ctxRef.current = null;
    };
  }, [active, reduced, playChime]);

  // Restart the interactive animation
  function replay() {
    if (!active) return;
    setActive(false);
    setTimeout(() => setActive(true), 100);
  }

  return (
    <>
      {/* Floating Launch Trigger (Homepage only, Desktop) */}
      {!active && !reduced && (
        <button
          type="button"
          className={styles.floatingTrigger}
          onClick={() => setActive(true)}
          aria-label="Experience website with interactive marketing swarm"
          title="Experience JIO Marketing (Alt+Shift+S)"
        >
          <span className={styles.triggerPulse} aria-hidden="true" />
          <span>Experience Website</span>
          <span className={styles.hotkeyBadge} aria-hidden="true">
            Alt+Shift+S
          </span>
        </button>
      )}

      {/* Interactive Overlay Mode */}
      {active && (
        <div
          ref={containerRef}
          className={styles.overlayStage}
          role="dialog"
          aria-modal="true"
          aria-label="JIO Marketing Interactive Experience"
        >
          <div
            className={styles.overlayBackdrop}
            onClick={() => setActive(false)}
            aria-hidden="true"
          />

          {/* HUD Navigation Toolbar */}
          <header className={styles.hudBar}>
            <div className={styles.hudBrand}>
              <span style={{ fontSize: 14 }}>✳</span>
              <span>JIO MARKETING INTERACTIVE</span>
            </div>
            <div className={styles.hudDivider} aria-hidden="true" />
            <div className={styles.hudActions}>
              <button
                type="button"
                className={styles.hudButton}
                onClick={replay}
                title="Replay animation"
              >
                ↺ Replay
              </button>
              <button
                type="button"
                className={styles.hudButton}
                onClick={() => setSoundEnabled((v) => !v)}
                title="Toggle sound effects"
              >
                {soundEnabled ? "🔊 Sound On" : "🔇 Sound Off"}
              </button>
              <button
                type="button"
                className={`${styles.hudButton} ${styles.hudExit}`}
                onClick={() => setActive(false)}
                title="Exit experience (Esc)"
              >
                ✕ Exit (Esc)
              </button>
            </div>
          </header>

          {/* SVG Overlay: Crosshairs, guides, and dynamic connector lines */}
          <svg className={styles.svgCanvas} aria-hidden="true">
            <defs>
              <linearGradient id="jioGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a1fe3e" stopOpacity="0.7" />
                <stop offset="50%" stopColor="#4afbad" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#5df8fd" stopOpacity="0.8" />
              </linearGradient>
            </defs>

            {/* Crosshairs at key alignment points */}
            <g data-crosshair transform="translate(180, 220)" stroke="#4afbad" strokeWidth="1" opacity="0.4">
              <line x1="-12" y1="0" x2="12" y2="0" />
              <line x1="0" y1="-12" x2="0" y2="12" />
              <circle r="4" fill="none" />
            </g>
            <g data-crosshair transform="translate(880, 260)" stroke="#5df8fd" strokeWidth="1" opacity="0.4">
              <line x1="-12" y1="0" x2="12" y2="0" />
              <line x1="0" y1="-12" x2="0" y2="12" />
              <circle r="4" fill="none" />
            </g>

            {/* Ruler alignment guide lines */}
            <line x1="0" y1="120" x2="100%" y2="120" stroke="rgba(74, 251, 173, 0.12)" strokeDasharray="4 4" />
            <line x1="0" y1="520" x2="100%" y2="520" stroke="rgba(161, 254, 62, 0.12)" strokeDasharray="4 4" />

            {/* Pen-tool connection curves */}
            <path
              data-connector-path
              d="M 160 240 C 380 180, 520 440, 860 280"
              fill="none"
              stroke="url(#jioGrad)"
              strokeWidth="2"
            />
          </svg>

          {/* Selection Marquee Box */}
          <div data-selection-box className={styles.selectionBox} aria-hidden="true">
            <span className={styles.selectionLabel}>Value Proposition Selection</span>
          </div>

          {/* Collaborative Multiplayer Marketing Cursors */}
          {AGENTS.map((agent) => (
            <div
              key={agent.id}
              data-agent-cursor
              className={styles.agentCursor}
              style={{ transform: `translate(${agent.startX}px, ${agent.startY}px)` }}
              aria-hidden="true"
            >
              <svg
                className={styles.cursorPointer}
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M5.65 3.15C5.12 2.62 4.23 2.99 4.23 3.74V19.2C4.23 19.86 5.03 20.19 5.5 19.72L9.82 15.4H17.2C17.9 15.4 18.28 14.58 17.82 14.05L5.65 3.15Z"
                  fill={agent.color}
                  stroke="#071e16"
                  strokeWidth="1.5"
                />
              </svg>
              <div
                className={styles.cursorBadge}
                style={{
                  background: agent.color,
                  color: "#071e16",
                }}
              >
                {agent.name}
              </div>
              <div className={styles.cursorAction}>{agent.action}</div>
            </div>
          ))}

          {/* Typing Simulation HUD */}
          <div className={styles.typingPill}>
            <span style={{ color: "var(--brand-mint)", fontWeight: 700 }}>Strategy Live:</span>
            <span>{typedText}</span>
            <span className={styles.typingCursor} aria-hidden="true" />
          </div>
        </div>
      )}
    </>
  );
}
