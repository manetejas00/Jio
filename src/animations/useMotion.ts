"use client";
import { useEffectEvent,useLayoutEffect,type RefObject } from "react";
import { useMotionPreference } from "./MotionPreference";
import { gsap,registerMotion,MOTION } from "./gsap";
export type MotionConditions={desktop:boolean;fine:boolean};
/** Runs after this particular component hydrates, including late Suspense content. */
export function useMotion<T extends HTMLElement>(scope:RefObject<T|null>,setup:(element:T,conditions:MotionConditions)=>void|(()=>void),resetKey?:unknown){
 const run=useEffectEvent(setup);const {reduced}=useMotionPreference();
 useLayoutEffect(()=>{
  const element=scope.current;if(!element)return;
  registerMotion();const media=gsap.matchMedia();
  const context=gsap.context(()=>{
   media.add({desktop:MOTION.desktop,fine:MOTION.fine,reduce:MOTION.reduce,allow:MOTION.allow},match=>{
    if(reduced||match.conditions?.reduce)return;
    return run(element,{desktop:!!match.conditions?.desktop,fine:!!match.conditions?.fine});
   });
  },element);
  element.setAttribute("data-motion-ready","true");
  window.dispatchEvent(new Event("jio:motion-ready"));
  return()=>{media.revert();context.revert();element.removeAttribute("data-motion-ready");};
 },[scope,resetKey,reduced]);
}
