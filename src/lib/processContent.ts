import { referenceProcess } from "./referenceContent";

interface ProcessStep {
  number: string;
  tag: string;
  badge: string;
  title: string;
  copy: string;
  items: string[];
  image: string;
  alt: string;
}

const localSteps: ProcessStep[] = [
  {
    number: "01",
    tag: "Stage 01 / Discovery & Research",
    badge: "Audit & Analysis",
    title: "Discover & audit",
    copy: "We discuss your goals, audience, offer, and current marketing. A review of your website and channels helps identify useful starting points and questions to explore.",
    items: [
      "Digital presence & website audit",
      "Audience research & search intent analysis",
      "Collaborative project brief & goal alignment",
    ],
    image: "/detail/desk.jpg",
    alt: "Marketing discovery, research, and digital presence audit",
  },
  {
    number: "02",
    tag: "Stage 02 / Strategic Roadmap",
    badge: "Strategy & Planning",
    title: "Strategy & planning",
    copy: "We recommend relevant services and agree on objectives, scope, budget, and timelines. The plan may bring together social media, branding, Meta Ads, creators, performance campaigns, or SEO.",
    items: [
      "Channel selection & resource allocation",
      "Content calendar & keyword roadmaps",
      "Clear campaign deliverables & timelines",
    ],
    image: "/detail/seo-website.jpg",
    alt: "Strategic digital marketing planning and channel allocation",
  },
  {
    number: "03",
    tag: "Stage 03 / Multi-Channel Execution",
    badge: "Campaign Launch",
    title: "Create & launch",
    copy: "We develop the agreed content, coordinate approvals, set up campaigns, and prepare relevant website pages. We check the work and available tracking before launch.",
    items: [
      "Ad copywriting & visual creative",
      "SEO updates & content publishing",
      "Campaign setup & agreed measurement",
    ],
    image: "/detail/digital-advertising.jpg",
    alt: "Campaign launch, copywriting, and analytics tracking",
  },
  {
    number: "04",
    tag: "Stage 04 / Review & Optimisation",
    badge: "Performance & Refinement",
    title: "Measure & refine",
    copy: "We review available data such as reach, engagement, website visits, enquiries, and campaign costs. Clear reporting helps explain what happened and where testing or adjustments may be useful.",
    items: [
      "Transparent performance reviews",
      "Conversion pathway adjustments",
      "Ongoing channel & campaign optimisation",
    ],
    image: "/detail/social-content.jpg",
    alt: "Data-driven performance review and ongoing refinement",
  },
];

export const processSteps = localSteps.map((step,index)=>({
 ...step,
 reference: referenceProcess[index],
 items: Array.from(new Set([...referenceProcess[index].items,...step.items])),
}));

