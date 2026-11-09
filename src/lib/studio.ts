import { referenceProjects } from "./referenceContent";
export const services = [
  {
    id: "social",
    number: "01",
    title: "Social Media Strategy & Management",
    short: "Give your social channels direction.",
    copy: "We plan what to share, where to share it, and how to keep your channels active. Content calendars, publishing, and community management help your business show up consistently and build connections with relevant audiences.",
    items: ["Channel strategy & content calendars", "Post scheduling & community management", "Engagement reviews & reporting"],
  },
  {
    id: "content",
    number: "02",
    title: "Content Creation & Branding",
    short: "Make your message clear and consistent.",
    copy: "We shape your brand messaging and create copy, visuals, and social content around it. A consistent voice and visual identity can help people understand your business and recognise it across channels.",
    items: ["Brand messaging & visual guidelines", "Social creative, copy & video content", "Campaign content & editorial planning"],
  },
  {
    id: "advertising",
    number: "03",
    title: "Meta Ads for Facebook & Instagram",
    short: "Reach people with relevant paid campaigns.",
    copy: "We plan and manage Facebook and Instagram campaigns around your audience, objectives, and agreed budget. Audience research, ad creative, testing, and reporting help you understand how your campaigns perform and where to make adjustments.",
    items: ["Campaign planning & audience research", "Ad creative, setup & testing", "Budget monitoring & performance reporting"],
  },
  {
    id: "influencer",
    number: "04",
    title: "Influencer Marketing & Creator Collaborations",
    short: "Connect through relevant creators.",
    copy: "We help identify creators whose content and audience fit your brand. From outreach and collaboration briefs to content coordination and review, we support partnerships that can introduce your business to interested communities.",
    items: ["Creator research & outreach", "Collaboration briefs & content coordination", "Disclosure planning & campaign review"],
  },
  {
    id: "performance",
    number: "05",
    title: "Performance Marketing",
    short: "Plan, measure, and refine your campaigns.",
    copy: "We connect campaign planning, lead generation activity, landing pages, and measurement. Ongoing optimisation and clear reporting help you assess enquiries, understand campaign costs, and make informed decisions about your marketing spend.",
    items: ["Campaign planning & lead generation", "Tracking, testing & optimisation", "Reporting & budget reviews"],
  },
  {
    id: "seo",
    number: "06",
    title: "SEO & Website Marketing",
    short: "Help people find and understand your business.",
    copy: "We review search intent, website content, technical SEO, and the steps visitors take on your site. Relevant pages and clearer enquiry routes can support search visibility and help visitors decide whether your business meets their needs.",
    items: ["Keyword research & on-page SEO", "Technical SEO & website content", "Landing pages, enquiry paths & analytics"],
  },
];

const retainedProjects = [
  {
    id: "website",
    title: "Website Content & Enquiry Planning",
    category: "Website Marketing",
    image: "/detail/marketing-dashboard.jpg",
    alt: "Illustrative marketing dashboard; not client performance data",
    description: "An illustrative website content and enquiry planning study",
    href: "/work#concept=website",
  },
  {
    id: "seo",
    title: "Search Visibility & Website Structure",
    category: "SEO",
    image: "/detail/seo-website.jpg",
    alt: "Search engine visibility and website structure concept",
    description: "An illustrative search and technical SEO planning study",
    href: "/work#concept=seo",
  },
  {
    id: "advertising",
    title: "Paid Campaign Planning & Measurement",
    category: "Advertising",
    image: "/detail/digital-advertising.jpg",
    alt: "Illustrative paid advertising image; not client campaign results",
    description: "An illustrative paid campaign and audience planning study",
    href: "/work#concept=advertising",
  },
  {
    id: "social",
    title: "Social Media Content Planning",
    category: "Social Media",
    image: "/detail/social-content.jpg",
    alt: "Social media content planning and engagement strategy concept",
    description: "An illustrative social content and community planning study",
    href: "/work#concept=social",
  },
];

export const projects = referenceProjects.map(project => {
 const retained = retainedProjects.find(item => item.id === project.id)!;
 return {...project, alt: retained.alt, previousTitle: retained.title, previousDescription: retained.description};
});
