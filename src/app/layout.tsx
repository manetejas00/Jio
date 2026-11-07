import { MotionPreferenceProvider } from "@/animations/MotionPreference";
import { RouteMotion } from "@/animations/RouteMotion";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { MagneticButtons } from "@/components/MagneticButtons";
import { Analytics } from "@/components/Analytics";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PagePreloader } from "@/components/PagePreloader";
import { SwarmExperience } from "@/components/SwarmExperience";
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
    "JIO Marketing is a dependable digital marketing company providing SEO, social media marketing, digital advertising, content creation, branding, and website marketing to help businesses improve their online presence and reach the right audience.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "JIO Marketing — Digital Marketing Services",
    description:
      "Dependable digital marketing services: SEO, social media, digital advertising, content creation, and website optimization.",
    url: "https://thenaturalbites.com",
    siteName: "JIO Marketing",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JIO Marketing — Digital Marketing Services",
    description:
      "Dependable digital marketing services: SEO, social media, digital advertising, content creation, and website optimization.",
  },
};
export default function RootLayout({children}:{children:ReactNode}) {return <html lang="en" className={fraunces.variable}><body><MotionPreferenceProvider><PagePreloader/><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader/><main id="main-content"><RouteMotion>{children}</RouteMotion></main><SiteFooter/><Analytics/><MagneticButtons/><SwarmExperience/></MotionPreferenceProvider></body></html>;}
