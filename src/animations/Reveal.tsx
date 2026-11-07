"use client";
import { motionAllowed } from "./MotionPreference";
import { useRef,type ReactNode,type HTMLAttributes } from "react";
import { gsap,MOTION } from "./gsap";
import { useMotion } from "./useMotion";
export function Reveal({children,variant="rise",onFocusCapture,...props}:HTMLAttributes<HTMLDivElement>&{children:ReactNode;variant?:"rise"|"line"|"scale"}){const scope=useRef<HTMLDivElement>(null);useMotion(scope,(element,{desktop})=>{gsap.from(element,{y:variant==="rise"?(desktop?26:14):0,scale:variant==="scale"?.96:1,clipPath:variant==="line"?"inset(0 100% 0 0)":"inset(0% 0% 0% 0%)",opacity:0,duration:MOTION.enter,ease:MOTION.ease,scrollTrigger:{trigger:element,start:"top 93%",once:true}});});return <div ref={scope} {...props} onFocusCapture={event=>{onFocusCapture?.(event);if(motionAllowed()&&(event.target as HTMLElement).matches(":focus-visible"))gsap.to(scope.current,{opacity:1,y:0,scale:1,clipPath:"inset(0% 0% 0% 0%)",duration:.16,overwrite:"auto"});}}>{children}</div>;}
