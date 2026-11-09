"use client";
import { useRef } from "react";
import { MagneticLink as Link } from "@/components/MagneticControl";
import { projects } from "@/lib/studio";
import { gsap } from "./gsap";
import { useMotion } from "./useMotion";
import { MotionMedia } from "./MotionMedia";
import { MotionHeading } from "./MotionHeading";
export function ProjectCard({project}:{project:typeof projects[number]}){
 const scope=useRef<HTMLAnchorElement>(null);
 useMotion(scope,(element,{fine,desktop})=>{
  if(!fine||!desktop)return;const visual=element.querySelector<HTMLElement>(".project-card-visual")!,cursor=element.querySelector<HTMLElement>(".project-cursor")!;
  gsap.set(visual,{transformPerspective:900});
  const rotateX=gsap.quickTo(visual,"rotationX",{duration:.45,ease:"power2.out"}),rotateY=gsap.quickTo(visual,"rotationY",{duration:.45,ease:"power2.out"}),cursorX=gsap.quickTo(cursor,"x",{duration:.28,ease:"power3.out"}),cursorY=gsap.quickTo(cursor,"y",{duration:.28,ease:"power3.out"});
  const animations=new Set<gsap.core.Tween>();
  function tween(target:gsap.TweenTarget,vars:gsap.TweenVars){const t=gsap.to(target,{...vars,overwrite:"auto",onComplete:()=>animations.delete(t),onInterrupt:()=>animations.delete(t)});animations.add(t);}
  function move(event:PointerEvent){if(event.pointerType!=="mouse")return;const rect=element.getBoundingClientRect();const px=(event.clientX-rect.left)/rect.width-.5,py=(event.clientY-rect.top)/rect.height-.5;rotateY(px*7);rotateX(-py*5);const image=visual!.getBoundingClientRect();cursorX(gsap.utils.clamp(34,image.width-34,event.clientX-image.left));cursorY(gsap.utils.clamp(34,image.height-34,event.clientY-image.top));}
  function enter(event:PointerEvent){if(event.pointerType==="mouse"){move(event);tween(cursor,{autoAlpha:1,scale:1,duration:.25});}}
  function leave(){rotateX(0);rotateY(0);tween(cursor,{autoAlpha:0,scale:.7,duration:.25});}
  element.addEventListener("pointermove",move);element.addEventListener("pointerenter",enter);element.addEventListener("pointerleave",leave);
  return()=>{element.removeEventListener("pointermove",move);element.removeEventListener("pointerenter",enter);element.removeEventListener("pointerleave",leave);animations.forEach(t=>t.kill());[rotateX,rotateY,cursorX,cursorY].forEach(quick=>quick.tween.kill());gsap.set([visual,cursor],{clearProps:"transform,opacity,visibility"});};
 });
 return <Link ref={scope} href={project.href} className="project-card" data-flip-id={project.id}><div className="project-card-visual"><MotionMedia src={project.image} alt={project.alt} className="work-image" variant="diagonal" sizes="(max-width:700px) 100vw,60vw" label="Marketing concept"/><span className="project-cursor" aria-hidden="true">Explore<br/>concept ↗</span></div><div className="work-caption"><div><MotionHeading as="h3">{project.title}</MotionHeading><p>{project.description}</p><p>{project.previousTitle} — {project.previousDescription}</p></div><span className="arrow" aria-hidden="true">↗</span></div></Link>;
}
