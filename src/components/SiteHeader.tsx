"use client";

import { useMotionPreference, motionAllowed } from "@/animations/MotionPreference";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "@/animations/gsap";
import styles from "./SiteHeader.module.css";

const navItems = [
  { label: "Home", href: "/", num: "01" },
  { label: "About", href: "/about", num: "02" },
  { label: "Services", href: "/services", num: "03" },
  { label: "Our Work", href: "/work", num: "04" },
  { label: "Process", href: "/process", num: "05" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { reduced } = useMotionPreference();

  const islandRef = useRef<HTMLDivElement>(null);
  const logoContRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const emblemRef = useRef<HTMLSpanElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const barTopRef = useRef<SVGLineElement>(null);
  const barMidRef = useRef<SVGLineElement>(null);
  const barBotRef = useRef<SVGLineElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  // Helper to compute responsive expanded width matching CodePen JoRMPLg
  const getExpandedWidth = useCallback(() => {
    if (typeof window === "undefined") return 400;
    return Math.min(window.innerWidth * 0.92, 400);
  }, []);

  // Build the master GSAP animation timeline as in CodePen JoRMPLg
  const initTimeline = useCallback(() => {
    if (
      !islandRef.current ||
      !overlayRef.current ||
      !panelRef.current ||
      !barTopRef.current ||
      !barMidRef.current ||
      !barBotRef.current ||
      !backdropRef.current ||
      !logoRef.current ||
      !emblemRef.current
    ) {
      return;
    }

    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }

    const expandedWidth = getExpandedWidth();
    const links = panelRef.current.querySelectorAll(`.${styles.menuLink}`);

    const tl = gsap.timeline({ paused: true });

    tl.set(overlayRef.current, { pointerEvents: "auto" }, 0)
      .to(
        islandRef.current,
        {
          width: expandedWidth,
          duration: 0.8,
          ease: "back.out(2)",
          easeReverse: "power2.out",
        },
        0
      )
      .to(
        logoRef.current,
        {
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
          easeReverse: "power4.out",
        },
        0.1
      )
      .to(
        emblemRef.current,
        {
          rotation: 180,
          duration: 0.5,
          ease: "back.out",
          easeReverse: "power4.out",
        },
        0.12
      )
      .to(
        barMidRef.current,
        {
          opacity: 0,
          duration: 0.15,
          ease: "power2.in",
          easeReverse: "power2.out",
        },
        0
      )
      .to(
        barTopRef.current,
        {
          attr: { x1: 3, y1: 3, x2: 13, y2: 13 },
          duration: 0.28,
          ease: "power3.inOut",
        },
        0
      )
      .to(
        barBotRef.current,
        {
          attr: { x1: 13, y1: 3, x2: 3, y2: 13 },
          duration: 0.28,
          ease: "power3.inOut",
        },
        0
      )
      .to(
        backdropRef.current,
        {
          opacity: 1,
          duration: 0.3,
          ease: "power2.out",
        },
        0
      )
      .from(
        panelRef.current,
        {
          autoAlpha: 0,
          yPercent: -10,
          scale: 0.6,
          duration: 0.8,
          transformOrigin: "top center",
          ease: "back.out(2)",
          easeReverse: "power3.out",
        },
        0.1
      )
      .from(
        links,
        {
          opacity: 0,
          y: 6,
          duration: 0.32,
          ease: "power2.out",
          easeReverse: "power2.inOut",
          stagger: 0.05,
        },
        0.22
      );

    timelineRef.current = tl;
  }, [getExpandedWidth]);

  // Initialize and handle window resizing
  useEffect(() => {
    initTimeline();

    const handleResize = () => {
      if (!open) {
        initTimeline();
      } else if (islandRef.current) {
        gsap.to(islandRef.current, {
          width: getExpandedWidth(),
          duration: 0.2,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      timelineRef.current?.kill();
      timelineRef.current = null;
      document.body.style.overflow = "";
    };
  }, [initTimeline, open, getExpandedWidth]);

  // Toggle open / close with GSAP timeline
  const toggleMenu = () => {
    if (!motionAllowed() || reduced) {
      setOpen((prev) => !prev);
      return;
    }

    if (!timelineRef.current) {
      initTimeline();
    }
    const tl = timelineRef.current;
    if (!tl) return;

    if (!open) {
      setOpen(true);
      document.body.style.overflow = "hidden";
      tl.timeScale(1).play();
    } else {
      setOpen(false);
      document.body.style.overflow = "";
      tl.eventCallback("onReverseComplete", () => {
        if (overlayRef.current) {
          gsap.set(overlayRef.current, { pointerEvents: "none" });
        }
      });
      tl.timeScale(1.15).reverse();
    }
  };

  // Close helper
  const closeMenu = useCallback(() => {
    if (!open) return;
    setOpen(false);
    document.body.style.overflow = "";

    const tl = timelineRef.current;
    if (tl) {
      tl.eventCallback("onReverseComplete", () => {
        if (overlayRef.current) {
          gsap.set(overlayRef.current, { pointerEvents: "none" });
        }
      });
      tl.timeScale(1.2).reverse();
    }
  }, [open]);

  // Auto-close on route change
  useEffect(() => {
    if (open) {
      closeMenu();
    }
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keyboard accessibility: Escape to close and Tab focus trap
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        closeMenu();
        menuBtnRef.current?.focus();
      }
    };

    const handleFocusTrap = (e: KeyboardEvent) => {
      if (!open || e.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(`.${styles.menuLink}[tabindex="0"]`)
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keydown", handleFocusTrap);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keydown", handleFocusTrap);
    };
  }, [open, closeMenu]);

  return (
    <>
      {/* ── FLOATING ISLAND ── */}
      <aside className={styles.islandWrapper} aria-label="Quick Navigation">
        <div ref={islandRef} className={styles.island}>
          {/* Logo container revealed during expansion */}
          <div ref={logoContRef} className={styles.islandLogoCont}>
            <Link
              href="/"
              className={styles.islandLogoLink}
              onClick={closeMenu}
              tabIndex={open ? 0 : -1}
              aria-label="JIO Marketing Home"
            >
              <div ref={logoRef} className={styles.islandLogo}>
                <span ref={emblemRef} className={styles.emblemIcon} aria-hidden="true">
                  ✳
                </span>
                <span className={styles.brandTitle}>JIO MARKETING</span>
              </div>
            </Link>
          </div>

          {/* Morphing hamburger button */}
          <button
            ref={menuBtnRef}
            className={styles.menuBtn}
            id="menuToggle"
            type="button"
            aria-expanded={open}
            aria-controls="menu-overlay"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={toggleMenu}
          >
            <div className={styles.buttonCont}>
              <svg
                className={styles.menuIcon}
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <line
                  ref={barTopRef}
                  className={`${styles.bar} ${styles.barTop}`}
                  x1="2"
                  y1="5"
                  x2="14"
                  y2="5"
                  stroke="#BBBAA6"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <line
                  ref={barMidRef}
                  className={`${styles.bar} ${styles.barMid}`}
                  x1="2"
                  y1="8"
                  x2="14"
                  y2="8"
                  stroke="#BBBAA6"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <line
                  ref={barBotRef}
                  className={`${styles.bar} ${styles.barBot}`}
                  x1="2"
                  y1="11"
                  x2="14"
                  y2="11"
                  stroke="#BBBAA6"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </button>
        </div>
      </aside>

      {/* ── OVERLAY & BACKDROP ── */}
      <div
        ref={overlayRef}
        className={styles.menuOverlay}
        id="menu-overlay"
        role="dialog"
        aria-modal={open}
        aria-label="Navigation menu"
      >
        <div
          ref={backdropRef}
          className={styles.menuBackdrop}
          onClick={closeMenu}
          aria-hidden="true"
        />

        {/* ── DROPDOWN PANEL ── */}
        <div ref={panelRef} className={styles.menuPanel}>
          <nav aria-label="Main Navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                className={styles.menuLink}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={closeMenu}
                tabIndex={open ? 0 : -1}
              >
                <span className={styles.linkText}>
                  {item.label}
                  {pathname === item.href && (
                    <span className={styles.activeDot} aria-hidden="true">
                      ●
                    </span>
                  )}
                </span>
                <span className={styles.linkNum}>{item.num}</span>
              </Link>
            ))}

            {/* Preserved Start a conversation CTA row */}
            <Link
              className={`${styles.menuLink} ${styles.menuCta}`}
              href="/contact"
              aria-current={pathname === "/contact" ? "page" : undefined}
              onClick={closeMenu}
              tabIndex={open ? 0 : -1}
            >
              <span className={styles.linkText}>
                Start a conversation <span className="arrow" aria-hidden="true">↗</span>
              </span>
              <span className={styles.linkNum}>06</span>
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
}
