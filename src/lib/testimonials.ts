export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  category: "D2C & Retail" | "B2B & Tech" | "Growth & E-Commerce";
  image: string;
  rating: number;
  metricTag: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "priya-sharma",
    name: "Priya Sharma",
    role: "Founder & Creative Director",
    company: "Amara D2C Goods",
    location: "Pune, Maharashtra",
    category: "D2C & Retail",
    image: "/assets/images/testimonials/priya-sharma.webp",
    rating: 5,
    metricTag: "Organic Reach & CRO",
    quote:
      "JIO Marketing took the time to truly understand our brand’s voice and design philosophy. Rather than recommending aggressive ad spend, they focused on our organic content strategy and landing page conversion flow. Our repeat customer rate and brand engagement saw steady, meaningful growth within three months. It felt like working with an in-house partner.",
  },
  {
    id: "rahul-deshmukh",
    name: "Rahul Deshmukh",
    role: "Co-Founder",
    company: "AuraCare HealthTech",
    location: "Mumbai, Maharashtra",
    category: "B2B & Tech",
    image: "/assets/images/testimonials/rahul-deshmukh.webp",
    rating: 5,
    metricTag: "Paid Search & Lead Gen",
    quote:
      "In the healthcare and wellness sector, trust is everything. JIO Marketing restructured our paid search campaigns with disciplined keyword intent targeting and transparent cost-per-lead tracking. What impressed us most was their candid weekly reviews—no vanity numbers, just actionable performance insights that made a real difference to our bottom line.",
  },
  {
    id: "sneha-patil",
    name: "Sneha Patil",
    role: "Head of Marketing",
    company: "Prakriti Organics",
    location: "Bengaluru, Karnataka",
    category: "D2C & Retail",
    image: "/assets/images/testimonials/sneha-patil.webp",
    rating: 5,
    metricTag: "Community & Social Strategy",
    quote:
      "Building a loyal online community across Bengaluru and Tier-1 cities needed a consistent, relatable aesthetic. JIO Marketing curated content calendars that resonated with modern households without feeling pushy. Our Instagram and direct-to-site traffic grew organically, and customers constantly tell us how much they appreciate our helpful content.",
  },
  {
    id: "amit-kulkarni",
    name: "Amit Kulkarni",
    role: "Managing Director",
    company: "Kulkarni Engineering Solutions",
    location: "Nashik, Maharashtra",
    category: "B2B & Tech",
    image: "/assets/images/testimonials/amit-kulkarni.webp",
    rating: 5,
    metricTag: "Technical SEO & B2B",
    quote:
      "As an industrial manufacturing business, we initially doubted whether digital marketing would work for our specialized sector. JIO Marketing proved us wrong. Their technical SEO audit and site restructuring helped us rank for high-intent B2B search terms across India. We now receive qualified vendor enquiries every week directly through our website.",
  },
  {
    id: "neha-verma",
    name: "Neha Verma",
    role: "Head of Growth",
    company: "VidyaSpark EdTech",
    location: "Delhi NCR",
    category: "Growth & E-Commerce",
    image: "/assets/images/testimonials/neha-verma.webp",
    rating: 5,
    metricTag: "Performance Ad Scaling",
    quote:
      "Scaling an educational platform requires meticulous conversion tracking. JIO Marketing rebuilt our advertising funnels with clear audience segmentation across Google and social channels. Their creative ad variations and swift optimization kept our user acquisition costs well below our target benchmarks while maintaining high lead quality.",
  },
  {
    id: "rohan-mehta",
    name: "Rohan Mehta",
    role: "Founder",
    company: "Virasat Handlooms",
    location: "Ahmedabad, Gujarat",
    category: "D2C & Retail",
    image: "/assets/images/testimonials/rohan-mehta.webp",
    rating: 5,
    metricTag: "Omnichannel Strategy",
    quote:
      "What sets JIO Marketing apart is their strategic clarity. They didn’t push generic packages; they designed a cohesive roadmap combining localized search, festive social campaigns, and website optimization. The dependability and clarity they bring to every interaction has made them an invaluable partner in our growth.",
  },
  {
    id: "pooja-shah",
    name: "Pooja Shah",
    role: "E-Commerce Director",
    company: "KalaKriti Living",
    location: "Surat, Gujarat",
    category: "Growth & E-Commerce",
    image: "/assets/images/testimonials/pooja-shah.webp",
    rating: 5,
    metricTag: "E-Commerce Optimization",
    quote:
      "Our online store had good traffic but high drop-offs on product collection pages. JIO Marketing redesigned our conversion pathways, streamlined product discovery, and set up abandoned cart recovery workflows. Our checkout completion rate jumped noticeably, and the whole customer experience feels polished and premium.",
  },
  {
    id: "anjali-joshi",
    name: "Anjali Joshi",
    role: "Chief Marketing Officer",
    company: "Nivesh Mitra Advisory",
    location: "Hyderabad, Telangana",
    category: "B2B & Tech",
    image: "/assets/images/testimonials/anjali-joshi.webp",
    rating: 5,
    metricTag: "Content Authority & FinTech",
    quote:
      "Financial advisory requires deep credibility and crystal-clear communication. JIO Marketing developed an authoritative content marketing strategy and thought leadership articles that simplified complex financial concepts for young professionals. The feedback from our clients and industry peers has been overwhelmingly positive.",
  },
];
