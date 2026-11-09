import type { Metadata, Viewport } from "next";
import { pageMetadata, site } from "@/lib/site";
import { ModalProvider } from "@/components/modals/ModalProvider";
import { MotionPreferenceProvider } from "@/animations/MotionPreference";
import { RouteMotion } from "@/animations/RouteMotion";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { MagneticButtons } from "@/components/MagneticButtons";
import { Analytics } from "@/components/Analytics";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";
const fraunces=localFont({src:"../assets/fonts/fraunces/Fraunces-Variable.woff2",variable:"--font-fraunces",display:"swap",preload:false});
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  ...pageMetadata("/"),
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? {google: process.env.GOOGLE_SITE_VERIFICATION} : {}),
    ...(process.env.BING_SITE_VERIFICATION ? {other: {"msvalidate.01": process.env.BING_SITE_VERIFICATION}} : {}),
  },
};
export const viewport: Viewport = {width: "device-width", initialScale: 1, themeColor: "#04050c"};
export default function RootLayout({children}:{children:ReactNode}) {return <html lang="en" className={fraunces.variable} style={{ backgroundColor: "#04050c" }}><head><link rel="preload" href="/fonts/onest-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head><body style={{ backgroundColor: "#04050c" }}><MotionPreferenceProvider><ModalProvider><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader/><main id="main-content" tabIndex={-1}><RouteMotion>{children}</RouteMotion></main><SiteFooter/><Analytics/><MagneticButtons/></ModalProvider></MotionPreferenceProvider></body></html>;}
