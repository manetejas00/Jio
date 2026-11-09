import { MotionHeading } from "@/animations/MotionHeading";
import { MagneticLink as Link } from "@/components/MagneticControl";
import { ProjectCard } from "@/animations/ProjectCard";
import { Reveal } from "@/animations/Reveal";
import { referenceCTA } from "@/lib/referenceContent";
import { projects, services } from "@/lib/studio";
export function Arrow(){return <span className="arrow" aria-hidden="true">↗</span>;}
export function CTA(){return <section className="section"><div className="container"><div className="cta-strip"><div><p className="eyebrow">Let’s talk about your business</p><MotionHeading as="h2">Let’s discuss your<br/><span className="display-serif">digital marketing goals.</span></MotionHeading><p>Share your priorities, audience, and current challenges. We can explore which services may suit your business and what to focus on first.</p><p className="eyebrow">{referenceCTA.eyebrow}</p><p>{referenceCTA.copy}</p><Link href="/contact" className="text-link">Start a conversation <Arrow/></Link></div><Link className="button" href="/contact">Discuss your marketing goals <Arrow/></Link></div></div></section>;}
export function ServiceCards({items=services,catalogue="studio"}:{items?:typeof services;catalogue?:"studio"|"reference"}){return <div className="grid-3">{items.map(s=><Reveal key={s.id}><Link id={["influencer","performance"].includes(s.id)?s.id:undefined} className="card service-card" href={`/services#service=${s.id}&catalogue=${catalogue}`}><div className="service-card-top"><span className="number">/{s.number}</span><Arrow/></div><MotionHeading as="h3">{s.title}</MotionHeading><p>{s.copy}</p><div className="tags">{s.items.map(item=><span className="tag" key={item}>{item}</span>)}</div></Link></Reveal>)}</div>;}
export function WorkCard({project}:{project:typeof projects[number]}) {return <ProjectCard project={project}/>;}
