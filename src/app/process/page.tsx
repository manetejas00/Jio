import { MotionHeading } from "@/animations/MotionHeading";
import { ProcessStage } from "./ProcessStage";
import { CTA } from "@/components/Studio";
export const metadata={title:"Our Process",description:"A structured, transparent digital marketing methodology from discovery and audit to strategy, campaign launch, and ongoing optimization."};
export default function Process(){return <><section className="container page-intro"><p className="eyebrow">Our digital marketing methodology</p><MotionHeading as="h1">A structured path to<br/>sustainable <span className="display-serif accent">digital growth.</span></MotionHeading><p className="lead">Dependable marketing requires more than guesswork. We follow a clear, collaborative process that keeps your business objectives at the center of every campaign.</p></section><ProcessStage/><CTA/></>;}
