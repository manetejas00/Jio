"use client";

import { ModalLink as Link } from "@/components/modals/ModalLink";
import { MotionPreferenceControl } from "@/animations/MotionPreference";
import { BrandLogo } from "./BrandLogo";
import styles from "./FlowFooter.module.css";

export function SiteFooter() {
  return <footer className={styles.footer}>
    <div className={styles.top}>
      <Link href="/" aria-label="JIO Marketing home" className={styles.brand}><BrandLogo /></Link>
      <div><p>Content, creator partnerships<br />and paid media. Working together.</p><p>Dependable digital marketing services.</p><p>Grow your online presence and reach the right audience.</p><p>A dependable digital marketing company helping businesses improve visibility, engage audiences, and achieve online growth.</p></div>
      <nav aria-label="Footer navigation">
        <span role="heading" aria-level={2}>Explore</span><span role="heading" aria-level={2}>Get started</span>
        <Link href="/about">About us</Link><Link href="/contact">Start a project</Link>
        <Link href="/services">Our services</Link><Link href="/style">Our approach</Link>
        <Link href="/work">Our work</Link><Link href="/shop">Marketing resources</Link>
        <Link href="/process">Our process</Link><Link href="/contact">Start a conversation</Link>
        <Link href="/work">Marketing concepts</Link><Link href="/contact">Contact</Link>
        <Link href="/account">Client portal preview</Link><Link href="/cart">Resource selection preview</Link>
        <Link href="/account">Client portal</Link><Link href="/cart">Resource bag</Link>
      </nav>
    </div>
    <div className={styles.bottom}>
      <span>© 2026 JIO Marketing. All rights reserved.</span>
      <Link href="/privacy">Privacy</Link>
      <MotionPreferenceControl /><span>Built for digital growth.</span>
    </div>
  </footer>;
}
