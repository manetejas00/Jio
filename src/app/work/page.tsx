import { PageMotion } from "@/animations/PageMotion";
import { MotionHeading } from "@/animations/MotionHeading";
import { WorkGallery } from "@/components/WorkGallery";
import { CTA } from "@/components/Studio";
export const metadata={title:"Marketing Concepts",description:"Explore JIO Marketing’s digital marketing concepts across SEO, social media marketing, targeted advertising, and website marketing."};
export default function Work(){return <PageMotion><section className="container page-intro"><p className="eyebrow">Concepts &amp; Portfolio Studies</p><MotionHeading as="h1">Strategic thinking.<br/>Digital execution.<br/><span className="display-serif accent">Demonstrated value.</span></MotionHeading><p className="lead">A collection of digital marketing concept frameworks and strategic studies across SEO, social media, targeted advertising, and website experience, demonstrating our methodology and creative direction.</p></section><section className="container section-sm"><WorkGallery/></section><CTA/></PageMotion>;}
