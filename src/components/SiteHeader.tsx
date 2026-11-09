"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ModalLink as Link } from "@/components/modals/ModalLink";
import styles from "./SiteHeader.module.css";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "Process", href: "/process" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY >= window.innerHeight - 120);
    update(); window.addEventListener("scroll", update, {passive: true});
    return () => window.removeEventListener("scroll", update);
  }, []);
  const headerRef = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const frame = requestAnimationFrame(closeMenu);
    return () => cancelAnimationFrame(frame);
  }, [pathname, closeMenu]);

  useEffect(() => {
    const desktop = matchMedia("(min-width: 901px)");
    const closeOnDesktop = () => { if (desktop.matches) closeMenu(); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [closeMenu]);

  useEffect(() => {
    if (!open) return;
    const handlePointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) closeMenu();
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButton.current?.focus();
      }
    };
    document.addEventListener("pointerdown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open, closeMenu]);

  function links(mobile = false) {
    return <>
      {navItems.map((item) => (
        <Link key={item.href} href={item.href} className={styles.navLink}
          aria-current={pathname === item.href ? "page" : undefined} onClick={closeMenu}>
          {item.label}
        </Link>
      ))}
      <Link href="/contact" className={styles.cta} onClick={closeMenu}
        aria-current={pathname === "/contact" ? "page" : undefined}>
        Start a conversation <span aria-hidden="true">↗</span>
      </Link>
      {mobile && <span className={styles.menuNote}>Clear plans. Relevant audiences. Strategy. Visibility. Growth.</span>}
    </>;
  }

  return (
    <header ref={headerRef} className={styles.header} data-home={pathname === "/"} data-scrolled={scrolled}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="JIO Marketing Home" onClick={closeMenu}>
          <Image src="/brand/jio-marketing-logo-transparent.png" alt="JIO Marketing"
            width={1678} height={937} sizes="(max-width: 900px) 136px, 174px" preload className={styles.logo} />
        </Link>
        <nav className={styles.desktopNav} aria-label="Main Navigation">{navItems.map(item => <Link key={item.href} className={styles.navLink} href={item.href} onClick={closeMenu}>{item.label}</Link>)}</nav><Link className={`${styles.cta} ${styles.desktopCta}`} href="/contact">Start a conversation <span aria-hidden="true">↗</span></Link>
        <button ref={menuButton} type="button" className={styles.menuButton} onClick={() => setOpen(value => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="mobile-navigation" aria-expanded={open}>
          <span className={styles.menuIcon} data-open={open} aria-hidden="true"><span /><span /><span /></span>
        </button>
      </div>
      <nav id="mobile-navigation" className={styles.mobileNav} aria-label="Mobile Navigation" hidden={!open}>
        <div className={styles.mobileInner}>{links(true)}</div>
      </nav>
    </header>
  );
}
