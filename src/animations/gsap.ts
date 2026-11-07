"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Observer } from "gsap/Observer";
import { Draggable } from "gsap/Draggable";

export function registerMotion() {
  gsap.registerPlugin(
    ScrollTrigger,
    SplitText,
    Flip,
    MorphSVGPlugin,
    DrawSVGPlugin,
    MotionPathPlugin,
    ScrollToPlugin,
    Observer,
    Draggable
  );
}

export {
  gsap,
  ScrollTrigger,
  SplitText,
  Flip,
  MorphSVGPlugin,
  DrawSVGPlugin,
  MotionPathPlugin,
  Observer,
  Draggable,
};
export const MOTION={fast:0.24,enter:0.65,stagger:0.055,ease:"power3.out",desktop:"(min-width: 1024px)",fine:"(hover: hover) and (pointer: fine)",reduce:"(prefers-reduced-motion: reduce)",allow:"(prefers-reduced-motion: no-preference)"};
export const motionRegistry={text:"SplitText characters / words with line masks",media:"Photo masks and independent inner parallax",hero:"Coordinated brand entrance, orbital paths and SVG morph",gallery:"Desktop pinned horizontal showcase; native phone scrolling",filter:"Flip layout transitions",process:"DrawSVG timeline and step-content sequence",footer:"Stagger, logo entrance and surface transition",navigation:"Header, menu, active indicator, route entrances/exits",counters:"Real studio counts, never invented client metrics",interaction:"Magnetic buttons, project tilt and optional pointer label"};
