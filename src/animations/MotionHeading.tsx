"use client";
import { Children,isValidElement,useRef,type ReactNode,type HTMLAttributes } from "react";
import { gsap,SplitText,MOTION } from "./gsap";
import { useMotion } from "./useMotion";
function plainText(children:ReactNode):string{return Children.toArray(children).map(child=>isValidElement<{children?:ReactNode}>(child)?plainText(child.props.children):typeof child==="string"||typeof child==="number"?String(child):"").join(" ");}
export function MotionHeading({as="h2",children,...props}:HTMLAttributes<HTMLHeadingElement>&{as?:"h1"|"h2"|"h3";children:ReactNode}){
 const scope=useRef<HTMLHeadingElement>(null);const content=plainText(children).replace(/\s+/g," ").trim();const Tag=as;
 useMotion(scope,(element)=>{
  // Dialog content scrolls independently of the page; keep its headings immediately readable.
  if (element.closest("dialog")) return;
  const split=SplitText.create(element,{type:"lines,words",mask:"lines",autoSplit:true,aria:"auto",onSplit(self){element.setAttribute("aria-label",content);
   const targets=self.lines.length>0?self.lines:self.words;
   return gsap.from(targets,{yPercent:35,autoAlpha:0,duration:MOTION.enter,ease:"power3.out",stagger:0.06,scrollTrigger:{trigger:element,start:"top 94%",once:true}});
  }});
  return()=>split.revert();
 },content);
 // A changed heading gets a new native node. React never reconciles inside an old split.
 return <Tag key={content} ref={scope} {...props}>{children}</Tag>;
}
