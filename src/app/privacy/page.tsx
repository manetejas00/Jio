import { StructuredData } from "@/components/StructuredData";
import { pageMetadata } from "@/lib/site";
import { PrivacyContent } from "@/components/modals/PrivacyContent";
import { PageMotion } from "@/animations/PageMotion";
import { MotionHeading } from "@/animations/MotionHeading";
export const metadata = pageMetadata("/privacy");
export default function Privacy(){return <PageMotion><StructuredData path="/privacy"/><section className="container page-intro"><p className="eyebrow">Your privacy & information</p><MotionHeading as="h1">Privacy, <span className="display-serif accent">plainly stated.</span></MotionHeading><PrivacyContent/></section></PageMotion>;}
