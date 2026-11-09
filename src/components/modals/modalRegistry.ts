import { services, projects } from "@/lib/studio";
import { referenceServices } from "@/lib/referenceContent";
import { processSteps } from "@/lib/processContent";

export type ModalRequest =
  | { type: "service"; id: string; catalogue: "reference" | "studio" }
  | { type: "concept"; id: string }
  | { type: "process"; id: string }
  | { type: "contact"; service?: string }
  | { type: "privacy" }
  | { type: "film" };

export function serviceFor(request: Extract<ModalRequest, { type: "service" }>) {
  return (request.catalogue === "reference" ? referenceServices : services).find(s => s.id === request.id);
}
export function modalTitle(request: ModalRequest) {
  switch (request.type) {
    case "service": return serviceFor(request)?.title || "Our services";
    case "concept": return projects.find(p => p.id === request.id)?.title || "Marketing concept";
    case "process": return processSteps.find(p => p.number === request.id)?.title || "Our process";
    case "contact": return "Let’s discuss your marketing goals.";
    case "privacy": return "Privacy, plainly stated.";
    case "film": return "JIO Marketing / Brand film";
  }
}
export function modalFromHref(href: string): ModalRequest | null {
  const url = new URL(href, "https://jio.local");
  if (url.origin !== "https://jio.local") return null;
  const hash = new URLSearchParams(url.hash.slice(1));
  const concept = hash.get("concept") || (url.pathname === "/work" ? url.searchParams.get("study") : null);
  if (concept && projects.some(p => p.id === concept)) return { type: "concept", id: concept };
  const service = hash.get("service");
  if (service) {
    const request: ModalRequest = {type: "service", id: service, catalogue: hash.get("catalogue") === "studio" ? "studio" : "reference"};
    if (serviceFor(request)) return request;
  }
  const process = hash.get("process");
  if (process && processSteps.some(p => p.number === process)) return {type: "process", id: process};
  if (url.pathname === "/contact") return { type: "contact", service: url.searchParams.get("service") || undefined };
  if (url.pathname === "/privacy") return { type: "privacy" };
  return null;
}
export function contactService(value?: string) {
  return referenceServices.find(s => s.title === value || s.id === value)?.title
    || services.find(s => s.title === value || s.id === value)?.title
    || (value === "comprehensive" ? "Comprehensive digital marketing" : "");
}
export const serviceImages: Record<string, {src: string; alt: string}> = {
  seo: {src: "/detail/seo-website.jpg", alt: "Search planning and website structure"},
  social: {src: "/detail/social-content.jpg", alt: "Social content and community planning"},
  advertising: {src: "/detail/digital-advertising.jpg", alt: "Digital advertising planning"},
  content: {src: "/detail/marketing-dashboard.jpg", alt: "Content and editorial planning"},
  website: {src: "/detail/desk.jpg", alt: "Website experience planning"},
  branding: {src: "/detail/pouches.jpg", alt: "Brand and visual identity study"},
  influencer: {src: "/detail/social-content.jpg", alt: "Creator content planning"},
  performance: {src: "/detail/marketing-dashboard.jpg", alt: "Campaign measurement concept"},
};
