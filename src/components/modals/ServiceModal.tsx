import Image from "next/image";
import { ModalLink } from "./ModalLink";
import { serviceFor, serviceImages, type ModalRequest } from "./modalRegistry";

export function ServiceModal({request}: {request: Extract<ModalRequest, {type: "service"}>}) {
  const service = serviceFor(request)!;
  const image = serviceImages[service.id];
  return <div className="modal-copy">
    <p className="eyebrow">/{service.number} — {service.short}</p>
    <p className="lead">{service.copy}</p>
    {image && <Image src={image.src} alt={image.alt} width={960} height={560} sizes="(max-width: 960px) 90vw, 900px" className="modal-image" style={service.id === "branding" ? {objectPosition: "center 75%"} : undefined}/>}
    <h3>What we deliver</h3><ul className="list">{service.items.map(item => <li key={item}>{item}</li>)}</ul>
    <h3>Built around your priorities</h3><p>We agree on the goals, scope, channels, budget, and measures before work begins. The focus is a clearer message, relevant audience touchpoints, and information you can use to guide your next decision.</p>
    <p className="note">Outcomes depend on your offer, audience, competition, and budget. Specific results are not guaranteed.</p>
    <ModalLink className="button" href={`/contact?service=${encodeURIComponent(service.title)}`}>Discuss {service.title.toLowerCase()} <span aria-hidden="true">↗</span></ModalLink>
  </div>;
}
