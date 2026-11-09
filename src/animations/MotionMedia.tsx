"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap,MOTION } from "./gsap";
import { useMotion } from "./useMotion";
export function MotionMedia({src,alt,className="",sizes="100vw",variant="curtain",preload=false,label}:{src:string;alt:string;className?:string;sizes?:string;variant?:"curtain"|"circle"|"diagonal";preload?:boolean;label?:string}){
 const scope=useRef<HTMLDivElement>(null);
 useMotion(scope,(element,{desktop,fine})=>{
  const from=variant==="circle"?"circle(18% at 50% 50%)":variant==="diagonal"?"polygon(0 0,0 0,0 100%,0 100%)":"inset(0 0 100% 0 round 16px)";
  const to=variant==="circle"?"circle(75% at 50% 50%)":variant==="diagonal"?"polygon(0 0,100% 0,100% 100%,0 100%)":"inset(0 0 0% 0 round 16px)";
  gsap.fromTo(element,{clipPath:from},{clipPath:to,duration:.95,ease:"power3.inOut",scrollTrigger:{trigger:element,start:"top 92%",once:true}});
  const depth=element.querySelector(".media-depth");
  gsap.fromTo(depth,{yPercent:-3,scale:1.1},{yPercent:desktop&&fine?5:1.5,scale:1.04,ease:"none",scrollTrigger:{trigger:element,start:"top bottom",end:"bottom top",scrub:.8}});
 },src);
 return <div ref={scope} className={`image-frame motion-media ${className}`}><div className="media-depth"><Image src={src} alt={alt} width={1200} height={900} style={{position:"absolute",inset:0,width:"100%",height:"100%"}} sizes={sizes} preload={preload}/></div>{label&&<span className="work-label">{label}</span>}</div>;
}
