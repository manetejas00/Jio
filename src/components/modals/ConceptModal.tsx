"use client";

import Image from "next/image";
import { projects } from "@/lib/studio";
import { conceptStudy } from "@/lib/conceptContent";
import { Arrow, CTA } from "@/components/Studio";
import { useModals } from "./ModalContext";

export function ConceptModal({id}: {id: string}) {
  const {close} = useModals();
  const project = projects.find(p => p.id === id)!;
  return <div>
    <section className="container page-intro">
      <p className="eyebrow">Marketing concept study / {project.category}</p>
      {conceptStudy.introduction.map(copy => <p className="lead" key={copy}>{project.description}. {copy}</p>)}
      <p>{project.previousTitle} — {project.previousDescription}</p>
      <div className="tags" style={{marginTop: 24}}><span className="tag">Marketing framework</span><span className="tag">Strategic concept</span><span className="tag">{project.category}</span></div>
    </section>
    <section className="container"><Image className="case-image" width={1200} height={800} sizes="(max-width: 960px) 90vw, 900px" src={project.image} alt={project.alt}/></section>
    <section className="section container split">
      <div><p className="eyebrow">The objective</p><h3>Connecting your channels<br/><span className="display-serif">with a clear purpose.</span></h3></div>
      <div className="rich-copy">
        <h3>Building a dependable<br/><span className="display-serif">digital marketing engine.</span></h3>
        {conceptStudy.strategy.map(copy => <p key={copy}>{copy}</p>)}
        <ul className="list">{conceptStudy.objectives.map(item => <li key={item}>{item}</li>)}</ul>
        <p className="note">{conceptStudy.note}</p>
      </div>
    </section>
    <section className="container grid-2">{conceptStudy.images.map(image => <Image key={image.src} className="case-secondary" width={640} height={480} src={image.src} alt={image.alt} sizes="(max-width:700px) 90vw,450px"/>)}</section>
    <section className="container section-sm"><button className="text-link" type="button" onClick={close}>Back to marketing concepts <Arrow/></button></section>
    <CTA/>
  </div>;
}
