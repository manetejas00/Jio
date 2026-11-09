import { ContactForm } from "@/app/contact/ContactForm";
import { contactService } from "./modalRegistry";
import { PrivacyContent } from "./PrivacyContent";

export function ContactModal({service}: {service?: string}) {
  return <div className="modal-copy"><p className="lead">Tell us about your business, who you want to reach, and what you’d like your next campaign to achieve.</p>
    <p>Send your marketing brief to JIO Marketing. Your details are saved so our team can review your enquiry.</p>
    <p className="note">You can download a copy after sending your enquiry.</p>
    <ContactForm initialService={contactService(service)} inModal/>
    <details className="faq"><summary>How your information is handled</summary><PrivacyContent/></details>
  </div>;
}
