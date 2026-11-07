import { MotionHeading } from "@/animations/MotionHeading";
import { MagneticLink as Link } from "@/components/MagneticControl";
export function NewsletterBanner(){return <aside className="card"><p className="eyebrow">Digital marketing insights</p><MotionHeading as="h3">Practical perspectives for your brand.</MotionHeading><p>Explore how dependable SEO, content, and targeted advertising can strengthen your online presence.</p><Link className="text-link" href="/work">Explore our work <span className="arrow" aria-hidden="true">↗</span></Link></aside>;}
