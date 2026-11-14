import { PageMotion } from "@/animations/PageMotion";
import { MotionHeading } from "@/animations/MotionHeading";
import { Suspense } from "react";
import { MotionMedia } from "@/animations/MotionMedia";
import { MagneticLink as Link } from "@/components/MagneticControl";
import { projects } from "@/lib/studio";
import { Arrow,CTA } from "@/components/Studio";
export const metadata={title:"Marketing Concept Study",description:"A closer look at JIO Marketing’s strategic approach to digital marketing, SEO, advertising, and online growth."};
const studyGalleries: Record<string, [{ src: string; alt: string }, { src: string; alt: string }]> = {
  website: [
    { src: "/images/detail/website-mobile-ux.webp", alt: "Mobile user journey and conversion path wireframe design" },
    { src: "/images/detail/website-landing-page.webp", alt: "Multi-device responsive landing page testing and optimization" },
  ],
  seo: [
    { src: "/images/detail/seo-crawl-architecture.webp", alt: "Technical site crawl health and search visibility diagnostics" },
    { src: "/images/detail/seo-keyword-intelligence.webp", alt: "Organic keyword ranking intelligence and intent mapping" },
  ],
  advertising: [
    { src: "/images/detail/ads-creative-testing.webp", alt: "Multi-variant paid ad creative performance review" },
    { src: "/images/detail/ads-conversion-funnel.webp", alt: "Cross-channel audience attribution and ROAS analytics" },
  ],
  social: [
    { src: "/images/detail/social-editorial-grid.webp", alt: "Multi-platform social content distribution grid and calendar" },
    { src: "/images/detail/social-creator-production.webp", alt: "Creator studio production and high-definition video shoot" },
  ],
};
async function DetailContent({searchParams}:{searchParams:Promise<{study?:string}>}){const {study}=await searchParams;const project=projects.find(p=>p.id===study)||projects[0];const secondary=studyGalleries[project.id]||studyGalleries.website;return <PageMotion>
 <section className="container page-intro"><Link href="/work" className="text-link"><span className="arrow-left" aria-hidden="true">←</span> Back to marketing concepts</Link><p className="eyebrow" style={{marginTop:36}}>Marketing concept study / {project.category}</p><MotionHeading as="h1">{project.title}<span className="accent">.</span></MotionHeading><p className="lead">{project.description}. An illustrative framework showing how audience research, relevant creative, and conversion measurement align to support business growth.</p><div className="tags" style={{marginTop:24}}><span className="tag">Marketing framework</span><span className="tag">Strategic concept</span><span className="tag">{project.category}</span></div></section>
 <section className="container"><MotionMedia className="case-image" src={project.image} alt={project.alt} variant="curtain" preload/></section>
 <section className="section container split"><div><p className="eyebrow">Strategic Objective</p><MotionHeading as="h2">Connecting your channels<br/><span className="display-serif">with clear purpose.</span></MotionHeading></div><div className="rich-copy"><p>Modern digital marketing succeeds when every channel reinforces a unified customer journey. From search engine discovery to social engagement and landing page conversion, each touchpoint is crafted to guide prospective clients forward.</p><p>This framework demonstrates how audience segmentation, intent-driven messaging, and robust conversion tracking unite to build a scalable, dependable marketing engine.</p><ul className="list"><li>Targeted audience segmentation &amp; channel selection</li><li>Clear messaging aligned with customer search intent</li><li>Transparent metrics &amp; ongoing campaign refinement</li></ul><p className="note">Illustrative concept study developed by JIO Marketing to demonstrate strategic capabilities.</p></div></section>
 <section className="container grid-2"><MotionMedia className="case-secondary" src={secondary[0].src} alt={secondary[0].alt} sizes="(max-width:700px) 100vw,50vw" variant="diagonal"/><MotionMedia className="case-secondary" src={secondary[1].src} alt={secondary[1].alt} sizes="(max-width:700px) 100vw,50vw" variant="curtain"/></section><section className="container section-sm"><Link className="text-link" href="/work">View all marketing concepts <Arrow/></Link></section><CTA/>
 </PageMotion>;}

export default function Detail({searchParams}:{searchParams:Promise<{study?:string}>}){return <Suspense fallback={<div className="container section" role="status">Loading marketing concept…</div>}><DetailContent searchParams={searchParams}/></Suspense>;}
