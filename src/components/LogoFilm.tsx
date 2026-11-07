"use client";
import { motionAllowed } from "@/animations/MotionPreference";

import { MagneticButton } from "@/components/MagneticControl";
import { gsap } from "@/animations/gsap";
import { useLayoutEffect,useRef } from "react";
import styles from "./LogoFilm.module.css";

export function LogoFilm({ label = "Watch JIO Marketing brand film" }: { label?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const animation = useRef<gsap.core.Tween|null>(null);
  useLayoutEffect(()=>{const player=video.current,popup=dialog.current;return()=>{animation.current?.kill();player?.pause();popup?.close();};},[]);
  function close() { animation.current?.kill(); video.current?.pause(); if(!motionAllowed()){dialog.current?.close();gsap.set(dialog.current,{clearProps:"transform,opacity,clipPath"});return;}animation.current=gsap.to(dialog.current,{opacity:0,scale:.97,duration:.2,onComplete:()=>{dialog.current?.close();gsap.set(dialog.current,{clearProps:"transform,opacity,clipPath"});}}); }
  return <>
    <MagneticButton className={styles.trigger} type="button" onClick={() => { animation.current?.kill();dialog.current?.showModal(); video.current?.play().catch(() => {});if(motionAllowed()){animation.current=gsap.fromTo(dialog.current,{clipPath:"inset(12% 8% 12% 8% round 24px)",scale:.94,opacity:0},{clipPath:"inset(0% 0% 0% 0% round 16px)",scale:1,opacity:1,duration:.6,ease:"power3.out",clearProps:"transform,opacity,clipPath"});} }}><span className={styles.play} aria-hidden="true">▷</span>{label}<span className={styles.duration}>00:10</span></MagneticButton>
    <dialog ref={dialog} className={styles.dialog} aria-label="JIO Marketing brand film" onCancel={event => {event.preventDefault();close();}} onClose={() => video.current?.pause()} onClick={event => { if(event.target === event.currentTarget) close(); }}>
      <div className={styles.top}><span>JIO Marketing / Brand film</span><MagneticButton type="button" onClick={close} aria-label="Close brand film">Close ×</MagneticButton></div>
      <video ref={video} className="logo-video" src="/brand/jio-marketing-logo.mp4" poster="/brand/jio-marketing-logo.jpeg" controls playsInline preload="none" />
    </dialog>
  </>;
}
