"use client";
import { useRef,type ReactNode } from "react";
import { gsap } from "./gsap";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
gsap.registerPlugin(MorphSVGPlugin, MotionPathPlugin);
import { useMotion } from "./useMotion";
export function HeroScene({children,className}:{children:ReactNode;className:string}){const scope=useRef<HTMLDivElement>(null);useMotion(scope,(element,{desktop,fine})=>{
 const plane=element.querySelector(".hero-depth"),shape=element.querySelector(".hero-morph"),path=element.querySelector(".hero-orbit-path"),dot=element.querySelector(".hero-path-dot");
 gsap.from(plane,{y:34,rotation:2,scale:.96,autoAlpha:0,duration:.95,ease:"power3.out"});
 gsap.to(plane,{yPercent:desktop&&fine?-9:-3,rotation:-2,ease:"none",scrollTrigger:{trigger:element.closest("section"),start:"top top",end:"bottom top",scrub:1}});
 const ambient=gsap.timeline({paused:true}).to(shape,{morphSVG:"M58 80 C132 6 300 20 356 98 C420 188 365 342 270 370 C154 420 38 300 58 80Z",duration:9,repeat:-1,yoyo:true,ease:"sine.inOut"},0).to(dot,{motionPath:{path:path as SVGPathElement,align:path as SVGPathElement,alignOrigin:[.5,.5]},duration:18,repeat:-1,ease:"none"},0);
 const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting&&!document.hidden)ambient.play();else ambient.pause();});observer.observe(element);
 function visibility(){if(document.hidden)ambient.pause();else {const bounds=element.getBoundingClientRect();if(bounds.bottom>0&&bounds.top<innerHeight)ambient.play();}}document.addEventListener("visibilitychange",visibility);
 return()=>{observer.disconnect();document.removeEventListener("visibilitychange",visibility);ambient.kill();};
 });return <div ref={scope} className="hero-scene"><div className={`hero-depth ${className}`}><svg className="hero-ambient" viewBox="0 0 420 420" aria-hidden="true"><path className="hero-morph" d="M45 120 C70 30 275 0 355 92 C422 172 401 335 280 378 C170 411 12 290 45 120Z"/><path className="hero-orbit-path" d="M60 210 A150 150 0 1 1 360 210 A150 150 0 1 1 60 210"/><circle className="hero-path-dot" r="4"/></svg><div className="hero-scene-content">{children}</div></div></div>;}
