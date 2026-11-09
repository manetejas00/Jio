import { MotionPreferenceProvider } from "@/animations/MotionPreference";
import { RouteMotion } from "@/animations/RouteMotion";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { MagneticButtons } from "@/components/MagneticButtons";
import { Analytics } from "@/components/Analytics";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";
const fraunces=localFont({src:"../assets/fonts/fraunces/Fraunces-VariableFont_SOFTWONKopszwght.ttf",variable:"--font-fraunces",display:"swap"});
export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://thenaturalbites.com"
  ),
  title: {
    default: "JIO Marketing — Digital Marketing Services",
    template: "%s | JIO Marketing",
  },
  description:
    "JIO Marketing helps businesses build their online presence with social media management, content and branding, Meta Ads, creator collaborations, performance marketing, and SEO and website marketing.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "JIO Marketing — Digital Marketing Services",
    description:
      "Social media, content and branding, Meta Ads, creator collaborations, performance marketing, and SEO and website marketing for your business.",
    url: "https://thenaturalbites.com",
    siteName: "JIO Marketing",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JIO Marketing — Digital Marketing Services",
    description:
      "Social media, content and branding, Meta Ads, creator collaborations, performance marketing, and SEO and website marketing for your business.",
  },
};
export default function RootLayout({children}:{children:ReactNode}) {return <html lang="en" className={fraunces.variable} style={{ backgroundColor: "#04050c" }}><body style={{ backgroundColor: "#04050c" }}><MotionPreferenceProvider><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader/><main id="main-content"><RouteMotion>{children}</RouteMotion></main><SiteFooter/><Analytics/><MagneticButtons/></MotionPreferenceProvider></body></html>;}
