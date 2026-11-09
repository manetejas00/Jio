import { StructuredData } from "@/components/StructuredData";
import { pageMetadata } from "@/lib/site";
import { PageMotion } from "@/animations/PageMotion";
import { MotionHeading } from "@/animations/MotionHeading";
import { ProcessStage } from "./ProcessStage";
import { CTA } from "@/components/Studio";
export const metadata = pageMetadata("/process");
export default function Process(){return <PageMotion><StructuredData path="/process"/><section className="container page-intro"><p className="eyebrow">How we work together</p><p className="eyebrow">Our digital marketing methodology</p><MotionHeading as="h1">A structured path to<br/>sustainable <span className="display-serif accent">digital growth.</span></MotionHeading><p className="lead">Dependable marketing requires more than guesswork. We follow a clear, collaborative process that keeps your business objectives at the center of every campaign.</p><div className="section-sm"><MotionHeading as="h2">Understand. Plan.<br/>Create. <span className="display-serif accent">Review.</span></MotionHeading><p className="lead">JIO Marketing keeps the process clear, from the first discussion to campaign review. We agree on the work, explain the decisions, and use what we learn to guide the next steps.</p></div></section><ProcessStage/><CTA/></PageMotion>;}
