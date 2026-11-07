import { MotionHeading } from "@/animations/MotionHeading";
import { MagneticLink as Link } from "@/components/MagneticControl";
import { ProjectCard } from "@/animations/ProjectCard";
import { Reveal } from "@/animations/Reveal";
import { projects, services } from "@/lib/studio";
export function Arrow(){return <span className="arrow" aria-hidden="true">↗</span>;}
export function CTA(){return <section className="section"><div className="container"><div className="cta-strip"><div><p className="eyebrow">Ready to grow your business?</p><MotionHeading as="h2">Let’s discuss your<br/><span className="display-serif">digital marketing goals.</span></MotionHeading><p>Tell us about your brand and target audience. We’ll help you chart a dependable path to online growth.</p></div><Link className="button" href="/contact">Start a conversation <Arrow/></Link></div></div></section>;}
export function ServiceCards(){return <div className="grid-3">{services.map(s=><Reveal key={s.id}><Link className="card service-card" href={`/services#${s.id}`}><div className="service-card-top"><span className="number">/{s.number}</span><Arrow/></div><MotionHeading as="h3">{s.title}</MotionHeading><p>{s.copy}</p><div className="tags">{s.items.map(item=><span className="tag" key={item}>{item}</span>)}</div></Link></Reveal>)}</div>;}
export function WorkCard({project}:{project:typeof projects[number]}) {return <ProjectCard project={project}/>;}
