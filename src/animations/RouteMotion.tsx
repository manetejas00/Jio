"use client";
import { motionAllowed } from "@/animations/MotionPreference";

import { useLayoutEffect,useRef,type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { gsap,ScrollTrigger,registerMotion } from "./gsap";
import { useMotion } from "./useMotion";
export function RouteMotion({children}:{children:ReactNode}){const scope=useRef<HTMLDivElement>(null),progress=useRef<HTMLDivElement>(null);const pathname=usePathname();
 useMotion(scope,(element)=>{
  if (pathname === "/") return;
  gsap.killTweensOf(element);
  if(typeof window!=="undefined"&&!window.location.hash){window.scrollTo(0,0);}
  gsap.fromTo(element,{opacity:0,y:12},{opacity:1,y:0,duration:.42,ease:"power3.out",clearProps:"transform,opacity"});
 },pathname);
 useLayoutEffect(()=>{
  if(pathname === "/" || !motionAllowed())return;
  registerMotion();
  const ctx=gsap.context(()=>{
    gsap.to(progress.current,{scaleX:1,ease:"none",scrollTrigger:{trigger:document.documentElement,start:0,end:"max",scrub:.1}});
    if(scope.current){
      const elements=scope.current.querySelectorAll<HTMLElement>("section:not(.page-intro):not(.hero), .grid-2 > article, .grid-3 > article, .services-list > article, .rich-copy, .brand-story, .contact-grid, .faq, .cart-layout > div");
      elements.forEach((el)=>{
        if(el.closest("[data-page-motion]"))return;
        gsap.from(el,{
          y:24,
          opacity:0,
          duration:0.65,
          ease:"power3.out",
          scrollTrigger:{
            trigger:el,
            start:"top 90%",
            once:true
          }
        });
      });
    }
  },scope);
  let frame=0,disposed=false;
  function refresh(){if(disposed)return;cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>ScrollTrigger.refresh());}
  window.addEventListener("jio:motion-ready",refresh);
  document.fonts.ready.then(refresh);
  refresh();
  return()=>{disposed=true;cancelAnimationFrame(frame);window.removeEventListener("jio:motion-ready",refresh);ctx.revert();};
 },[pathname]);
 return <><div ref={progress} className="reading-progress" aria-hidden="true"/><div ref={scope} data-route-stage className="route-stage">{children}</div></>;
}
export function exitRoute(navigate:()=>void){if(!motionAllowed()){navigate();return;}const page=document.querySelector("[data-route-stage]");if(!page){navigate();return;}gsap.to(page,{opacity:.25,duration:.16,ease:"power2.in",overwrite:"auto",onComplete:()=>{navigate();gsap.to(page,{opacity:1,duration:.2,delay:.3,clearProps:"transform,opacity"});}});}
