import { MotionHeading } from "@/animations/MotionHeading";
import { MagneticLink as Link } from "@/components/MagneticControl";
export function NewsletterBanner(){return <aside className="card"><p className="eyebrow">Digital marketing insights</p><MotionHeading as="h3">Practical perspectives for your brand.</MotionHeading><p>Explore illustrative ideas for planning search content, social media, paid campaigns, and website marketing.</p><Link className="text-link" href="/work">Explore marketing concepts <span className="arrow" aria-hidden="true">↗</span></Link></aside>;}
