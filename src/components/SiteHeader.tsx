"use client";

import { useMotionPreference, motionAllowed } from "@/animations/MotionPreference";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MagneticButton, MagneticLink as Link } from "@/components/MagneticControl";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useMotion } from "@/animations/useMotion";
import { BrandLogo } from "./BrandLogo";
import styles from "./SiteHeader.module.css";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our work", href: "/work" },
  { label: "Process", href: "/process" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { reduced } = useMotionPreference();

  const scope = useRef<HTMLElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const entered = useRef(false);
  const headerTween = useRef<gsap.core.Tween | null>(null);

  // Position the indicator to the currently active route item
  const positionActiveIndicator = useCallback(() => {
    const nav = navigation.current;
    if (!nav) return;
    const indicator = nav.querySelector<HTMLElement>("[data-nav-indicator]");
    const current = nav.querySelector<HTMLElement>("a[aria-current='page']");

    if (!indicator) return;

    if (!current || getComputedStyle(nav).display === "none") {
      gsap.to(indicator, { opacity: 0, duration: 0.25, overwrite: "auto" });
      return;
    }

    gsap.to(indicator, {
      x: current.offsetLeft,
      width: current.offsetWidth,
      opacity: 1,
      duration: 0.45,
      ease: "power3.out",
      overwrite: "auto",
    });
  }, []);

  // Header entrance, scroll behavior, and active tracking indicator
  useMotion(
    scope,
    (element, { desktop, fine }) => {
      if (!entered.current) {
        gsap.from(element, { y: -18, opacity: 0, duration: 0.6, ease: "power3.out" });
        entered.current = true;
      }

      positionActiveIndicator();
      window.addEventListener("resize", positionActiveIndicator);

      const trigger =
        desktop && fine
          ? ScrollTrigger.create({
              start: 0,
              end: "max",
              onUpdate: (self) => {
                headerTween.current = gsap.to(element, {
                  yPercent:
                    self.scroll() < 150 || self.direction < 0 || element.contains(document.activeElement)
                      ? 0
                      : -105,
                  duration: 0.35,
                  ease: "power2.out",
                  overwrite: "auto",
                });
              },
            })
          : null;

      return () => {
        window.removeEventListener("resize", positionActiveIndicator);
        trigger?.kill();
        headerTween.current?.kill();
        gsap.set(element, { clearProps: "transform" });
      };
    },
    pathname
  );

  // Dynamic link hover tracking for desktop
  useEffect(() => {
    const nav = navigation.current;
    if (!nav || !motionAllowed() || reduced) return;

    const indicator = nav.querySelector<HTMLElement>("[data-nav-indicator]");
    const navLinks = nav.querySelectorAll<HTMLElement>("a");

    const onLinkEnter = (e: MouseEvent | FocusEvent) => {
      const link = (e.currentTarget as HTMLElement) || (e.target as HTMLElement);
      if (!indicator || !link) return;

      gsap.to(indicator, {
        x: link.offsetLeft,
        width: link.offsetWidth,
        opacity: 1,
        duration: 0.38,
        ease: "power3.out",
        overwrite: "auto",
      });

      gsap.to(link, {
        y: -2,
        duration: 0.22,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const onLinkLeave = (e: MouseEvent | FocusEvent) => {
      const link = (e.currentTarget as HTMLElement) || (e.target as HTMLElement);
      if (link) {
        gsap.to(link, {
          y: 0,
          duration: 0.22,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    };

    const onNavLeave = () => {
      positionActiveIndicator();
    };

    navLinks.forEach((link) => {
      link.addEventListener("mouseenter", onLinkEnter);
      link.addEventListener("mouseleave", onLinkLeave);
      link.addEventListener("focusin", onLinkEnter);
      link.addEventListener("focusout", onLinkLeave);
    });

    nav.addEventListener("mouseleave", onNavLeave);

    return () => {
      navLinks.forEach((link) => {
        link.removeEventListener("mouseenter", onLinkEnter);
        link.removeEventListener("mouseleave", onLinkLeave);
        link.removeEventListener("focusin", onLinkEnter);
        link.removeEventListener("focusout", onLinkLeave);
      });
      nav.removeEventListener("mouseleave", onNavLeave);
    };
  }, [pathname, reduced, positionActiveIndicator]);

  // CodePen raMQBVQ pattern: Reusable timeline clear & rebuild for mobile menu states
  const toggleMenu = () => {
    if (!motionAllowed() || typeof window === "undefined" || window.innerWidth > 760) {
      setOpen((prev) => !prev);
      return;
    }

    if (!menuTl.current) {
      menuTl.current = gsap.timeline();
    }
    const tl = menuTl.current;

    // 1. Clear existing timeline before rebuilding state
    tl.clear();

    const spans = menu.current?.querySelectorAll("span");
    const navEl = navigation.current;

    if (!open) {
      // REBUILD: Entrance state
      setOpen(true);

      if (spans && spans.length >= 2) {
        tl.to(spans[0], { rotation: 45, y: 4, duration: 0.3, ease: "power2.out" }, 0).to(
          spans[1],
          { rotation: -45, y: -4, duration: 0.3, ease: "power2.out" },
          0
        );
      }

      if (navEl) {
        tl.fromTo(
          navEl,
          { opacity: 0, y: -16 },
          { opacity: 1, y: 0, duration: 0.36, ease: "power3.out", clearProps: "transform,opacity" },
          0.05
        ).fromTo(
          navEl.querySelectorAll("a"),
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.045, duration: 0.32, ease: "power3.out", clearProps: "transform,opacity" },
          0.1
        );
      }
    } else {
      // REBUILD: Exit state
      if (spans && spans.length >= 2) {
        tl.to(spans[0], { rotation: 0, y: 0, duration: 0.24, ease: "power2.inOut" }, 0).to(
          spans[1],
          { rotation: 0, y: 0, duration: 0.24, ease: "power2.inOut" },
          0
        );
      }

      if (navEl) {
        tl.to(navEl, {
          opacity: 0,
          y: -10,
          duration: 0.2,
          ease: "power2.in",
          onComplete: () => {
            setOpen(false);
          },
        });
      } else {
        setOpen(false);
      }
    }
  };

  const closeMenu = () => {
    if (!open) return;
    if (!motionAllowed() || typeof window === "undefined" || window.innerWidth > 760) {
      setOpen(false);
      return;
    }

    if (!menuTl.current) {
      menuTl.current = gsap.timeline();
    }
    const tl = menuTl.current;
    tl.clear();

    const spans = menu.current?.querySelectorAll("span");
    const navEl = navigation.current;

    if (spans && spans.length >= 2) {
      tl.to(spans[0], { rotation: 0, y: 0, duration: 0.24, ease: "power2.inOut" }, 0).to(
        spans[1],
        { rotation: 0, y: 0, duration: 0.24, ease: "power2.inOut" },
        0
      );
    }

    if (navEl) {
      tl.to(navEl, {
        opacity: 0,
        y: -10,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => setOpen(false),
      });
    } else {
      setOpen(false);
    }
  };

  return (
    <header
      ref={scope}
      className={styles.header}
      onFocusCapture={() => {
        headerTween.current = gsap.to(scope.current, { yPercent: 0, duration: 0.2, overwrite: "auto" });
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          closeMenu();
          menu.current?.focus();
        }
      }}
    >
      <div className={`container ${styles.bar}`}>
        <Link className={styles.logo} href="/" aria-label="JIO Marketing home" onClick={closeMenu}>
          <BrandLogo preload />
        </Link>
        <nav
          ref={navigation}
          id="primary-navigation"
          aria-label="Primary"
          className={open ? `${styles.nav} ${styles.open}` : styles.nav}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}
          <span className={styles.indicator} data-nav-indicator aria-hidden="true" />
          <Link className={`button ${styles.mobileCta}`} href="/contact" onClick={closeMenu}>
            Let’s talk <span className="arrow" aria-hidden="true">↗</span>
          </Link>
        </nav>
        <div className={styles.end}>
          <Link href="/contact" className={`button ${styles.desktopCta}`}>
            Let’s talk <span className="arrow" aria-hidden="true">↗</span>
          </Link>
          <MagneticButton
            ref={menu}
            className={styles.menu}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={toggleMenu}
          >
            <span />
            <span />
          </MagneticButton>
        </div>
      </div>
    </header>
  );
}
