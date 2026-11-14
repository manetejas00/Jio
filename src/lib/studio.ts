import { referenceProjects } from "./referenceContent";
export const services = [
  {
    id: "social",
    number: "01",
    title: "Social Media Strategy & Management",
    short: "Give your social channels direction.",
    copy: "Strategic channel planning, content calendars, publishing, and active community management to build a consistent social presence.",
    items: ["Channel strategy & content calendars", "Post scheduling & community management", "Engagement reviews & reporting"],
  },
  {
    id: "content",
    number: "02",
    title: "Content Creation & Branding",
    short: "Make your message clear and consistent.",
    copy: "Distinct brand messaging, visual guidelines, social creative, and short-form video that make your business instantly recognisable.",
    items: ["Brand messaging & visual guidelines", "Social creative, copy & video content", "Campaign content & editorial planning"],
  },
  {
    id: "advertising",
    number: "03",
    title: "Meta Ads for Facebook & Instagram",
    short: "Reach people with relevant paid campaigns.",
    copy: "Precision-targeted Facebook and Instagram ad campaigns focused on measurable reach, creative testing, and transparent reporting.",
    items: ["Campaign planning & audience research", "Ad creative, setup & testing", "Budget monitoring & performance reporting"],
  },
  {
    id: "influencer",
    number: "04",
    title: "Influencer Marketing & Creator Collaborations",
    short: "Connect through relevant creators.",
    copy: "Strategic creator collaborations from vetting and briefs to content coordination, connecting your brand with engaged audiences.",
    items: ["Creator research & outreach", "Collaboration briefs & content coordination", "Disclosure planning & campaign review"],
  },
  {
    id: "performance",
    number: "05",
    title: "Performance Marketing",
    short: "Plan, measure, and refine your campaigns.",
    copy: "End-to-end campaign planning, conversion tracking, landing page optimization, and actionable budget reporting.",
    items: ["Campaign planning & lead generation", "Tracking, testing & optimisation", "Reporting & budget reviews"],
  },
  {
    id: "seo",
    number: "06",
    title: "SEO & Website Marketing",
    short: "Help people find and understand your business.",
    copy: "Intent-driven keyword research, on-page SEO, technical health audits, and enquiry path optimization to drive organic growth.",
    items: ["Keyword research & on-page SEO", "Technical SEO & website content", "Landing pages, enquiry paths & analytics"],
  },
];

const retainedProjects = [
  {
    id: "website",
    title: "Website Content & Enquiry Planning",
    category: "Website Marketing",
    image: "/images/concepts/concept-digital-experience.webp",
    alt: "Illustrative website digital experience and conversion planning in modern studio",
    description: "An illustrative website content and enquiry planning study",
    href: "/detail",
  },
  {
    id: "seo",
    title: "Search Visibility & Website Structure",
    category: "SEO",
    image: "/images/concepts/concept-search-visibility.webp",
    alt: "Illustrative search engine visibility and site architecture planning study",
    description: "An illustrative search and technical SEO planning study",
    href: "/detail?study=seo",
  },
  {
    id: "advertising",
    title: "Paid Campaign Planning & Measurement",
    category: "Advertising",
    image: "/images/concepts/concept-targeted-advertising.webp",
    alt: "Illustrative multi-channel paid campaign planning and performance measurement",
    description: "An illustrative paid campaign and audience planning study",
    href: "/detail?study=advertising",
  },
  {
    id: "social",
    title: "Social Media Content Planning",
    category: "Social Media",
    image: "/images/concepts/concept-social-framework.webp",
    alt: "Illustrative social media content planning and community engagement framework",
    description: "An illustrative social content and community planning study",
    href: "/detail?study=social",
  },
];

export const projects = referenceProjects.map(project => {
 const retained = retainedProjects.find(item => item.id === project.id)!;
 return {...project, alt: retained.alt, previousTitle: retained.title, previousDescription: retained.description};
});
