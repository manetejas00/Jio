"use client";

import Link from "next/link";
import { MotionPreferenceControl } from "@/animations/MotionPreference";
import { BrandLogo } from "./BrandLogo";
import styles from "./FlowFooter.module.css";

export function SiteFooter() {
  return <footer className={styles.footer}>
    <div className={styles.top}>
      <Link href="/" aria-label="JIO Marketing home" className={styles.brand}><BrandLogo /></Link>
      <div><p>Content, creator partnerships<br />and paid media. Working together for measurable digital growth.</p><p>Dependable digital marketing services helping businesses connect, engage, and scale online.</p></div>
      <nav aria-label="Footer navigation">
        <span role="heading" aria-level={2}>Explore</span><span role="heading" aria-level={2}>Get started</span>
        <Link href="/about">About us</Link><Link href="/contact">Start a conversation</Link>
        <Link href="/services">Our services</Link><Link href="/contact">Discuss a project</Link>
        <Link href="/work">Our work</Link><Link href="/privacy">Privacy policy</Link>
        <Link href="/process">Our process</Link><Link href="/contact">Project brief</Link>
      </nav>
    </div>
    <div className={styles.bottom}>
      <span>© 2026 JIO Marketing. All rights reserved.</span>
      <Link href="/privacy">Privacy</Link>
      <MotionPreferenceControl /><span>Built for digital growth.</span>
    </div>
  </footer>;
}
