"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/animations/gsap";
import { motionAllowed } from "@/animations/MotionPreference";
import styles from "./Modals.module.css";

/** Native dialog supplies focus containment, background inertness, and screen-reader semantics. */
export function BaseModal({title, children, onClose, restoreFocus, dismissOutside = true}: {
  title: string; children: ReactNode; onClose: () => void;
  restoreFocus: () => void; dismissOutside?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const animation = useRef<gsap.core.Tween | null>(null);
  const closing = useRef(false);
  const outsideDown = useRef(false);

  useLayoutEffect(() => {
    const element = dialog.current!;
    const root = document.documentElement;
    const body = document.body;
    const old = {rootOverflow: root.style.overflow, bodyOverflow: body.style.overflow, padding: body.style.paddingRight};
    const gap = window.innerWidth - root.clientWidth;
    if (gap > 0) body.style.paddingRight = `${parseFloat(getComputedStyle(body).paddingRight) + gap}px`;
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    element.showModal();
    heading.current?.focus({preventScroll: true});
    if (motionAllowed()) animation.current = gsap.fromTo(panel.current, {y: 18, opacity: 0}, {y: 0, opacity: 1, duration: .3, ease: "power3.out", clearProps: "transform,opacity"});
    return () => {
      animation.current?.kill();
      element.close();
      root.style.overflow = old.rootOverflow;
      body.style.overflow = old.bodyOverflow;
      body.style.paddingRight = old.padding;
      restoreFocus();
    };
  }, [restoreFocus]);

  useLayoutEffect(() => {
    heading.current?.focus({preventScroll: true});
    panel.current?.querySelector<HTMLElement>("[data-modal-body]")?.scrollTo(0, 0);
  }, [title]);

  function close() {
    if (closing.current) return;
    closing.current = true;
    animation.current?.kill();
    if (!motionAllowed()) { onClose(); return; }
    animation.current = gsap.to(panel.current, {y: 10, opacity: 0, duration: .18, ease: "power2.in", onComplete: onClose});
  }

  return <dialog ref={dialog} className={styles.shell} aria-labelledby="jio-modal-title" aria-modal="true"
    onCancel={event => {event.preventDefault(); close();}}
    onPointerDown={event => {outsideDown.current = event.target === event.currentTarget;}}
    onClick={event => {if (dismissOutside && outsideDown.current && event.target === event.currentTarget) close(); outsideDown.current = false;}}>
    <div ref={panel} className={styles.panel}>
      <header className={styles.header}>
        <div><p className="eyebrow">JIO MARKETING</p><h2 ref={heading} id="jio-modal-title" tabIndex={-1}>{title}</h2></div>
        <button type="button" className={styles.close} onClick={close} aria-label="Close dialog"><span aria-hidden="true">×</span></button>
      </header>
      <div className={styles.body} data-modal-body>{children}</div>
    </div>
  </dialog>;
}
