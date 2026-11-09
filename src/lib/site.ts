import type { Metadata } from "next";

/** The owner confirmed this public identity on 9 November 2026. */
export const site = {
  name: "JIO Marketing",
  url: "https://jiomarketing.in",
  description: "JIO Marketing provides digital marketing strategy, SEO, social media management, content and branding, paid advertising, creator collaborations, and website marketing.",
  logo: "/brand/jio-marketing-logo-transparent.png",
};
export const indexingEnabled = process.env.SITE_INDEXABLE !== "false";

export const pageInfo = {
  "/": {name: "Home", title: "Digital Marketing, SEO & Social Media | JIO Marketing", description: "JIO Marketing helps businesses plan SEO, social media, content, paid advertising, creator collaborations, and website marketing around clear goals.", index: true},
  "/about": {name: "About JIO Marketing", title: "About Our Digital Marketing Approach | JIO Marketing", description: "Learn how JIO Marketing connects audience research, creative content, digital channels, and campaign review to support your business priorities.", index: true},
  "/services": {name: "Digital Marketing Services", title: "SEO, Social Media & Advertising Services | JIO Marketing", description: "Explore JIO Marketing services: SEO, social media management, content and branding, Meta Ads, creator collaborations, and website optimization.", index: true},
  "/work": {name: "Marketing Concepts", title: "Digital Marketing Concepts & Strategy Studies | JIO Marketing", description: "Explore illustrative SEO, social media, advertising, and website marketing concepts. These frameworks explain our thinking; they are not client results.", index: true},
  "/process": {name: "Our Process", title: "Our Digital Marketing Process | JIO Marketing", description: "See how JIO Marketing moves from discovery and research to strategy, campaign creation, launch, measurement, and ongoing refinement.", index: true},
  "/contact": {name: "Plan Your Marketing Brief", title: "Plan Your Digital Marketing Brief | JIO Marketing", description: "Share your audience, goals, and service needs with JIO Marketing. Send a project enquiry to our team and download a copy of your marketing brief.", index: true},
  "/privacy": {name: "Privacy Policy", title: "Privacy & Optional Analytics Policy | JIO Marketing", description: "Read how JIO Marketing’s website handles project enquiries, optional analytics consent, and client portal and marketing resource previews.", index: true},
  "/style": {name: "Marketing Approach", title: "Marketing Strategy & Creative Approach | JIO Marketing", description: "Explore JIO Marketing’s approach to purposeful strategy, clear brand content, coordinated digital channels, and measurement-led campaign refinement.", index: true},
  "/shop": {name: "Resources Preview", title: "Marketing Resources Preview | JIO Marketing", description: "Preview JIO Marketing’s planned resource library. Guides and toolkits are not available yet; explore our services or prepare a local marketing brief.", index: false},
  "/cart": {name: "Resource Selection Preview", title: "Resource Selection Preview | JIO Marketing", description: "A demonstration of marketing resource selection. No checkout, payment service, or downloadable product is active in this preview.", index: false},
  "/account": {name: "Client Portal Preview", title: "Client Portal Preview | JIO Marketing", description: "Explore the JIO Marketing client workspace demonstration. This is a frontend preview without live customer accounts or authentication.", index: false},
  "/account/orders": {name: "Campaign Preview", title: "Campaign Workspace Preview | JIO Marketing", description: "View the JIO Marketing campaign workspace demonstration. No live campaign management or customer database operates in this preview.", index: false},
  "/account/address": {name: "Company Details Preview", title: "Company Details Preview | JIO Marketing", description: "Preview the company-details area of JIO Marketing’s demonstration workspace. Business records are not submitted to a live account service.", index: false},
  "/account/password": {name: "Security Settings Preview", title: "Security Settings Preview | JIO Marketing", description: "The security-settings area is a demonstration. Password changes, authentication, and live account security controls are not active on this site.", index: false},
  "/account/wishlist": {name: "Saved Resources Preview", title: "Saved Resources Preview | JIO Marketing", description: "Preview saved marketing resources in JIO Marketing’s demonstration workspace. No live customer account or resource delivery service is connected.", index: false},
} as const;
export type SitePath = keyof typeof pageInfo;
export const indexablePaths = (Object.keys(pageInfo) as SitePath[]).filter(path => pageInfo[path].index);
export function absoluteUrl(path = "/") {return `${site.url}${path === "/" ? "" : path}`;}

export function pageMetadata(path: SitePath): Metadata {
  const page = pageInfo[path];
  const canIndex = indexingEnabled && page.index;
  const image = {url: `${site.url}/social/jio-marketing-social.png`, width: 1200, height: 630, alt: "JIO Marketing — digital marketing strategy, content, and campaigns"};
  return {
    title: {absolute: page.title}, description: page.description,
    alternates: {canonical: absoluteUrl(path)},
    robots: {index: canIndex, follow: true, googleBot: {index: canIndex, follow: true, "max-image-preview": "large"}},
    openGraph: {type: "website", locale: "en_IN", siteName: site.name, title: page.title, description: page.description, url: absoluteUrl(path), images: [image]},
    twitter: {card: "summary_large_image", title: page.title, description: page.description, images: [image.url]},
  };
}
