import { StructuredData } from "@/components/StructuredData";
import { pageMetadata } from "@/lib/site";
import { PageMotion } from "@/animations/PageMotion";
import { MotionHeading } from "@/animations/MotionHeading";
import { WorkGallery } from "@/components/WorkGallery";
import { CTA } from "@/components/Studio";
export const metadata = pageMetadata("/work");
export default function Work(){return <PageMotion><StructuredData path="/work"/><section className="container page-intro"><p className="eyebrow">Illustrative marketing concepts</p><p className="eyebrow">Concepts & portfolio studies</p><MotionHeading as="h1">Strategic thinking.<br/>Digital execution.<br/><span className="display-serif accent">Demonstrated value.</span></MotionHeading><p className="lead">A collection of digital marketing concept frameworks and strategic studies across SEO, social media, targeted advertising, and website experience. These demonstrate our methodology, channel planning, and creative direction.</p><div className="section-sm"><MotionHeading as="h2">Explore ideas.<br/>Consider channels.<br/><span className="display-serif accent">See the approach.</span></MotionHeading><p className="lead">Explore illustrative approaches to website marketing, SEO, paid campaigns, and social content. These concepts explain planning ideas; they are not commissioned client projects, testimonials, or evidence of campaign results.</p></div></section><section className="container section-sm"><WorkGallery/></section><CTA/></PageMotion>;}
