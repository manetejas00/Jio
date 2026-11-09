"use client";

import { ServiceModal } from "./ServiceModal";
import { ConceptModal } from "./ConceptModal";
import { ProcessModal } from "./ProcessModal";
import { ContactModal } from "./ContactModal";
import { PrivacyContent } from "./PrivacyContent";
import type { ModalRequest } from "./modalRegistry";

export default function ModalContent({request}: {request: ModalRequest}) {
  switch (request.type) {
    case "service": return <ServiceModal request={request}/>;
    case "concept": return <ConceptModal id={request.id}/>;
    case "process": return <ProcessModal id={request.id}/>;
    case "contact": return <ContactModal service={request.service}/>;
    case "privacy": return <PrivacyContent/>;
    case "film": return <video className="logo-video" src="/brand/jio-marketing-logo.mp4" poster="/brand/jio-marketing-logo.jpeg" controls playsInline preload="none" aria-label="JIO Marketing brand film"/>;
  }
}
