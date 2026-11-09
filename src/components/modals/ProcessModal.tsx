import Image from "next/image";
import { processSteps } from "@/lib/processContent";
import { ModalLink } from "./ModalLink";

export function ProcessModal({id}: {id: string}) {
  const step = processSteps.find(p => p.number === id)!;
  return <div className="modal-copy"><p className="eyebrow">{step.tag}</p>
    <p className="lead">{step.reference.copy}</p><p>{step.copy}</p>
    <Image src={step.image} alt={step.alt} width={960} height={560} sizes="(max-width: 960px) 90vw, 900px" className="modal-image"/>
    <h3>{step.badge}</h3><ul className="list">{step.items.map(item => <li key={item}>{item}</li>)}</ul>
    <ModalLink href="/contact?service=comprehensive" className="button">Discuss this stage <span aria-hidden="true">↗</span></ModalLink>
  </div>;
}
