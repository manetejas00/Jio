"use client";
import { MotionHeading } from "@/animations/MotionHeading";

import { MagneticButton } from "@/components/MagneticControl";
export default function ErrorPage({reset}:{error:Error & {digest?:string};reset:()=>void}){return <section className="container page-intro"><p className="eyebrow">A small interruption</p><MotionHeading as="h1">Let’s give that<br/><span className="display-serif accent">another try.</span></MotionHeading><p className="lead" style={{marginTop:24}}>This page couldn’t load. Please try again.</p><MagneticButton className="button" type="button" style={{marginTop:28}} onClick={reset}>Try again ↗</MagneticButton></section>;}
